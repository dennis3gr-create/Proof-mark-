// SMS and email phishing. Everything in this file runs on the reader's own device, before anything is sent anywhere.
// It never opens a link: even one visit can tell the sender that the number is alive.
{
  const flat = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ');
  // ---- who the message may pretend to be, and the addresses that are really theirs
  const BRANDS = [
    ['ΑΑΔΕ', /(^|[^a-zα-ω])(ααδε|a\.?a\.?d\.?e|my ?aade|taxis ?net|εφορια|τελωνει|telonei)/, ['aade.gr', 'gov.gr'], /aade|taxis/, 'aade'],
    ['gov.gr', /(^|[^a-zα-ω])(gov\.gr|gov|e-?εφκα|εφκα|efka|e-?efka|οπεκα|opeka|δυπα|dypa)(?![a-zα-ω-])/, ['gov.gr'], /gov-?gr|govgr|efka|^gov-|-gov/],
    ['ΕΛΤΑ', /(^|[^a-zα-ω])(ελτα|elta|hellenic ?post|ελληνικα ταχυδρομεια)/, ['elta.gr', 'elta-courier.gr'], /elta|hellenicpost/, 'elta'],
    ['ACS', /(^|[^a-zα-ω])acs(?![a-zα-ω])/, ['acscourier.net', 'acscourier.gr'], /acs-?cour|^acs-/],
    ['Speedex', /speedex/, ['speedex.gr'], /speedex/],
    ['Γενική Ταχυδρομική', /γενικη ταχυδρομικη|geniki tax/, ['taxydromiki.com', 'taxydromiki.gr'], /taxydromiki|geniki/],
    ['BOX NOW', /box ?now/, ['boxnow.gr'], /box-?now/],
    ['DHL', /(^|[^a-z])dhl(?![a-z])/, ['dhl.com', 'dhl.gr'], /dhl/],
    ['Εθνική Τράπεζα', /εθνικη(σ)? τραπεζα|(^|[^a-z])nbg(?![a-z])|ethniki trapeza/, ['nbg.gr'], /nbg|ethniki/],
    ['Τράπεζα Πειραιώς', /πειραιωσ|piraeus|winbank/, ['piraeusbank.gr', 'winbank.gr', 'piraeusholdings.gr'], /piraeus|winbank/],
    ['Alpha Bank', /alpha ?bank|(^|[^a-z])myalpha/, ['alpha.gr', 'alphaholdings.gr'], /alpha-?bank|myalpha/],
    ['Eurobank', /eurobank/, ['eurobank.gr', 'eurobankholdings.gr'], /eurobank/],
    ['Revolut', /revolut/, ['revolut.com', 'revolut.me'], /revolut/],
    ['PayPal', /paypal/, ['paypal.com', 'paypal.me'], /paypa[l1i]/],
    ['ΔΕΗ', /(^|[^a-zα-ω])(δεη|dei)(?![a-zα-ω])/, ['dei.gr', 'ppcgroup.com'], /mydei|dei-|-dei/],
    ['Cosmote', /cosmote|ote tv/, ['cosmote.gr', 'ote.gr', 'whatsup.gr', 'telekom.gr'], /cosmote/],
    ['Vodafone', /vodafone/, ['vodafone.gr', 'vodafone.com', 'vodafonecu.gr'], /vodafone/],
    ['Nova', /(^|[^a-zα-ω])nova(?![a-zα-ω])/, ['nova.gr'], /nova-/],
    ['Skroutz', /skroutz/, ['skroutz.gr', 'skroutz.cy'], /skrout/],
    ['Netflix', /netflix/, ['netflix.com'], /netfl/],
    ['Apple', /(^|[^a-z])(apple|icloud)(?![a-z])/, ['apple.com', 'icloud.com'], /apple|icloud/],
    ['Google', /(^|[^a-z])(google|gmail)(?![a-z])/, ['google.com', 'google.gr', 'youtube.com'], /g[o0]{2}gle|gmail/],
    ['Microsoft', /microsoft|outlook|office ?365/, ['microsoft.com', 'live.com', 'office.com', 'outlook.com'], /micros[o0]ft|office365/],
    ['Facebook', /facebook|instagram|(^|[^a-z])meta (support|business)/, ['facebook.com', 'instagram.com', 'meta.com', 'facebookmail.com'], /faceb|instagr/],
    ['WhatsApp', /whatsapp (support|account)|λογαριασμ\S* (σου |σασ )?(στο |του )?whatsapp/, ['whatsapp.com', 'whatsapp.net'], /whats-?app/],
    ['Amazon', /amazon/, ['amazon.com', 'amazon.de', 'amazon.co.uk', 'amazon.it', 'amazon.fr', 'amazon.es'], /amaz[o0]n/],
    ['Booking', /booking\.com|booking (team|support)/, ['booking.com'], /booking-/]
  ];
  const SHORT = /^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rb\.gy|rebrand\.ly|ow\.ly|shorturl\.at|t\.ly|s\.id|tiny\.cc|qr\.co|lnkd\.in|urlz\.fr|did\.li|v\.gd|shorter\.me|n9\.cl|linktr\.ee)$/;
  const ODD = /\.(top|xyz|click|icu|cfd|sbs|cyou|vip|lol|buzz|rest|monster|quest|bond|shop|site|online|live|life|info|link|help|support|cc|tk|ml|ga|cf|gq|pw|ru|cn|work|world|today|zip|mov|fun|store|app|dev)$/;
  const FREE = /^(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|mail|gmx|proton(mail)?|aol|yandex|in|otenet|hol|forthnet)\./;
  const TLD = /\.(gr|cy|com|net|org|eu|io|co|me|uk|de|fr|it|es|nl|be|bg|ro|al|tr|us|ca|au|in|br|biz|ly|gd|at|gl|gy|cl|li|id|ai|tv|gov|edu|xn--[a-z0-9-]+)$/;
  const under = (h, d) => h === d || h.endsWith('.' + d);
  // the part of the address that somebody really owns: "gov.gr.pay-now.top" belongs to pay-now.top
  const owned = h => { const p = h.split('.'); if (/^\d+(\.\d+){3}$/.test(h)) return h; const two = /^(com|gov|edu|co|org|net)$/.test(p.at(-2) || '') && p.at(-1).length === 2; return p.slice(two ? -3 : -2).join('.'); };

  function links(text) {
    const t = String(text).replace(/h(xx|tt)ps?\s?:\s?\/\/\s?/gi, m => /s/i.test(m) ? 'https://' : 'http://').replace(/\[\.\]|\(\.\)/g, '.'), out = [], seen = new Set();
    for (const m of t.matchAll(/(https?:\/\/|www\.)?([\p{L}\d_-]+(?:\.[\p{L}\d_-]+)+)(:\d+)?(\/[^\s<>"'»)\]]*)?/giu)) {
      const at = m.index, before = t[at - 1] || '', after = t[at + m[0].length] || '', scheme = /^http/i.test(m[1] || '');
      if (before === '@' || after === '@') { if (!scheme) continue; }
      let h = m[2].toLowerCase(), puny = h; if (/[^a-z0-9._-]/.test(h)) { if (!/[a-z]/.test(h) && !scheme) continue; try { puny = new URL('http://' + h).hostname; } catch { continue; } }
      if (!scheme && !m[1] && !(TLD.test(h) || ODD.test(h))) continue;
      if (!scheme && !m[4] && /\.(pdf|docx?|xlsx?|jpe?g|png|zip|apk|exe|html?)$/.test(h)) continue;
      // "http://bank.gr@evil.top": what stands before the @ is only decoration
      let trick = false; const rest = t.slice(at + m[0].length); if (scheme && after === '@') { const x = /^@([a-z0-9.-]+)/i.exec(rest); if (x) { h = puny = x[1].toLowerCase(); trick = true; } }
      h = h.replace(/^www\./, ''); puny = puny.replace(/^www\./, ''); if (seen.has(h)) continue; seen.add(h);
      out.push({ host: h, puny, own: owned(h), path: (m[4] || '').replace(/[.,;!]+$/, ''), trick, strange: puny !== h || /(^|\.)xn--/.test(h), plain: /^http:/i.test(m[1] || '') });
    }
    return out.slice(0, 8);
  }

  // ---- what is hidden before the text leaves the device, or is kept in the history
  const KEEP = /^(πελατ|κυρι|συνδρομητ|χρηστ|φορολογουμεν|customer|user|client|sir|madam|there|friend|member|μαμα|μπαμπα|mum|mom|dad)/;
  function mask(text) {
    const n = {}, hit = (k, v) => { n[k] = (n[k] || 0) + 1; return v; };
    let t = String(text);
    t = t.replace(/((?:https?:\/\/|www\.)?[\p{L}\d-]+(?:\.[\p{L}\d-]+)+\/)([^\s<>"'»)\]]{6,})/giu, (m, a) => hit('link', a + '…'));
    t = t.replace(/[\w.+-]+@([\w-]+\.[\w.-]+\w)/g, (m, d) => hit('email', '•••@' + d));
    t = t.replace(/\bGR\d{2}(?:[ -]?\d){23}\b/gi, () => hit('iban', '[IBAN]')).replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}\b/g, () => hit('iban', '[IBAN]'));
    t = t.replace(/\b\d(?:[ -]?\d){12,18}\b/g, () => hit('card', '[κάρτα]'));
    t = t.replace(/(?:\+|00)\d{1,3}[ .-]?(?:\d[ .-]?){8,12}|\b(?:69|2\d)\d(?:[ .-]?\d){7}\b/g, m => hit('phone', '[τηλέφωνο]' + (/\s$/.test(m) ? ' ' : '')));
    t = t.replace(/((?:κωδικ|κωδ\.|otp|pin|code|passcode|password)[^\n\d]{0,40})(\d[\d -]{2,8}\d)(?![\d,.]*\s?(?:€|ευρώ|eur))/gi, (m, a) => hit('code', a + '[κωδικός]'));
    t = t.replace(/\b(\d{4,8})(\s+(?:είναι|ειναι|is)\s+(?:ο|το|your|the)\b)/gi, (m, a, b) => hit('code', '[κωδικός]' + b));
    t = t.replace(/\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{9,24}\b/g, () => hit('id', '[αριθμός]')).replace(/(^|[^€\d.,])\d{8,12}\b(?![.,]\d|\s?€)/g, (m, a) => hit('id', a + '[αριθμός]'));
    t = t.replace(/((?:αγαπητ[έήοί]\p{L}*|αξιότιμ\p{L}*|γεια σου|γεια σας|καλημέρα|καλησπέρα|dear|hello|hi)[ ,]+(?:κ(?:υρί[αε]|ύριε)?\.?\s+|mr\.?\s+|mrs\.?\s+|ms\.?\s+)?)(\p{Lu}\p{L}+(?:[ ]\p{Lu}\p{L}+){0,2})/giu, (m, a, b) => KEEP.test(flat(b)) || !/^\p{Lu}/u.test(b) ? m : hit('name', a + '[όνομα]'));
    return { text: t, n };
  }

  // ---- the signs. Each one has a weight; no single everyday word is enough to accuse a message
  const has = (f, r) => r.test(f);
  function analyze(text, opt = {}) {
    const raw = String(text), all = flat(raw), known = opt.known || (() => false);
    // "we will never ask for your code" must not count as asking for it
    const f = (all.match(/[^\n]+?(?:[!;?](?=\s)|\.(?=\s)|(?=\n)|$)/g) || []).filter(s => !/(δεν|ποτε|μην|μη|never|do not|don'?t|will not|won'?t)[^.]{0,60}(ζητ|κοινοποι|δωσ|δινετε|μοιραστ|αποκαλυ|share|ask|disclose|give)/.test(s)).join('\n');
    const L = links(raw), signs = [], add = (k, w, v) => { if (!signs.some(s => s.k === k)) signs.push({ k, w, ...(v ? { v } : {}) }); };
    const noLinks = L.reduce((s, l) => s.split(l.host).join(' '), all), found = BRANDS.filter(b => has(noLinks, b[1])).sort((a, b) => noLinks.search(a[1]) - noLinks.search(b[1]));
    // the word "customs" alone names a place, not the sender
    if (found.length > 1 && !/ααδε|aade|taxis|εφορια/.test(noLinks)) found.splice(found.findIndex(b => b[0] === 'ΑΑΔΕ') >>> 0, 1);
    for (const l of L) {
      const b = BRANDS.find(x => x[2].some(d => under(l.host, d)));
      if (b) { l.ok = b[0]; continue; } if (known(l.host)) { l.known = true; continue; }
      const fake = BRANDS.find(x => x[3].test(l.host));
      if (fake) { l.fakes = fake[0]; add('look', 5, { brand: fake[0], host: l.host, own: l.own }); if (found.includes(fake)) found.splice(found.indexOf(fake), 1); found.unshift(fake); }
      if (l.trick) add('at', 4, { host: l.host }); if (l.strange) add('letters', 4, { host: l.host }); if (/^\d+(\.\d+){3}$/.test(l.host)) add('ip', 4, { host: l.host });
      if (SHORT.test(l.host)) add('short', 2, { host: l.host }); else if (ODD.test(l.host)) add('odd', 2, { host: l.host });
    }
    const bad = L.filter(l => !l.ok && !l.known), from = /(?:^|\n)\s*(?:από|απο|αποστολέας|from|sender)\s*:?\s*([^\n]{0,160})/i.exec(raw)?.[1] || '', addr = /[\w.+-]+@([\w-]+\.[\w.-]+\w)/.exec(from || raw)?.[1]?.toLowerCase();
    if (found.length && bad.length && !signs.some(s => s.k === 'look')) add('brand', 4, { brand: found[0][0], host: bad[0].host });
    if (from && addr && found.length && !found.some(b => b[2].some(d => under(addr, d)))) add('sender', FREE.test(addr) ? 4 : 3, { brand: found[0][0], host: addr });
    const asks = has(f, /(επιβεβαιω|επαληθευ|ενημερω|συμπληρω|καταχωρη|εισαγ|εισαγαγ|δωσ|πληκτρολογ|στειλ|ανανεω|αλλαξ|confirm|verify|update|enter|provide|submit|send|epivevaio|epibebaio)[^.\n]{0,70}(κωδικ|pin|otp|cvv|passw|συνθηματικ|καρτα|τραπεζικ|λογαριασμ|στοιχει|ταυτοτητα|ιδιοκτησ|code|card|account|bank|details|identity|credential|kodik|stoixei|karta)/);
    if (has(f, /(στειλ|πεσ|δωσ|προωθησ|send|tell|forward)\S*\s+(μου|μασ|me|us)?[^.\n]{0,40}(κωδικ|code|otp)/)) add('code', 5); else if (asks) add('asks', 3);
    if (has(f, /εντοσ \d+|εντοσ (τησ|του|εικοσ|σαραντα)|μεσα σε \d+ ?(ωρ|λεπτ)|αμεσ(α|η) |επειγ|τελευταια (ειδοποιηση|ευκαιρια|υπενθυμιση|προειδοποιηση)|αλλιωσ θα|διαφορετικα θα|θα (ανασταλει|κλειδωθει|απενεργοποιηθει|διαγραφει|μπλοκαριστει|επιστραφει|ακυρωθει|επιβληθει)|εχει (ανασταλει|κλειδωθει|μπλοκαριστει|περιοριστει)|εχει λιγει|ληγει σημερα|προστιμο|within \d+|urgent|immediately|final notice|suspended|locked|expires? today|last (chance|warning)|amesa|entos \d+/)) add('hurry', 2);
    if (has(f, /(πληρω|καταβαλ|εξοφλη|pay|plirw|plhrw|pliro)[^.\n]{0,80}(τελ|εξοδα|δασμ|φορο|φπα|εκτελων|μεταφορικ|επαναποστολ|οφειλ|προστιμ|fee|customs|duty|toll|charge|\d+[,.]\d{2})|τελη (εκτελωνισμου|αποστολησ|κυκλοφοριασ)[^.\n]{0,60}(πληρω|εκκρεμ|οφειλ)|unpaid (toll|fee|customs|balance)/)) add('fee', 2);
    if (has(f, /κερδισ(ατε|εσ)|εχετε επιλεγει|ειστε ο (τυχερ|νικητ)|δωροκαρτα|δωροεπιταγη|διεκδικησ|επιστροφη (φορου|χρηματων)|δικαιουστε|επιδομα[^.\n]{0,60}(επιβεβαι|αιτηση|σας αναμεν|εκκρεμ)|you (have )?won|you'?ve been selected|claim your|gift card|tax refund|refund of/)) add('prize', 2);
    if (has(f, /(μαμα|μπαμπα|mum|mom|dad)[^]{0,160}(νεο(σ)? (μου )?(αριθμ|κινητ|νουμερ)|καινουρι|χαλασε|επεσε|σπασ|εχασα|new (number|phone)|broke|lost my phone)/)) add('family', 5);
    if (has(f, /(εγγυημεν|σιγουρ|guaranteed)[^.\n]{0,40}(κερδ|αποδοσ|profit|return)|(κερδ|βγαλ|earn|make)[^.\n]{0,40}\d+\s?(€|ευρω|eur|\$)[^.\n]{0,30}(ημερα|ημερησι|ωρα|εβδομαδα|day|hour|week)|(εργασι|δουλεια|job|work)[^\n]{0,60}(σπιτι|home|online|κινητο)[^\n]{0,60}\d+\s?(€|ευρω|eur|\$)[^\n]{0,20}(την|τη|per|a) ?(ημερα|ωρα|εβδομαδα|day|hour|week)|crypto[^.\n]{0,60}(κερδ|profit|επενδυ|invest)/)) add('money', /telegram|whats ?app|viber/.test(f) ? 6 : 4);
    if (has(all, /\.(apk|exe|scr|bat|js|vbs|iso|msi)\b/)) add('file', 4); else if (has(all, /\.(zip|rar|html?)\b(?!\/)/) && has(all, /συνημμεν|επισυναπτ|attach|ανοιξ|κατεβασ/)) add('file', 2);
    if (has(f, /(πατησ|κανε(τε)? κλικ|κλικ εδω|ακολουθησ|επισκεφ|συνδεθ|μπειτε|click|tap|follow|log ?in|sign ?in|patiste|pathste|mpeite)/) && bad.length) add('press', 1);
    if (has(f, /(αγαπητ[εηο]\S* (πελατ|χρηστ|συνδρομητ)|dear (customer|user|client))/)) add('dear', 1);
    if (/[a-z]/i.test(raw) && (raw.match(/\b(sas|gia|einai|tha|exei|paketo|dema|logariasmos|parakaloume|sindesmo|trapeza)\b/gi) || []).length > 2) add('greeklish', 1);
    const score = signs.reduce((s, x) => s + x.w, 0), level = score >= 6 || signs.some(s => s.k === 'family' || s.k === 'code' || s.k === 'look') && score >= 5 ? 3 : score >= 3 ? 2 : 1;
    return { level, score, signs: signs.sort((a, b) => b.w - a.w), links: L.map(({ host, own, ok, known: k, fakes }) => ({ host, own, ...(ok ? { ok } : {}), ...(k ? { known: true } : {}), ...(fakes ? { fakes } : {}) })), brands: found.slice(0, 2).map(b => ({ name: b[0], site: b[2][0], note: b[4] || '' })) };
  }
  // text with a link in it that is so clearly a trap that it must not go to the check that opens pages
  const looks = (t, known) => { const s = String(t).trim(); if (s.length < 25 || s.length > 4000 || !/\s/.test(s)) return false; const a = analyze(s, { known }); return a.level === 3 && a.links.some(l => !l.ok && !l.known) || a.signs.some(x => x.k === 'family'); };
  globalThis.PHISH = { analyze, mask, links, looks, flat };
}
