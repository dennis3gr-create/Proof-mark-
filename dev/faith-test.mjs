// What may be called a matter of faith. No network.
import fs from 'fs';
import { sacred } from '../api/ask.js';
globalThis.window = {}; (0, eval)(fs.readFileSync(new URL('../public/theories.js', import.meta.url), 'utf8'));
const OK = /θρησκεία των Ελλήνων|religion of the Greeks/, T = [...window.THEORIES.flat().filter(t => !OK.test(t)).map(t => [t, false]),
  ['Ο Ιησούς περπάτησε πάνω στο νερό', true], ['Η Παναγία της Τήνου κάνει θαύματα', true], ['Οι Ιχθύες θα έχουν τύχη, λέει το ωροσκόπιο', true], ['Υπάρχει ζωή μετά θάνατον', true], ['There is life after death and the soul goes to heaven', true], ['Ο Μωάμεθ ανέβηκε στον ουρανό', true],
  ['Η Coca-Cola διαλύει τα δόντια', false], ['Η ζάχαρη κάνει τα παιδιά υπερκινητικά', false]];
let bad = 0; for (const [t, want] of T) if (sacred(t) !== want) { bad++; console.log('FAIL', t); } console.log(T.length - bad + ' / ' + T.length); process.exit(bad ? 1 : 0);
