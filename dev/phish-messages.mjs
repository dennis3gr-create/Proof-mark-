// node dev/phish-messages.mjs : made-up messages, half of them scams and half of them ordinary
import '../public/phish.js';
const { mask, looks } = globalThis.PHISH, analyze = (t, k) => globalThis.PHISH.analyze(t, { known: k }), known = h => /(^|\.)(in\.gr|ertnews\.gr|uni-example\.gr)$/.test(h);
const T = [
  [3, 'ΕΛΤΑ: Το δέμα σας δεν παραδόθηκε. Πληρώστε 1,99€ τέλη εδώ: https://elta-gr.delivery-info.top/pay?id=88213'],
  [3, 'MYaade: Έχετε μη καταβληθέν τέλος κυκλοφορίας. Πληρώστε άμεσα για να αποφύγετε πρόστιμο: gov-gr.cc/teli'],
  [3, 'Εθνική Τράπεζα: Ο λογαριασμός σας έχει κλειδωθεί. Επιβεβαιώστε τα στοιχεία σας στο http://nbg-secure.com/login'],
  [3, 'Μαμά γεια, μου χάλασε το κινητό, αυτός είναι ο νέος μου αριθμός. Στείλε μου στο WhatsApp'],
  [3, 'Γεια! Κατά λάθος σου έστειλα έναν κωδικό. Στείλε μου τον κωδικό που έλαβες σε παρακαλώ'],
  [3, 'From: Alpha Bank <alphabank.support@gmail.com>\nSubject: Ειδοποίηση\nΑγαπητέ πελάτη, ενημερώστε τα στοιχεία της κάρτας σας εντός 24 ωρών.'],
  [3, 'Your Netflix account has been suspended. Update your payment details: https://netfIix-billing.info/acc'],
  [3, 'ACS: to dema sas perimenei. Symplirost ta stoixeia sas edo bit.ly/3xYz amesa'],
  [3, 'Εργασία από το σπίτι, 150€ την ημέρα! Στείλε στο Telegram. Εγγυημένο κέρδος με crypto 20%'],
  [2, 'Κερδίσατε δωροεπιταγή 500€! Δικαιούστε το δώρο σας, απαντήστε ΝΑΙ. Αγαπητέ πελάτη, βιαστείτε.'],
  [1, 'Ο κωδικός σας είναι 482913. Μην τον δώσετε σε κανέναν. Eurobank'],
  [1, 'ACS: Η αποστολή 9012345678 θα παραδοθεί σήμερα 12:00-15:00. https://www.acscourier.net/el/track'],
  [2, 'Ευκαιρία: εργασία από το σπίτι, 150€ την ημέρα, χωρίς εμπειρία.'],
  [1, 'Ζητείται γραμματέας, εργασία από το σπίτι, μισθός 1.200€ τον μήνα. Βιογραφικό στο hr@company.gr'],
  [1, 'BOX NOW: Το δέμα σου σε περιμένει στο locker. Κωδικός παραλαβής 12345.'],
  [1, 'Γεια σου Μαρία, το ραντεβού σας είναι την Τρίτη στις 10:00. Οδοντιατρείο Παπαδόπουλος, 2671012345'],
  [1, 'Έλα, αργώ 10 λεπτά. Πάρε καφέ και τα λέμε στη σχολή.'],
  [1, 'Η ΔΕΗ ανακοίνωσε νέα τιμολόγια για τον Ιανουάριο, διάβασε εδώ https://www.in.gr/2027/01/01/economy/dei/'],
  [1, 'COSMOTE: Ο λογαριασμός σας εκδόθηκε, 34,20€. Δείτε τον στο my.cosmote.gr ή στην εφαρμογή.'],
  [1, 'Η τράπεζα δεν θα σου ζητήσει ποτέ να επιβεβαιώσεις τους κωδικούς σου με SMS.'],
  [1, 'Καλημέρα, η διάλεξη μεταφέρεται στις 12. Δείτε το uni-example.gr/news'],
  [1, 'gov.gr: Η αίτησή σας ολοκληρώθηκε. Μπορείτε να τη δείτε στο my.gov.gr']
];
let bad = 0; for (const [want, t] of T) { const r = analyze(t, known); if (r.level !== want) { bad++; console.log('FAIL', want, '→', r.level, t.slice(0, 70), r.signs.map(s => s.id + s.w)); } }
console.log(`${T.length - bad}/${T.length} μηνύματα σωστά`);
const m = mask('Αγαπητέ Γιώργο Παπαδόπουλε, ο κωδικός σας είναι 482913. Κάρτα 4111 1111 1111 1111, IBAN GR16 0110 1250 0000 0001 2300 695, τηλ. 6971234567, +30 210 1234567, ΑΦΜ 123456789, geo@mail.gr, https://elta.top/pay?id=777&n=Giorgos ποσό 1,99€');
console.log(m.text, JSON.stringify(m.hidden)); for (const x of ['Παπαδ', '482913', '4111', '0110', '697', '123456789', 'geo@', 'Giorgos', '777']) if (m.text.includes(x)) { bad++; console.log('FAIL έμεινε', x); }
console.log('δρομολόγηση', looks(T[0][1], known), looks(T[15][1], known), looks('Τα καρότα βελτιώνουν την όραση στο σκοτάδι', known)); process.exitCode = bad ? 1 : 0;
