const contactRateMap = new Map();

function isRateLimited(ip, maxReq = 4, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const entry = contactRateMap.get(ip) || { count: 0, resetAt: now + windowMs };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }
  entry.count += 1;
  contactRateMap.set(ip, entry);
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
    return res.status(200).json({ received: true });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const subject = String(body.subject || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }

  const resendKey = process.env.RESEND_API_KEY || '';
  const fromEmail = process.env.NEWSLETTER_FROM_EMAIL || '';
  const toEmail = process.env.CONTACT_EMAIL || 'alberttgomez@outlook.com';

  if (resendKey && fromEmail) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Dropty Contact] ${subject || 'Reader Inquiry'}`,
          text: `From: ${name} <${email}>\n\n${message}`,
        }),
        signal: AbortSignal.timeout(4000),
      });
    } catch {
      // Keep graceful response
    }
  }

  return res.status(200).json({ received: true });
}
