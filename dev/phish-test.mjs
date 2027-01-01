// Real-looking messages with invented details. Run: node dev/phish-test.mjs  (3 scam, 2 suspicious, 1 nothing found)
import '../public/phish.js';
const P=globalThis.PHISH,known=h=>/(^|\.)(in\.gr|ertnews\.gr|kathimerini\.gr)$/.test(h);
const S=[ // want: 3 scam, 2 suspicious, 1 nothing
[3,'ΕΛΤΑ: Το δέμα σας κρατείται στο τελωνείο. Πληρώστε 1,99€ τέλη εκτελωνισμού εντός 24 ωρών: https://elta-gr.parcel-pay.top/a8f3'],
[3,'MYaade: Έχετε μη καταβληθέντα φόρο κυκλοφορίας. Πληρώστε άμεσα για να αποφύγετε πρόστιμο https://bit.ly/3xYz12'],
[3,'Η ΑΑΔΕ σας ενημερώνει ότι δικαιούστε επιστροφή φόρου 284,50€. Επιβεβαιώστε τα στοιχεία της κάρτας σας: http://gov.gr.refund-service.com/login'],
[3,'Μαμά γεια, μου χάλασε το κινητό, αυτός είναι ο νέος μου αριθμός. Στείλε μου στο WhatsApp 6912345678'],
[3,'Από: Εθνική Τράπεζα <support@nbg-secure.info>\nΑγαπητέ πελάτη, ο λογαριασμός σας έχει ανασταλεί. Κάντε κλικ εδώ για να επιβεβαιώσετε τους κωδικούς σας https://nbg-secure.info/login'],
[3,'Eurobank: Entopistike ypopti syndesi. Patiste edw gia epivevaiosi stoixeiwn: eurobank-login.xyz'],
[3,'Στείλε μου τον κωδικό που σου ήρθε στο κινητό, τον έστειλα κατά λάθος'],
[3,'Netflix: Your payment failed. Update your card details within 24 hours or your account will be suspended http://netfIix-billing.com'],
[3,'Κέρδισες 1000€ δωροκάρτα Skroutz! Διεκδίκησέ τη τώρα: skroutz-doro.shop'],
[3,'Κερδίστε 350€ την ημέρα από το σπίτι με εγγυημένο κέρδος! Συμπληρώστε τα στοιχεία σας εδώ: work-easy.top'],
[2,'Το πακέτο σας δεν παραδόθηκε. Επιβεβαιώστε τη διεύθυνση και τα στοιχεία σας.'],
[3,'Your package is waiting. Confirm your details: https://tracking-eu.click/x'],
[1,'Ο κωδικός σας για την Eurobank είναι 482913. Μην τον κοινοποιήσετε σε κανέναν.'],
[1,'ΕΛΤΑ Courier: Η αποστολή σας παραδίδεται σήμερα. Παρακολούθηση: https://www.elta-courier.gr/search?br=123456'],
[1,'Το ραντεβού σας με τον γιατρό είναι αύριο στις 17:30. Για ακύρωση καλέστε 2101234567'],
[1,'Γεια σου Μαρία, θα έρθεις αύριο στο μάθημα; Φέρε και τις σημειώσεις.'],
[1,'Μαμά θα αργήσω σήμερα, έχω προπόνηση.'],
[1,'COSMOTE: Ο λογαριασμός σας 32,40€ εκδόθηκε. Δείτε τον στο my.cosmote.gr'],
[1,'Η ΔΕΗ ανακοίνωσε νέα τιμολόγια, διάβασέ το εδώ https://www.in.gr/2027/01/01/economy/dei/'],
[1,'Η Τράπεζα Πειραιώς δεν θα σας ζητήσει ποτέ τους κωδικούς σας με SMS ή email.'],
[1,'Η κράτησή σας στο εστιατόριο επιβεβαιώθηκε για το Σάββατο στις 9. Σας περιμένουμε.'],
[1,'Λήξη: η συνδρομή του γυμναστηρίου σας λήγει σήμερα. Περάστε από τη ρεσεψιόν για ανανέωση.'],
[1,'BOX NOW: Το δέμα σας είναι έτοιμο. Κωδικός παραλαβής 839201. Πληροφορίες boxnow.gr'],
];
let bad=0;for(const [w,t] of S){const a=P.analyze(t,{known});if(a.level!==w){bad++;console.log('ΔΙΑΦΟΡΑ θέλω',w,'βγήκε',a.level,a.score,a.signs.map(s=>s.k+s.w).join(' '),'|',t.slice(0,70))}}
console.log('σωστά',S.length-bad,'/',S.length);
