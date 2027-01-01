// Articles to try: headlines from the public RSS feeds of a few outlets. Only title, outlet and link are kept.
import { UA, plain } from './_search.js';
import { HEAVY, flat } from './hoax.js';
import { json } from './_guard.js';

const FEEDS = { el: [['www.in.gr', 'in.gr'], ['www.ertnews.gr', 'ΕΡΤ News'], ['www.naftemporiki.gr', 'Ναυτεμπορική']], en: [['globalvoices.org', 'Global Voices']] };
// An example on the home page should not be a war report, a death or a crime.
const DARK = /ζωδι|ζωδια|εορτολογ|ποιοι γιορταζουν|φωτια|εφιαλτ|μεταναστ|κρατουμεν|συντριβ|\(pic|πολεμ|βομβαρδ|τραγωδ|εκρηξ|επιθεσ|τραυματ|πυρκαγ|φονο|συλληψ|ναρκωτικ|παιδι|ανηλικ|στρατιωτ|ουκραν|ιραν|\bwar\b|attack|abuse|violence|survivor|refuge|massacre|genocid|arrest|child/;
export function items(xml, host, by) {
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)].map(([, x]) => {
    const get = t => plain((new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`).exec(x)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '')).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)));
    const at = Date.parse(get('pubDate')) || 0;
    return { title: get('title'), url: get('link').replace(/[?&]utm_[^#]*/, ''), by, at };
  }).filter(p => p.url.startsWith(`https://${host}/`) && p.title.length > 30 && p.title.length < 130 && !HEAVY.test(flat(p.title)) && !DARK.test(flat(p.title)));
}
async function feed([host, by]) {
  const r = await fetch(`https://${host}/feed/`, { headers: { 'User-Agent': UA, Accept: 'application/rss+xml' }, signal: AbortSignal.timeout(7000) });
  if (!r.ok) throw new Error(by + ' ' + r.status);
  return items((await r.text()).slice(0, 2e6), host, by).filter(p => !p.at || Date.now() - p.at < 4 * 864e5).slice(0, 30);
}
export default async function handler(req, res) {
  if (req.method !== 'GET') { res.statusCode = 405; return json(res, { code: 'method' }); }
  const lang = new URL(req.url, 'http://x').searchParams.get('lang') === 'en' ? 'en' : 'el';
  const list = (await Promise.allSettled(FEEDS[lang].map(feed))).flatMap(x => x.status === 'fulfilled' ? x.value : (console.error('news', String(x.reason).slice(0, 80)), []));
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${list.length ? 600 : 60}, stale-while-revalidate=1200`);
  json(res, { list });
}
