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
const SUBSCRIBERS_FILE = path.join(DATA_DIR, 'subscribers.json');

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
const COINGECKO_API_KEY = process.env.COINGECKO_API_KEY || '';
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const NEWSLETTER_FROM_EMAIL = process.env.NEWSLETTER_FROM_EMAIL || '';
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_COOKIE_NAME = 'nd_admin_session';

// Market data cache (60s TTL to protect rate limits & match CDN s-maxage=60)
let marketCache = { data: null, expiresAt: 0 };
const MARKET_TTL_MS = 60 * 1000;

// Simple in-memory rate limiter for newsletter endpoints
const subscribeRateMap = new Map();

function checkRateLimit(ip, maxReq = 6, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = subscribeRateMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  subscribeRateMap.set(ip, entry);
  return entry.count <= maxReq;
}

const NEWS_PROMPT = `You are the senior AI editorial assistant for Dropty, a global cryptocurrency media and intelligence publication.
Transform the provided source URL, pasted text, or screenshot into an original, sober, professional English news draft for administrator review.

STRICT RULES:
1. Never copy text verbatim. Write original summaries and contextual analysis.
2. Clearly distinguish confirmed facts from reported claims, opinions, or speculation.
3. Never invent quotations, statistics, prices, events, or statements.
4. Preserve all original source URLs. If you could not verify a source directly, state that explicitly in verificationNotes.
5. Assign a reviewStatus: "READY FOR REVIEW", "NEEDS RESEARCH", "NEEDS INFORMATION", or "REJECTED".
6. Return strictly valid JSON with keys:
   headline, alternativeHeadline, seoTitle, metaDescription, slug, category,
   summary, body (string[] of 3-5 substantial paragraphs), tags (string[]),
   featuredImageRecommendation, featuredImageAlt,
   sources ({ label: string, url: string }[]),
   verificationNotes, confidence ("High"|"Medium"|"Developing"),
   reviewStatus ("READY FOR REVIEW"|"NEEDS RESEARCH"|"NEEDS INFORMATION"|"REJECTED"),
   qualityReason.`;

const AIRDROP_PROMPT = `You are the official AI content processing assistant for Dropty.
Transform provided project information, screenshots, URLs, or raw data sheets into an accurate, original, professional English airdrop listing draft for administrator review.

STRICT RULES:
1. Never invent rewards, token amounts, dates, partnerships, requirements, or official announcements.
2. If any field cannot be verified, mark it as "Not publicly confirmed".
3. Distinguish confirmed airdrops from points programs ("Points Only") and speculative/potential campaigns ("Unconfirmed").
4. Classify internal riskLevel as LOW, MEDIUM, HIGH, or CRITICAL, and reviewStatus as READY FOR REVIEW, NEEDS RESEARCH, NEEDS INFORMATION, or REJECTED.
5. Return strictly valid JSON with keys:
   name, slug, blockchain, category, tags (string[]), status, rewardConfirmation,
   tokenSymbol, rewardInfo, vestingInfo, snapshotInfo, tgeInfo, kycRequirement, geoRestrictions,
   openToNewUsers, costType, shortDescription, fullDescription, possibleCosts, startDate, endDate,
   requirements (string[]), riskWarnings (string[]), contradictions, unconfirmedInfo,
   riskLevel, reviewStatus, qualityReason,
   steps ({ stepNumber: number, title: string, description: string }[]),
   officialLinks ({ website: string, participationUrl?: string, blog?: string, twitter?: string, discord?: string, telegram?: string, docs?: string, explorer?: string }).`;

function readJsonFile(filePath, fallback = []) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    result[part.slice(0, eq).trim()] = decodeURIComponent(part.slice(eq + 1).trim());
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
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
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

async function fetchLiveMarkets() {
  const now = Date.now();
  if (marketCache.data && now < marketCache.expiresAt) {
    return { ...marketCache.data, cached: true };
  }

  const endpoint =
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true&price_change_percentage=24h';
  const globalEndpoint = 'https://api.coingecko.com/api/v3/global';
  const headers = { Accept: 'application/json' };
  if (COINGECKO_API_KEY) {
    headers['x-cg-demo-api-key'] = COINGECKO_API_KEY;
  }

  const [marketsResult, globalResult] = await Promise.allSettled([
    fetch(endpoint, { headers }),
    fetch(globalEndpoint, { headers }),
  ]);

  if (marketsResult.status !== 'fulfilled' || !marketsResult.value.ok) {
    const status = marketsResult.status === 'fulfilled' ? marketsResult.value.status : 'network';
    throw new Error(`Market provider returned HTTP ${status}`);
  }
  const rawList = await marketsResult.value.json();

  let globalMarketCapUsd;
  let btcDominancePct;
  let totalVolume24hUsd;
  if (globalResult.status === 'fulfilled' && globalResult.value.ok) {
    try {
      const globalJson = await globalResult.value.json();
      const g = globalJson?.data;
      if (g?.total_market_cap?.usd) globalMarketCapUsd = Number(g.total_market_cap.usd);
      if (g?.market_cap_percentage?.btc) btcDominancePct = Number(g.market_cap_percentage.btc);
      if (g?.total_volume?.usd) totalVolume24hUsd = Number(g.total_volume.usd);
    } catch {
      // Optional global metrics; omit if unparseable
    }
  }
  const assets = (Array.isArray(rawList) ? rawList : []).map((c) => ({
    id: String(c.id),
    symbol: String(c.symbol || '').toUpperCase(),
    name: String(c.name || ''),
    image: String(c.image || ''),
    currentPrice: Number(c.current_price ?? 0),
    marketCap: Number(c.market_cap ?? 0),
    marketCapRank: Number(c.market_cap_rank ?? 0),
    totalVolume: Number(c.total_volume ?? 0),
    priceChangePercentage24h:
      typeof c.price_change_percentage_24h === 'number'
        ? c.price_change_percentage_24h
        : null,
    high24h: typeof c.high_24h === 'number' ? c.high_24h : null,
    low24h: typeof c.low_24h === 'number' ? c.low_24h : null,
    circulatingSupply:
      typeof c.circulating_supply === 'number' ? c.circulating_supply : null,
    sparkline7d: Array.isArray(c.sparkline_in_7d?.price)
      ? c.sparkline_in_7d.price.filter((_, idx) => idx % 4 === 0)
      : [],
  }));

  const payload = {
    currency: 'USD',
    provider: 'CoinGecko',
    attributionUrl: 'https://www.coingecko.com/',
    lastUpdated: new Date().toISOString(),
    cached: false,
    cacheTtlSeconds: Math.round(MARKET_TTL_MS / 1000),
    globalMarketCapUsd,
    btcDominancePct,
    totalVolume24hUsd,
    assets,
  };
  marketCache = { data: payload, expiresAt: now + MARKET_TTL_MS };
  return payload;
}

async function runGeminiStructured(promptText, screenshotBase64, screenshotMime) {
  if (!GEMINI_API_KEY) {
    return { aiUsed: false, extracted: null };
  }

  const parts = [{ text: promptText }];
  if (screenshotBase64 && screenshotMime) {
    parts.push({
      inlineData: { mimeType: screenshotMime, data: screenshotBase64 },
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
  return { aiUsed: true, extracted: JSON.parse(text) };
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;
  const clientIp = req.socket.remoteAddress || 'unknown';

  if (req.method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, { ok: true });
  }

  // PUBLIC: Cached market data via CoinGecko (server-side only, 60s CDN cache)
  if (req.method === 'GET' && pathname === '/api/markets') {
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=30');
    try {
      const data = await fetchLiveMarkets();
      return sendJson(res, 200, data);
    } catch (err) {
      if (marketCache.data) {
        return sendJson(res, 200, { ...marketCache.data, cached: true });
      }
      return sendJson(res, 503, {
        error:
          err instanceof Error
            ? err.message
            : 'Market data provider is temporarily unavailable.',
      });
    }
  }

  // PUBLIC: Newsletter subscribe (rate-limited + honeypot)
  if (req.method === 'POST' && pathname === '/api/newsletter/subscribe') {
    if (!checkRateLimit(clientIp)) {
      return sendJson(res, 429, { error: 'Too many requests. Please try again later.' });
    }
    try {
      const body = await readBody(req);
      if (body.website_hp) {
        return sendJson(res, 200, { subscribed: true });
      }
      const email = String(body.email || '').trim().toLowerCase();
      const format =
        body.format === 'Dropty Daily' || body.format === 'Dropty Weekly'
          ? body.format
          : 'Both';

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return sendJson(res, 400, { error: 'Please enter a valid email address.' });
      }

      const subscribers = readJsonFile(SUBSCRIBERS_FILE, []);
      const existingIdx = subscribers.findIndex((s) => s.email === email);
      if (existingIdx >= 0) {
        subscribers[existingIdx] = {
          ...subscribers[existingIdx],
          format,
          status: 'active',
          unsubscribedAt: undefined,
        };
      } else {
        subscribers.unshift({
          id: `sub-${Date.now()}`,
          email,
          format,
          subscribedAt: new Date().toISOString(),
          status: 'active',
        });
      }
      writeJsonFile(SUBSCRIBERS_FILE, subscribers);
      return sendJson(res, 200, {
        subscribed: true,
        email,
        format,
        emailProviderConfigured: Boolean(RESEND_API_KEY && NEWSLETTER_FROM_EMAIL),
      });
    } catch {
      return sendJson(res, 400, { error: 'Invalid subscription payload.' });
    }
  }

  // PUBLIC: Newsletter unsubscribe
  if (req.method === 'POST' && pathname === '/api/newsletter/unsubscribe') {
    try {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      if (!email) return sendJson(res, 400, { error: 'Email is required.' });
      const subscribers = readJsonFile(SUBSCRIBERS_FILE, []);
      const idx = subscribers.findIndex((s) => s.email === email);
      if (idx >= 0) {
        subscribers[idx] = {
          ...subscribers[idx],
          status: 'unsubscribed',
          unsubscribedAt: new Date().toISOString(),
        };
        writeJsonFile(SUBSCRIBERS_FILE, subscribers);
      }
      return sendJson(res, 200, { unsubscribed: true });
    } catch {
      return sendJson(res, 400, { error: 'Invalid unsubscribe payload.' });
    }
  }

  // ADMIN: Check session
  if (req.method === 'GET' && pathname === '/api/admin/session') {
    const session = verifySession(req);
    if (!session) return sendJson(res, 401, { authenticated: false });
    return sendJson(res, 200, { authenticated: true, email: session.email });
  }

  // ADMIN: Login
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

  // ADMIN: Logout
  if (req.method === 'POST' && pathname === '/api/admin/logout') {
    return sendJson(
      res,
      200,
      { ok: true },
      { 'Set-Cookie': `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0` }
    );
  }

  // Protect ALL /api/admin/* endpoints
  if (pathname.startsWith('/api/admin/')) {
    const session = verifySession(req);
    if (!session) {
      return sendJson(res, 401, { error: 'Unauthorized: valid administrator session required.' });
    }

    // Subscribers list
    if (req.method === 'GET' && pathname === '/api/admin/subscribers') {
      const subscribers = readJsonFile(SUBSCRIBERS_FILE, []);
      return sendJson(res, 200, {
        providerConfigured: Boolean(RESEND_API_KEY && NEWSLETTER_FROM_EMAIL),
        subscribers,
      });
    }

    // Send newsletter via Resend (never fakes delivery if unconfigured)
    if (req.method === 'POST' && pathname === '/api/admin/newsletter/send') {
      try {
        const body = await readBody(req);
        const subject = String(body.subject || '').trim();
        const html = String(body.html || '').trim();
        const format = String(body.format || 'Dropty Daily');
        if (!subject || !html) {
          return sendJson(res, 400, { error: 'Subject and HTML content are required.' });
        }
        if (!RESEND_API_KEY || !NEWSLETTER_FROM_EMAIL) {
          return sendJson(res, 503, {
            error:
              'Email provider not configured. Set RESEND_API_KEY and NEWSLETTER_FROM_EMAIL in .env to enable real delivery.',
            providerConfigured: false,
          });
        }
        const subscribers = readJsonFile(SUBSCRIBERS_FILE, []).filter(
          (s) => s.status === 'active' && (s.format === 'Both' || s.format === format)
        );
        if (subscribers.length === 0) {
          return sendJson(res, 400, { error: 'No active subscribers match this format.' });
        }
        const results = [];
        for (const sub of subscribers) {
          const resp = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${RESEND_API_KEY}`,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              from: NEWSLETTER_FROM_EMAIL,
              to: [sub.email],
              subject,
              html,
            }),
          });
          results.push({ email: sub.email, accepted: resp.ok, status: resp.status });
        }
        return sendJson(res, 200, {
          sentCount: results.filter((r) => r.accepted).length,
          totalAttempted: results.length,
          results,
        });
      } catch (err) {
        return sendJson(res, 500, {
          error: err instanceof Error ? err.message : 'Newsletter dispatch failed.',
        });
      }
    }

    // Unified AI Editorial Assistant & legacy /importer aliases
    if (
      req.method === 'GET' &&
      (pathname === '/api/admin/editorial/drafts' || pathname === '/api/admin/importer/imports')
    ) {
      return sendJson(res, 200, {
        aiConfigured: Boolean(GEMINI_API_KEY),
        imports: readJsonFile(IMPORTS_FILE, []),
      });
    }

    if (
      req.method === 'POST' &&
      (pathname === '/api/admin/editorial/analyze' || pathname === '/api/admin/importer/analyze')
    ) {
      try {
        const body = await readBody(req);
        const contentType = String(body.contentType || 'Airdrop Opportunity');
        const sourceUrl = String(body.sourceUrl || '').trim();
        const rawText = String(body.rawText || body.notes || '').trim();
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
            screenshotFilename = `editorial-${Date.now()}.${ext}`;
            fs.writeFileSync(
              path.join(UPLOADS_DIR, screenshotFilename),
              Buffer.from(screenshotBase64, 'base64')
            );
          }
        }

        const isAirdropKind =
          contentType === 'Airdrop Opportunity' ||
          contentType === 'Testnet' ||
          contentType === 'Points Campaign';

        const promptText = `${isAirdropKind ? AIRDROP_PROMPT : NEWS_PROMPT}\n\nRequested Content Type: ${contentType}\nSource URL: ${sourceUrl || 'None'}\nSubmitted Text / Notes:\n${rawText || 'None'}`;

        const aiResult = await runGeminiStructured(promptText, screenshotBase64, screenshotMime);
        const today = new Date().toISOString().slice(0, 10);
        const ext = aiResult.extracted || {};

        let record;
        if (isAirdropKind) {
          const name = ext.name || 'Untitled Draft Campaign';
          const slug =
            ext.slug ||
            name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '');
          record = {
            id: `ed-${Date.now()}`,
            kind: 'airdrop',
            contentType,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            sourceUrl,
            adminNotes: rawText,
            hasScreenshot: Boolean(screenshotFilename),
            screenshotFilename,
            processingStatus: aiResult.aiUsed ? 'analyzed' : 'needs_review',
            reviewStatus: ext.reviewStatus || (aiResult.aiUsed ? 'READY FOR REVIEW' : 'NEEDS INFORMATION'),
            statusMessage: aiResult.aiUsed
              ? 'AI extraction completed. Review and verify before publishing.'
              : 'GEMINI_API_KEY is not configured on the server. Structured draft created for manual editing.',
            draft: {
              id: `proj-${Date.now()}`,
              slug: slug || `draft-${Date.now()}`,
              name,
              logoUrl: '/favicon.svg',
              shortDescription:
                ext.shortDescription || 'Pending administrator review and verification.',
              fullDescription:
                ext.fullDescription || rawText || 'Draft imported for internal administrator review.',
              blockchain: ext.blockchain || 'Ethereum (L2)',
              category: ext.category || 'Potential Airdrops',
              status: ext.status || 'UNDER REVIEW',
              rewardConfirmation: ext.rewardConfirmation || 'Unconfirmed',
              tokenSymbol: ext.tokenSymbol || 'Not publicly confirmed',
              rewardInfo: ext.rewardInfo || 'Unconfirmed — pending verification.',
              requirements: Array.isArray(ext.requirements) && ext.requirements.length
                ? ext.requirements
                : ['Verify official project documentation'],
              possibleCosts: ext.possibleCosts || 'Not publicly confirmed',
              riskWarnings: Array.isArray(ext.riskWarnings) && ext.riskWarnings.length
                ? ext.riskWarnings
                : ['Verify official links before connecting any wallet.'],
              startDate: ext.startDate || 'Not publicly confirmed',
              endDate: ext.endDate || 'Not publicly confirmed',
              publishedAt: today,
              lastUpdated: today,
              lastVerified: today,
              popularityScore: 75,
              featured: false,
              sponsored: false,
              archived: false,
              isSampleData: false,
              steps: Array.isArray(ext.steps) && ext.steps.length
                ? ext.steps
                : [{ stepNumber: 1, title: 'Verify Official Sources', description: 'Confirm campaign details on official documentation.' }],
              officialLinks: {
                website: ext.officialLinks?.website || sourceUrl || 'https://www.dropty.xyz',
                twitter: ext.officialLinks?.twitter || '',
                discord: ext.officialLinks?.discord || '',
                docs: ext.officialLinks?.docs || '',
              },
            },
          };
        } else {
          const headline = ext.headline || 'Untitled Crypto News Draft';
          const slug =
            ext.slug ||
            headline
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '');
          record = {
            id: `ed-${Date.now()}`,
            kind: 'news',
            contentType,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            sourceUrl,
            adminNotes: rawText,
            hasScreenshot: Boolean(screenshotFilename),
            screenshotFilename,
            processingStatus: aiResult.aiUsed ? 'analyzed' : 'needs_review',
            reviewStatus: ext.reviewStatus || (aiResult.aiUsed ? 'READY FOR REVIEW' : 'NEEDS INFORMATION'),
            statusMessage: aiResult.aiUsed
              ? 'AI editorial draft generated. Review sources and facts before publishing.'
              : 'GEMINI_API_KEY is not configured on the server. Structured news draft created for manual editing.',
            newsDraft: {
              id: `news-${Date.now()}`,
              slug: slug || `news-${Date.now()}`,
              headline,
              alternativeHeadline: ext.alternativeHeadline || '',
              seoTitle: ext.seoTitle || headline,
              metaDescription: ext.metaDescription || ext.summary || 'Pending editorial summary.',
              summary: ext.summary || 'Pending editorial review.',
              body: Array.isArray(ext.body) && ext.body.length
                ? ext.body
                : [rawText || 'Draft body pending administrator review and fact-checking.'],
              category: ext.category || 'Industry News',
              tags: Array.isArray(ext.tags) ? ext.tags : ['Crypto'],
              author: 'Albert Gomez',
              publishedAt: today,
              updatedAt: today,
              featured: false,
              status: 'draft',
              confidence: ext.confidence || 'Developing',
              editorialNote: ext.verificationNotes || '',
              featuredImageUrl: '/og-image.svg',
              featuredImageAlt: ext.featuredImageAlt || headline,
              sources: Array.isArray(ext.sources) && ext.sources.length
                ? ext.sources
                : sourceUrl
                  ? [{ label: 'Submitted Source', url: sourceUrl }]
                  : [],
            },
          };
        }

        const imports = readJsonFile(IMPORTS_FILE, []);
        imports.unshift(record);
        writeJsonFile(IMPORTS_FILE, imports);
        return sendJson(res, 200, { record });
      } catch (err) {
        return sendJson(res, 500, {
          error: err instanceof Error ? err.message : 'Failed to analyze submission.',
        });
      }
    }

    // Update, publish, or delete draft
    if (
      pathname.startsWith('/api/admin/editorial/drafts/') ||
      pathname.startsWith('/api/admin/importer/imports/')
    ) {
      const rest = pathname
        .replace('/api/admin/editorial/drafts/', '')
        .replace('/api/admin/importer/imports/', '');
      const [id, action] = rest.split('/');
      const imports = readJsonFile(IMPORTS_FILE, []);
      const idx = imports.findIndex((item) => item.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Draft record not found.' });

      if (req.method === 'PUT' && !action) {
        try {
          const body = await readBody(req);
          imports[idx] = {
            ...imports[idx],
            updatedAt: new Date().toISOString(),
            processingStatus: body.processingStatus || 'draft',
            reviewStatus: body.reviewStatus || imports[idx].reviewStatus,
            draft: body.draft ? { ...imports[idx].draft, ...body.draft } : imports[idx].draft,
            newsDraft: body.newsDraft
              ? { ...imports[idx].newsDraft, ...body.newsDraft }
              : imports[idx].newsDraft,
          };
          writeJsonFile(IMPORTS_FILE, imports);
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
          reviewStatus: 'PUBLISHED',
        };
        writeJsonFile(IMPORTS_FILE, imports);
        return sendJson(res, 200, {
          record: imports[idx],
          publishedProject: imports[idx].draft || null,
          publishedArticle: imports[idx].newsDraft
            ? { ...imports[idx].newsDraft, status: 'published' }
            : null,
        });
      }

      if (req.method === 'DELETE' && !action) {
        const [removed] = imports.splice(idx, 1);
        if (removed?.screenshotFilename) {
          const filePath = path.join(UPLOADS_DIR, removed.screenshotFilename);
          if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }
        writeJsonFile(IMPORTS_FILE, imports);
        return sendJson(res, 200, { deleted: true });
      }
    }

    return sendJson(res, 404, { error: 'Admin endpoint not found.' });
  }

  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Dropty private admin & market API listening on http://localhost:${PORT}`);
});
