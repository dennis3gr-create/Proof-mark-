// "Truth or lie?": claims with a checked answer. t = is the claim true. Every one has a source that the player can open.
(() => {
const W = 'https://en.wikipedia.org/wiki/', L = W + 'List_of_common_misconceptions_about_science,_technology,_and_mathematics';
const q = (t, el, en, wel, wen, url, by = 'Wikipedia') => ({ t, el, en, wel, wen, url, by });
window.GAME = [
  q(1, 'Το χταπόδι έχει τρεις καρδιές.', 'An octopus has three hearts.', 'Δύο στέλνουν αίμα στα βράγχια και μία στο υπόλοιπο σώμα.', 'Two pump blood through the gills and one around the body.', W + 'Octopus'),
  q(0, 'Το χρυσόψαρο έχει μνήμη λίγων δευτερολέπτων.', 'A goldfish has a memory of a few seconds.', 'Μπορεί να θυμάται για μήνες.', 'It can remember for months.', L),
  q(1, 'Στην Αφροδίτη, μία περιστροφή του πλανήτη κρατάει περισσότερο από το έτος της.', 'On Venus, one rotation of the planet takes longer than its year.', 'Η περιστροφή κρατάει 243 γήινες ημέρες και το έτος περίπου 225.', 'A rotation takes 243 Earth days, and the year about 225.', W + 'Venus'),
  q(0, 'Ο ταύρος εξαγριώνεται επειδή βλέπει κόκκινο.', 'A bull charges because it sees red.', 'Δεν τον ενοχλεί το χρώμα. Αντιδρά στην απειλή και στην κίνηση.', 'The colour is not what bothers it. It reacts to the threat.', L),
  q(1, 'Για τους βοτανολόγους, η μπανάνα είναι μούρο.', 'To botanists, a banana is a berry.', 'Η φράουλα, αντίθετα, δεν είναι.', 'A strawberry, on the other hand, is not.', W + 'Berry_(botany)'),
  q(0, 'Οι Βίκινγκς φορούσαν κράνη με κέρατα.', 'Vikings wore helmets with horns.', 'Η εικόνα είναι του 19ου αιώνα και τη διέδωσαν οι όπερες του Βάγκνερ.', 'The image dates from the 1800s, and Wagner’s operas spread it.', W + 'Horned_helmet'),
  q(1, 'Το εθνικό ζώο της Σκωτίας είναι ο μονόκερος.', 'Scotland’s national animal is the unicorn.', 'Υπήρχε και στο βασιλικό της οικόσημο.', 'It also stood on the royal coat of arms.', W + 'National_symbols_of_Scotland'),
  q(0, 'Οι νυχτερίδες είναι τυφλές.', 'Bats are blind.', 'Όλα τα είδη έχουν μάτια και βλέπουν.', 'Every species has eyes and can see.', L),
  q(1, 'Τα κόπρανα του γουόμπατ έχουν σχήμα κύβου.', 'Wombat droppings are cube-shaped.', 'Έτσι δεν κυλάνε εύκολα. Η έρευνα πήρε βραβείο Ig Nobel το 2019.', 'So they do not roll away. The research won an Ig Nobel Prize in 2019.', W + 'Wombat'),
  q(0, 'Η στρουθοκάμηλος χώνει το κεφάλι στην άμμο για να κρυφτεί.', 'An ostrich buries its head in the sand to hide.', 'Δεν το κάνει. Είναι ένας πολύ παλιός μύθος.', 'It does not. It is a very old myth.', L),
  q(0, 'Ο κεραυνός δεν χτυπά ποτέ δύο φορές στο ίδιο σημείο.', 'Lightning never strikes the same place twice.', 'Χτυπά συχνά το ίδιο σημείο, ειδικά αν είναι ψηλό.', 'It often does, especially if the place is tall.', 'https://www.weather.gov/safety/lightning-myths', 'National Weather Service'),
  q(0, 'Χρησιμοποιούμε μόνο το 10% του εγκεφάλου μας.', 'We use only 10% of our brain.', 'Είναι μύθος. Χρησιμοποιούμε όλο τον εγκέφαλο.', 'It is a myth. We use all of it.', W + 'Ten-percent-of-the-brain_myth')
];
})();
