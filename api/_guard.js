// Best-effort protection: same-site calls only, and a limit per visitor.
// The counter lives in one server instance's memory, so it slows abuse but is not a hard cap.
const hits = new Map();
export function guard(req, res, limit) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (status, code) => { res.statusCode = status; json(res, { code }); return false; };
  if (req.method !== 'POST') return fail(405, 'method');
  let from = ''; try { from = new URL(req.headers.origin || '').host; } catch {}
  if (from !== (req.headers['x-forwarded-host'] || req.headers.host)) return fail(403, 'origin');
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  const key = req.url.split('?')[0] + ip, now = Date.now();
  const list = (hits.get(key) || []).filter(t => now - t < 3600e3);
  if (list.length >= limit) return fail(429, 'visitor_limit');
  list.push(now); hits.set(key, list);
  for (const [k, l] of hits) if (now - l[l.length - 1] > 3600e3) hits.delete(k); // an address is forgotten after an hour
  if (hits.size > 5000) hits.clear();
  return true;
}
export function json(res, data) { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(data)); }
