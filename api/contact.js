const recipient = 'kanew.gdg@gmail.com';
const limits = { name: 100, email: 254, subject: 160, message: 5000 };

module.exports = async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ sent: false });
  }
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) {
    return res.status(415).json({ sent: false });
  }

  const fields = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = req.body?.[key];
    if (typeof value !== 'string' || !value.trim() || value.length > max) {
      return res.status(400).json({ sent: false });
    }
    fields[key] = value.trim();
  }
  const { name, email, subject, message } = fields;
  if (req.body.website || /[\r\n]/.test(name + subject) || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email)) {
    return res.status(400).json({ sent: false });
  }

  const { RESEND_API_KEY } = process.env;
  const sender = process.env.CONTACT_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  if (!RESEND_API_KEY) {
    return res.status(503).json({ sent: false });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok && (await response.json()).id) {
      return res.status(200).json({ sent: true });
    }
    console.error('Contact provider rejected request', response.status);
  } catch {
    console.error('Contact provider response unavailable');
  }
  return res.status(502).json({ sent: false });
};
