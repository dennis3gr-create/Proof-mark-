// The check must not wait for a slow model or a slow site. No network.
import { race } from '../api/ask.js';
import { harvest } from '../api/_search.js';
const wait = (ms, v, bad) => new Promise((ok, no) => setTimeout(() => bad ? no(Object.assign(new Error('x'), { status: bad })) : ok(v), ms));
const T = []; const t = async (name, f, lo, hi, want) => { const a = Date.now(); let v; try { v = await f(); } catch (e) { v = 'ERR' + e.status; } const d = Date.now() - a, ok = d >= lo && d <= hi && JSON.stringify(v) === JSON.stringify(want); T.push(ok); console.log(ok ? 'OK  ' : 'FAIL', name, d + 'ms', JSON.stringify(v)); };
const R = (plan, o = {}) => race(Object.keys(plan), '', { gap: 200, ms: 3000, ...o }, m => plan[m]()).then(r => r.model);
await t('το γρήγορο απαντά', () => R({ a: () => wait(50, { text: '1' }), b: () => wait(10, { text: '2' }) }), 40, 120, 'a');
await t('το πρώτο κολλάει, κερδίζει το δεύτερο', () => R({ a: () => wait(2500, { text: '1' }), b: () => wait(50, { text: '2' }) }), 240, 350, 'b');
await t('όριο κλήσεων, αμέσως το επόμενο', () => R({ a: () => wait(10, 0, 429), b: () => wait(50, { text: '2' }) }), 50, 130, 'b');
await t('ελλιπής απάντηση, αμέσως το επόμενο', () => R({ a: () => wait(10, { text: '' }), b: () => wait(20, { text: '2' }) }, { good: r => !!r.text }), 25, 130, 'b');
await t('λάθος κλειδί, σταματά', () => R({ a: () => wait(10, 0, 403), b: () => wait(20, { text: '2' }) }), 5, 90, 'ERR403');
await t('όλα αποτυγχάνουν', () => R({ a: () => wait(10, 0, 503), b: () => wait(10, 0, 429) }), 10, 110, 'ERR429');
await t('μαζεύει ό,τι ήρθε στην ώρα του', () => harvest([wait(20, 1), wait(900, 2)], { soft: 100, hard: 300, enough: a => a.length >= 2 }), 280, 380, [1]);
await t('αρκετά, δεν περιμένει το αργό', () => harvest([wait(20, 1), wait(150, 2), wait(900, 3)], { soft: 100, hard: 600, enough: a => a.length >= 2 }), 140, 240, [1, 2]);
await t('μια πηγή πέφτει', () => harvest([wait(20, 1), wait(10, 0, 500)], { soft: 100, hard: 600, enough: () => false }), 15, 90, [1]);
console.log(T.filter(Boolean).length + ' / ' + T.length); process.exit(T.every(Boolean) ? 0 : 1);
