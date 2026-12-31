// Reads the public page behind a link: title, author, date and main text.
import http from 'node:http';
import https from 'node:https';
import zlib from 'node:zlib';
import dns from 'node:dns';
import net from 'node:net';
import { guard, json } from './_guard.js';

const block = new net.BlockList();
for (const [a, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3]]) block.addSubnet(a, n, 'ipv4');
// IPv6: only ordinary global addresses (2000::/3), minus the ranges that can wrap an IPv4 address
const global6 = new net.BlockList(); global6.addSubnet('2000::', 3, 'ipv6');
for (const [a, n] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16]]) block.addSubnet(a, n, 'ipv6');
export const isPublic = ip => net.isIPv4(ip) ? !block.check(ip, 'ipv4') : net.isIPv6(ip) && global6.check(ip, 'ipv6') && !block.check(ip, 'ipv6');

// The address is checked at the moment of connecting, so a name cannot switch to a private address later.
const lookup = (host, opts, cb) => dns.lookup(host, { ...opts, all: true }, (e, list) => {
  if (e) return cb(e);
  const ok = list.filter(x => isPublic(x.address));
  if (!ok.length) return cb(new Error('private address'));
  opts.all ? cb(null, ok) : cb(null, ok[0].address, ok[0].family);
});

export function get(href, deadline, hops = 0) {
  return new Promise((resolve, reject) => {
    const u = new URL(href), name = u.hostname.replace(/^\[|\]$/g, '');
    if (!/^https?:$/.test(u.protocol) || u.username || u.password || (u.port && !['80', '443'].includes(u.port)) || (net.isIP(name) && !isPublic(name))) return reject(new Error('blocked'));
    const left = deadline - Date.now(); if (left <= 0) return reject(new Error('timeout'));
    const req = (u.protocol === 'https:' ? https : http).get(u, { lookup, headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ProofmarkBot/1.0)', Accept: 'text/html,application/json', 'Accept-Language': 'el,en;q=0.8', 'Accept-Encoding': 'gzip, br' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.destroy(); if (hops >= 4) return reject(new Error('redirects'));
        let next; try { next = new URL(res.headers.location, u).href; } catch (e) { return reject(e); }
        return get(next, deadline, hops + 1).then(resolve, reject);
      }
      if (res.statusCode !== 200 || !/html|json/.test(res.headers['content-type'] || '')) { res.destroy(); return reject(new Error('status ' + res.statusCode)); }
      const enc = res.headers['content-encoding'], out = enc === 'gzip' ? res.pipe(zlib.createGunzip()) : enc === 'br' ? res.pipe(zlib.createBrotliDecompress()) : res;
      const parts = []; let size = 0, done = false;
      const end = () => {
        if (done) return; done = true; clearTimeout(timer);
        const buf = Buffer.concat(parts), cs = (/charset=["']?([\w-]+)/i.exec(res.headers['content-type'] || '') || /<meta[^>]+charset=["']?([\w-]+)/i.exec(buf.subarray(0, 3000).toString('latin1')) || [])[1] || 'utf-8';
        let body; try { body = new TextDecoder(cs).decode(buf); } catch { body = buf.toString('utf8'); }
        resolve({ url: u.href, body }); res.destroy();
      };
      out.on('data', d => { if (done) return; parts.push(d); size += d.length; if (size > 1_500_000) end(); }).on('end', end).on('error', e => { if (!done) reject(e); });
      res.on('error', e => { if (!done) reject(e); });
    });
    const timer = setTimeout(() => req.destroy(new Error('timeout')), left);
    req.on('error', e => { clearTimeout(timer); reject(e); });
  });
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', laquo: '«', raquo: '»', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', hellip: '…' };
const decode = s => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => { if (e[0] !== '#') return ENT[e.toLowerCase()] ?? m; const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1); return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ''; });
const clean = s => decode(String(s ?? '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
const EMPTY = /^(facebook|instagram|tiktok|x|youtube|threads|log ?in.*|sign (in|up).*|σύνδεση.*|just a moment.*|attention required.*|access denied.*|.*make your day|.*captcha.*|robot check|error.*|404.*|403.*|not found|before you continue.*|πριν (συνεχίσετε|μεταβείτε).*)$/i;
export function extract(html) {
  const meta = {}; for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) { const k = /(?:property|name|itemprop)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase(), v = /content\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag); if (k && v && !(k in meta)) meta[k] = clean(v[1] ?? v[2]); }
  const body = html.replace(/<(script|style|noscript|svg|nav|footer|aside|form)\b[\s\S]*?<\/\1\s*>/gi, ' '), art = /<article\b[\s\S]*<\/article>/i.exec(body)?.[0] || body;
  const text = [...art.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m => clean(m[1])).filter(t => t.length > 40).join('\n').slice(0, 6000);
  const title = (meta['og:title'] || meta['twitter:title'] || clean(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1])).slice(0, 300);
  if (!title || EMPTY.test(title)) return { ok: false };
  return { ok: true, title, text: text || (meta['og:description'] || meta.description || '').slice(0, 1500), author: (meta.author || meta['article:author'] || '').replace(/^https?:.*/, '').slice(0, 120), date: (meta['article:published_time'] || meta.datepublished || '').slice(0, 10), site: (meta['og:site_name'] || '').slice(0, 80) };
}
const EMBED = [[/(^|\.)(youtube\.com|youtu\.be)$/, 'https://www.youtube.com/oembed?format=json&url='], [/(^|\.)tiktok\.com$/, 'https://www.tiktok.com/oembed?url='], [/(^|\.)(x|twitter)\.com$/, 'https://publish.twitter.com/oembed?omit_script=1&url=']];
export async function read(href) {
  const u = new URL(href), end = Date.now() + 2800, em = EMBED.find(([re]) => re.test(u.hostname));
  if (em) try {
    const d = JSON.parse((await get(em[1] + encodeURIComponent(href), end)).body), t = clean(d.title || d.html);
    if (t) return { ok: true, title: t.slice(0, 200), text: t.slice(0, 3000), author: clean(d.author_name).slice(0, 120), date: '', site: clean(d.provider_name) };
  } catch {}
  const p = await get(href, end); return { ...extract(p.body), url: p.url };
}
export default async function handler(req, res) {
  if (!guard(req, res, 60)) return;
  try { json(res, await read(String(req.body?.url || '').slice(0, 2000))); } catch { json(res, { ok: false }); }
}
