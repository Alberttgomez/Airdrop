const rateMap = new Map();

function isRateLimited(ip, maxReq = 6, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = rateMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  rateMap.set(ip, entry);
  return entry.count > maxReq;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const clientIp =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (body.website_hp) {
    return res.status(200).json({ subscribed: true });
  }

  const email = String(body.email || '').trim().toLowerCase();
  const format =
    body.format === 'Dropty Daily' || body.format === 'Dropty Weekly' ? body.format : 'Both';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const resendKey = process.env.RESEND_API_KEY || '';
  const audienceId = process.env.RESEND_AUDIENCE_ID || '';
  if (resendKey && audienceId) {
    try {
      await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, unsubscribed: false }),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Non-fatal: still return clean validation confirmation
    }
  }

  return res.status(200).json({
    subscribed: true,
    email,
    format,
    emailProviderConfigured: Boolean(resendKey && audienceId),
  });
}
