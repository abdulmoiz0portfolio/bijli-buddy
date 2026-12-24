// OmniVoice proxy: model runs on a GPU service, never in the browser.
// Set OMNIVOICE_URL (e.g. https://your-gpu-host) in Vercel env. No keys in code.
const hits = new Map();
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://abdulmoiz0portfolio.github.io');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const ip = (req.headers['x-forwarded-for'] || 'local').split(',')[0].trim();
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (list.length >= 10) return res.status(429).json({ error: 'Too many voice requests. Wait a minute.' });
  list.push(now); hits.set(ip, list);
  const text = req.body && typeof req.body.text === 'string' ? req.body.text.trim() : '';
  if (!text || text.length > 1200) return res.status(400).json({ error: 'Text must be 1-1200 characters.' });
  const base = process.env.OMNIVOICE_URL;
  if (!base) return res.status(503).json({ error: 'OmniVoice service is not configured yet.' });
  try {
    const r = await fetch(base.replace(/\/$/, '') + '/tts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language: 'ur' }),
      signal: AbortSignal.timeout(60000)
    });
    if (!r.ok) return res.status(502).json({ error: 'Voice service failed.' });
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', r.headers.get('content-type') || 'audio/wav');
    return res.status(200).send(buf);
  } catch (e) {
    console.error('tts proxy', e && e.message);
    return res.status(502).json({ error: 'Voice service unreachable.' });
  }
};
