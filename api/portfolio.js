const { FULL_CONTEXT } = require('../src/data/portfolio');

module.exports = async function portfolio(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const query = req.body?.query;
  if (typeof query !== 'string' || !query.trim() || query.length > 500) {
    return res.status(400).json({ answer: null });
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.json({ answer: null });

  try {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        signal: AbortSignal.timeout(9500),
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: query }] }],
          systemInstruction: { parts: [{
            text: 'Answer only questions about Kanishkar R using these portfolio facts. Keep answers under 60 words. Say when information is missing.\n' + FULL_CONTEXT,
          }] },
          generationConfig: { maxOutputTokens: 1024, temperature: 0.2 },
        }),
      }
    );
    if (!response.ok) return res.json({ answer: null });
    const result = await response.json();
    const parts = result.candidates?.[0]?.content?.parts || [];
    const answer = parts.filter(part => !part.thought).map(part => part.text).join('').trim();
    return res.json({ answer: answer || null });
  } catch {
    return res.json({ answer: null });
  }
};
