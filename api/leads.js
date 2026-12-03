// Private list of "hire me" emails from the rocket game. Open /api/leads?key=YOUR_ADMIN_KEY
// (ADMIN_KEY is an environment variable you set in Vercel). Add &csv=1 to download a spreadsheet file.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Robots-Tag', 'noindex');
  const key = process.env.ADMIN_KEY, q = req.query || {};
  if (!key || String(q.key || '') !== key) return res.status(404).send('Not found');
  if (!URL_ || !TOKEN) return res.status(503).send('Database not connected');
  const r = await fetch(URL_ + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify([['HGETALL', 'leads'], ['GET', 'plays'], ['ZCARD', 'lb']]) });
  const [raw, plays, players] = (await r.json()).map(x => x.result);
  const rows = [];
  for (let i = 0; i < (raw || []).length; i += 2) { try { rows.push(JSON.parse(raw[i + 1])); } catch (_) {} }
  rows.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  if (q.csv) {
    const c = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
    res.setHeader('Content-Type', 'text/csv; charset=utf-8'); res.setHeader('Content-Disposition', 'attachment; filename="portfolio-leads.csv"');
    return res.status(200).send(['date,email,name,about,score', ...rows.map(x => [x.date, x.email, x.name, x.about, x.score].map(c).join(','))].join('\n'));
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Leads</title>
<style>body{font:14px system-ui,sans-serif;margin:32px;color:#111}table{border-collapse:collapse;width:100%}td,th{padding:8px 10px;border-bottom:1px solid #ddd;text-align:left}th{font-size:12px;color:#666}a.b{display:inline-block;margin:8px 0 18px;padding:8px 12px;background:#111;color:#fff;text-decoration:none}</style>
<h1>Portfolio game leads</h1><p>${rows.length} contacts &middot; ${Number(plays || 0)} games played &middot; ${Number(players || 0)} players on the leaderboard</p>
<a class="b" href="?key=${encodeURIComponent(key)}&csv=1">Download CSV</a>
<table><tr><th>Date</th><th>Email</th><th>Name</th><th>Company / role</th><th>Score</th></tr>
${rows.map(x => `<tr><td>${esc(String(x.date).slice(0, 16).replace('T', ' '))}</td><td><a href="mailto:${esc(x.email)}">${esc(x.email)}</a></td><td>${esc(x.name)}</td><td>${esc(x.about)}</td><td>${esc(x.score)}</td></tr>`).join('') || '<tr><td colspan="5">No contacts yet.</td></tr>'}</table>`);
};
