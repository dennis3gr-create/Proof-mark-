// Fact-checks of another claim must not be shown. No network: the pages below are made up.
import { resolve } from '../api/ask.js';
import { fit } from '../api/_search.js';
const q = { en: ['sugar hyperactivity children'], el: ['ζάχαρη υπερκινητικότητα παιδιά'] }, qs = [...q.en, ...q.el], page = (title, text, url = 'https://www.factchecker.gr/x') => ({ url, title, publisher: 'F', text, fit: fit(title + ' ' + text, qs) });
const fc = o => ({ k: 'factchecks', rating: 'Ψευδές', text: 'Το έλεγξε.', src: 1, ...o }), n = (s, o = {}) => resolve([fc(o)], [s]).filter(i => i.k === 'factchecks').length;
const T = [
  ['ίδιος ισχυρισμός στα ελληνικά', 1, n(page('Η ζάχαρη δεν προκαλεί υπερκινητικότητα στα παιδιά', 'Μελέτες σε παιδιά δεν βρήκαν διαφορά.'), { same: true })],
  ['ίδιος ισχυρισμός στα αγγλικά', 1, n(page('Does sugar make children hyperactive?', 'Studies found no link between sugar and hyperactivity.', 'https://www.snopes.com/x'), { same: true })],
  ['χωρίς το πεδίο same', 1, n(page('Η ζάχαρη και τα υπερκινητικά παιδιά', 'Μύθος.'))],
  ['το μοντέλο λέει άλλο θέμα', 0, n(page('Η ζάχαρη δεν προκαλεί υπερκινητικότητα στα παιδιά', ''), { same: false })],
  ['άλλο θέμα για παιδιά', 0, n(page('Τα εμβόλια στα παιδιά', 'Ψευδής ισχυρισμός για εμβόλια σε παιδιά.'), { same: true })],
  ['άλλο θέμα για ζάχαρη', 0, n(page('Η τιμή της ζάχαρης', 'Η ζάχαρη ακρίβυνε.'), { same: true })],
  ['δεν είναι fact-checker', 0, n(page('Η ζάχαρη δεν προκαλεί υπερκινητικότητα στα παιδιά', '', 'https://example.org/x'), { same: true })]];
let bad = 0; for (const [t, want, got] of T) { if (want !== got) bad++; console.log(want === got ? 'OK  ' : 'FAIL', t); } console.log(T.length - bad + ' / ' + T.length); process.exit(bad ? 1 : 0);
