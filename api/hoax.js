// The hot hoax of the day: a recent debunk from Greece Fact Check, the same for everyone until midnight in Athens.
// Only the headline, the outlet and the link are shown. The reader opens the fact-checker's own page.
import { api, plain } from './_search.js';
import { json } from './_guard.js';

const SITES = [['www.factchecker.gr', 'Greece Fact Check']];
const SPARE = {
  el: [{ title: 'Τα καρότα δεν σε κάνουν να βλέπεις στο σκοτάδι: ήταν προπαγάνδα του Β΄ Παγκοσμίου Πολέμου', url: 'https://www.smithsonianmag.com/history/carrots-cant-help-you-see-in-the-dark-heres-how-world-war-ii-propaganda-campaign-popularized-the-myth-28812484/', by: 'Smithsonian Magazine', date: '' }, { title: 'Ο κεραυνός χτυπά συχνά δύο φορές στο ίδιο σημείο', url: 'https://www.weather.gov/safety/lightning-myths', by: 'National Weather Service', date: '' }],
  en: [{ title: 'Carrots do not help you see in the dark: it was World War II propaganda', url: 'https://www.smithsonianmag.com/history/carrots-cant-help-you-see-in-the-dark-heres-how-world-war-ii-propaganda-campaign-popularized-the-myth-28812484/', by: 'Smithsonian Magazine', date: '' }, { title: 'Lightning often strikes the same place twice', url: 'https://www.weather.gov/safety/lightning-myths', by: 'National Weather Service', date: '' }]
};
export const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ');
// The headline itself must say that the claim does not hold. Questions, explainers and reports stay out.
const NO = { el: /(^|[^α-ω])(δεν|οχι|ουτε|ψευδ|ψευτικ|ανυποστατ|ανυπαρκτ|ατεκμηριωτ|κατασκευασμεν|παραπλανητικ|παραποιημεν|αβασιμ|hoax|προιον αι|ai (η|το|τα|οι) |παρουσιαζεται ωσ)/, en: /\b(no|not|never|false|falsely|fake|fabricated|misleading|supposedly|unsupported|hoax|ai-generated)\b/ };
// A light home page item is no place for deaths, assaults or children.
export const HEAVY = /σκοτω|(^|[^α-ω])νεκρ|θανατ|δολοφον|βιασ|κακοποι|αυτοκτον|παιδοφιλ|παιδεραστ|χρονοσ |epstein|επσταιν|ναζι|εβραι|ισραηλιτ|δυστυχημα|γαζα|gaza|crash|funeral|cocaine|κοκαιν|βασανισ|αυτισμ|death|dead|kill|murder|rape|suicide|nazi|jew|year-old|tortur/;
export const fits = (title, lang) => { const f = flat(title); return title.length > 25 && title.length < 170 && !/[;?;]\s*$/.test(title) && NO[lang].test(f) && !HEAVY.test(f) && (lang === 'el') === /[α-ω]{4}/.test(f); };
export const day = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Athens' }).format(d);
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ h >>> 13) >>> 0; };
export function pick(list, date) {
  const n = list.length, at = d => hash('hoax' + d) % n, before = day(new Date(Date.parse(date + 'T12:00:00Z') - 864e5));
  return n > 1 && at(date) === at(before) ? (at(date) + 1) % n : at(date);
}
export async function pool(lang, date) {
  // Only posts from before today, so that the choice stays the same all day.
  const got = await Promise.allSettled(SITES.map(([h, by]) => api(`https://${h}/wp-json/wp/v2/posts?per_page=100${lang === 'en' ? '&search=that' : ''}&before=${date}T00:00:00&_fields=title,link,date`, 12000).then(d => d.map(p => ({ title: plain(p.title?.rendered), url: String(p.link || ''), by, date: String(p.date || '').slice(0, 10) })).filter(p => p.url.startsWith(`https://${h}/`) && fits(p.title, lang)))));
  const old = day(new Date(Date.parse(date + 'T12:00:00Z') - (lang === 'en' ? 730 : 270) * 864e5));
  pool.log = got.map((x, i) => SITES[i][0] + ': ' + (x.status === 'fulfilled' ? x.value.length : String(x.reason?.message || x.reason).slice(0, 80)));
  return got.flatMap(x => x.status === 'fulfilled' ? x.value : []).filter(p => p.date >= old).sort((a, b) => a.url < b.url ? -1 : 1);
}
export default async function handler(req, res) {
  if (req.method !== 'GET') { res.statusCode = 405; return json(res, { code: 'method' }); }
  const lang = new URL(req.url, 'http://x').searchParams.get('lang') === 'en' ? 'en' : 'el', date = day();
  let list = []; try { list = await pool(lang, date); } catch {}
  const live = list.length > 2; if (!live) list = [...list, ...SPARE[lang]];
  const i = pick(list, date), rest = list.filter((_, k) => k !== i);
  // Kept at the edge, but never past midnight in Athens.
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Athens', hour: '2-digit', minute: '2-digit' }).format(new Date()).split(':').map(Number);
  res.setHeader('Cache-Control', `public, max-age=0, s-maxage=${live ? Math.max(30, Math.min(3600, (1439 - h * 60 - m) * 60)) : 120}`);
  json(res, { from: pool.log, date, today: list[i], more: rest.sort((a, b) => hash(a.url + date) - hash(b.url + date)).slice(0, 40) });
}
