// Free search in open sources, for keys without Google Search: Wikipedia and the pages it cites,
// fact-checkers and news sites with an open search, Europe PMC (scientific papers) and GDELT (news). No extra key is needed.
import { get, extract } from './page.js';

export const UA = 'Proofmark/2.1 (https://proof-mark.vercel.app; university project)';
const flat = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ');
const hostOf = u => { try { return new URL(u).hostname.replace(/^(www|m|amp)\./, ''); } catch { return ''; } };
export const plain = s => String(s ?? '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (m, n) => +n < 0x110000 ? String.fromCodePoint(+n) : ' ').replace(/&(nbsp|amp|quot|hellip);/g, (m, e) => ({ nbsp: ' ', amp: '&', quot: '"', hellip: '…' })[e]).replace(/\s+/g, ' ').trim();
const STOP = new Set(['the', 'and', 'for', 'not', 'has', 'have', 'are', 'was', 'can', 'you', 'its', 'never', 'δεν', 'ποτε', 'εχει', 'about', 'their', 'there', 'which', 'where', 'myth', 'claim', 'fact', 'check', 'with', 'from', 'that', 'this', 'into', 'μυθοσ', 'ειναι', 'στην', 'στον', 'απο', 'στο', 'για', 'και', 'των', 'τησ', 'του']);
// Word beginnings, so that endings and plurals still match.
export const stems = q => [...new Set(flat(q).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.slice(0, w.length > 6 ? 5 : 4)))];
const score = (text, st) => { const f = ' ' + flat(text).replace(/[^\p{L}\p{N}]+/gu, ' '); return st.filter(s => f.includes(' ' + s)).length; };
// A long paragraph can hold all the words by chance, so what counts is one sentence that holds them together.
const parts = t => t.split(/(?<=[.;!?·])\s+(?=[\p{Lu}«"“])/u);
// How much of one search phrase a page speaks about, from 0 to 1. At least two of its words must be there.
export const fit = (text, qs) => Math.max(0, ...qs.map(stems).filter(s => s.length > 1).map(s => { const n = score(text, s); return n < 2 ? 0 : n / s.length; }));
const peak = (text, st) => Math.max(0, ...parts(text).map(x => score(x, st)));
export function best(paras, st, max = 700, min = 2) {
  const need = Math.min(min, st.length);
  return paras.map((t, i) => ({ t, i, n: peak(t, st) })).filter(x => x.n >= need && x.t.length > 40).sort((a, b) => b.n - a.n || a.i - b.i).slice(0, 2).map(x => x.t).join(' … ').slice(0, max);
}

export async function api(url, ms) {
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error('search ' + r.status); return r.json();
}

// ---- Wikipedia: the paragraphs about the claim, and the outside pages they cite
const field = (c, ...names) => { for (const n of names) { const v = new RegExp('\\|\\s*' + n + '\\s*=\\s*([^|}]*)', 'i').exec(c)?.[1]; if (v?.trim()) return plain(v.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '')); } return ''; };
const cite = ref => {
  const flatRef = ref.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1');
  const url = field(flatRef, 'url') || /\[(https?:\/\/[^\s\]]+)/.exec(flatRef)?.[1] || '';
  if (!/^https?:\/\//.test(url) || /archive\.org|books\.google|doi\.org/.test(url)) return null;
  return { url, title: field(flatRef, 'title', 'τίτλος'), publisher: field(flatRef, 'publisher', 'work', 'website', 'newspaper', 'magazine', 'journal', 'εκδότης') || hostOf(url), date: field(flatRef, 'date', 'year', 'ημερομηνία') };
};
export function wikiPage(text, st, min = 2) {
  const named = {}; for (const m of text.matchAll(/<ref\s+name\s*=\s*"?([^">\/]+?)"?\s*>([\s\S]*?)<\/ref>/gi)) named[m[1].trim()] = m[2];
  const strip = s => { let t = s.replace(/<ref[^>]*\/>/gi, '').replace(/<ref[\s\S]*?<\/ref>/gi, '').replace(/<!--[\s\S]*?-->/g, ''); for (let i = 0; i < 4; i++) t = t.replace(/\{\{[^{}]*\}\}/g, ''); return plain(t.replace(/\[\[(?:File|Image|Αρχείο|Εικόνα):[^\]]*(?:\[\[[^\]]*\]\][^\]]*)*\]\]/gi, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\[https?:\S+\s?([^\]]*)\]/g, '$1').replace(/'{2,}/g, '')); };
  const need = Math.min(min, st.length);
  const top = text.split(/\n+/).filter(p => !/^\s*([|{}=!]|\[\[(File|Image|Category|Αρχείο|Εικόνα|Κατηγορία))/i.test(p)).map(raw => ({ raw, t: strip(raw) })).map(x => ({ ...x, n: peak(x.t, st) })).filter(x => x.t.length > 60 && x.n >= need).sort((a, b) => b.n - a.n).slice(0, 2);
  const refs = top.flatMap(({ raw }) => [...raw.matchAll(/<ref\s+name\s*=\s*"?([^">\/]+?)"?\s*\/>|<ref[^>\/]*>([\s\S]*?)<\/ref>/gi)].map(m => cite(m[2] ?? named[m[1]?.trim()] ?? ''))).filter(Boolean);
  // Keep the sentences that match, not only the start of a long paragraph.
  const text_ = top.map(x => best(parts(x.t), st, 700, 1) || x.t.slice(0, 500)).join(' … ').slice(0, 1000);
  return { n: top[0]?.n || 0, text: text_, refs };
}
async function wikiGet(lang, what, st, ms, min) {
  const d = await api(`https://${lang}.wikipedia.org/w/api.php?action=query&${what}&redirects=1&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2`, ms), out = [], refs = [];
  for (const p of (d.query?.pages || []).sort((a, b) => (a.index || 0) - (b.index || 0))) {
    const w = wikiPage(String(p.revisions?.[0]?.slots?.main?.content || ''), st, min); if (!w.text) continue;
    out.push({ url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`, title: p.title, publisher: 'Wikipedia', date: '', text: w.text, type: 'secondary', rank: w.n });
    refs.push(...w.refs.map(r => ({ ...r, rank: w.n })));
  }
  return { out: out.slice(0, 2), refs };
}
const wiki = (lang, q, st, ms) => wikiGet(lang, 'generator=search&gsrlimit=4&gsrsearch=' + encodeURIComponent(q), st, ms);
const titled = (t, st, ms) => wikiGet('en', 'titles=' + encodeURIComponent(t.join('|')), st, ms);
// Wikipedia keeps lists of popular myths, each with its own citations. A match there needs more words in common.
const MYTHS = ['List of common misconceptions about science, technology, and mathematics', 'List of common misconceptions about history', 'List of common misconceptions about arts and culture'];
const myths = (st, ms) => wikiGet('en', 'titles=' + encodeURIComponent(MYTHS.join('|')), st, ms, 3);
// Outlets whose own site answers searches openly. "check" marks fact-checkers, "news" those used for current events.
const SITES = [
  { host: 'www.factchecker.gr', name: 'Greece Fact Check', langs: ['el', 'en'], check: true },
  { host: 'www.ertnews.gr', name: 'ΕΡΤ News', langs: ['el'], news: true },
  { host: 'www.in.gr', name: 'in.gr', langs: ['el'], news: true },
  { host: 'globalvoices.org', name: 'Global Voices', langs: ['en'], news: true }
];
async function site(w, q, st, ms) {
  const d = await api(`https://${w.host}/wp-json/wp/v2/posts?per_page=4&orderby=relevance&_fields=title,link,date,content&search=${encodeURIComponent(q)}`, ms), own = stems(q);
  return { out: (Array.isArray(d) ? d : []).map(p => { const title = plain(p.title?.rendered), paras = [title, ...[...String(p.content?.rendered || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m => plain(m[1]))]; return { url: p.link, title, publisher: w.name, date: String(p.date || '').slice(0, 10), text: best(paras, st), type: 'secondary', rank: score(title, own) + (w.check ? 1 : 0), at: String(p.date || '') }; }).filter(x => x.text && score(x.title, own) && x.url?.startsWith('https://' + w.host + '/')).slice(0, 2), refs: [] };
}
async function papers(q, ms) {
  const d = await api(`https://www.ebi.ac.uk/europepmc/webservices/rest/search?resultType=core&pageSize=6&format=json&query=${encodeURIComponent(q)}`, ms), st = stems(q);
  return { out: (d.resultList?.result || []).map(p => ({ url: `https://europepmc.org/article/${p.source}/${p.id}`, title: plain(p.title), publisher: p.journalInfo?.journal?.title || p.journalTitle || 'Europe PMC', date: p.firstPublicationDate || p.pubYear || '', text: best(plain(p.abstractText).split(/(?<=\.)\s+/), st, 700, 2), type: 'primary', rank: score(p.title, st) })).filter(x => x.text && x.rank >= Math.min(2, st.length)).slice(0, 2), refs: [] };
}
async function news(q, ms) {
  const d = await api(`https://api.gdeltproject.org/api/v2/doc/doc?mode=artlist&format=json&maxrecords=8&timespan=3m&sort=hybridrel&query=${encodeURIComponent(q)}`, ms);
  return { out: [], refs: (d.articles || []).map(a => ({ url: a.url, title: plain(a.title), publisher: a.domain, date: String(a.seendate || '').replace(/^(\d{4})(\d\d)(\d\d).*/, '$1-$2-$3'), rank: 2 })) };
}

// Opens a cited page and keeps only what it says about the claim. A page that cannot be read is not a source.
async function read(r, st, deadline) {
  const { url, body } = await get(r.url, deadline), x = extract(body), text = best(String(x.text || '').split('\n'), st);
  if (!text) throw new Error('no match');
  return { url, title: x.title || r.title, publisher: r.publisher, date: x.date || r.date, text, type: 'secondary', rank: r.rank };
}

// Takes what has come back: everything, or enough after "soft" ms, or whatever is there after "hard" ms. One slow site never holds the check.
export function harvest(jobs, { soft, hard, enough }) {
  return new Promise(ok => {
    const out = [], t0 = Date.now(); let left = jobs.length, done = false; if (!left) return ok(out);
    const end = () => { if (!done) { done = true; clearTimeout(a); clearTimeout(b); ok(out.slice()); } }, a = setTimeout(() => { if (enough(out)) end(); }, soft), b = setTimeout(end, hard);
    for (const j of jobs) j.then(v => { out.push(v); }, e => console.error('search', e?.message)).then(() => { if (!--left || Date.now() - t0 >= soft && enough(out)) end(); });
  });
}
export async function search(q, { ms = 9000, skip = '', reader = read } = {}) {
  const end = Date.now() + ms, en = (q.en || []).slice(0, 2), el = (q.el || []).slice(0, 2), t = Math.min(4500, ms / 2), pages_ = (q.pages || []).slice(0, 2), ste = stems([...en, q.claim || ''].join(' ')), stl = stems(el.join(' '));
  const jobs = [...(pages_.length ? [titled(pages_, ste, t)] : []), ...(q.news || ste.length < 3 ? [] : [myths(ste, t)]), ...en.map(x => wiki('en', x, ste, t)), ...el.slice(0, 1).map(x => wiki('el', x, stl, t)), ...SITES.filter(w => w.check || q.news || !q.science).flatMap(w => [...(w.langs.includes('el') ? el.map(x => [x, stl]) : []), ...(w.langs.includes('en') ? en.map(x => [x, ste]) : [])].map(([x, st]) => site(w, x, st, t))), ...(q.raw ? SITES.filter(w => w.check).map(w => site(w, q.raw, stems(q.raw), t)) : []), ...(q.science && en[0] ? [papers(en[0], t)] : []), ...(q.news && (en[0] || el[0]) ? [news(en[0] || el[0], t)] : [])];
  // Enough means different outlets, not many pages of the same one
  const outlets = a => new Set(a.flatMap(x => [...x.out, ...x.refs]).map(x => hostOf(x.url)).filter(Boolean)).size, ok = await harvest(jobs, { soft: t * .7, hard: t, enough: a => new Set(a.flatMap(x => x.out).map(x => hostOf(x.url))).size >= 2 && outlets(a) >= 6 });
  const st = [...new Set([...ste, ...stl])], seen = new Set(), hosts = {}, uniq = l => l.filter(x => { const k = hostOf(x.url) + new URL(x.url).pathname; if (seen.has(k) || (skip && hostOf(x.url) === skip)) return false; seen.add(k); return true; });
  const direct = uniq(ok.flatMap(x => x.out).sort((a, b) => b.rank - a.rank));
  const refs = uniq(ok.flatMap(x => x.refs).filter(r => hostOf(r.url)).sort((a, b) => b.rank - a.rank)).filter(r => { const h = hostOf(r.url); hosts[h] = (hosts[h] || 0) + 1; return hosts[h] === 1; }).slice(0, 8);
  const room = Math.max(300, Math.min(end - Date.now(), 4000)), pages = await harvest(refs.map(r => reader(r, st, Date.now() + room)), { soft: room * .7, hard: room, enough: a => new Set(a.map(x => hostOf(x.url))).size >= 4 });
  const per = {}, few = [...direct.filter(x => x.publisher !== 'Wikipedia'), ...pages, ...direct.filter(x => x.publisher === 'Wikipedia')].filter(x => (per[hostOf(x.url)] = (per[hostOf(x.url)] || 0) + 1) <= 3);
  const qs = [...en, ...el, q.claim, q.raw].filter(Boolean);
  return { list: few.slice(0, 16).map(x => ({ ...x, fit: fit(x.title + ' ' + x.text, qs) })), ran: ok.length > 0 };
}
export { hostOf };
