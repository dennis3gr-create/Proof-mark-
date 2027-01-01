// Local preview: npm run dev, then http://localhost:3000
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import ask from '../api/ask.js';
import page from '../api/page.js';
import hoax from '../api/hoax.js';
import news from '../api/news.js';
import photo from '../api/photo.js';
const TYPE = { css: 'text/css', woff2: 'font/woff2', txt: 'text/plain', html: 'text/html; charset=utf-8', js: 'text/javascript', png: 'image/png', mp4: 'video/mp4', jpg: 'image/jpeg', webmanifest: 'application/manifest+json' };
http.createServer(async (req, res) => {
  const path = req.url.split('?')[0]; if (path === '/api/hoax') return hoax(req, res); if (path === '/api/news') return news(req, res); if (path === '/api/photo') return photo(req, res);
  const api = { '/api/ask': ask, '/api/page': page }[path];
  if (api) { let s = ''; for await (const d of req) { s += d; if (s.length > 5e6) return res.destroy(); } try { req.body = JSON.parse(s || '{}'); } catch { req.body = {}; } return api(req, res); }
  const name = path === '/' ? 'index.html' : path.slice(1); if (!/^(fonts\/)?[\w-]+\.\w+$/.test(name)) { res.statusCode = 404; return res.end(); }
  try { const f = await readFile(new URL('../public/' + name, import.meta.url)); res.setHeader('Content-Type', TYPE[name.split('.').pop()] || 'application/octet-stream'); res.end(f); } catch { res.statusCode = 404; res.end(); }
}).listen(process.env.PORT || 3000, () => console.log('http://localhost:' + (process.env.PORT || 3000)));
