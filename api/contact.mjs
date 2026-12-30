/**
 * Vercel Function: emails contact form messages through Resend.
 * Needs RESEND_API_KEY, CONTACT_TO and CONTACT_FROM. See "Contact form" in README.md.
 */
const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

/** @param {Request} request */
export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && !origin.endsWith(`://${request.headers.get('host')}`)) return reply(403, { error: 'forbidden' });

  let input;
  try { input = await request.json(); } catch { return reply(400, { error: 'invalid_json' }); }
  if (!input || typeof input !== 'object') return reply(400, { error: 'invalid_json' });

  // Bots fill in the hidden field. Accept quietly and send nothing.
  if (input.website) return reply(200, { ok: true });

  const values = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = typeof input[field] === 'string' ? input[field].trim() : '';
    if (!value || value.length > limit) return reply(422, { error: 'invalid_field', field });
    values[field] = value;
  }
  if (!EMAIL.test(values.email)) return reply(422, { error: 'invalid_field', field: 'email' });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return reply(503, { error: 'not_configured' });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: values.email,
        subject: `Portfolio: ${values.subject.replace(/\s+/g, ' ')}`,
        text: `${values.message}\n\n${values.name}\n${values.email}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`Resend responded with ${response.status}`);
  } catch (error) {
    console.error('Contact email failed:', error.message);
    return reply(502, { error: 'send_failed' });
  }
  return reply(200, { ok: true });
}
