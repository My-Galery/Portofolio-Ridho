// Vercel Serverless Function: POST /api/contact -> Resend.
const hits = new Map(); // pembatas per instance server (perlindungan dasar, bukan global)
const WINDOW = 10 * 60 * 1000;
const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const clean = (value) => (typeof value === 'string' ? value.trim() : '');
const oneLine = (value) => clean(value).replace(/[\r\n]+/g, ' ');

function limited(ip) {
  const now = Date.now();
  for (const [key, times] of hits) if (now - times.at(-1) > WINDOW) hits.delete(key);
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW);
  if (recent.length >= 5) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export default async function handler(req, res) {
  const reply = (status, error) => res.status(status).json(error ? { ok: false, error } : { ok: true });
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return reply(405, 'method_not_allowed');
  }
  try {
    const { origin, host } = req.headers;
    if (origin && new URL(origin).host !== host) return reply(403, 'forbidden_origin');
    if (!String(req.headers['content-type']).startsWith('application/json')) return reply(415, 'invalid_type');
    if (Number(req.headers['content-length']) > 16000) return reply(413, 'too_large');

    let body;
    try {
      body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    } catch {
      return reply(400, 'invalid_json');
    }
    if (!body || typeof body !== 'object') return reply(400, 'invalid_json');
    if (clean(body.website)) return reply(200); // honeypot: bot diabaikan tanpa mengirim

    const name = oneLine(body.name);
    const email = clean(body.email);
    const subject = oneLine(body.subject);
    const message = clean(body.message);
    if (!name || name.length > 100 || !EMAIL.test(email) || email.length > 254
      || subject.length > 150 || !message || message.length > 5000) return reply(400, 'invalid_fields');

    const ip = String(req.headers['x-forwarded-for'] ?? 'unknown').split(',')[0].trim();
    if (limited(ip)) return reply(429, 'rate_limited');

    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
      console.error('Contact: environment variables belum lengkap.');
      return reply(503, 'not_configured');
    }

    // Teks biasa, sehingga input pengunjung tidak pernah dirender sebagai HTML.
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Portfolio Contact — ${subject || 'New Message'}`,
        text: `Nama: ${name}\nEmail: ${email}\nSubject: ${subject || '-'}\nDiterima: ${new Date().toISOString()}\n\n${message}`,
      }),
    });
    if (!response.ok) {
      const resendError = await response.text();

      console.error('Contact: Resend menolak pengiriman:', {
        status: response.status,
        error: resendError,
      });

      return reply(502, 'send_failed');
    }
    return reply(200);
  } catch (error) {
    console.error('Contact:', error.name);
    return reply(500, 'server_error');
  }
}
