// Serves the credited Wikimedia Commons photos of public/photos.js from our own address: each is fetched once and then kept at the edge for a month.
import PHOTOS from './_photos.js';
import { UA } from './_search.js';

export default async function handler(req, res) {
  const f = new URL(req.url, 'http://x').searchParams.get('f') || '';
  if (!PHOTOS.has(f)) { res.statusCode = 404; return res.end(); }
  try {
    let r; for (let i = 0; i < 3; i++) { r = await fetch(`https://thumb.wikimedia.org/wikipedia/commons/thumb/${f}/960px-${f.split('/').pop()}`, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(9000) }); if (r.status !== 429) break; await new Promise(k => setTimeout(k, Math.min(5000, 1000 * (+r.headers.get('retry-after') || 1 + i * 2)))); }
    const type = r.headers.get('content-type') || ''; if (!r.ok || !type.startsWith('image/')) throw new Error(String(r.status));
    const b = Buffer.from(await r.arrayBuffer());
    res.setHeader('Content-Type', type); res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=2592000'); res.end(b);
  } catch (e) { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Why', String(e.message).replace(/[^\w ]/g, '').slice(0, 60)); res.end(); }
}
