// Leaderboard + play counter for the rocket game, stored in Upstash Redis (Vercel Storage).
// GET  /api/score                      -> { top:[{n,s,k,e,d}], plays, players }
// POST /api/score {type:'play'}        -> counts one launch
// POST /api/score {type:'score', name, score, ship, endless, dur} -> saves a personal best, returns { rank, best }
// POST /api/score {type:'lead', email, name, about, score} -> private 'hire me' contact, read at /api/leads?key=ADMIN_KEY
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const SHIPS = ['classic', 'wizard', 'mecha', 'dutch', 'witch', 'takeshi'];
const BAD = ['fuck', 'shit', 'bitch', 'cunt', 'dick', 'nigg', 'fag', 'porn', 'sex', 'rape', 'nazi', 'kutt', 'kanjar', 'harami', 'chut', 'lund', 'gandu', 'bhenchod', 'madarchod', 'behnchod'];

async function redis(cmds) {
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => x.result);
}
const ipOf = req => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'x').split(',')[0].trim();
const today = () => new Date().toISOString().slice(0, 10);

async function top() {
  const [z, meta, plays, players] = await redis([['ZREVRANGE', 'lb', '0', '9', 'WITHSCORES'], ['HGETALL', 'lb:meta'], ['GET', 'plays'], ['ZCARD', 'lb']]);
  const m = {}; for (let i = 0; i < (meta || []).length; i += 2) { try { m[meta[i]] = JSON.parse(meta[i + 1]); } catch (_) {} }
  const list = [];
  for (let i = 0; i < (z || []).length; i += 2) { const k = z[i], v = m[k] || {}; list.push({ n: v.n || k, s: Number(z[i + 1]), k: v.k || 'classic', e: !!v.e, d: v.d || '' }); }
  return { top: list, plays: Number(plays || 0), players: Number(players || 0) };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOKEN) return res.status(503).json({ error: 'leaderboard not set up' });
  try {
    if (req.method === 'GET') return res.status(200).json(await top());
    if (req.method !== 'POST') return res.status(405).end();
    let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (_) { b = {}; } } b = b || {};
    const ip = ipOf(req);
    if (b.type === 'play') {
      const [ok] = await redis([['SET', 'rl:p:' + ip, '1', 'NX', 'EX', '4']]);
      if (ok) await redis([['INCR', 'plays'], ['INCR', 'plays:' + today()]]);
      return res.status(200).json({ ok: true });
    }
    if (b.type === 'score') {
      const name = String(b.name || '').replace(/\s+/g, ' ').trim();
      const score = Math.floor(Number(b.score)), dur = Number(b.dur);
      if (!/^[A-Za-z0-9 ._-]{2,12}$/.test(name)) return res.status(400).json({ error: 'Name: 2-12 letters or numbers' });
      const flat = name.toLowerCase().replace(/[^a-z]/g, '');
      if (BAD.some(w => flat.includes(w))) return res.status(400).json({ error: 'Pick another name' });
      if (!Number.isFinite(score) || score <= 0 || score % 10 !== 0 || score > 200000) return res.status(400).json({ error: 'Bad score' });
      if (!Number.isFinite(dur) || dur < 3 || dur > 7200 || score > dur * 150 + 800) return res.status(400).json({ error: 'Bad score' });
      const [ok] = await redis([['SET', 'rl:s:' + ip, '1', 'NX', 'EX', '8']]);
      if (!ok) return res.status(429).json({ error: 'Wait a few seconds' });
      const key = name.toLowerCase();
      const [prev] = await redis([['ZSCORE', 'lb', key]]);
      const best = prev == null || score > Number(prev);
      if (best) await redis([['ZADD', 'lb', String(score), key], ['HSET', 'lb:meta', key, JSON.stringify({ n: name, k: SHIPS.includes(b.ship) ? b.ship : 'classic', e: !!b.endless, d: today() })]]);
      const [rank] = await redis([['ZREVRANK', 'lb', key]]);
      return res.status(200).json({ rank: rank == null ? null : rank + 1, best, ...(await top()) });
    }
    if (b.type === 'lead') {
      const email = String(b.email || '').trim().toLowerCase().slice(0, 120);
      if (!/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/.test(email)) return res.status(400).json({ error: 'Check your email' });
      const clean = v => String(v || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
      const [ok] = await redis([['SET', 'rl:l:' + ip, '1', 'NX', 'EX', '20']]);
      if (!ok) return res.status(429).json({ error: 'Wait a few seconds' });
      const lead = { email, name: clean(b.name).slice(0, 12), about: clean(b.about), score: Math.floor(Number(b.score)) || 0, date: new Date().toISOString() };
      await redis([['HSET', 'leads', email, JSON.stringify(lead)]]);
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ error: 'Unknown request' });
  } catch (e) { return res.status(500).json({ error: 'Leaderboard unavailable' }); }
};
