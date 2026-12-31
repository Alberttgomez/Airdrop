import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'private_data');
const UPLOADS_DIR = path.join(__dirname, 'private_uploads');
const IMPORTS_FILE = path.join(DATA_DIR, 'imports.json');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

function loadEnvFile() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.API_PORT || 8787);
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const RAW_ADMIN_PASS = process.env.ADMIN_PASSCODE || '';
const ADMIN_PASS_HASH = RAW_ADMIN_PASS
  ? crypto.createHash('sha256').update(RAW_ADMIN_PASS).digest()
  : null;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_COOKIE_NAME = 'nd_admin_session';

const INTERNAL_EXTRACTION_PROMPT = `You are the official AI content processing assistant for a global cryptocurrency airdrop discovery platform.
Transform provided project information, screenshots, URLs, or raw data sheets into an accurate, original, professional English listing draft for administrator review.

STRICT RULES:
1. Never invent rewards, token amounts, dates, partnerships, requirements, or official announcements.
2. If any field cannot be verified, mark it as "Not publicly confirmed".
3. Prioritize official project websites, docs, blogs, and verified announcements over aggregators or rumors.
4. Distinguish confirmed airdrops from points programs ("Points Only") and speculative/potential campaigns ("Unconfirmed").
5. Classify internal riskLevel as LOW, MEDIUM, HIGH, or CRITICAL. High-risk and critical listings must never be published automatically.
6. Never instruct users to share seed phrases, private keys, or pay unofficial fees.
7. Return strictly valid JSON with keys:
   name, slug, blockchain, category, tags (string[]), status (ACTIVE|UPCOMING|POTENTIAL|ENDED|UNDER REVIEW|CONFIRMED|UNCONFIRMED),
   rewardConfirmation (Confirmed|Unconfirmed|Points Only|No Reward Announced),
   tokenSymbol, rewardInfo, vestingInfo, snapshotInfo, tgeInfo, kycRequirement, geoRestrictions,
   openToNewUsers (Yes|Mixed|No), costType (Free|Gas / Bridge|Deposit & Trading|Hardware / Node),
   shortDescription, fullDescription, possibleCosts, startDate, endDate,
   requirements (string[]), riskWarnings (string[]), contradictions, unconfirmedInfo,
   riskLevel (LOW|MEDIUM|HIGH|CRITICAL),
   steps ({ stepNumber: number, title: string, description: string }[]),
   officialLinks ({ website: string, participationUrl?: string, blog?: string, twitter?: string, discord?: string, telegram?: string, docs?: string, explorer?: string }).`;

function readImports() {
  try {
    if (!fs.existsSync(IMPORTS_FILE)) return [];
    return JSON.parse(fs.readFileSync(IMPORTS_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeImports(records) {
  fs.writeFileSync(IMPORTS_FILE, JSON.stringify(records, null, 2), 'utf8');
}

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const k = part.slice(0, eq).trim();
    const v = part.slice(eq + 1).trim();
    result[k] = decodeURIComponent(v);
  }
  return result;
}

function createToken(email) {
  const payload = Buffer.from(
    JSON.stringify({ role: 'admin', email, exp: Date.now() + 1000 * 60 * 60 * 12 })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(req) {
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME];
  const authHeader = req.headers.authorization;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const token = cookieToken || bearerToken;

  if (!token) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (sig.length !== expected.length) return null;
  const sigOk = crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!sigOk) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed.role === 'admin' && typeof parsed.exp === 'number' && parsed.exp > Date.now()) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 8 * 1024 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function runGeminiAnalysis(sourceUrl, screenshotBase64, screenshotMime, adminNotes) {
  if (!GEMINI_API_KEY) {
    return {
      aiUsed: false,
      status: 'needs_review',
      message:
        'GEMINI_API_KEY is not configured on the server. Created a structured draft for manual review.',
      extracted: null,
    };
  }

  const parts = [
    {
      text: `${INTERNAL_EXTRACTION_PROMPT}\n\nSource URL: ${sourceUrl || 'None provided'}\nAdmin Notes: ${adminNotes || 'None'}`,
    },
  ];

  if (screenshotBase64 && screenshotMime) {
    parts.push({
      inlineData: {
        mimeType: screenshotMime,
        data: screenshotBase64,
      },
    });
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    GEMINI_API_KEY
  )}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  });

  if (!response.ok) {
    throw new Error(`AI provider returned HTTP ${response.status}`);
  }

  const json = await response.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const extracted = JSON.parse(text);
  return {
    aiUsed: true,
    status: 'analyzed',
    message: 'AI extraction completed. Review and verify before publishing.',
    extracted,
  };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true });
  }

  // Check current HttpOnly admin session
  if (req.method === 'GET' && pathname === '/api/admin/session') {
    const session = verifySession(req);
    if (!session) {
      return sendJson(res, 401, { authenticated: false });
    }
    return sendJson(res, 200, { authenticated: true, email: session.email });
  }

  // Admin Login with Email + Password -> Sets HttpOnly Cookie
  if (req.method === 'POST' && pathname === '/api/admin/login') {
    try {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');

      if (!ADMIN_EMAIL || !ADMIN_PASS_HASH) {
        return sendJson(res, 500, { error: 'Admin credentials not configured on server.' });
      }

      const emailBufA = Buffer.from(email);
      const emailBufB = Buffer.from(ADMIN_EMAIL);
      const emailOk =
        emailBufA.length === emailBufB.length && crypto.timingSafeEqual(emailBufA, emailBufB);

      const passHash = crypto.createHash('sha256').update(password).digest();
      const passOk = crypto.timingSafeEqual(passHash, ADMIN_PASS_HASH);

      if (!emailOk || !passOk) {
        return sendJson(res, 401, { error: 'Invalid administrator email or password.' });
      }

      const token = createToken(email);
      return sendJson(
        res,
        200,
        { authenticated: true, email },
        {
          'Set-Cookie': `${SESSION_COOKIE_NAME}=${encodeURIComponent(
            token
          )}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200`,
        }
      );
    } catch {
      return sendJson(res, 400, { error: 'Invalid request body.' });
    }
  }

  // Admin Logout -> Clears HttpOnly Cookie
  if (req.method === 'POST' && pathname === '/api/admin/logout') {
    return sendJson(
      res,
      200,
      { ok: true },
      {
        'Set-Cookie': `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
      }
    );
  }

  // Protect ALL /api/admin/* endpoints
  if (pathname.startsWith('/api/admin/')) {
    const session = verifySession(req);
    if (!session) {
      return sendJson(res, 401, { error: 'Unauthorized: valid administrator session required.' });
    }

    if (req.method === 'GET' && pathname === '/api/admin/importer/imports') {
      const imports = readImports();
      return sendJson(res, 200, {
        aiConfigured: Boolean(GEMINI_API_KEY),
        imports,
      });
    }

    if (req.method === 'POST' && pathname === '/api/admin/importer/analyze') {
      try {
        const body = await readBody(req);
        const sourceUrl = String(body.sourceUrl || '').trim();
        const adminNotes = String(body.notes || '').trim();
        const screenshotDataUrl = String(body.screenshotDataUrl || '');

        let screenshotFilename = null;
        let screenshotBase64 = '';
        let screenshotMime = '';

        if (screenshotDataUrl.startsWith('data:image/')) {
          const match = screenshotDataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
          if (match) {
            screenshotMime = match[1];
            screenshotBase64 = match[2];
            const ext = screenshotMime.split('/')[1]?.replace(/[^a-z0-9]/gi, '') || 'png';
            screenshotFilename = `import-${Date.now()}.${ext}`;
            fs.writeFileSync(
              path.join(UPLOADS_DIR, screenshotFilename),
              Buffer.from(screenshotBase64, 'base64')
            );
          }
        }

        const analysis = await runGeminiAnalysis(
          sourceUrl,
          screenshotBase64,
          screenshotMime,
          adminNotes
        );

        const today = new Date().toISOString().slice(0, 10);
        const extData = analysis.extracted || {};
        const name = extData.name || 'Untitled Draft Campaign';
        const slug = name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

        const draftRecord = {
          id: `imp-${Date.now()}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          sourceUrl,
          adminNotes,
          hasScreenshot: Boolean(screenshotFilename),
          screenshotFilename,
          processingStatus: analysis.status,
          statusMessage: analysis.message,
          draft: {
            id: `proj-${Date.now()}`,
            slug: slug || `draft-${Date.now()}`,
            name,
            logoUrl:
              'https://api.dicebear.com/9.x/shapes/svg?seed=' +
              encodeURIComponent(name) +
              '&backgroundColor=0f100f',
            shortDescription:
              extData.shortDescription || 'Pending administrator review and verification.',
            fullDescription:
              extData.fullDescription || 'Draft imported for internal administrator review.',
            blockchain: extData.blockchain || 'Ethereum (L2)',
            category: extData.category || 'Potential Airdrops',
            status: extData.status || 'UNDER REVIEW',
            rewardConfirmation: extData.rewardConfirmation || 'Unconfirmed',
            tokenSymbol: extData.tokenSymbol || 'Not announced',
            rewardInfo: extData.rewardInfo || 'Unconfirmed — pending verification.',
            requirements:
              Array.isArray(extData.requirements) && extData.requirements.length
                ? extData.requirements
                : ['Verify official project documentation'],
            possibleCosts: extData.possibleCosts || 'Not announced',
            riskWarnings:
              Array.isArray(extData.riskWarnings) && extData.riskWarnings.length
                ? extData.riskWarnings
                : ['Verify official links before connecting any wallet.'],
            startDate: extData.startDate || 'Not announced',
            endDate: extData.endDate || 'Not announced',
            publishedAt: today,
            lastUpdated: today,
            lastVerified: today,
            popularityScore: 75,
            featured: false,
            sponsored: false,
            archived: false,
            isSampleData: false,
            steps:
              Array.isArray(extData.steps) && extData.steps.length
                ? extData.steps
                : [
                    {
                      stepNumber: 1,
                      title: 'Verify Official Sources',
                      description: 'Confirm campaign details on official documentation.',
                    },
                  ],
            officialLinks: {
              website: extData.officialLinks?.website || sourceUrl || 'https://example.com',
              twitter: extData.officialLinks?.twitter || '',
              discord: extData.officialLinks?.discord || '',
              docs: extData.officialLinks?.docs || '',
            },
          },
        };

        const imports = readImports();
        imports.unshift(draftRecord);
        writeImports(imports);

        return sendJson(res, 200, { record: draftRecord });
      } catch (err) {
        return sendJson(res, 500, {
          error: err instanceof Error ? err.message : 'Failed to analyze import.',
        });
      }
    }

    if (pathname.startsWith('/api/admin/importer/imports/')) {
      const rest = pathname.replace('/api/admin/importer/imports/', '');
      const [importId, action] = rest.split('/');
      const imports = readImports();
      const idx = imports.findIndex((item) => item.id === importId);
      if (idx === -1) {
        return sendJson(res, 404, { error: 'Import record not found.' });
      }

      if (req.method === 'PUT' && !action) {
        try {
          const body = await readBody(req);
          imports[idx] = {
            ...imports[idx],
            updatedAt: new Date().toISOString(),
            processingStatus: body.processingStatus || 'draft',
            draft: body.draft ? { ...imports[idx].draft, ...body.draft } : imports[idx].draft,
          };
          writeImports(imports);
          return sendJson(res, 200, { record: imports[idx] });
        } catch {
          return sendJson(res, 400, { error: 'Invalid update payload.' });
        }
      }

      if (req.method === 'POST' && action === 'publish') {
        imports[idx] = {
          ...imports[idx],
          updatedAt: new Date().toISOString(),
          processingStatus: 'published',
        };
        writeImports(imports);
        return sendJson(res, 200, {
          record: imports[idx],
          publishedProject: imports[idx].draft,
        });
      }

      if (req.method === 'DELETE' && !action) {
        const [removed] = imports.splice(idx, 1);
        if (removed?.screenshotFilename) {
          const filePath = path.join(UPLOADS_DIR, removed.screenshotFilename);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
        writeImports(imports);
        return sendJson(res, 200, { deleted: true });
      }
    }

    return sendJson(res, 404, { error: 'Admin endpoint not found.' });
  }

  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`NovaDrop private admin API listening on http://localhost:${PORT}`);
});
