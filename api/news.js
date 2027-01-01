// Articles to try, chosen because there is something in them to check: science, technology, health, secrets, studies. Headlines from the public RSS feeds of a few outlets. Only title, outlet and link are kept.
import { UA, plain } from './_search.js';
import { HEAVY, flat } from './hoax.js';
import { json } from './_guard.js';

const FEEDS = { el: [['www.in.gr', 'in.gr'], ['www.in.gr', 'in.gr', 'in-science/'], ['www.ertnews.gr', 'ΕΡΤ News'], ['www.naftemporiki.gr', 'Ναυτεμπορική'], ['www.naftemporiki.gr', 'Ναυτεμπορική', 'techscience/']], en: [['globalvoices.org', 'Global Voices'], ['www.nasa.gov', 'NASA', 'news-release/']] };
// An example on the home page should not be a war report, a death or a crime.
const DARK = /ζωδι|ζωδια|εορτολογ|ποιοι γιορταζουν|φωτια|εφιαλτ|μεταναστ|κρατουμεν|συντριβ|\(pic|πολεμ|βομβαρδ|τραγωδ|εκρηξ|επιθεσ|τραυματ|πυρκαγ|φονο|συλληψ|ναρκωτικ|παιδι|ανηλικ|στρατιωτ|ουκραν|ιραν|\bwar\b|attack|abuse|violence|survivor|refuge|massacre|genocid|arrest|child/;
// Sport, gossip, weather, local news and market reports give nothing to check
const DULL = /\/(sports?|athlitismos|life|go-fun|culture|perifereiakoi-stathmoi|politics|apopsi|markets)\//, FLAT = /(^|[^α-ω])(δισ|εκατ\.|εκατομμ|μετοχ|χρηματοδοτ|αγορεσ|καιροσ|ευχ|πεθανε|προγνωση)|ti prepei|τι περιμενουμε|administrator|media (briefing|invited)|coverage|awards?\b|contract/;
const SCI = /\/(techscience|in-science)\/|^https:\/\/www\.nasa\.gov\//, KEEP = /μελετη|ερευνητ|επιστημον|ανακαλυ|εντοπιστηκ|τεχνητ.{1,3} νοημοσ|(^|[^a-z])(ai|cia|fbi|nsa|ufo|nasa|deepfake)([^a-z]|$)|διαστημ|σεληνη|πλανητ|εξωγηιν|αρχαιολογ|εμβολι|κορονοι|γριπη|κλιματικ|θρυλ|(^|[^α-ω])μυθ|μυστικ|μυστηρι|υποκλοπ|ψευτικ|παραπληροφορ|συνωμοσ|αποκαλυ|απορρητ|κατασκοπ|χακερ|κυβερνοεπ|πυρηνικ|ρεκορ|stud(y|ies)|research|scien|discover|secret|disinfo|misinfo|propagand|surveil|climate|censor|deepfake|digital|hoax|fake|myth/;
export const worth = p => { const t = flat(p.title); return !DULL.test(p.url) && !FLAT.test(t) && (SCI.test(p.url) || KEEP.test(t)); };
export function items(xml, host, by) {
  return [...xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/g)].map(([, x]) => {
    const get = t => plain((new RegExp(`<${t}\\b[^>]*>([\\s\\S]*?)</${t}>`).exec(x)?.[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '')).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16)));
    const at = Date.parse(get('pubDate')) || 0;
    return { title: get('title'), url: get('link').replace(/[?&]utm_[^#]*/, ''), by, at };
  }).filter(p => p.url.startsWith(`https://${host}/`) && p.title.length > 30 && p.title.length < 130 && !HEAVY.test(flat(p.title)) && !DARK.test(flat(p.title)));
}
async function feed([host, by, path = '']) {
  const r = await fetch(`https://${host}/${path}feed/`, { headers: { 'User-Agent': UA, Accept: 'application/rss+xml' }, signal: AbortSignal.timeout(7000) });
  if (!r.ok) throw new Error(by + ' ' + r.status);
  return items((await r.text()).slice(0, 2e6), host, by).filter(p => !p.at || Date.now() - p.at < 7 * 864e5).slice(0, 40);
}
export default async function handler(req, res) {
  if (req.method !== 'GET') { res.statusCode = 405; return json(res, { code: 'method' }); }
  const lang = new URL(req.url, 'http://x').searchParams.get('lang') === 'en' ? 'en' : 'el';
  const all = (await Promise.allSettled(FEEDS[lang].map(feed))).flatMap(x => x.status === 'fulfilled' ? x.value : (console.error('news', String(x.reason).slice(0, 80)), []));
  const seen = new Set(), one = all.filter(p => !seen.has(p.url) && seen.add(p.url)), good = one.filter(worth);
  // On a quiet day the rest fills in, still without sport and gossip
  const list = good.length >= 6 ? good : [...good, ...one.filter(p => !good.includes(p) && !DULL.test(p.url))].slice(0, 12);
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${list.length ? 600 : 60}, stale-while-revalidate=1200`);
  json(res, { list });
}
