// Sätze zu neuen Wörtern (A1): Neue Wörter lernt man in Sätzen statt einzeln.
//
// SAETZE[lektionsId] = [{ wort, saetze: [{ it, de, form?, formen? }] }, …]
//  - Reihenfolge der Liste = Lern-Reihenfolge der Wörter (bestimmt die Päckchen à 4–5 Wörter).
//  - wort: genau wie in `woerter` der Lektion; jedes Lektionswort kommt genau einmal vor.
//  - Der erste Satz ist der Kennenlern-Satz: Das Wort lässt sich aus dem Zusammenhang erraten.
//  - form: so steht das Wort im Satz, wenn es anders aussieht (z. B. 'benvenuta' für 'benvenuto').
//    Ohne form steht das Wort ohne Artikel im Satz ('il cognome' → 'cognome'; 'come va?' → 'come va').
//    Gesucht wird nach ganzen Wörtern, Groß-/Kleinschreibung und Satzzeichen zählen nicht.
//  - formen: { form: grundform } für Formen bekannter Wörter, die die Formen-Erkennung nicht findet
//    (z. B. { "dov'": 'dove' }).
// In einem Satz stehen nur Wörter früherer Lektionen, GRUNDWOERTER, Wörter aus
// schon-bekannt.js (kennt Zitronfalter schon), Eigennamen und Wörter dieser Lektion,
// die in der Liste vorher kommen. Prüfen: node werkzeuge/saetze-pruefen.js
// Ziel: natürliche Sätze aus kleinen Alltagsszenen, wechselnde Personen, verschiedene Satzarten.

const SAETZE = {};

// Lektion 4 „Buona giornata!“ – ähnliche Wörter auf verschiedene Päckchen verteilt
// (buona giornata / buona serata / buonanotte, a domani / a dopo)
SAETZE.l01c = [
  // Päckchen 1
  { wort: 'salve', saetze: [
    { it: 'Salve! Sono la nuova vicina, mi chiamo Elena.', de: 'Hallo! Ich bin die neue Nachbarin, ich heiße Elena.' },
    { it: 'Salve! Scusi, dov’è la stazione?', de: 'Guten Tag! Entschuldigung, wo ist der Bahnhof?' },
    { it: 'Salve a tutti! Io sono Paolo, il nuovo collega.', de: 'Hallo zusammen! Ich bin Paolo, der neue Kollege.' },
  ] },
  { wort: 'come va?', saetze: [
    { it: 'Ciao Sara! Come va? – Bene, grazie. E tu?', de: 'Hallo Sara! Wie geht’s? – Gut, danke. Und dir?' },
    { it: 'Come va il nuovo lavoro?', de: 'Wie läuft die neue Arbeit?' },
    { it: 'Come va a scuola, Matteo?', de: 'Wie läuft’s in der Schule, Matteo?' },
    { it: 'Allora, come va con la tua coinquilina?', de: 'Und, wie klappt’s mit deiner Mitbewohnerin?' },
  ] },
  { wort: 'scusi', saetze: [
    { it: 'Scusi, che ore sono?', de: 'Entschuldigung, wie spät ist es?' },
    { it: 'Scusi, è libero questo posto?', de: 'Entschuldigung, ist dieser Platz frei?' },
    { it: 'Scusi, signora, dov’è la farmacia?', de: 'Entschuldigen Sie, wo ist die Apotheke?' },
    { it: 'Ah, scusi! È il suo cane?', de: 'Oh, Entschuldigung! Ist das Ihr Hund?' },
  ] },
  { wort: 'il cognome', saetze: [
    { it: 'Mi chiamo Sara, e il mio cognome è Rossi.', de: 'Ich heiße Sara, und mein Nachname ist Rossi.' },
    { it: 'Come si scrive il suo cognome?', de: 'Wie schreibt man Ihren Nachnamen?' },
    { it: 'Il cognome, per favore? – Bianchi.', de: 'Den Nachnamen, bitte? – Bianchi.' },
    { it: 'Mia nonna ha un cognome tedesco.', de: 'Meine Oma hat einen deutschen Nachnamen.' },
  ] },
  { wort: 'buona giornata', saetze: [
    { it: 'Ecco il suo caffè. Buona giornata!', de: 'Hier ist Ihr Kaffee. Einen schönen Tag noch!' },
    { it: 'Vado in ufficio. Buona giornata a tutti!', de: 'Ich gehe ins Büro. Einen schönen Tag euch allen!' },
    { it: 'Ciao Paolo, buona giornata! – Anche a te!', de: 'Tschüss Paolo, schönen Tag! – Dir auch!' },
  ] },

  // Päckchen 2
  { wort: 'il telefono', saetze: [
    { it: 'Il telefono suona: è la mamma.', de: 'Das Telefon klingelt: Es ist Mama.' },
    { it: 'Non trovo il mio telefono!', de: 'Ich finde mein Telefon nicht!' },
    { it: 'Scusi, posso usare il telefono?', de: 'Entschuldigung, darf ich das Telefon benutzen?' },
    { it: 'Al telefono parlo solo italiano.', de: 'Am Telefon spreche ich nur Italienisch.' },
  ] },
  { wort: 'grazie mille', saetze: [
    { it: 'Ecco la tua chiave. – Grazie mille!', de: 'Hier ist dein Schlüssel. – Vielen Dank!' },
    { it: 'Grazie mille per il regalo, è molto bello!', de: 'Vielen Dank für das Geschenk, es ist sehr schön!' },
    { it: 'Grazie mille, è molto gentile.', de: 'Vielen Dank, Sie sind sehr nett.' },
  ] },
  { wort: 'di niente', saetze: [
    { it: 'Grazie per l’aiuto! – Di niente!', de: 'Danke für die Hilfe! – Gern geschehen!' },
    { it: 'Scusa il ritardo. – Di niente, va bene.', de: 'Entschuldige die Verspätung. – Keine Ursache, alles gut.' },
    { it: 'Grazie mille, Davide! – Ma di niente!', de: 'Vielen Dank, Davide! – Aber gern doch!' },
  ] },
  { wort: 'a domani', saetze: [
    { it: 'Ora vado a casa. A domani!', de: 'Jetzt gehe ich nach Hause. Bis morgen!' },
    { it: 'A domani in ufficio, Chiara!', de: 'Bis morgen im Büro, Chiara!' },
    { it: 'Ci vediamo a scuola? – Sì, a domani!', de: 'Sehen wir uns in der Schule? – Ja, bis morgen!' },
  ] },
  { wort: 'buona serata', saetze: [
    { it: 'Il ristorante chiude. Buona serata a tutti!', de: 'Das Restaurant schließt. Einen schönen Abend allen!' },
    { it: 'Vai al concerto? Buona serata!', de: 'Gehst du ins Konzert? Schönen Abend!' },
    { it: 'Grazie della cena e buona serata!', de: 'Danke für das Abendessen und einen schönen Abend!' },
  ] },

  // Päckchen 3
  { wort: 'la via', saetze: [
    { it: 'Abito in via Dante, vicino al parco.', de: 'Ich wohne in der Via Dante, in der Nähe des Parks.' },
    { it: 'Scusi, dov’è via Garibaldi? – Sempre dritto.', de: 'Entschuldigung, wo ist die Via Garibaldi? – Immer geradeaus.' },
    { it: 'In questa via ci sono molti negozi.', de: 'In dieser Straße gibt es viele Geschäfte.', formen: { negozi: 'negozio' } },
  ] },
  { wort: 'a dopo', saetze: [
    { it: 'Vado al supermercato. A dopo!', de: 'Ich gehe zum Supermarkt. Bis später!' },
    { it: 'A dopo, al bar in piazza!', de: 'Bis später, in der Bar am Platz!' },
    { it: 'Adesso non posso, a dopo!', de: 'Jetzt kann ich nicht, bis später!' },
  ] },
  { wort: 'benvenuto', saetze: [
    { it: 'Benvenuto a casa nostra, Paolo!', de: 'Willkommen bei uns zu Hause, Paolo!' },
    { it: 'Benvenuta in Italia, signora Weber!', de: 'Willkommen in Italien, Frau Weber!', form: 'benvenuta' },
    { it: 'Ragazzi, benvenuti a Roma!', de: 'Leute, willkommen in Rom!', form: 'benvenuti' },
  ] },
  { wort: 'auguri', saetze: [
    { it: 'Oggi è il tuo compleanno? Auguri!', de: 'Heute ist dein Geburtstag? Herzlichen Glückwunsch!' },
    { it: 'Tanti auguri, nonna!', de: 'Alles Gute, Oma!' },
    { it: 'Auguri per l’esame!', de: 'Viel Glück für die Prüfung!' },
  ] },
  { wort: 'buonanotte', saetze: [
    { it: 'Sono stanca, vado a letto. Buonanotte!', de: 'Ich bin müde, ich gehe ins Bett. Gute Nacht!' },
    { it: 'Buonanotte, ragazzi, a domani!', de: 'Gute Nacht, Leute, bis morgen!' },
    { it: 'Mamma, mi leggi un libro? – Sì, e poi buonanotte!', de: 'Mama, liest du mir ein Buch vor? – Ja, und dann gute Nacht!' },
  ] },
];

// Lektion 5 „Al bar“ – Verben (bere, mangiare, pagare) früh, Zahlen sei … dieci auf alle Päckchen verteilt
SAETZE.l02 = [
  // Päckchen 1
  { wort: 'il bar', saetze: [
    { it: 'La mattina prendo un caffè al bar.', de: 'Morgens trinke ich einen Kaffee in der Bar.' },
    { it: 'C’è un bar qui vicino?', de: 'Gibt es hier in der Nähe eine Bar?' },
    { it: 'Il bar in piazza è sempre pieno.', de: 'Die Bar am Platz ist immer voll.' },
  ] },
  { wort: 'il caffè', saetze: [
    { it: 'Un caffè, per favore! – Va bene!', de: 'Einen Kaffee, bitte! – In Ordnung!' },
    { it: 'Il caffè italiano è molto forte.', de: 'Der italienische Kaffee ist sehr stark.' },
    { it: 'Prendiamo un caffè insieme?', de: 'Trinken wir zusammen einen Kaffee?', auch: ['Trinken wir einen Kaffee zusammen?'] },
  ] },
  { wort: 'bere', saetze: [
    { it: 'Ho sete, bevo un po’ d’acqua.', de: 'Ich habe Durst, ich trinke ein bisschen Wasser.', form: 'bevo', formen: { bevo: 'bere' } },
    { it: 'Cosa bevi? – Un tè freddo.', de: 'Was trinkst du? – Einen Eistee.', form: 'bevi', formen: { bevi: 'bere' } },
    { it: 'Mio padre beve solo vino rosso.', de: 'Mein Vater trinkt nur Rotwein.', form: 'beve', formen: { beve: 'bere' } },
    { it: 'Stasera beviamo qualcosa insieme?', de: 'Trinken wir heute Abend zusammen etwas?', auch: ['Trinken wir heute Abend etwas zusammen?'], form: 'beviamo', formen: { beviamo: 'bere' } },
  ] },
  { wort: 'ecco', saetze: [
    { it: 'Ecco il conto, prego.', de: 'Hier ist die Rechnung, bitte sehr.' },
    { it: 'Ecco Sara, finalmente!', de: 'Da ist Sara, endlich!' },
    { it: 'Ecco le chiavi della macchina.', de: 'Hier sind die Autoschlüssel.' },
  ] },
  { wort: 'sei', saetze: [
    { it: 'Il treno parte alle sei.', de: 'Der Zug fährt um sechs ab.' },
    { it: 'Siamo in sei a cena stasera.', de: 'Wir sind heute Abend zu sechst beim Essen.' },
    { it: 'Sei uova e un po’ di farina.', de: 'Sechs Eier und ein bisschen Mehl.' },
  ] },

  // Päckchen 2
  { wort: 'il cornetto', saetze: [
    { it: 'Un cappuccino e un cornetto, per favore.', de: 'Einen Cappuccino und ein Hörnchen, bitte.' },
    { it: 'Questo cornetto è ancora caldo!', de: 'Dieses Hörnchen ist noch warm!' },
    { it: 'Ci sono ancora cornetti?', de: 'Gibt es noch Hörnchen?', form: 'cornetti' },
  ] },
  { wort: 'mangiare', saetze: [
    { it: 'Ho fame! Mangiamo una pizza?', de: 'Ich habe Hunger! Essen wir eine Pizza?', form: 'mangiamo', formen: { mangiamo: 'mangiare' } },
    { it: 'Mia sorella non mangia carne.', de: 'Meine Schwester isst kein Fleisch.', form: 'mangia' },
    { it: 'Cosa mangi a pranzo?', de: 'Was isst du zu Mittag?', form: 'mangi', formen: { mangi: 'mangiare' } },
    { it: 'La sera mangio poco.', de: 'Abends esse ich wenig.', form: 'mangio' },
  ] },
  { wort: 'pagare', saetze: [
    { it: 'Scusi, posso pagare con la carta di credito?', de: 'Entschuldigung, kann ich mit Kreditkarte bezahlen?' },
    { it: 'Oggi pago io!', de: 'Heute bezahle ich!', form: 'pago' },
    { it: 'Paghiamo alla cassa?', de: 'Bezahlen wir an der Kasse?', form: 'paghiamo', formen: { paghiamo: 'pagare' } },
  ] },
  { wort: 'quanto costa?', saetze: [
    { it: 'Questa borsa è bella. Quanto costa?', de: 'Diese Tasche ist schön. Wie viel kostet sie?' },
    { it: 'Scusi, quanto costa il biglietto?', de: 'Entschuldigung, was kostet die Fahrkarte?' },
    { it: 'Quanto costa una camera per due?', de: 'Was kostet ein Zimmer für zwei?' },
  ] },
  { wort: 'sette', saetze: [
    { it: 'La settimana ha sette giorni.', de: 'Die Woche hat sieben Tage.' },
    { it: 'Alle sette vado in palestra.', de: 'Um sieben gehe ich ins Fitnessstudio.' },
    { it: 'Sette euro per una pizza? Va bene!', de: 'Sieben Euro für eine Pizza? In Ordnung!' },
  ] },

  // Päckchen 3
  { wort: 'anche', saetze: [
    { it: 'Prendo un caffè. – Anche io!', de: 'Ich nehme einen Kaffee. – Ich auch!' },
    { it: 'Parlo inglese e anche un po’ di italiano.', de: 'Ich spreche Englisch und auch ein bisschen Italienisch.' },
    { it: 'Anche oggi piove!', de: 'Auch heute regnet es!' },
  ] },
  { wort: "l'acqua", saetze: [
    { it: 'Ho sete. C’è dell’acqua?', de: 'Ich habe Durst. Gibt es Wasser?' },
    { it: 'Un bicchiere d’acqua, per favore.', de: 'Ein Glas Wasser, bitte.' },
    { it: 'L’acqua del lago è fredda.', de: 'Das Wasser im See ist kalt.' },
  ] },
  { wort: 'la mattina', saetze: [
    { it: 'La mattina vado al lavoro in bicicletta.', de: 'Morgens fahre ich mit dem Fahrrad zur Arbeit.' },
    { it: 'Domani mattina ho un esame.', de: 'Morgen früh habe ich eine Prüfung.' },
    { it: 'Che bella mattina!', de: 'Was für ein schöner Morgen!' },
  ] },
  { wort: 'la colazione', saetze: [
    { it: 'A colazione bevo un cappuccino.', de: 'Zum Frühstück trinke ich einen Cappuccino.', formen: { bevo: 'bere' } },
    { it: 'Facciamo colazione in hotel?', de: 'Frühstücken wir im Hotel?' },
    { it: 'La colazione è pronta!', de: 'Das Frühstück ist fertig!' },
  ] },
  { wort: 'nove', saetze: [
    { it: 'Il negozio apre alle nove.', de: 'Das Geschäft öffnet um neun.' },
    { it: 'Mio nipote ha nove anni.', de: 'Mein Neffe ist neun Jahre alt.' },
    { it: 'Nove euro e cinquanta, grazie.', de: 'Neun Euro fünfzig, danke.' },
  ] },

  // Päckchen 4
  { wort: 'il latte', saetze: [
    { it: 'Un caffè con un po’ di latte, per favore.', de: 'Einen Kaffee mit etwas Milch, bitte.' },
    { it: 'Non c’è più latte nel frigorifero.', de: 'Es gibt keine Milch mehr im Kühlschrank.' },
    { it: 'Mio figlio beve latte freddo.', de: 'Mein Sohn trinkt kalte Milch.', formen: { beve: 'bere' } },
  ] },
  { wort: 'il tè', saetze: [
    { it: 'Fa freddo: prendo un tè caldo.', de: 'Es ist kalt: Ich nehme einen heißen Tee.' },
    { it: 'Preferisci il tè o il caffè?', de: 'Magst du lieber Tee oder Kaffee?' },
    { it: 'Mia nonna beve il tè alle cinque.', de: 'Meine Oma trinkt um fünf Tee.', formen: { beve: 'bere' } },
  ] },
  { wort: 'la birra', saetze: [
    { it: 'Una birra piccola, per favore!', de: 'Ein kleines Bier, bitte!' },
    { it: 'Stasera beviamo una birra al pub?', de: 'Trinken wir heute Abend ein Bier im Pub?', auch: ['Trinken wir heute Abend im Pub ein Bier?'], formen: { beviamo: 'bere' } },
    { it: 'La birra tedesca è famosa.', de: 'Das deutsche Bier ist berühmt.' },
  ] },
  { wort: 'otto', saetze: [
    { it: 'La lezione inizia alle otto.', de: 'Der Unterricht beginnt um acht.' },
    { it: 'Siamo in otto: c’è un tavolo?', de: 'Wir sind zu acht: Gibt es einen Tisch?' },
    { it: 'Otto più due fa dieci.', de: 'Acht plus zwei ist zehn.' },
  ] },
  { wort: 'dieci', saetze: [
    { it: 'Il treno è in ritardo di dieci minuti.', de: 'Der Zug hat zehn Minuten Verspätung.' },
    { it: 'Ho solo dieci euro.', de: 'Ich habe nur zehn Euro.' },
    { it: 'Ci vediamo alle dieci in piazza.', de: 'Wir sehen uns um zehn auf dem Platz.' },
  ] },
];

// Lektion 6 „L’aperitivo“ – ähnliche Getränke auf verschiedene Päckchen
// (succo / spremuta, cappuccino / macchiato, acqua frizzante / acqua naturale)
SAETZE.l02a = [
  // Päckchen 1
  { wort: 'avere sete', saetze: [
    { it: 'Fa caldo e ho sete! Un’acqua, per favore.', de: 'Es ist heiß und ich habe Durst! Ein Wasser, bitte.', form: 'ho sete' },
    { it: 'Hai sete? In frigorifero c’è una bibita.', de: 'Hast du Durst? Im Kühlschrank ist ein Getränk.', form: 'hai sete' },
    { it: 'Dopo la partita i ragazzi hanno sete.', de: 'Nach dem Spiel haben die Jungs Durst.', form: 'hanno sete' },
    { it: 'Abbiamo sete: andiamo al bar?', de: 'Wir haben Durst: Gehen wir in die Bar?', form: 'abbiamo sete' },
  ] },
  { wort: 'il succo', saetze: [
    { it: 'Per me un succo di frutta, per favore.', de: 'Für mich einen Fruchtsaft, bitte.' },
    { it: 'A colazione bevo un succo d’arancia.', de: 'Zum Frühstück trinke ich einen Orangensaft.', formen: { bevo: 'bere' } },
    { it: 'Questo succo è troppo dolce.', de: 'Dieser Saft ist zu süß.' },
  ] },
  { wort: 'il cappuccino', saetze: [
    { it: 'Vorrei un cappuccino e un cornetto.', de: 'Ich hätte gern einen Cappuccino und ein Hörnchen.' },
    { it: 'In Italia il cappuccino si beve solo la mattina.', de: 'In Italien trinkt man Cappuccino nur morgens.', formen: { beve: 'bere' } },
    { it: 'Due cappuccini caldi, per favore.', de: 'Zwei heiße Cappuccino, bitte.', form: 'cappuccini' },
  ] },
  { wort: "l'acqua frizzante", saetze: [
    { it: 'Per me acqua frizzante, per favore.', de: 'Für mich Sprudelwasser, bitte.' },
    { it: 'Al ristorante ordino sempre acqua frizzante.', de: 'Im Restaurant bestelle ich immer Sprudelwasser.' },
    { it: 'Mia figlia non beve acqua frizzante.', de: 'Meine Tochter trinkt kein Sprudelwasser.', formen: { beve: 'bere' } },
  ] },
  { wort: 'il bancone', saetze: [
    { it: 'Al bancone il caffè costa meno.', de: 'An der Theke kostet der Kaffee weniger.' },
    { it: 'Paghiamo alla cassa e poi andiamo al bancone.', de: 'Wir bezahlen an der Kasse und gehen dann zur Theke.', formen: { paghiamo: 'pagare' } },
    { it: 'Prendiamo il caffè al bancone o al tavolo?', de: 'Trinken wir den Kaffee an der Theke oder am Tisch?' },
  ] },

  // Päckchen 2
  { wort: 'la spremuta', saetze: [
    { it: 'Una spremuta d’arancia, per favore!', de: 'Einen frisch gepressten Orangensaft, bitte!' },
    { it: 'Una spremuta di pompelmo per me.', de: 'Für mich einen frisch gepressten Grapefruitsaft.' },
    { it: 'Che buona questa spremuta!', de: 'Dieser frisch gepresste Saft ist lecker!' },
  ] },
  { wort: 'il macchiato', saetze: [
    { it: 'Un macchiato: un caffè con un po’ di latte.', de: 'Ein Macchiato: ein Kaffee mit etwas Milch.' },
    { it: 'Per me un macchiato, per mio marito un cappuccino.', de: 'Für mich einen Macchiato, für meinen Mann einen Cappuccino.' },
    { it: 'Al bar il signor Rossi prende sempre un macchiato.', de: 'In der Bar nimmt Herr Rossi immer einen Macchiato.' },
  ] },
  { wort: "l'acqua naturale", saetze: [
    { it: 'Acqua frizzante o naturale? – Naturale, grazie.', de: 'Sprudel oder still? – Still, danke.', form: 'naturale' },
    { it: 'In frigorifero c’è solo acqua naturale.', de: 'Im Kühlschrank gibt es nur stilles Wasser.' },
    { it: 'Un’acqua naturale e un macchiato, per favore.', de: 'Ein stilles Wasser und einen Macchiato, bitte.' },
  ] },
  { wort: 'il ghiaccio', saetze: [
    { it: 'Fa caldo: una bibita con tanto ghiaccio!', de: 'Es ist heiß: ein Getränk mit viel Eis!' },
    { it: 'Il ghiaccio è nel freezer.', de: 'Das Eis ist im Gefrierschrank.' },
    { it: 'Vuoi il ghiaccio nel succo?', de: 'Willst du Eis im Saft?' },
  ] },
  { wort: 'la lattina', saetze: [
    { it: 'Al supermercato compro sei lattine di birra.', de: 'Im Supermarkt kaufe ich sechs Dosen Bier.', form: 'lattine' },
    { it: 'La lattina è vuota.', de: 'Die Dose ist leer.' },
    { it: 'Bevi dalla lattina o dal bicchiere?', de: 'Trinkst du aus der Dose oder aus dem Glas?', formen: { bevi: 'bere' } },
  ] },

  // Päckchen 3
  { wort: "l'aranciata", saetze: [
    { it: 'Per i ragazzi due aranciate, per favore.', de: 'Für die Jungs zwei Orangenlimonaden, bitte.', form: 'aranciate' },
    { it: 'L’aranciata è troppo dolce per me.', de: 'Die Orangenlimonade ist mir zu süß.' },
    { it: 'D’estate bevo un’aranciata con ghiaccio.', de: 'Im Sommer trinke ich eine Orangenlimonade mit Eis.', formen: { bevo: 'bere' } },
  ] },
  { wort: 'la cannuccia', saetze: [
    { it: 'Una cannuccia per il succo, per favore.', de: 'Einen Strohhalm für den Saft, bitte.' },
    { it: 'Il cameriere mette una cannuccia nella spremuta.', de: 'Der Kellner steckt einen Strohhalm in den Saft.' },
    { it: 'Non mi piace bere con la cannuccia.', de: 'Ich trinke nicht gern mit Strohhalm.' },
  ] },
  { wort: 'la cioccolata', saetze: [
    { it: 'D’inverno bevo una cioccolata calda.', de: 'Im Winter trinke ich eine heiße Schokolade.', formen: { bevo: 'bere' } },
    { it: 'La cioccolata in questo bar è molto buona.', de: 'Die heiße Schokolade in dieser Bar ist sehr gut.' },
    { it: 'Mamma, posso avere una cioccolata?', de: 'Mama, darf ich eine heiße Schokolade haben?' },
  ] },
  { wort: "l'aperitivo", saetze: [
    { it: 'Venerdì sera facciamo un aperitivo con i colleghi.', de: 'Freitagabend machen wir einen Aperitif mit den Kollegen.', formen: { colleghi: 'collega' } },
    { it: 'L’aperitivo inizia alle sette.', de: 'Der Aperitif beginnt um sieben.' },
    { it: 'Andiamo all’aperitivo in piazza?', de: 'Gehen wir zum Aperitif auf dem Platz?' },
  ] },
  { wort: 'lo spritz', saetze: [
    { it: 'Per me uno spritz, per lei un’acqua frizzante.', de: 'Für mich einen Spritz, für sie ein Sprudelwasser.' },
    { it: 'Lo spritz è arancione e molto famoso.', de: 'Der Spritz ist orange und sehr berühmt.' },
    { it: 'Due spritz con tanto ghiaccio, per favore!', de: 'Zwei Spritz mit viel Eis, bitte!' },
  ] },
];

// Lektion 7 „La merenda“ – Brötchen-Wörter (panino / tramezzino / toast) und
// Süßes aufs Brot (marmellata / miele) auf verschiedene Päckchen verteilt
SAETZE.l02b = [
  // Päckchen 1
  { wort: 'la merenda', saetze: [
    { it: 'Alle quattro i ragazzi mangiano la merenda.', de: 'Um vier essen die Kinder ihren Nachmittagssnack.' },
    { it: 'Che cosa c’è per merenda, mamma?', de: 'Was gibt es zum Nachmittagssnack, Mama?' },
    { it: 'Oggi la merenda è al parco con gli amici.', de: 'Heute gibt es den Snack im Park mit den Freunden.' },
  ] },
  { wort: 'il gelato', saetze: [
    { it: 'Fa caldo: andiamo a prendere un gelato!', de: 'Es ist heiß: Holen wir uns ein Eis!' },
    { it: 'Un gelato al cioccolato o alla fragola?', de: 'Ein Schokoladeneis oder ein Erdbeereis?' },
    { it: 'D’estate Marco mangia un gelato ogni giorno.', de: 'Im Sommer isst Marco jeden Tag ein Eis.' },
  ] },
  { wort: 'il panino', saetze: [
    { it: 'Ho fame: prendo un panino al bar.', de: 'Ich habe Hunger: Ich nehme ein belegtes Brötchen in der Bar.' },
    { it: 'Per pranzo mangio solo un panino.', de: 'Zu Mittag esse ich nur ein belegtes Brötchen.' },
    { it: 'Due panini e due acque, per favore.', de: 'Zwei belegte Brötchen und zwei Wasser, bitte.', form: 'panini' },
  ] },
  { wort: 'la marmellata', saetze: [
    { it: 'A colazione mangio un cornetto con la marmellata.', de: 'Zum Frühstück esse ich ein Hörnchen mit Marmelade.' },
    { it: 'La marmellata della nonna è la migliore.', de: 'Omas Marmelade ist die beste.' },
    { it: 'C’è ancora marmellata di fragole?', de: 'Gibt es noch Erdbeermarmelade?' },
  ] },
  { wort: 'salato', saetze: [
    { it: 'Dolce o salato? – Per me salato, grazie.', de: 'Süß oder salzig? – Für mich salzig, danke.' },
    { it: 'Questa pasta è troppo salata!', de: 'Diese Nudeln sind zu salzig!', form: 'salata' },
    { it: 'A merenda i ragazzi preferiscono qualcosa di salato.', de: 'Zum Nachmittagssnack mögen die Kinder lieber etwas Salziges.' },
  ] },

  // Päckchen 2
  { wort: 'il prosciutto', saetze: [
    { it: 'Un panino con prosciutto e formaggio, per favore.', de: 'Ein Brötchen mit Schinken und Käse, bitte.' },
    { it: 'Il prosciutto di Parma è famoso.', de: 'Der Parmaschinken ist berühmt.' },
    { it: 'Sono vegetariana, non mangio il prosciutto.', de: 'Ich bin Vegetarierin, ich esse keinen Schinken.' },
  ] },
  { wort: 'il biscotto', saetze: [
    { it: 'Con il caffè mangio sempre due biscotti.', de: 'Zum Kaffee esse ich immer zwei Kekse.', form: 'biscotti' },
    { it: 'Questi biscotti sono della nonna.', de: 'Diese Kekse sind von Oma.', form: 'biscotti' },
    { it: 'Vuoi un biscotto con il latte?', de: 'Willst du einen Keks zur Milch?' },
  ] },
  { wort: 'il miele', saetze: [
    { it: 'Un tè caldo con miele e limone, per favore.', de: 'Einen heißen Tee mit Honig und Zitrone, bitte.' },
    { it: 'Il miele è dolce.', de: 'Der Honig ist süß.' },
    { it: 'Questo miele è italiano.', de: 'Dieser Honig ist aus Italien.' },
  ] },
  { wort: 'buonissimo', saetze: [
    { it: 'Questo gelato è buonissimo!', de: 'Dieses Eis ist sehr lecker!' },
    { it: 'La pasta della nonna è sempre buonissima.', de: 'Omas Nudeln sind immer sehr lecker.', form: 'buonissima' },
    { it: 'Questi biscotti sono buonissimi!', de: 'Diese Kekse sind sehr lecker!', form: 'buonissimi' },
  ] },
  { wort: 'la pizza', saetze: [
    { it: 'Stasera mangiamo una pizza a Napoli.', de: 'Heute Abend essen wir eine Pizza in Neapel.', formen: { mangiamo: 'mangiare' } },
    { it: 'Una pizza e una birra, per favore.', de: 'Eine Pizza und ein Bier, bitte.' },
    { it: 'La pizza è buonissima ma è troppo grande per me.', de: 'Die Pizza ist sehr lecker, aber zu groß für mich.' },
  ] },

  // Päckchen 3
  { wort: 'il tramezzino', saetze: [
    { it: 'Al bar prendo un tramezzino con formaggio e pomodoro.', de: 'In der Bar nehme ich ein Sandwich mit Käse und Tomate.' },
    { it: 'Il tramezzino è un piccolo panino.', de: 'Das Tramezzino ist ein kleines Sandwich.' },
    { it: 'A Venezia i tramezzini sono famosi.', de: 'In Venedig sind die Tramezzini berühmt.', form: 'tramezzini' },
  ] },
  { wort: 'lo yogurt', saetze: [
    { it: 'Nel frigorifero c’è uno yogurt alla fragola.', de: 'Im Kühlschrank ist ein Erdbeerjoghurt.' },
    { it: 'A colazione Anna mangia yogurt e frutta.', de: 'Zum Frühstück isst Anna Joghurt und Obst.' },
    { it: 'Questo yogurt è buonissimo con il miele.', de: 'Dieser Joghurt ist mit Honig sehr lecker.' },
  ] },
  { wort: 'il cioccolato', saetze: [
    { it: 'Il cioccolato svizzero è molto famoso.', de: 'Die Schweizer Schokolade ist sehr berühmt.' },
    { it: 'Un po’ di cioccolato con il caffè?', de: 'Etwas Schokolade zum Kaffee?' },
    { it: 'I ragazzi mangiano troppo cioccolato.', de: 'Die Kinder essen zu viel Schokolade.' },
  ] },
  { wort: 'il toast', saetze: [
    { it: 'Un toast con prosciutto e formaggio, per favore.', de: 'Einen Toast mit Schinken und Käse, bitte.' },
    { it: 'Il toast è troppo caldo!', de: 'Der Toast ist zu heiß!' },
    { it: 'Per merenda faccio un toast ai ragazzi.', de: 'Zum Nachmittagssnack mache ich den Kindern einen Toast.' },
  ] },
  { wort: 'il pasticcino', saetze: [
    { it: 'La domenica compriamo i pasticcini per la nonna.', de: 'Am Sonntag kaufen wir Gebäck für Oma.', form: 'pasticcini' },
    { it: 'Un caffè e un pasticcino, per favore.', de: 'Einen Kaffee und ein Gebäckstück, bitte.' },
    { it: 'Questi pasticcini sono troppo dolci per me.', de: 'Diese Gebäckstücke sind mir zu süß.', form: 'pasticcini' },
  ] },
];

// Lektion 8 „Alla cassa“ – Geld-Wörter (moneta / banconota / centesimo) und
// Orte im Bar (al tavolo / al banco) auf verschiedene Päckchen verteilt
SAETZE.l02c = [
  // Päckchen 1
  { wort: 'la cassa', saetze: [
    { it: 'Prima paghi alla cassa, poi prendi il caffè.', de: 'Zuerst bezahlst du an der Kasse, dann nimmst du den Kaffee.' },
    { it: 'Paghi tu alla cassa?', de: 'Bezahlst du an der Kasse?', formen: { paghi: 'pagare' } },
    { it: 'Scusi, dov’è la cassa?', de: 'Entschuldigung, wo ist die Kasse?' },
  ] },
  { wort: 'quanto fa?', saetze: [
    { it: 'Un caffè e un cornetto: quanto fa?', de: 'Ein Kaffee und ein Hörnchen: Wie viel macht das?', form: 'quanto fa' },
    { it: 'Quanto fa? – Tre euro, grazie.', de: 'Wie viel macht das? – Drei Euro, danke.', form: 'quanto fa' },
    { it: 'Scusi, quanto fa in tutto?', de: 'Entschuldigung, wie viel macht das insgesamt?', form: 'quanto fa' },
  ] },
  { wort: 'la moneta', saetze: [
    { it: 'Ho solo tre monete.', de: 'Ich habe nur drei Münzen.', form: 'monete' },
    { it: 'Questa moneta è da due euro.', de: 'Diese Münze ist zwei Euro wert.' },
    { it: 'Hai una moneta da un euro?', de: 'Hast du eine Ein-Euro-Münze?' },
  ] },
  { wort: 'per me', saetze: [
    { it: 'Per me un cappuccino, per lei un tè.', de: 'Für mich einen Cappuccino, für sie einen Tee.' },
    { it: 'E per me? – Per te c’è un gelato!', de: 'Und für mich? – Für dich gibt es ein Eis!' },
    { it: 'Questo regalo è per me? Grazie!', de: 'Ist dieses Geschenk für mich? Danke!' },
  ] },
  { wort: 'al tavolo', saetze: [
    { it: 'Al bancone o al tavolo? – Al tavolo, grazie.', de: 'An der Theke oder am Tisch? – Am Tisch, danke.' },
    { it: 'Al tavolo il caffè costa di più.', de: 'Am Tisch kostet der Kaffee mehr.' },
    { it: 'Il cameriere porta le bibite al tavolo.', de: 'Der Kellner bringt die Getränke an den Tisch.' },
  ] },

  // Päckchen 2
  { wort: 'la banconota', saetze: [
    { it: 'Ho solo una banconota da cinquanta euro.', de: 'Ich habe nur einen Fünfzig-Euro-Schein.' },
    { it: 'Scusi, non ho monete, solo banconote.', de: 'Entschuldigung, ich habe keine Münzen, nur Scheine.', form: 'banconote' },
    { it: 'Questa banconota è nuova.', de: 'Dieser Geldschein ist neu.' },
  ] },
  { wort: 'in contanti', saetze: [
    { it: 'Paga con la carta o in contanti?', de: 'Zahlen Sie mit Karte oder bar?', formen: { paga: 'pagare' } },
    { it: 'Al mercato pago sempre in contanti.', de: 'Auf dem Markt zahle ich immer bar.', formen: { pago: 'pagare' } },
    { it: 'Mi dispiace, qui solo in contanti.', de: 'Tut mir leid, hier nur bar.' },
  ] },
  { wort: 'il cassiere', saetze: [
    { it: 'Il cassiere prende i soldi.', de: 'Der Kassierer nimmt das Geld.' },
    { it: 'Il cassiere del supermercato è gentile.', de: 'Der Kassierer im Supermarkt ist nett.' },
    { it: 'Scusi, il cassiere dov’è?', de: 'Entschuldigung, wo ist der Kassierer?' },
  ] },
  { wort: 'da portare via', saetze: [
    { it: 'Due pizze da portare via, per favore.', de: 'Zwei Pizzas zum Mitnehmen, bitte.' },
    { it: 'Qui o da portare via? – Da portare via.', de: 'Hier oder zum Mitnehmen? – Zum Mitnehmen.' },
    { it: 'Un caffè da portare via, per favore.', de: 'Einen Kaffee zum Mitnehmen, bitte.' },
  ] },
  { wort: 'gratis', saetze: [
    { it: 'L’acqua è gratis, il caffè no.', de: 'Das Wasser ist kostenlos, der Kaffee nicht.' },
    { it: 'La domenica il museo è gratis.', de: 'Sonntags ist das Museum kostenlos.' },
    { it: 'Per i ragazzi il gelato è gratis!', de: 'Für die Kinder ist das Eis kostenlos!' },
  ] },

  // Päckchen 3
  { wort: 'il centesimo', saetze: [
    { it: 'Un euro ha cento centesimi.', de: 'Ein Euro hat hundert Cent.', form: 'centesimi' },
    { it: 'Il caffè costa un euro e venti centesimi.', de: 'Der Kaffee kostet einen Euro und zwanzig Cent.', form: 'centesimi' },
    { it: 'Ho solo cinquanta centesimi.', de: 'Ich habe nur fünfzig Cent.', form: 'centesimi' },
  ] },
  { wort: 'il bancomat', saetze: [
    { it: 'Non ho contanti: dov’è un bancomat?', de: 'Ich habe kein Bargeld: Wo ist ein Geldautomat?' },
    { it: 'Posso pagare con il bancomat?', de: 'Kann ich mit der Bankkarte bezahlen?' },
    { it: 'Il bancomat è vicino alla stazione.', de: 'Der Geldautomat ist in der Nähe vom Bahnhof.' },
  ] },
  { wort: 'al banco', saetze: [
    { it: 'Prendo il caffè al banco: costa meno.', de: 'Ich trinke den Kaffee an der Theke: Das kostet weniger.' },
    { it: 'Al banco o al tavolo, signora?', de: 'An der Theke oder am Tisch, meine Dame?' },
    { it: 'Gli italiani bevono il caffè al banco.', de: 'Die Italiener trinken den Kaffee an der Theke.', formen: { bevono: 'bere' } },
  ] },
  { wort: 'il portafoglio', saetze: [
    { it: 'I soldi sono nel portafoglio.', de: 'Das Geld ist im Geldbeutel.' },
    { it: 'Dov’è il mio portafoglio?', de: 'Wo ist mein Geldbeutel?' },
    { it: 'Nel portafoglio ho solo dieci euro.', de: 'Im Geldbeutel habe ich nur zehn Euro.' },
  ] },
  { wort: 'lo sconto', saetze: [
    { it: 'Oggi c’è uno sconto del venti per cento.', de: 'Heute gibt es zwanzig Prozent Rabatt.' },
    { it: 'Per gli studenti c’è uno sconto.', de: 'Für Studenten gibt es einen Rabatt.' },
    { it: 'Mi fa uno sconto, per favore?', de: 'Geben Sie mir bitte einen Rabatt?' },
  ] },
];

// Lektion 9 „La mia famiglia“ – Paare (madre / padre, figlio / figlia, fratello / sorella,
// marito / moglie, nonno / nonna) auf verschiedene Päckchen verteilt; Verben früh, damit
// die Sätze mit ihnen gebaut werden können
SAETZE.l03 = [
  // Päckchen 1
  { wort: 'la famiglia', saetze: [
    { it: 'La domenica pranzo sempre con la famiglia.', de: 'Sonntags esse ich immer mit der Familie zu Mittag.' },
    { it: 'La famiglia di Luca è molto simpatica.', de: 'Lucas Familie ist sehr sympathisch.' },
    { it: 'Questa è la foto della famiglia.', de: 'Das ist das Familienfoto.' },
  ] },
  { wort: 'la madre', saetze: [
    { it: 'La madre di Anna si chiama Giulia.', de: 'Annas Mutter heißt Giulia.' },
    { it: 'Mia madre è italiana.', de: 'Meine Mutter ist Italienerin.' },
    { it: 'Chiamo mia madre ogni sera.', de: 'Ich rufe jeden Abend meine Mutter an.' },
  ] },
  { wort: 'avere', saetze: [
    { it: 'Ho un cane e un gatto.', de: 'Ich habe einen Hund und eine Katze.', form: 'ho' },
    { it: 'Quanti anni hai? – Ho venti anni.', de: 'Wie alt bist du? – Ich bin zwanzig.', form: 'hai' },
    { it: 'Anche Marco ha due fratelli.', de: 'Auch Marco hat zwei Brüder.', form: 'ha' },
  ] },
  { wort: 'il figlio', saetze: [
    { it: 'La signora Rossi ha un figlio, si chiama Luca.', de: 'Frau Rossi hat einen Sohn, er heißt Luca.' },
    { it: 'Mio figlio ha dieci anni.', de: 'Mein Sohn ist zehn Jahre alt.' },
    { it: 'Hai figli? – Sì, due.', de: 'Hast du Kinder? – Ja, zwei.', form: 'figli' },
  ] },
  { wort: 'la sorella', saetze: [
    { it: 'Ho un fratello e una sorella.', de: 'Ich habe einen Bruder und eine Schwester.' },
    { it: 'Mia sorella abita a Roma.', de: 'Meine Schwester wohnt in Rom.' },
    { it: 'La sorella di Marco è molto simpatica.', de: 'Marcos Schwester ist sehr sympathisch.' },
  ] },

  // Päckchen 2
  { wort: 'il padre', saetze: [
    { it: 'Il padre di Luca si chiama Paolo.', de: 'Lucas Vater heißt Paolo.' },
    { it: 'Mio padre ha due sorelle.', de: 'Mein Vater hat zwei Schwestern.' },
    { it: 'Domenica è la festa del padre.', de: 'Sonntag ist Vatertag.' },
  ] },
  { wort: 'abitare', saetze: [
    { it: 'Dove abiti? – Abito a Milano.', de: 'Wo wohnst du? – Ich wohne in Mailand.', form: 'abiti' },
    { it: 'Mia figlia abita da sola.', de: 'Meine Tochter wohnt allein.', form: 'abita' },
    { it: 'Abitiamo vicino alla stazione.', de: 'Wir wohnen in der Nähe vom Bahnhof.', form: 'abitiamo' },
  ] },
  { wort: 'la figlia', saetze: [
    { it: 'Ho una figlia e un figlio.', de: 'Ich habe eine Tochter und einen Sohn.' },
    { it: 'La figlia di Anna va a scuola.', de: 'Annas Tochter geht zur Schule.' },
    { it: 'Mia figlia si chiama Sofia.', de: 'Meine Tochter heißt Sofia.' },
  ] },
  { wort: 'il marito', saetze: [
    { it: 'Questo è Paolo, mio marito.', de: 'Das ist Paolo, mein Mann.' },
    { it: 'Il marito di Anna lavora a Roma.', de: 'Annas Mann arbeitet in Rom.' },
    { it: 'Mio marito cucina molto bene.', de: 'Mein Mann kocht sehr gut.' },
  ] },
  { wort: 'il nonno', saetze: [
    { it: 'Il padre di mio padre è mio nonno.', de: 'Der Vater meines Vaters ist mein Großvater.' },
    { it: 'Il nonno abita da solo.', de: 'Opa wohnt allein.' },
    { it: 'I ragazzi sono dai nonni.', de: 'Die Kinder sind bei den Großeltern.', form: 'nonni' },
  ] },

  // Päckchen 3
  { wort: 'lavorare', saetze: [
    { it: 'Lavoro in un ufficio dalle nove alle cinque.', de: 'Ich arbeite von neun bis fünf in einem Büro.', form: 'lavoro' },
    { it: 'Dove lavori? – In un ristorante.', de: 'Wo arbeitest du? – In einem Restaurant.', form: 'lavori' },
    { it: 'Mia madre lavora in ospedale.', de: 'Meine Mutter arbeitet im Krankenhaus.', form: 'lavora' },
  ] },
  { wort: 'il fratello', saetze: [
    { it: 'Mio fratello è più grande di me.', de: 'Mein Bruder ist älter als ich.' },
    { it: 'Hai fratelli o sorelle?', de: 'Hast du Geschwister?', form: 'fratelli' },
    { it: 'Il fratello di Sofia lavora in banca.', de: 'Sofias Bruder arbeitet in einer Bank.' },
  ] },
  { wort: 'la moglie', saetze: [
    { it: 'La moglie di Paolo si chiama Anna.', de: 'Paolos Frau heißt Anna.' },
    { it: 'Mia moglie lavora in una scuola.', de: 'Meine Frau arbeitet in einer Schule.' },
    { it: 'Ti presento mia moglie, Giulia.', de: 'Ich stelle dir meine Frau Giulia vor.' },
  ] },
  { wort: 'la casa', saetze: [
    { it: 'Dopo il lavoro vado a casa.', de: 'Nach der Arbeit gehe ich nach Hause.' },
    { it: 'La casa dei nonni ha un giardino.', de: 'Das Haus der Großeltern hat einen Garten.' },
    { it: 'Oggi lavoro da casa.', de: 'Heute arbeite ich von zu Hause.' },
  ] },

  // Päckchen 4
  { wort: 'grande', saetze: [
    { it: 'La nostra casa è grande: ha cinque stanze.', de: 'Unser Haus ist groß: Es hat fünf Zimmer.' },
    { it: 'Abitiamo in una città grande.', de: 'Wir wohnen in einer großen Stadt.' },
    { it: 'Il gatto è piccolo, il cane è grande.', de: 'Die Katze ist klein, der Hund ist groß.' },
  ] },
  { wort: 'la nonna', saetze: [
    { it: 'La nonna fa la pasta in casa la domenica.', de: 'Oma macht sonntags die Nudeln selbst.' },
    { it: 'Mia nonna abita in montagna.', de: 'Meine Oma wohnt in den Bergen.' },
    { it: 'Mia nonna ha un gatto nero.', de: 'Meine Oma hat eine schwarze Katze.' },
  ] },
  { wort: 'il gatto', saetze: [
    { it: 'Il gatto dorme sul divano.', de: 'Die Katze schläft auf dem Sofa.' },
    { it: 'Hai un gatto o un cane?', de: 'Hast du eine Katze oder einen Hund?' },
    { it: 'I gatti della nonna sono tre.', de: 'Oma hat drei Katzen.', form: 'gatti' },
  ] },
  { wort: 'molto', saetze: [
    { it: 'Mio padre lavora molto.', de: 'Mein Vater arbeitet viel.' },
    { it: 'La pizza è molto buona.', de: 'Die Pizza ist sehr gut.' },
    { it: 'Ho molti cugini.', de: 'Ich habe viele Cousins.', form: 'molti' },
  ] },

  // Päckchen 5
  { wort: 'sempre', saetze: [
    { it: 'La domenica mangiamo sempre dalla nonna.', de: 'Sonntags essen wir immer bei Oma.', formen: { mangiamo: 'mangiare' } },
    { it: 'Mio fratello arriva sempre tardi.', de: 'Mein Bruder kommt immer zu spät.' },
    { it: 'Il gatto dorme sempre sul letto.', de: 'Die Katze schläft immer auf dem Bett.' },
  ] },
  { wort: 'mio', saetze: [
    { it: 'Questo è mio fratello, e questa è mia sorella.', de: 'Das ist mein Bruder, und das ist meine Schwester.' },
    { it: 'Il mio gatto si chiama Leo.', de: 'Meine Katze heißt Leo.' },
    { it: 'I miei nonni abitano in Sicilia.', de: 'Meine Großeltern wohnen in Sizilien.', form: 'miei' },
  ] },
  { wort: 'tuo', saetze: [
    { it: 'Come si chiama tuo fratello?', de: 'Wie heißt dein Bruder?' },
    { it: 'Dove abita tua sorella?', de: 'Wo wohnt deine Schwester?', form: 'tua' },
    { it: 'Il tuo gatto è molto bello!', de: 'Deine Katze ist sehr schön!' },
  ] },
  { wort: 'noi', saetze: [
    { it: 'Noi abitiamo a Roma, e voi?', de: 'Wir wohnen in Rom, und ihr?' },
    { it: 'Stasera la nonna mangia da noi.', de: 'Heute Abend isst Oma bei uns.' },
    { it: 'Noi abbiamo due figli.', de: 'Wir haben zwei Kinder.' },
  ] },
];

// Lektion 10 „I parenti“ – Paare (zio / zia, cugino / cugina, fidanzato / fidanzata,
// papà / mamma, sposato / divorziato) auf verschiedene Päckchen verteilt
SAETZE.l03a = [
  // Päckchen 1
  { wort: 'i genitori', saetze: [
    { it: 'I miei genitori abitano a Napoli, io a Milano.', de: 'Meine Eltern wohnen in Neapel, ich in Mailand.' },
    { it: 'I genitori di Marco lavorano in un ristorante.', de: 'Marcos Eltern arbeiten in einem Restaurant.' },
    { it: 'Stasera ceno dai miei genitori.', de: 'Heute Abend esse ich bei meinen Eltern.' },
  ] },
  { wort: 'lo zio', saetze: [
    { it: 'Il fratello di mia madre è mio zio.', de: 'Der Bruder meiner Mutter ist mein Onkel.' },
    { it: 'Mio zio ha un ristorante a Bologna.', de: 'Mein Onkel hat ein Restaurant in Bologna.' },
    { it: 'Lo zio Paolo arriva sempre con un regalo.', de: 'Onkel Paolo kommt immer mit einem Geschenk.' },
  ] },
  { wort: 'sposato', saetze: [
    { it: 'Mio fratello è sposato e ha due figli.', de: 'Mein Bruder ist verheiratet und hat zwei Kinder.' },
    { it: 'Sei sposata? – No, non ancora.', de: 'Bist du verheiratet? – Nein, noch nicht.', form: 'sposata' },
    { it: 'Mio zio non è sposato, abita da solo.', de: 'Mein Onkel ist nicht verheiratet, er wohnt allein.' },
  ] },
  { wort: 'il cugino', saetze: [
    { it: 'Il figlio di mio zio è mio cugino.', de: 'Der Sohn meines Onkels ist mein Cousin.' },
    { it: 'Mio cugino abita a Torino, vicino ai nonni.', de: 'Mein Cousin wohnt in Turin, in der Nähe der Großeltern.' },
    { it: 'Ho tre cugini e una sorella.', de: 'Ich habe drei Cousins und eine Schwester.', form: 'cugini' },
  ] },
  { wort: 'la mamma', saetze: [
    { it: 'Mamma, dov’è il mio telefono?', de: 'Mama, wo ist mein Telefon?' },
    { it: 'La mamma di Sofia lavora in ospedale.', de: 'Sofias Mama arbeitet im Krankenhaus.' },
    { it: 'Ciao mamma, arrivo alle otto!', de: 'Hallo Mama, ich komme um acht!' },
  ] },

  // Päckchen 2
  { wort: 'il papà', saetze: [
    { it: 'Papà, posso uscire stasera?', de: 'Papa, darf ich heute Abend ausgehen?' },
    { it: 'Il papà di Luca fa il cuoco.', de: 'Lucas Papa ist Koch.' },
    { it: 'Questo è il mio papà, si chiama Giorgio.', de: 'Das ist mein Papa, er heißt Giorgio.' },
  ] },
  { wort: 'la zia', saetze: [
    { it: 'La sorella di mio padre è mia zia.', de: 'Die Schwester meines Vaters ist meine Tante.' },
    { it: 'Mia zia abita in Sicilia, a Palermo.', de: 'Meine Tante wohnt auf Sizilien, in Palermo.' },
    { it: 'La zia Maria fa una torta buonissima.', de: 'Tante Maria macht einen super leckeren Kuchen.' },
  ] },
  { wort: 'il fidanzato', saetze: [
    { it: 'Questo è Marco, il mio fidanzato.', de: 'Das ist Marco, mein Freund.' },
    { it: 'Il fidanzato di mia sorella è molto simpatico.', de: 'Der Freund meiner Schwester ist sehr sympathisch.' },
    { it: 'Hai un fidanzato? – Sì, si chiama Paolo.', de: 'Hast du einen Freund? – Ja, er heißt Paolo.' },
  ] },
  { wort: 'il nipote', saetze: [
    { it: 'Il figlio di mio fratello è mio nipote.', de: 'Der Sohn meines Bruders ist mein Neffe.' },
    { it: 'La nonna ha cinque nipoti.', de: 'Oma hat fünf Enkel.', form: 'nipoti' },
    { it: 'Mio nipote ha sei anni e va a scuola.', de: 'Mein Neffe ist sechs und geht zur Schule.' },
  ] },
  { wort: 'il gemello', saetze: [
    { it: 'Ho un fratello gemello, si chiama Luca.', de: 'Ich habe einen Zwillingsbruder, er heißt Luca.' },
    { it: 'Mia sorella ha due gemelli di tre anni.', de: 'Meine Schwester hat dreijährige Zwillinge.', form: 'gemelli' },
    { it: 'Sei il gemello di Marco? – Sì, sono suo fratello.', de: 'Bist du Marcos Zwilling? – Ja, ich bin sein Bruder.' },
  ] },

  // Päckchen 3
  { wort: 'la cugina', saetze: [
    { it: 'La figlia di mia zia è mia cugina.', de: 'Die Tochter meiner Tante ist meine Cousine.' },
    { it: 'Mia cugina studia a Bologna.', de: 'Meine Cousine studiert in Bologna.' },
    { it: 'Stasera vado alla festa di mia cugina.', de: 'Heute Abend gehe ich zur Party meiner Cousine.' },
  ] },
  { wort: 'la suocera', saetze: [
    { it: 'La madre di mio marito è mia suocera.', de: 'Die Mutter meines Mannes ist meine Schwiegermutter.' },
    { it: 'Mia suocera cucina molto bene.', de: 'Meine Schwiegermutter kocht sehr gut.' },
    { it: 'Arriva la suocera: pulisco la casa!', de: 'Die Schwiegermutter kommt: Ich putze das Haus!' },
  ] },
  { wort: 'divorziato', saetze: [
    { it: 'I genitori di Luca sono divorziati.', de: 'Lucas Eltern sind geschieden.', form: 'divorziati' },
    { it: 'Mia zia è divorziata da due anni.', de: 'Meine Tante ist seit zwei Jahren geschieden.', form: 'divorziata' },
    { it: 'Sei sposata? – No, sono divorziata.', de: 'Bist du verheiratet? – Nein, ich bin geschieden.', form: 'divorziata' },
  ] },
  { wort: 'la fidanzata', saetze: [
    { it: 'Mio cugino ha una nuova fidanzata, si chiama Sara.', de: 'Mein Cousin hat eine neue Freundin, sie heißt Sara.' },
    { it: 'La fidanzata di mio fratello è di Roma.', de: 'Die Freundin meines Bruders ist aus Rom.' },
    { it: 'Stasera ceno con la mia fidanzata.', de: 'Heute Abend esse ich mit meiner Freundin.' },
  ] },
  { wort: 'il parente', saetze: [
    { it: 'A Natale ceno con tutti i parenti.', de: 'An Weihnachten esse ich mit allen Verwandten.', form: 'parenti' },
    { it: 'Ho molti parenti in Sicilia.', de: 'Ich habe viele Verwandte auf Sizilien.', form: 'parenti' },
    { it: 'È un parente di tua madre?', de: 'Ist er ein Verwandter deiner Mutter?' },
  ] },
];

// Lektion 11 „Com’è?“ – Gegensätze (simpatico / antipatico, biondo / moro, allegro / serio,
// timido / divertente) auf verschiedene Päckchen verteilt; i capelli früh für biondo / moro
SAETZE.l03b = [
  // Päckchen 1
  { wort: 'i capelli', saetze: [
    { it: 'Mia figlia ha i capelli neri, come la mamma.', de: 'Meine Tochter hat schwarze Haare, wie ihre Mama.' },
    { it: 'Il nonno non ha più capelli.', de: 'Opa hat keine Haare mehr.' },
    { it: 'Mio padre ha i capelli bianchi.', de: 'Mein Vater hat weiße Haare.' },
  ] },
  { wort: 'simpatico', saetze: [
    { it: 'Il nuovo collega è molto simpatico.', de: 'Der neue Kollege ist sehr nett.' },
    { it: 'Tua cugina è simpatica!', de: 'Deine Cousine ist nett!', form: 'simpatica' },
    { it: 'I tuoi amici sono simpatici.', de: 'Deine Freunde sind nett.', form: 'simpatici' },
  ] },
  { wort: 'biondo', saetze: [
    { it: 'Mio nipote ha i capelli biondi.', de: 'Mein Neffe hat blonde Haare.', form: 'biondi' },
    { it: 'Mia cugina è bionda come sua madre.', de: 'Meine Cousine ist blond wie ihre Mutter.', form: 'bionda' },
    { it: 'Chi è quel ragazzo biondo?', de: 'Wer ist der blonde Junge da?' },
  ] },
  { wort: 'timido', saetze: [
    { it: 'Mio figlio è timido: non parla molto.', de: 'Mein Sohn ist schüchtern: Er redet nicht viel.' },
    { it: 'Non essere timida, parla con noi!', de: 'Sei nicht schüchtern, rede mit uns!', form: 'timida' },
    { it: 'Mio fratello è timido con le ragazze.', de: 'Mein Bruder ist bei Mädchen schüchtern.' },
  ] },
  { wort: 'magro', saetze: [
    { it: 'Il gatto è magro: mangia poco.', de: 'Die Katze ist dünn: Sie frisst wenig.' },
    { it: 'Mia zia è alta e magra.', de: 'Meine Tante ist groß und schlank.', form: 'magra' },
    { it: 'Il cane del vicino è molto magro.', de: 'Der Hund des Nachbarn ist sehr dünn.' },
  ] },

  // Päckchen 2
  { wort: 'gli occhiali', saetze: [
    { it: 'Dove sono i miei occhiali?', de: 'Wo ist meine Brille?' },
    { it: 'Non trovo gli occhiali e non vedo bene.', de: 'Ich finde die Brille nicht und sehe nicht gut.' },
    { it: 'Il nonno porta gli occhiali per leggere.', de: 'Opa trägt zum Lesen eine Brille.' },
  ] },
  { wort: 'antipatico', saetze: [
    { it: 'Il nuovo vicino è un po’ antipatico.', de: 'Der neue Nachbar ist ein bisschen unsympathisch.' },
    { it: 'Non è antipatica, è solo timida.', de: 'Sie ist nicht unsympathisch, sie ist nur schüchtern.', form: 'antipatica' },
    { it: 'Perché sei così antipatico oggi?', de: 'Warum bist du heute so unfreundlich?' },
  ] },
  { wort: 'carino', saetze: [
    { it: 'Che carino il tuo cane!', de: 'Wie süß dein Hund ist!' },
    { it: 'Il tuo fidanzato è molto carino.', de: 'Dein Freund ist sehr hübsch.' },
    { it: 'Abitiamo in una casa piccola ma carina.', de: 'Wir wohnen in einem kleinen, aber hübschen Haus.', form: 'carina' },
  ] },
  { wort: 'allegro', saetze: [
    { it: 'Mia nonna è sempre allegra.', de: 'Meine Oma ist immer fröhlich.', form: 'allegra' },
    { it: 'Oggi sei molto allegro: perché?', de: 'Heute bist du sehr fröhlich: Warum?' },
    { it: 'I miei figli sono sempre allegri.', de: 'Meine Kinder sind immer fröhlich.', form: 'allegri' },
  ] },
  { wort: 'intelligente', saetze: [
    { it: 'Il mio cane è molto intelligente.', de: 'Mein Hund ist sehr klug.' },
    { it: 'Tua figlia è intelligente e simpatica.', de: 'Deine Tochter ist klug und nett.' },
    { it: 'È una domanda intelligente.', de: 'Das ist eine kluge Frage.' },
  ] },

  // Päckchen 3
  { wort: 'la barba', saetze: [
    { it: 'Mio padre ha la barba bianca.', de: 'Mein Vater hat einen weißen Bart.' },
    { it: 'Il nuovo collega ha la barba e gli occhiali.', de: 'Der neue Kollege hat einen Bart und eine Brille.' },
    { it: 'Ti fai la barba ogni mattina?', de: 'Rasierst du dich jeden Morgen?' },
  ] },
  { wort: 'moro', saetze: [
    { it: 'Mia sorella è bionda, io sono mora.', de: 'Meine Schwester ist blond, ich bin dunkelhaarig.', form: 'mora' },
    { it: 'Il fidanzato di Anna è alto e moro.', de: 'Annas Freund ist groß und dunkelhaarig.' },
    { it: 'Nella mia famiglia siamo tutti mori.', de: 'In meiner Familie sind wir alle dunkelhaarig.', form: 'mori' },
  ] },
  { wort: 'cattivo', saetze: [
    { it: 'Questo caffè è cattivo!', de: 'Dieser Kaffee schmeckt schlecht!' },
    { it: 'Il cane non è cattivo, è solo grande.', de: 'Der Hund ist nicht böse, er ist nur groß.' },
    { it: 'Questa pizza è cattiva.', de: 'Diese Pizza schmeckt nicht.', form: 'cattiva' },
  ] },
  { wort: 'serio', saetze: [
    { it: 'Il professore è molto serio.', de: 'Der Lehrer ist sehr ernst.' },
    { it: 'Sei serio? – Sì, è vero!', de: 'Meinst du das ernst? – Ja, es stimmt!' },
    { it: 'Mia sorella è seria, io sono allegro.', de: 'Meine Schwester ist ernst, ich bin fröhlich.', form: 'seria' },
  ] },
  { wort: 'divertente', saetze: [
    { it: 'Mio zio è molto divertente.', de: 'Mein Onkel ist sehr lustig.' },
    { it: 'Il nonno è serio, ma anche divertente.', de: 'Opa ist ernst, aber auch lustig.' },
    { it: 'È un gioco divertente per i ragazzi.', de: 'Das ist ein lustiges Spiel für die Kinder.' },
  ] },
];

// Lektion 12 „Gli animali“ – Tiere und was man mit ihnen tut; dare da mangiare und
// la gabbia früh, damit die Sätze damit gebaut werden können
SAETZE.l03c = [
  // Päckchen 1
  { wort: 'il coniglio', saetze: [
    { it: 'Mia figlia ha un coniglio bianco.', de: 'Meine Tochter hat ein weißes Kaninchen.' },
    { it: 'Il coniglio mangia le carote.', de: 'Das Kaninchen frisst die Karotten.' },
    { it: 'Come si chiama il tuo coniglio?', de: 'Wie heißt dein Kaninchen?' },
    { it: 'Il coniglio di Marta è molto timido.', de: 'Martas Kaninchen ist sehr schüchtern.' },
    { it: 'Abbiamo due conigli in giardino.', de: 'Wir haben zwei Kaninchen im Garten.', form: 'conigli', formen: { conigli: 'coniglio' } },
  ] },
  { wort: 'dare da mangiare', saetze: [
    { it: 'La mattina do da mangiare al gatto.', de: 'Morgens füttere ich die Katze.', form: 'do da mangiare', formen: { do: 'dare' } },
    { it: 'Chi dà da mangiare al coniglio?', de: 'Wer füttert das Kaninchen?', form: 'dà da mangiare', formen: { 'dà': 'dare' } },
    { it: 'Puoi dare da mangiare al cane stasera?', de: 'Kannst du heute Abend den Hund füttern?', auch: ['Kannst du den Hund heute Abend füttern?'] },
    { it: 'Mia nonna dà da mangiare al gatto ogni mattina.', de: 'Meine Oma füttert jeden Morgen die Katze.', auch: ['Meine Oma füttert die Katze jeden Morgen.'], form: 'dà da mangiare', formen: { 'dà': 'dare' } },
    { it: 'Diamo da mangiare ai gatti del quartiere.', de: 'Wir füttern die Katzen im Viertel.', form: 'diamo da mangiare', formen: { diamo: 'dare' } },
  ] },
  { wort: 'la gabbia', saetze: [
    { it: 'Il coniglio dorme nella sua gabbia.', de: 'Das Kaninchen schläft in seinem Käfig.' },
    { it: 'La gabbia è troppo piccola per il coniglio.', de: 'Der Käfig ist zu klein für das Kaninchen.' },
    { it: 'Pulisco la gabbia ogni settimana.', de: 'Ich mache den Käfig jede Woche sauber.' },
    { it: 'Compro una gabbia nuova per il coniglio.', de: 'Ich kaufe einen neuen Käfig für das Kaninchen.' },
    { it: 'La gabbia è aperta: dov’è il coniglio?', de: 'Der Käfig ist offen: Wo ist das Kaninchen?' },
  ] },
  { wort: 'il cavallo', saetze: [
    { it: 'Mio zio ha tre cavalli.', de: 'Mein Onkel hat drei Pferde.', form: 'cavalli' },
    { it: 'Il cavallo mangia una mela.', de: 'Das Pferd frisst einen Apfel.' },
    { it: 'Ti piace andare a cavallo?', de: 'Reitest du gern?' },
    { it: 'Il cavallo è nero e molto bello.', de: 'Das Pferd ist schwarz und sehr schön.' },
    { it: 'Vicino al lago ci sono due cavalli.', de: 'In der Nähe des Sees sind zwei Pferde.', form: 'cavalli' },
  ] },
  { wort: 'il veterinario', saetze: [
    { it: 'Il gatto sta male: andiamo dal veterinario.', de: 'Die Katze ist krank: Wir gehen zum Tierarzt.' },
    { it: 'Il veterinario è molto bravo con i gatti.', de: 'Der Tierarzt kann sehr gut mit Katzen.' },
    { it: 'Mia cugina fa la veterinaria.', de: 'Meine Cousine ist Tierärztin.', form: 'veterinaria' },
    { it: 'Domani porto il coniglio dal veterinario.', de: 'Morgen bringe ich das Kaninchen zum Tierarzt.' },
    { it: 'Il veterinario è aperto anche il sabato.', de: 'Die Tierarztpraxis hat auch samstags offen.' },
  ] },

  // Päckchen 2
  { wort: "l'uccello", saetze: [
    { it: 'C’è un uccello sul balcone.', de: 'Auf dem Balkon ist ein Vogel.' },
    { it: 'La mattina gli uccelli cantano.', de: 'Morgens singen die Vögel.', form: 'uccelli' },
    { it: 'Mia nonna ha un uccello giallo in gabbia.', de: 'Meine Oma hat einen gelben Vogel im Käfig.' },
    { it: 'L’uccello è nella gabbia.', de: 'Der Vogel ist im Käfig.' },
    { it: 'Questo uccello è piccolo e blu.', de: 'Dieser Vogel ist klein und blau.' },
  ] },
  { wort: 'il cucciolo', saetze: [
    { it: 'Il nostro cane ha cinque cuccioli!', de: 'Unsere Hündin hat fünf Junge!', form: 'cuccioli' },
    { it: 'Che carino questo cucciolo!', de: 'Wie süß dieser Welpe ist!' },
    { it: 'Il cucciolo dorme vicino alla mamma.', de: 'Das Junge schläft neben der Mama.' },
    { it: 'Vorrei un cucciolo di cane.', de: 'Ich hätte gern einen Hundewelpen.' },
    { it: 'I cuccioli dormono tutto il giorno.', de: 'Die Jungen schlafen den ganzen Tag.', form: 'cuccioli' },
  ] },
  { wort: 'accarezzare', saetze: [
    { it: 'Posso accarezzare il tuo cane?', de: 'Darf ich deinen Hund streicheln?' },
    { it: 'Mia figlia accarezza il coniglio.', de: 'Meine Tochter streichelt das Kaninchen.', form: 'accarezza' },
    { it: 'Accarezzo il gatto e lui dorme.', de: 'Ich streichle die Katze, und sie schläft.', form: 'accarezzo' },
    { it: 'Posso accarezzare il gatto?', de: 'Darf ich die Katze streicheln?' },
    { it: 'Mia figlia accarezza il cavallo.', de: 'Meine Tochter streichelt das Pferd.', form: 'accarezza' },
  ] },
  { wort: 'il criceto', saetze: [
    { it: 'Mio figlio vuole un criceto.', de: 'Mein Sohn will einen Hamster.' },
    { it: 'Il criceto corre nella gabbia.', de: 'Der Hamster rennt im Käfig herum.' },
    { it: 'Di notte il criceto non dorme.', de: 'Nachts schläft der Hamster nicht.' },
    { it: 'Il criceto dorme di giorno.', de: 'Der Hamster schläft tagsüber.' },
    { it: 'Il criceto mangia una carota.', de: 'Der Hamster frisst eine Karotte.' },
  ] },

  // Päckchen 3
  { wort: 'il pelo', saetze: [
    { it: 'Il gatto ha il pelo nero e bianco.', de: 'Die Katze hat schwarz-weißes Fell.' },
    { it: 'Il cane del nonno ha il pelo bianco.', de: 'Opas Hund hat weißes Fell.' },
    { it: 'Il pelo del coniglio è molto bello.', de: 'Das Fell des Kaninchens ist sehr schön.' },
    { it: 'Il gatto ha il pelo nero.', de: 'Die Katze hat schwarzes Fell.' },
    { it: 'Il pelo del cavallo è marrone.', de: 'Das Fell des Pferdes ist braun.' },
  ] },
  { wort: "l'acquario", saetze: [
    { it: 'Nel salotto c’è un grande acquario.', de: 'Im Wohnzimmer steht ein großes Aquarium.' },
    { it: 'Mio figlio ha un acquario con dieci pesci.', de: 'Mein Sohn hat ein Aquarium mit zehn Fischen.' },
    { it: 'Ogni settimana pulisco l’acquario.', de: 'Jede Woche mache ich das Aquarium sauber.' },
    { it: 'L’acquario è pieno di pesci.', de: 'Das Aquarium ist voller Fische.' },
    { it: 'Andiamo all’acquario di Genova?', de: 'Gehen wir ins Aquarium von Genua?' },
  ] },
  { wort: 'portare fuori', saetze: [
    { it: 'La sera porto fuori il cane.', de: 'Abends gehe ich mit dem Hund raus.', form: 'porto fuori' },
    { it: 'Chi porta fuori il cane oggi?', de: 'Wer geht heute mit dem Hund raus?', form: 'porta fuori' },
    { it: 'Puoi portare fuori il cane, per favore?', de: 'Kannst du bitte mit dem Hund rausgehen?' },
    { it: 'Porto fuori il cane tre volte al giorno.', de: 'Ich gehe dreimal am Tag mit dem Hund raus.', form: 'porto fuori' },
    { it: 'Oggi porti fuori tu il cane?', de: 'Gehst du heute mit dem Hund raus?', form: 'porti fuori' },
  ] },
  { wort: 'la tartaruga', saetze: [
    { it: 'La tartaruga mangia l’insalata.', de: 'Die Schildkröte frisst den Salat.' },
    { it: 'Mio nonno ha una tartaruga di cinquanta anni.', de: 'Mein Opa hat eine fünfzigjährige Schildkröte.' },
    { it: 'La tartaruga dorme tutto l’inverno.', de: 'Die Schildkröte schläft den ganzen Winter.' },
    { it: 'La tartaruga vive in giardino.', de: 'Die Schildkröte lebt im Garten.' },
    { it: 'Dov’è la tartaruga? Sotto il tavolo!', de: 'Wo ist die Schildkröte? Unter dem Tisch!' },
  ] },
];

// Lektion 13 „Tempo libero“ – Tageszeiten und Wochentage auf verschiedene Päckchen verteilt
// (oggi / domani, sabato / domenica, il pomeriggio / la sera); guardare nach la sera
SAETZE.l04 = [
  // Päckchen 1
  { wort: 'il tempo libero', saetze: [
    { it: 'Nel tempo libero leggo un libro.', de: 'In der Freizeit lese ich ein Buch.' },
    { it: 'Cosa fai nel tempo libero?', de: 'Was machst du in der Freizeit?' },
    { it: 'Mia sorella ha poco tempo libero.', de: 'Meine Schwester hat wenig Freizeit.' },
    { it: 'Nel tempo libero vado in palestra.', de: 'In der Freizeit gehe ich ins Fitnessstudio.' },
    { it: 'Oggi ho tanto tempo libero.', de: 'Heute habe ich viel Freizeit.' },
  ] },
  { wort: 'oggi', saetze: [
    { it: 'Oggi è il compleanno di Marco.', de: 'Heute hat Marco Geburtstag.' },
    { it: 'Oggi non lavoro.', de: 'Heute arbeite ich nicht.' },
    { it: 'Che cosa mangiamo oggi?', de: 'Was essen wir heute?' },
    { it: 'Oggi fa caldo.', de: 'Heute ist es warm.' },
    { it: 'Oggi mio fratello è a casa.', de: 'Heute ist mein Bruder zu Hause.' },
  ] },
  { wort: 'sabato', saetze: [
    { it: 'Sabato non lavoro, vado al mercato.', de: 'Am Samstag arbeite ich nicht, ich gehe auf den Markt.' },
    { it: 'Il sabato mangiamo la pizza con i nonni.', de: 'Samstags essen wir Pizza mit den Großeltern.' },
    { it: 'Sabato c’è una festa a casa di Giulia.', de: 'Am Samstag ist ein Fest bei Giulia.' },
    { it: 'Ci vediamo sabato?', de: 'Sehen wir uns am Samstag?' },
    { it: 'Il sabato mattina vado al mercato.', de: 'Samstagmorgens gehe ich auf den Markt.' },
  ] },
  { wort: 'giocare', saetze: [
    { it: 'I ragazzi giocano nel parco.', de: 'Die Jungen spielen im Park.', form: 'giocano' },
    { it: 'Giochi a tennis?', de: 'Spielst du Tennis?', form: 'giochi' },
    { it: 'Il sabato gioco a calcio con mio fratello.', de: 'Samstags spiele ich mit meinem Bruder Fußball.', auch: ['Samstags spiele ich Fußball mit meinem Bruder.'], form: 'gioco' },
    { it: 'Giochiamo a carte?', de: 'Spielen wir Karten?', form: 'giochiamo' },
    { it: 'Mio figlio gioca con il computer.', de: 'Mein Sohn spielt am Computer.', form: 'gioca' },
  ] },
  { wort: 'il cane', saetze: [
    { it: 'Il cane di Luca si chiama Rex.', de: 'Lucas Hund heißt Rex.' },
    { it: 'Il nostro cane gioca con il gatto.', de: 'Unser Hund spielt mit der Katze.' },
    { it: 'Hai un cane?', de: 'Hast du einen Hund?' },
    { it: 'Il cane dorme sul divano.', de: 'Der Hund schläft auf dem Sofa.' },
    { it: 'Abbiamo un cane e due gatti.', de: 'Wir haben einen Hund und zwei Katzen.' },
  ] },

  // Päckchen 2
  { wort: 'il pomeriggio', saetze: [
    { it: 'Il pomeriggio faccio i compiti.', de: 'Nachmittags mache ich die Hausaufgaben.' },
    { it: 'Oggi pomeriggio vado in piscina.', de: 'Heute Nachmittag gehe ich ins Schwimmbad.' },
    { it: 'Ci vediamo sabato pomeriggio?', de: 'Sehen wir uns am Samstagnachmittag?' },
    { it: 'Il pomeriggio dormo un po’.', de: 'Nachmittags schlafe ich ein bisschen.' },
    { it: 'Il negozio apre il pomeriggio alle quattro.', de: 'Das Geschäft öffnet nachmittags um vier.' },
  ] },
  { wort: 'domani', saetze: [
    { it: 'Oggi lavoro, ma domani sono libera.', de: 'Heute arbeite ich, aber morgen habe ich frei.' },
    { it: 'Domani andiamo al lago.', de: 'Morgen fahren wir an den See.' },
    { it: 'A che ora parti domani?', de: 'Um wie viel Uhr fährst du morgen los?' },
    { it: 'Domani è sabato.', de: 'Morgen ist Samstag.' },
    { it: 'Domani gioco a tennis con Paolo.', de: 'Morgen spiele ich mit Paolo Tennis.', auch: ['Morgen spiele ich Tennis mit Paolo.'] },
  ] },
  { wort: 'domenica', saetze: [
    { it: 'La domenica mangiamo dai nonni.', de: 'Sonntags essen wir bei den Großeltern.' },
    { it: 'Domenica andiamo in montagna.', de: 'Am Sonntag fahren wir in die Berge.' },
    { it: 'Il museo è chiuso la domenica.', de: 'Das Museum ist sonntags geschlossen.' },
    { it: 'Domenica è il compleanno di mia madre.', de: 'Am Sonntag hat meine Mutter Geburtstag.' },
    { it: 'Che cosa fai domenica?', de: 'Was machst du am Sonntag?' },
  ] },
  { wort: 'nuotare', saetze: [
    { it: 'In estate nuoto nel lago.', de: 'Im Sommer schwimme ich im See.', form: 'nuoto' },
    { it: 'Mio figlio nuota molto bene.', de: 'Mein Sohn schwimmt sehr gut.', form: 'nuota' },
    { it: 'Ti piace nuotare?', de: 'Schwimmst du gern?' },
    { it: 'Nuoti bene?', de: 'Schwimmst du gut?', form: 'nuoti' },
    { it: 'Oggi nuotiamo in piscina.', de: 'Heute schwimmen wir im Schwimmbad.', form: 'nuotiamo' },
  ] },
  { wort: 'ascoltare', saetze: [
    { it: 'In macchina ascolto la musica.', de: 'Im Auto höre ich Musik.', form: 'ascolto' },
    { it: 'Ascolta, ho una domanda.', de: 'Hör mal, ich habe eine Frage.', form: 'ascolta' },
    { it: 'I ragazzi non ascoltano il professore.', de: 'Die Jungen hören dem Lehrer nicht zu.', form: 'ascoltano' },
    { it: 'Ti piace ascoltare musica?', de: 'Hörst du gern Musik?' },
    { it: 'Ascoltiamo una canzone?', de: 'Hören wir ein Lied?', form: 'ascoltiamo' },
  ] },

  // Päckchen 3
  { wort: 'la sera', saetze: [
    { it: 'La sera ceno con la mia famiglia.', de: 'Abends esse ich mit meiner Familie.' },
    { it: 'Domani sera c’è un concerto in piazza.', de: 'Morgen Abend gibt es ein Konzert auf der Piazza.' },
    { it: 'Di sera la città è molto bella.', de: 'Abends ist die Stadt sehr schön.' },
    { it: 'La sera sono sempre stanca.', de: 'Abends bin ich immer müde.' },
    { it: 'Sabato sera c’è una festa.', de: 'Am Samstagabend ist ein Fest.' },
  ] },
  { wort: 'il fine settimana', saetze: [
    { it: 'Il fine settimana non lavoro.', de: 'Am Wochenende arbeite ich nicht.' },
    { it: 'Cosa fate il fine settimana?', de: 'Was macht ihr am Wochenende?' },
    { it: 'Questo fine settimana andiamo in montagna.', de: 'Dieses Wochenende fahren wir in die Berge.' },
    { it: 'Buon fine settimana!', de: 'Schönes Wochenende!' },
    { it: 'Il fine settimana dormo tanto.', de: 'Am Wochenende schlafe ich viel.' },
  ] },
  { wort: 'piacere', saetze: [
    { it: 'Mi piace molto nuotare.', de: 'Ich schwimme sehr gern.', form: 'piace' },
    { it: 'Ti piacciono i gatti?', de: 'Magst du Katzen?', form: 'piacciono' },
    { it: 'A Marco non piace il caffè.', de: 'Marco mag keinen Kaffee.', form: 'piace' },
    { it: 'Ti piace questo film?', de: 'Gefällt dir dieser Film?', form: 'piace' },
    { it: 'Mi piacciono i cani.', de: 'Ich mag Hunde.', form: 'piacciono' },
  ] },
  { wort: 'guardare', saetze: [
    { it: 'La sera guardo un film.', de: 'Abends schaue ich einen Film.', form: 'guardo' },
    { it: 'Guarda, c’è un cane!', de: 'Schau, da ist ein Hund!', form: 'guarda' },
    { it: 'I nonni guardano la televisione.', de: 'Die Großeltern sehen fern.', form: 'guardano' },
    { it: 'Guardiamo la partita insieme?', de: 'Schauen wir das Spiel zusammen?', auch: ['Schauen wir zusammen das Spiel?'], form: 'guardiamo' },
    { it: 'Mio padre guarda sempre il calcio.', de: 'Mein Vater schaut immer Fußball.', form: 'guarda' },
  ] },

  // Päckchen 4
  { wort: "l'ora", saetze: [
    { it: 'Studio italiano un’ora al giorno.', de: 'Ich lerne eine Stunde am Tag Italienisch.', auch: ['Ich lerne am Tag eine Stunde Italienisch.'] },
    { it: 'Scusi, che ora è?', de: 'Entschuldigung, wie spät ist es?' },
    { it: 'A che ora apre il museo?', de: 'Um wie viel Uhr öffnet das Museum?' },
    { it: 'Ho un’ora libera.', de: 'Ich habe eine Stunde frei.' },
    { it: 'Lavoro otto ore al giorno.', de: 'Ich arbeite acht Stunden am Tag.', form: 'ore' },
  ] },
  { wort: 'la passeggiata', saetze: [
    { it: 'Dopo cena facciamo una passeggiata.', de: 'Nach dem Abendessen machen wir einen Spaziergang.' },
    { it: 'La domenica faccio una passeggiata con il cane.', de: 'Sonntags gehe ich mit dem Hund spazieren.' },
    { it: 'Andiamo a fare una passeggiata nel parco?', de: 'Gehen wir im Park spazieren?' },
    { it: 'Che bella passeggiata!', de: 'Was für ein schöner Spaziergang!' },
    { it: 'Facciamo una passeggiata in centro?', de: 'Machen wir einen Spaziergang in der Stadt?' },
  ] },
  { wort: 'parlare', saetze: [
    { it: 'Parlo italiano e tedesco.', de: 'Ich spreche Italienisch und Deutsch.', form: 'parlo' },
    { it: 'Mia nonna parla molto.', de: 'Meine Oma redet viel.', form: 'parla' },
    { it: 'Con chi parli al telefono?', de: 'Mit wem sprichst du am Telefon?', form: 'parli' },
    { it: 'Parliamo italiano!', de: 'Lass uns Italienisch sprechen!', form: 'parliamo' },
    { it: 'Parli tedesco?', de: 'Sprichst du Deutsch?', form: 'parli' },
  ] },
  { wort: 'voi', saetze: [
    { it: 'Noi andiamo al parco. E voi?', de: 'Wir gehen in den Park. Und ihr?' },
    { it: 'Voi giocate a tennis?', de: 'Spielt ihr Tennis?' },
    { it: 'Di dove siete voi?', de: 'Woher kommt ihr?' },
    { it: 'Voi siete di Roma?', de: 'Seid ihr aus Rom?' },
    { it: 'Voi avete un cane?', de: 'Habt ihr einen Hund?' },
  ] },
];

// Lektion 14 „Che ore sono?“ – Wochentage auf alle Päckchen verteilt;
// in punto / il quarto / il mezzogiorno / la mezzanotte nacheinander, damit die Uhrzeiten wachsen
SAETZE.l04a = [
  // Päckchen 1
  { wort: 'lunedì', saetze: [
    { it: 'Lunedì inizio un nuovo lavoro.', de: 'Am Montag fange ich eine neue Arbeit an.' },
    { it: 'Il lunedì la pizzeria è chiusa.', de: 'Montags ist die Pizzeria geschlossen.' },
    { it: 'Ci vediamo lunedì!', de: 'Wir sehen uns am Montag!' },
    { it: 'Lunedì vado dal dottore.', de: 'Am Montag gehe ich zum Arzt.' },
    { it: 'Il lunedì mattina sono sempre stanco.', de: 'Montagmorgens bin ich immer müde.' },
  ] },
  { wort: 'che ore sono?', saetze: [
    { it: 'Che ore sono? Sono le cinque.', de: 'Wie spät ist es? Es ist fünf Uhr.' },
    { it: 'Mamma, che ore sono?', de: 'Mama, wie spät ist es?' },
    { it: 'Che ore sono adesso in Germania?', de: 'Wie spät ist es jetzt in Deutschland?' },
    { it: 'Che ore sono a Roma?', de: 'Wie spät ist es in Rom?' },
    { it: 'Che ore sono? È tardi?', de: 'Wie spät ist es? Ist es schon spät?' },
  ] },
  { wort: 'in punto', saetze: [
    { it: 'Il treno parte alle otto in punto.', de: 'Der Zug fährt um Punkt acht ab.' },
    { it: 'Sono le dieci in punto.', de: 'Es ist genau zehn Uhr.' },
    { it: 'Arrivo alle sette in punto.', de: 'Ich komme um Punkt sieben an.' },
    { it: 'La lezione inizia alle nove in punto.', de: 'Der Unterricht beginnt um Punkt neun.' },
    { it: 'Ci vediamo alle sei in punto.', de: 'Wir sehen uns um Punkt sechs.' },
  ] },
  { wort: 'di solito', saetze: [
    { it: 'Di solito faccio colazione al bar.', de: 'Normalerweise frühstücke ich in der Bar.' },
    { it: 'Di solito il lunedì lavoro a casa.', de: 'Montags arbeite ich normalerweise zu Hause.' },
    { it: 'Cosa mangi di solito a pranzo?', de: 'Was isst du normalerweise zu Mittag?', formen: { mangi: 'mangiare' } },
    { it: 'Di solito vado a letto alle undici.', de: 'Normalerweise gehe ich um elf ins Bett.' },
    { it: 'Di solito la domenica dormo.', de: 'Sonntags schlafe ich normalerweise.' },
  ] },
  { wort: "l'orologio", saetze: [
    { it: 'Guardo l’orologio: sono già le nove!', de: 'Ich schaue auf die Uhr: Es ist schon neun!' },
    { it: 'Il mio orologio non funziona.', de: 'Meine Uhr geht nicht.' },
    { it: 'Che bello il tuo orologio!', de: 'Wie schön deine Uhr ist!' },
    { it: 'Questo orologio è di mio nonno.', de: 'Diese Uhr gehört meinem Opa.' },
    { it: 'L’orologio della piazza è sempre in ritardo.', de: 'Die Uhr auf der Piazza geht immer nach.' },
  ] },

  // Päckchen 2
  { wort: 'martedì', saetze: [
    { it: 'Martedì ho un appuntamento dal dottore.', de: 'Am Dienstag habe ich einen Termin beim Arzt.' },
    { it: 'Il martedì vado in palestra.', de: 'Dienstags gehe ich ins Fitnessstudio.' },
    { it: 'Oggi è martedì.', de: 'Heute ist Dienstag.' },
    { it: 'Martedì sera andiamo a teatro.', de: 'Am Dienstagabend gehen wir ins Theater.' },
    { it: 'Il martedì il museo è chiuso.', de: 'Dienstags hat das Museum zu.' },
  ] },
  { wort: 'il quarto', saetze: [
    { it: 'Sono le due e un quarto.', de: 'Es ist Viertel nach zwei.' },
    { it: 'Il treno parte alle sei meno un quarto.', de: 'Der Zug fährt um Viertel vor sechs ab.' },
    { it: 'La lezione inizia alle nove e un quarto.', de: 'Der Unterricht beginnt um Viertel nach neun.' },
    { it: 'Sono le undici meno un quarto.', de: 'Es ist Viertel vor elf.' },
    { it: 'Arrivo alle otto e un quarto.', de: 'Ich komme um Viertel nach acht.' },
  ] },
  { wort: 'a volte', saetze: [
    { it: 'A volte vado al lavoro in bicicletta.', de: 'Manchmal fahre ich mit dem Fahrrad zur Arbeit.' },
    { it: 'A volte mio fratello è antipatico.', de: 'Manchmal ist mein Bruder unsympathisch.' },
    { it: 'A volte il sabato lavoro.', de: 'Manchmal arbeite ich samstags.' },
    { it: 'A volte mangio al ristorante.', de: 'Manchmal esse ich im Restaurant.' },
    { it: 'A volte il treno è in ritardo.', de: 'Manchmal hat der Zug Verspätung.' },
  ] },
  { wort: 'il mezzogiorno', saetze: [
    { it: 'È mezzogiorno: andiamo a pranzo?', de: 'Es ist zwölf Uhr mittags: Gehen wir essen?' },
    { it: 'A mezzogiorno mangio un panino.', de: 'Mittags esse ich ein Brötchen.' },
    { it: 'Il negozio è chiuso da mezzogiorno alle tre.', de: 'Das Geschäft ist von zwölf bis drei geschlossen.' },
    { it: 'A mezzogiorno il bar è pieno.', de: 'Mittags ist die Bar voll.' },
    { it: 'Ci vediamo a mezzogiorno in piazza.', de: 'Wir sehen uns um zwölf auf der Piazza.' },
  ] },
  { wort: 'giovedì', saetze: [
    { it: 'Giovedì c’è la partita.', de: 'Am Donnerstag ist das Spiel.' },
    { it: 'Il giovedì sera ceno dai miei genitori.', de: 'Donnerstagabends esse ich bei meinen Eltern.' },
    { it: 'Il museo è aperto anche il giovedì.', de: 'Das Museum hat auch donnerstags geöffnet.' },
    { it: 'Giovedì ho una lezione di italiano.', de: 'Am Donnerstag habe ich Italienischunterricht.' },
    { it: 'Il giovedì vado in piscina.', de: 'Donnerstags gehe ich ins Schwimmbad.' },
  ] },

  // Päckchen 3
  { wort: 'mercoledì', saetze: [
    { it: 'Mercoledì è il compleanno della nonna.', de: 'Am Mittwoch hat Oma Geburtstag.' },
    { it: 'Il mercoledì pomeriggio studio con Anna.', de: 'Mittwochnachmittags lerne ich mit Anna.' },
    { it: 'Ci vediamo mercoledì al bar?', de: 'Sehen wir uns am Mittwoch in der Bar?' },
    { it: 'Il mercoledì mangio sempre il pesce.', de: 'Mittwochs esse ich immer Fisch.' },
    { it: 'Oggi è mercoledì o giovedì?', de: 'Ist heute Mittwoch oder Donnerstag?' },
  ] },
  { wort: 'venerdì', saetze: [
    { it: 'Finalmente è venerdì!', de: 'Endlich ist Freitag!' },
    { it: 'Il venerdì sera andiamo in pizzeria.', de: 'Freitagabends gehen wir in die Pizzeria.' },
    { it: 'Venerdì non lavoro.', de: 'Am Freitag arbeite ich nicht.' },
    { it: 'Venerdì sera usciamo con gli amici.', de: 'Am Freitagabend gehen wir mit Freunden aus.' },
    { it: 'Il venerdì lavoro solo la mattina.', de: 'Freitags arbeite ich nur vormittags.' },
  ] },
  { wort: 'la mezzanotte', saetze: [
    { it: 'La festa finisce a mezzanotte.', de: 'Das Fest endet um Mitternacht.' },
    { it: 'A mezzanotte tutti dormono.', de: 'Um Mitternacht schlafen alle.' },
    { it: 'È mezzanotte: buonanotte!', de: 'Es ist Mitternacht: Gute Nacht!' },
    { it: 'Il treno arriva a mezzanotte.', de: 'Der Zug kommt um Mitternacht an.' },
    { it: 'Vado a letto dopo mezzanotte.', de: 'Ich gehe nach Mitternacht ins Bett.' },
  ] },
  { wort: 'ogni tanto', saetze: [
    { it: 'Ogni tanto mangio un gelato.', de: 'Ab und zu esse ich ein Eis.' },
    { it: 'Ogni tanto telefono a mia zia.', de: 'Ab und zu rufe ich meine Tante an.' },
    { it: 'Vieni ogni tanto al bar?', de: 'Kommst du ab und zu in die Bar?', formen: { vieni: 'venire' } },
    { it: 'Ogni tanto andiamo al ristorante.', de: 'Ab und zu gehen wir ins Restaurant.' },
    { it: 'Ogni tanto mio figlio cucina per noi.', de: 'Ab und zu kocht mein Sohn für uns.' },
  ] },
];

// Lektion 15 „Gli hobby“ – Musik zuerst (la musica vor suonare, la chitarra, cantare),
// dann Film und Zeichnen, zuletzt Ausgehen und Spaß (il concerto vor divertirsi)
SAETZE.l04b = [
  // Päckchen 1
  { wort: "l'hobby", saetze: [
    { it: 'Il mio hobby è leggere.', de: 'Mein Hobby ist Lesen.' },
    { it: 'Hai un hobby?', de: 'Hast du ein Hobby?' },
    { it: 'Mio padre ha tanti hobby.', de: 'Mein Vater hat viele Hobbys.' },
    { it: 'Che hobby hai?', de: 'Welche Hobbys hast du?' },
    { it: 'Il mio hobby è cucinare.', de: 'Mein Hobby ist Kochen.' },
  ] },
  { wort: 'la musica', saetze: [
    { it: 'Ascolto musica tutto il giorno.', de: 'Ich höre den ganzen Tag Musik.' },
    { it: 'Ti piace la musica italiana?', de: 'Magst du italienische Musik?' },
    { it: 'La musica è troppo forte!', de: 'Die Musik ist zu laut!' },
    { it: 'Mi piace la musica classica.', de: 'Ich mag klassische Musik.' },
    { it: 'Mio figlio studia musica.', de: 'Mein Sohn studiert Musik.' },
  ] },
  { wort: 'suonare', saetze: [
    { it: 'Mio fratello suona in un gruppo.', de: 'Mein Bruder spielt in einer Band.', form: 'suona' },
    { it: 'Chi suona alla porta?', de: 'Wer klingelt an der Tür?', form: 'suona' },
    { it: 'Mi piace suonare la sera.', de: 'Ich spiele gern abends Musik.' },
    { it: 'Suoni il pianoforte?', de: 'Spielst du Klavier?', form: 'suoni' },
    { it: 'Il telefono suona!', de: 'Das Telefon klingelt!', form: 'suona' },
  ] },
  { wort: 'la chitarra', saetze: [
    { it: 'Mio cugino suona la chitarra.', de: 'Mein Cousin spielt Gitarre.' },
    { it: 'Ho una chitarra nuova.', de: 'Ich habe eine neue Gitarre.' },
    { it: 'Suoni la chitarra?', de: 'Spielst du Gitarre?' },
    { it: 'La chitarra è sul letto.', de: 'Die Gitarre liegt auf dem Bett.' },
    { it: 'Mia figlia studia chitarra.', de: 'Meine Tochter lernt Gitarre.' },
  ] },
  { wort: 'cantare', saetze: [
    { it: 'Mia figlia canta tutto il giorno.', de: 'Meine Tochter singt den ganzen Tag.', form: 'canta' },
    { it: 'Cantiamo insieme?', de: 'Singen wir zusammen?', form: 'cantiamo' },
    { it: 'Mi piace cantare in macchina.', de: 'Ich singe gern im Auto.' },
    { it: 'Canti bene!', de: 'Du singst gut!', form: 'canti' },
    { it: 'Alla festa cantiamo tutti insieme.', de: 'Auf dem Fest singen wir alle zusammen.', form: 'cantiamo' },
  ] },

  // Päckchen 2
  { wort: 'il film', saetze: [
    { it: 'Stasera guardiamo un film.', de: 'Heute Abend schauen wir einen Film.' },
    { it: 'Questo film è molto divertente.', de: 'Dieser Film ist sehr lustig.' },
    { it: 'Ti piacciono i film italiani?', de: 'Magst du italienische Filme?' },
    { it: 'Il film inizia alle otto.', de: 'Der Film beginnt um acht.' },
    { it: 'Il film è in italiano.', de: 'Der Film ist auf Italienisch.' },
  ] },
  { wort: 'il cinema', saetze: [
    { it: 'Sabato sera andiamo al cinema.', de: 'Am Samstagabend gehen wir ins Kino.' },
    { it: 'Il cinema è vicino alla piazza.', de: 'Das Kino ist in der Nähe der Piazza.' },
    { it: 'Vieni al cinema con noi?', de: 'Kommst du mit uns ins Kino?', formen: { vieni: 'venire' } },
    { it: 'Il cinema è chiuso il lunedì.', de: 'Das Kino hat montags zu.' },
    { it: 'Andiamo al cinema domani?', de: 'Gehen wir morgen ins Kino?' },
  ] },
  { wort: 'disegnare', saetze: [
    { it: 'Mia figlia disegna un cavallo.', de: 'Meine Tochter zeichnet ein Pferd.', form: 'disegna' },
    { it: 'Ti piace disegnare?', de: 'Zeichnest du gern?' },
    { it: 'Disegno sempre nel mio quaderno.', de: 'Ich zeichne immer in mein Heft.', form: 'disegno' },
    { it: 'Disegni molto bene!', de: 'Du zeichnest sehr gut!', form: 'disegni' },
    { it: 'Mio nonno disegna la piazza.', de: 'Mein Opa zeichnet die Piazza.', form: 'disegna' },
  ] },
  { wort: 'il pianoforte', saetze: [
    { it: 'Nel salotto c’è un vecchio pianoforte.', de: 'Im Wohnzimmer steht ein altes Klavier.' },
    { it: 'Mia nonna suona il pianoforte.', de: 'Meine Oma spielt Klavier.' },
    { it: 'Studio pianoforte da due anni.', de: 'Ich lerne seit zwei Jahren Klavier.' },
    { it: 'Il pianoforte è molto grande.', de: 'Das Klavier ist sehr groß.' },
    { it: 'Suono il pianoforte ogni sera.', de: 'Ich spiele jeden Abend Klavier.' },
  ] },
  { wort: 'ballare', saetze: [
    { it: 'Alla festa tutti ballano.', de: 'Auf dem Fest tanzen alle.', form: 'ballano' },
    { it: 'Ti piace ballare?', de: 'Tanzt du gern?' },
    { it: 'Mia moglie balla molto bene.', de: 'Meine Frau tanzt sehr gut.', form: 'balla' },
    { it: 'Balliamo?', de: 'Tanzen wir?', form: 'balliamo' },
    { it: 'Il sabato sera andiamo a ballare.', de: 'Samstagabends gehen wir tanzen.' },
  ] },

  // Päckchen 3
  { wort: 'la canzone', saetze: [
    { it: 'Questa canzone mi piace molto.', de: 'Dieses Lied gefällt mir sehr.' },
    { it: 'Cantiamo una canzone insieme!', de: 'Singen wir zusammen ein Lied!', auch: ['Singen wir ein Lied zusammen!'] },
    { it: 'Conosci questa canzone?', de: 'Kennst du dieses Lied?' },
    { it: 'Questa canzone è molto famosa.', de: 'Dieses Lied ist sehr bekannt.' },
    { it: 'Mia figlia canta una canzone italiana.', de: 'Meine Tochter singt ein italienisches Lied.' },
  ] },
  { wort: 'il fumetto', saetze: [
    { it: 'Mio figlio legge un fumetto.', de: 'Mein Sohn liest einen Comic.' },
    { it: 'Ho tanti fumetti a casa.', de: 'Ich habe viele Comics zu Hause.', form: 'fumetti' },
    { it: 'Questo fumetto è molto divertente.', de: 'Dieser Comic ist sehr lustig.' },
    { it: 'Leggo fumetti in treno.', de: 'Im Zug lese ich Comics.', form: 'fumetti' },
    { it: 'Il fumetto è sul tavolo.', de: 'Der Comic liegt auf dem Tisch.' },
  ] },
  { wort: 'la serie', saetze: [
    { it: 'Stasera guardo una serie in televisione.', de: 'Heute Abend schaue ich eine Serie im Fernsehen.', auch: ['Heute Abend schaue ich im Fernsehen eine Serie.'] },
    { it: 'Questa serie è un po’ noiosa.', de: 'Diese Serie ist ein bisschen langweilig.' },
    { it: 'Ti piacciono le serie italiane?', de: 'Magst du italienische Serien?', formen: { italiane: 'italiano' } },
    { it: 'Questa serie è molto divertente.', de: 'Diese Serie ist sehr lustig.' },
    { it: 'Guardiamo una serie stasera?', de: 'Schauen wir heute Abend eine Serie?' },
  ] },
  { wort: 'il concerto', saetze: [
    { it: 'Venerdì andiamo a un concerto.', de: 'Am Freitag gehen wir auf ein Konzert.' },
    { it: 'Il concerto inizia alle nove.', de: 'Das Konzert beginnt um neun.' },
    { it: 'Il concerto è in piazza ed è gratis.', de: 'Das Konzert ist auf der Piazza und kostenlos.' },
    { it: 'Il concerto è sabato sera.', de: 'Das Konzert ist am Samstagabend.' },
    { it: 'Il concerto finisce a mezzanotte.', de: 'Das Konzert endet um Mitternacht.' },
  ] },
  { wort: 'divertirsi', saetze: [
    { it: 'Al concerto ci divertiamo molto.', de: 'Auf dem Konzert haben wir viel Spaß.', form: 'divertiamo', formen: { divertiamo: 'divertirsi' } },
    { it: 'Ti diverti alla festa?', de: 'Hast du Spaß auf dem Fest?', form: 'diverti', formen: { diverti: 'divertirsi' } },
    { it: 'Ciao, divertiti!', de: 'Tschüss, viel Spaß!', form: 'divertiti', formen: { divertiti: 'divertirsi' } },
    { it: 'Ci divertiamo sempre con voi.', de: 'Mit euch haben wir immer Spaß.', form: 'divertiamo', formen: { divertiamo: 'divertirsi' } },
    { it: 'Mi diverto molto a ballare.', de: 'Beim Tanzen habe ich viel Spaß.', form: 'diverto', formen: { diverto: 'divertirsi' } },
  ] },
];

// Lektion 16 „Lo sport“ – erst Sportarten und Orte (il calcio, la squadra, la palestra),
// dann das Spiel selbst (la partita, il pallone, il giocatore), zuletzt Training und Laufen
SAETZE.l04c = [
  // Päckchen 1
  { wort: 'lo sport', saetze: [
    { it: 'Mio fratello fa molto sport.', de: 'Mein Bruder treibt viel Sport.' },
    { it: 'Che sport fai?', de: 'Welchen Sport machst du?' },
    { it: 'Lo sport mi piace, ma non tutti i giorni.', de: 'Ich mag Sport, aber nicht jeden Tag.' },
    { it: 'Fai sport?', de: 'Treibst du Sport?' },
    { it: 'Lo sport è importante per me.', de: 'Sport ist mir wichtig.' },
  ] },
  { wort: 'il calcio', saetze: [
    { it: 'In Italia il calcio è molto importante.', de: 'In Italien ist Fußball sehr wichtig.' },
    { it: 'Il sabato gioco a calcio con gli amici.', de: 'Samstags spiele ich mit Freunden Fußball.', auch: ['Samstags spiele ich Fußball mit Freunden.'] },
    { it: 'Ti piace il calcio?', de: 'Magst du Fußball?' },
    { it: 'Mio marito guarda il calcio la domenica.', de: 'Mein Mann schaut sonntags Fußball.' },
    { it: 'Giochi a calcio?', de: 'Spielst du Fußball?' },
  ] },
  { wort: 'la squadra', saetze: [
    { it: 'La mia squadra preferita è la Roma.', de: 'Meine Lieblingsmannschaft ist AS Rom.' },
    { it: 'Mio figlio gioca in una squadra di calcio.', de: 'Mein Sohn spielt in einer Fußballmannschaft.' },
    { it: 'Oggi la nostra squadra è molto forte.', de: 'Heute ist unsere Mannschaft sehr stark.' },
    { it: 'La squadra gioca bene oggi.', de: 'Die Mannschaft spielt heute gut.' },
    { it: 'Nella mia squadra ci sono tre ragazze.', de: 'In meiner Mannschaft sind drei Mädchen.' },
  ] },
  { wort: 'la palestra', saetze: [
    { it: 'Dopo il lavoro vado in palestra.', de: 'Nach der Arbeit gehe ich ins Fitnessstudio.' },
    { it: 'La palestra è vicino a casa mia.', de: 'Das Fitnessstudio ist in der Nähe meiner Wohnung.' },
    { it: 'Vai in palestra stasera?', de: 'Gehst du heute Abend ins Fitnessstudio?' },
    { it: 'In palestra c’è sempre musica.', de: 'Im Fitnessstudio läuft immer Musik.' },
    { it: 'La palestra apre alle sette.', de: 'Das Fitnessstudio öffnet um sieben.' },
  ] },
  { wort: 'il tennis', saetze: [
    { it: 'Il martedì gioco a tennis con Anna.', de: 'Dienstags spiele ich mit Anna Tennis.', auch: ['Dienstags spiele ich Tennis mit Anna.'] },
    { it: 'Mio padre guarda il tennis in televisione.', de: 'Mein Vater schaut Tennis im Fernsehen.' },
    { it: 'Il tennis è uno sport difficile.', de: 'Tennis ist ein schwieriger Sport.' },
    { it: 'Giochiamo a tennis sabato?', de: 'Spielen wir am Samstag Tennis?' },
    { it: 'Mia sorella gioca bene a tennis.', de: 'Meine Schwester spielt gut Tennis.' },
  ] },

  // Päckchen 2
  { wort: 'la partita', saetze: [
    { it: 'Stasera guardiamo la partita al bar.', de: 'Heute Abend schauen wir das Spiel in der Bar.', auch: ['Heute Abend schauen wir in der Bar das Spiel.'] },
    { it: 'A che ora inizia la partita?', de: 'Um wie viel Uhr beginnt das Spiel?' },
    { it: 'La partita di domenica è molto importante.', de: 'Das Spiel am Sonntag ist sehr wichtig.' },
    { it: 'La partita finisce alle dieci.', de: 'Das Spiel endet um zehn.' },
    { it: 'Andiamo a vedere la partita?', de: 'Gehen wir das Spiel anschauen?' },
  ] },
  { wort: 'il pallone', saetze: [
    { it: 'I ragazzi giocano con il pallone in piazza.', de: 'Die Jungen spielen auf der Piazza mit dem Ball.', auch: ['Die Jungen spielen mit dem Ball auf der Piazza.'] },
    { it: 'Il pallone è sotto la macchina.', de: 'Der Ball ist unter dem Auto.' },
    { it: 'Mio figlio vuole un pallone nuovo.', de: 'Mein Sohn möchte einen neuen Ball.' },
    { it: 'Dov’è il pallone?', de: 'Wo ist der Ball?' },
    { it: 'Il pallone è nel giardino del vicino.', de: 'Der Ball ist im Garten des Nachbarn.' },
  ] },
  { wort: 'il giocatore', saetze: [
    { it: 'Questo giocatore è molto bravo.', de: 'Dieser Spieler ist sehr gut.' },
    { it: 'In una squadra di calcio ci sono tanti giocatori.', de: 'In einer Fußballmannschaft gibt es viele Spieler.', form: 'giocatori' },
    { it: 'Il giocatore corre con il pallone.', de: 'Der Spieler läuft mit dem Ball.' },
    { it: 'Il mio giocatore preferito è italiano.', de: 'Mein Lieblingsspieler ist Italiener.' },
    { it: 'I giocatori sono stanchi.', de: 'Die Spieler sind müde.', form: 'giocatori' },
  ] },
  { wort: 'la piscina', saetze: [
    { it: 'In estate andiamo in piscina.', de: 'Im Sommer gehen wir ins Schwimmbad.' },
    { it: 'La piscina è aperta anche la domenica.', de: 'Das Schwimmbad hat auch sonntags geöffnet.' },
    { it: 'Nuoto in piscina due volte alla settimana.', de: 'Ich schwimme zweimal pro Woche im Schwimmbad.' },
    { it: 'Oggi la piscina è piena.', de: 'Heute ist das Schwimmbad voll.' },
    { it: 'Mio figlio va in piscina il lunedì.', de: 'Mein Sohn geht montags ins Schwimmbad.' },
  ] },
  { wort: 'sciare', saetze: [
    { it: 'In inverno andiamo in montagna a sciare.', de: 'Im Winter fahren wir zum Skifahren in die Berge.' },
    { it: 'Mia figlia scia molto bene.', de: 'Meine Tochter fährt sehr gut Ski.', form: 'scia' },
    { it: 'Ti piace sciare?', de: 'Fährst du gern Ski?' },
    { it: 'Sciamo ogni inverno in Austria.', de: 'Wir fahren jeden Winter in Österreich Ski.', form: 'sciamo' },
    { it: 'Mio padre scia ancora molto bene.', de: 'Mein Vater fährt immer noch sehr gut Ski.', form: 'scia' },
  ] },

  // Päckchen 3
  { wort: 'lo stadio', saetze: [
    { it: 'Domenica andiamo allo stadio a vedere la partita.', de: 'Am Sonntag gehen wir ins Stadion und schauen das Spiel.' },
    { it: 'Oggi lo stadio è pieno.', de: 'Heute ist das Stadion voll.' },
    { it: 'Lo stadio è lontano dal centro.', de: 'Das Stadion ist weit vom Zentrum entfernt.' },
    { it: 'Lo stadio è vicino alla stazione.', de: 'Das Stadion ist in der Nähe des Bahnhofs.' },
    { it: 'Andiamo allo stadio in autobus.', de: 'Wir fahren mit dem Bus zum Stadion.' },
  ] },
  { wort: 'la corsa', saetze: [
    { it: 'La mattina faccio una corsa nel parco.', de: 'Morgens laufe ich eine Runde im Park.', auch: ['Morgens laufe ich im Park eine Runde.'] },
    { it: 'Dopo la corsa sono molto stanca.', de: 'Nach dem Laufen bin ich sehr müde.' },
    { it: 'La corsa è il mio sport preferito.', de: 'Laufen ist mein Lieblingssport.' },
    { it: 'Facciamo una corsa insieme?', de: 'Laufen wir zusammen eine Runde?', auch: ['Laufen wir eine Runde zusammen?'] },
    { it: 'Dopo la corsa faccio la doccia.', de: 'Nach dem Laufen dusche ich.' },
  ] },
  { wort: 'allenarsi', saetze: [
    { it: 'La squadra si allena il martedì e il giovedì.', de: 'Die Mannschaft trainiert dienstags und donnerstags.', form: 'allena', formen: { allena: 'allenarsi' } },
    { it: 'Mi alleno in palestra tutti i giorni.', de: 'Ich trainiere jeden Tag im Fitnessstudio.', form: 'alleno', formen: { alleno: 'allenarsi' } },
    { it: 'Ti alleni per la partita?', de: 'Trainierst du für das Spiel?', form: 'alleni', formen: { alleni: 'allenarsi' } },
    { it: 'Oggi non mi alleno: sono stanco.', de: 'Heute trainiere ich nicht: Ich bin müde.', form: 'alleno', formen: { alleno: 'allenarsi' } },
    { it: 'Ci alleniamo insieme?', de: 'Trainieren wir zusammen?', form: 'alleniamo', formen: { alleniamo: 'allenarsi' } },
  ] },
  { wort: 'lo yoga', saetze: [
    { it: 'Il lunedì sera faccio yoga.', de: 'Montagabends mache ich Yoga.' },
    { it: 'Dopo lo yoga sono molto tranquilla.', de: 'Nach dem Yoga bin ich ganz ruhig.' },
    { it: 'Mia madre fa yoga in giardino.', de: 'Meine Mutter macht Yoga im Garten.' },
    { it: 'Lo yoga mi piace molto.', de: 'Ich mag Yoga sehr.' },
    { it: 'Faccio yoga la mattina presto.', de: 'Ich mache frühmorgens Yoga.' },
  ] },
  { wort: 'il campo', saetze: [
    { it: 'I giocatori sono già in campo.', de: 'Die Spieler sind schon auf dem Platz.' },
    { it: 'Il campo da tennis è libero?', de: 'Ist der Tennisplatz frei?' },
    { it: 'Vicino alla scuola c’è un campo da calcio.', de: 'Neben der Schule gibt es einen Fußballplatz.' },
    { it: 'Oggi il campo è chiuso.', de: 'Heute ist der Platz geschlossen.' },
    { it: 'Mio figlio gioca sul campo della scuola.', de: 'Mein Sohn spielt auf dem Schulplatz.' },
  ] },
];

// Lektion 17 „Alla stazione“ – erst Bahnhof und Zug, dann Abfahrt/Ankunft/Verspätung,
// danach die Bewegungsverben (andare, venire, tornare, prendere), zuletzt kleine Wörter
SAETZE.l05 = [
  // Päckchen 1
  { wort: 'la stazione', saetze: [
    { it: 'Scusi, dov’è la stazione?', de: 'Entschuldigung, wo ist der Bahnhof?' },
    { it: 'La stazione è vicino al centro.', de: 'Der Bahnhof ist in der Nähe des Zentrums.' },
    { it: 'Ci vediamo alla stazione alle otto.', de: 'Wir sehen uns um acht am Bahnhof.', auch: ['Wir sehen uns am Bahnhof um acht.'] },
    { it: 'La stazione è lontana da qui?', de: 'Ist der Bahnhof weit von hier?' },
    { it: 'Mio padre lavora alla stazione.', de: 'Mein Vater arbeitet am Bahnhof.' },
  ] },
  { wort: 'il treno', saetze: [
    { it: 'Vado a Roma in treno.', de: 'Ich fahre mit dem Zug nach Rom.' },
    { it: 'Il treno per Milano è pieno.', de: 'Der Zug nach Mailand ist voll.' },
    { it: 'Mi piace viaggiare in treno.', de: 'Ich reise gern mit dem Zug.' },
    { it: 'Il treno è molto comodo.', de: 'Der Zug ist sehr bequem.' },
    { it: 'Questo treno va a Napoli?', de: 'Fährt dieser Zug nach Neapel?' },
  ] },
  { wort: 'il biglietto', saetze: [
    { it: 'Un biglietto per Firenze, per favore.', de: 'Eine Fahrkarte nach Florenz, bitte.' },
    { it: 'Quanto costa il biglietto?', de: 'Wie viel kostet die Fahrkarte?' },
    { it: 'Hai già il biglietto per il concerto?', de: 'Hast du schon die Karte für das Konzert?' },
    { it: 'Dov’è il mio biglietto?', de: 'Wo ist meine Fahrkarte?' },
    { it: 'Il biglietto del treno costa trenta euro.', de: 'Die Zugfahrkarte kostet dreißig Euro.' },
  ] },
  { wort: 'partire', saetze: [
    { it: 'Il treno parte alle nove.', de: 'Der Zug fährt um neun ab.', form: 'parte' },
    { it: 'Domani parto per Roma.', de: 'Morgen fahre ich nach Rom.', form: 'parto' },
    { it: 'Quando partite?', de: 'Wann fahrt ihr los?', form: 'partite' },
    { it: 'Parti domani o domenica?', de: 'Fährst du morgen oder am Sonntag los?', form: 'parti' },
    { it: 'Partiamo alle sette.', de: 'Wir fahren um sieben los.', form: 'partiamo' },
  ] },
  { wort: 'arrivare', saetze: [
    { it: 'Il treno arriva a Roma alle dieci.', de: 'Der Zug kommt um zehn in Rom an.', form: 'arriva' },
    { it: 'Arrivo a casa alle sei.', de: 'Ich komme um sechs nach Hause.', form: 'arrivo' },
    { it: 'A che ora arrivate?', de: 'Um wie viel Uhr kommt ihr an?', form: 'arrivate' },
    { it: 'Arriviamo a Firenze alle cinque.', de: 'Wir kommen um fünf in Florenz an.', form: 'arriviamo' },
    { it: 'Mia sorella arriva sempre in ritardo.', de: 'Meine Schwester kommt immer zu spät.', form: 'arriva' },
  ] },

  // Päckchen 2
  { wort: 'il binario', saetze: [
    { it: 'Il treno per Napoli parte dal binario tre.', de: 'Der Zug nach Neapel fährt von Gleis drei ab.' },
    { it: 'Scusi, il treno per Venezia parte da questo binario?', de: 'Entschuldigung, fährt der Zug nach Venedig von diesem Gleis ab?' },
    { it: 'Ci vediamo al binario cinque.', de: 'Wir treffen uns an Gleis fünf.' },
    { it: 'Il treno arriva al binario due.', de: 'Der Zug kommt auf Gleis zwei an.' },
    { it: 'Il binario sette è lontano.', de: 'Gleis sieben ist weit weg.' },
  ] },
  { wort: 'la partenza', saetze: [
    { it: 'La partenza è alle sette e un quarto.', de: 'Die Abfahrt ist um Viertel nach sieben.' },
    { it: 'Prima della partenza mangio un panino.', de: 'Vor der Abfahrt esse ich ein Brötchen.' },
    { it: 'Il giorno della partenza sono sempre stressata.', de: 'Am Abreisetag bin ich immer gestresst.' },
    { it: 'La partenza del treno è alle sei.', de: 'Der Zug fährt um sechs ab.' },
    { it: 'Prima della partenza telefono a mia madre.', de: 'Vor der Abfahrt rufe ich meine Mutter an.' },
  ] },
  { wort: "l'arrivo", saetze: [
    { it: 'L’arrivo a Milano è alle dieci.', de: 'Die Ankunft in Mailand ist um zehn.' },
    { it: 'All’arrivo ti telefono.', de: 'Bei der Ankunft rufe ich dich an.' },
    { it: 'Dopo l’arrivo andiamo in hotel.', de: 'Nach der Ankunft gehen wir ins Hotel.' },
    { it: 'L’arrivo del treno è alle otto.', de: 'Der Zug kommt um acht an.' },
    { it: 'Al mio arrivo ti telefono.', de: 'Wenn ich ankomme, rufe ich dich an.' },
  ] },
  { wort: 'il ritardo', saetze: [
    { it: 'Il treno ha venti minuti di ritardo.', de: 'Der Zug hat zwanzig Minuten Verspätung.' },
    { it: 'Scusa il ritardo!', de: 'Entschuldige die Verspätung!' },
    { it: 'Oggi tutti i treni sono in ritardo.', de: 'Heute haben alle Züge Verspätung.' },
    { it: 'Siamo in ritardo!', de: 'Wir sind spät dran!' },
    { it: 'L’autobus arriva con dieci minuti di ritardo.', de: 'Der Bus kommt mit zehn Minuten Verspätung.' },
  ] },
  { wort: 'il minuto', saetze: [
    { it: 'Arrivo in cinque minuti!', de: 'Ich bin in fünf Minuten da!', form: 'minuti' },
    { it: 'Un minuto, per favore!', de: 'Einen Moment, bitte!' },
    { it: 'La stazione è a dieci minuti da qui.', de: 'Der Bahnhof ist zehn Minuten von hier.', form: 'minuti' },
    { it: 'Ancora cinque minuti, per favore!', de: 'Noch fünf Minuten, bitte!', form: 'minuti' },
    { it: 'Il caffè è pronto in un minuto.', de: 'Der Kaffee ist in einer Minute fertig.' },
  ] },

  // Päckchen 3
  { wort: 'andare', saetze: [
    { it: 'Oggi vado a Bologna in treno.', de: 'Heute fahre ich mit dem Zug nach Bologna.', form: 'vado' },
    { it: 'Dove vai stasera?', de: 'Wohin gehst du heute Abend?', form: 'vai' },
    { it: 'Andiamo alla stazione insieme?', de: 'Gehen wir zusammen zum Bahnhof?', auch: ['Gehen wir zum Bahnhof zusammen?'], form: 'andiamo' },
    { it: 'Vai a casa?', de: 'Gehst du nach Hause?', form: 'vai' },
    { it: 'Andate in centro stasera?', de: 'Geht ihr heute Abend ins Zentrum?', form: 'andate' },
  ] },
  { wort: 'venire', saetze: [
    { it: 'Vieni anche tu alla stazione?', de: 'Kommst du auch mit zum Bahnhof?', form: 'vieni', formen: { vieni: 'venire' } },
    { it: 'Mia madre viene a Roma domani.', de: 'Meine Mutter kommt morgen nach Rom.', form: 'viene', formen: { viene: 'venire' } },
    { it: 'Venite a cena da noi sabato?', de: 'Kommt ihr am Samstag zu uns zum Abendessen?', form: 'venite', formen: { venite: 'venire' } },
    { it: 'Vengo anch’io!', de: 'Ich komme auch!', form: 'vengo', formen: { vengo: 'venire' } },
    { it: 'Da dove vieni?', de: 'Woher kommst du?', form: 'vieni', formen: { vieni: 'venire' } },
  ] },
  { wort: 'tornare', saetze: [
    { it: 'Torno a casa alle sette.', de: 'Ich komme um sieben nach Hause.', form: 'torno' },
    { it: 'Quando torni da Roma?', de: 'Wann kommst du aus Rom zurück?', form: 'torni' },
    { it: 'Il treno torna a Milano stasera.', de: 'Der Zug fährt heute Abend nach Mailand zurück.', form: 'torna' },
    { it: 'Torniamo a casa in treno.', de: 'Wir fahren mit dem Zug nach Hause.', form: 'torniamo' },
    { it: 'Mio marito torna tardi stasera.', de: 'Mein Mann kommt heute Abend spät zurück.', form: 'torna' },
  ] },
  { wort: 'prendere', saetze: [
    { it: 'Prendo il treno delle otto.', de: 'Ich nehme den Zug um acht.', form: 'prendo' },
    { it: 'Cosa prendi? Un caffè?', de: 'Was nimmst du? Einen Kaffee?', form: 'prendi' },
    { it: 'Prendiamo un taxi alla stazione.', de: 'Wir nehmen am Bahnhof ein Taxi.', auch: ['Wir nehmen ein Taxi am Bahnhof.'], form: 'prendiamo' },
    { it: 'Prendete l’autobus o il treno?', de: 'Nehmt ihr den Bus oder den Zug?', form: 'prendete' },
    { it: 'Prendo un cappuccino, grazie.', de: 'Ich nehme einen Cappuccino, danke.', form: 'prendo' },
  ] },

  // Päckchen 4
  { wort: "l'autobus", saetze: [
    { it: 'Prendo l’autobus per andare al lavoro.', de: 'Ich nehme den Bus, um zur Arbeit zu fahren.' },
    { it: 'L’autobus è sempre in ritardo.', de: 'Der Bus hat immer Verspätung.' },
    { it: 'Questo autobus va in centro?', de: 'Fährt dieser Bus ins Zentrum?' },
    { it: 'In autobus leggo un libro.', de: 'Im Bus lese ich ein Buch.' },
    { it: 'L’autobus è pieno: andiamo a piedi.', de: 'Der Bus ist voll: Wir gehen zu Fuß.' },
  ] },
  { wort: 'la città', saetze: [
    { it: 'Per me Firenze è una città molto bella.', de: 'Für mich ist Florenz eine sehr schöne Stadt.' },
    { it: 'Abito in centro città.', de: 'Ich wohne im Stadtzentrum.' },
    { it: 'Mi piace visitare le città italiane.', de: 'Ich besuche gern italienische Städte.', formen: { italiane: 'italiano' } },
    { it: 'La città è piena di turisti.', de: 'Die Stadt ist voller Touristen.', formen: { turisti: 'turista' } },
    { it: 'Vivo in una piccola città.', de: 'Ich lebe in einer kleinen Stadt.' },
  ] },
  { wort: 'prossimo', saetze: [
    { it: 'Il prossimo treno parte alle dieci.', de: 'Der nächste Zug fährt um zehn ab.' },
    { it: 'La prossima settimana vado a Napoli.', de: 'Nächste Woche fahre ich nach Neapel.', form: 'prossima' },
    { it: 'Il prossimo autobus arriva alle sei.', de: 'Der nächste Bus kommt um sechs.' },
    { it: 'Il prossimo anno vado in Italia.', de: 'Nächstes Jahr fahre ich nach Italien.' },
    { it: 'Ci vediamo la prossima settimana!', de: 'Wir sehen uns nächste Woche!', form: 'prossima' },
  ] },
  { wort: 'solo', saetze: [
    { it: 'Ho solo venti euro.', de: 'Ich habe nur zwanzig Euro.' },
    { it: 'Il viaggio è solo di un’ora.', de: 'Die Fahrt dauert nur eine Stunde.' },
    { it: 'Prendo solo un caffè, grazie.', de: 'Ich nehme nur einen Kaffee, danke.' },
    { it: 'Lavoro solo il lunedì.', de: 'Ich arbeite nur montags.' },
    { it: 'Mio figlio mangia solo la pizza.', de: 'Mein Sohn isst nur Pizza.' },
  ] },

  // Päckchen 5
  { wort: 'undici', saetze: [
    { it: 'Il treno arriva alle undici.', de: 'Der Zug kommt um elf an.' },
    { it: 'Mio figlio ha undici anni.', de: 'Mein Sohn ist elf Jahre alt.' },
    { it: 'Il biglietto costa undici euro.', de: 'Die Fahrkarte kostet elf Euro.' },
    { it: 'Sono le undici.', de: 'Es ist elf Uhr.' },
    { it: 'In classe ci sono undici studenti.', de: 'In der Klasse sind elf Schüler.' },
  ] },
  { wort: 'quindici', saetze: [
    { it: 'Il treno ha quindici minuti di ritardo.', de: 'Der Zug hat fünfzehn Minuten Verspätung.' },
    { it: 'Mia nipote ha quindici anni.', de: 'Meine Nichte ist fünfzehn Jahre alt.' },
    { it: 'Sono le otto e quindici.', de: 'Es ist acht Uhr fünfzehn.' },
    { it: 'Il museo apre alle quindici.', de: 'Das Museum öffnet um fünfzehn Uhr.' },
    { it: 'In quindici minuti siamo alla stazione.', de: 'In fünfzehn Minuten sind wir am Bahnhof.' },
  ] },
  { wort: 'o', saetze: [
    { it: 'Vuoi un tè o un caffè?', de: 'Möchtest du einen Tee oder einen Kaffee?' },
    { it: 'Andiamo in treno o in autobus?', de: 'Fahren wir mit dem Zug oder mit dem Bus?' },
    { it: 'Ci vediamo oggi o domani?', de: 'Sehen wir uns heute oder morgen?' },
    { it: 'Pizza o pasta?', de: 'Pizza oder Nudeln?' },
    { it: 'Prendi l’autobus o il taxi?', de: 'Nimmst du den Bus oder das Taxi?' },
  ] },
  { wort: 'con', saetze: [
    { it: 'Vado a Roma con mia sorella.', de: 'Ich fahre mit meiner Schwester nach Rom.' },
    { it: 'Un caffè con latte, per favore.', de: 'Einen Kaffee mit Milch, bitte.' },
    { it: 'Vieni con me alla stazione?', de: 'Kommst du mit mir zum Bahnhof?', formen: { vieni: 'venire' } },
    { it: 'Parlo con il cameriere.', de: 'Ich spreche mit dem Kellner.' },
    { it: 'Vivo con mio marito e due gatti.', de: 'Ich lebe mit meinem Mann und zwei Katzen.' },
  ] },
];

// Lektion 18 „In metro o in motorino?“ – erst Stadtverkehr (a piedi, la metro, il taxi …),
// dann Fahren (guidare, la patente), zuletzt Roller und Fähre (il motorino, il traghetto, il porto)
SAETZE.l05a = [
  // Päckchen 1
  { wort: 'a piedi', saetze: [
    { it: 'La scuola è vicina: vado a piedi.', de: 'Die Schule ist nah: Ich gehe zu Fuß.' },
    { it: 'Andiamo in centro a piedi?', de: 'Gehen wir zu Fuß ins Zentrum?' },
    { it: 'Mia nonna va sempre a piedi al mercato.', de: 'Meine Oma geht immer zu Fuß auf den Markt.' },
    { it: 'Vado al lavoro a piedi.', de: 'Ich gehe zu Fuß zur Arbeit.' },
    { it: 'A piedi sono dieci minuti.', de: 'Zu Fuß sind es zehn Minuten.' },
  ] },
  { wort: 'la metro', saetze: [
    { it: 'A Milano prendo sempre la metro.', de: 'In Mailand nehme ich immer die U-Bahn.' },
    { it: 'Il biglietto della metro costa poco.', de: 'Die U-Bahn-Fahrkarte kostet wenig.' },
    { it: 'Dov’è la metro, per favore?', de: 'Wo ist die U-Bahn, bitte?' },
    { it: 'La metro è chiusa di notte.', de: 'Die U-Bahn fährt nachts nicht.' },
    { it: 'Prendiamo la metro per andare allo stadio.', de: 'Wir nehmen die U-Bahn zum Stadion.' },
  ] },
  { wort: 'il taxi', saetze: [
    { it: 'È tardi: prendiamo un taxi.', de: 'Es ist spät: Nehmen wir ein Taxi.' },
    { it: 'Prendo un taxi per tornare in hotel.', de: 'Ich nehme ein Taxi zurück ins Hotel.' },
    { it: 'Quanto costa il taxi per l’aeroporto?', de: 'Wie viel kostet das Taxi zum Flughafen?' },
    { it: 'Il taxi è troppo caro.', de: 'Das Taxi ist zu teuer.' },
    { it: 'Chiamo un taxi per la stazione.', de: 'Ich rufe ein Taxi zum Bahnhof.' },
  ] },
  { wort: 'il tram', saetze: [
    { it: 'Il tram va dalla stazione al centro.', de: 'Die Straßenbahn fährt vom Bahnhof ins Zentrum.' },
    { it: 'Prendo il tram per andare in centro.', de: 'Ich nehme die Straßenbahn ins Zentrum.' },
    { it: 'Il tram è pieno la mattina.', de: 'Morgens ist die Straßenbahn voll.' },
    { it: 'Prendiamo il tram o la metro?', de: 'Nehmen wir die Straßenbahn oder die U-Bahn?' },
    { it: 'A Milano ci sono tanti tram.', de: 'In Mailand gibt es viele Straßenbahnen.' },
  ] },
  { wort: 'la moto', saetze: [
    { it: 'Mio marito va al lavoro in moto.', de: 'Mein Mann fährt mit dem Motorrad zur Arbeit.' },
    { it: 'Che bella moto!', de: 'Was für ein schönes Motorrad!' },
    { it: 'La moto è nel garage.', de: 'Das Motorrad steht in der Garage.' },
    { it: 'Vai in moto al lavoro?', de: 'Fährst du mit dem Motorrad zur Arbeit?' },
    { it: 'La moto di mio fratello è rossa.', de: 'Das Motorrad meines Bruders ist rot.' },
  ] },

  // Päckchen 2
  { wort: 'guidare', saetze: [
    { it: 'Mio padre guida la macchina molto bene.', de: 'Mein Vater fährt sehr gut Auto.', form: 'guida' },
    { it: 'Non mi piace guidare in città.', de: 'Ich fahre nicht gern in der Stadt Auto.', auch: ['Ich fahre in der Stadt nicht gern Auto.'] },
    { it: 'Guidi tu o guido io?', de: 'Fährst du oder fahre ich?', form: 'guidi' },
    { it: 'Stasera guido io.', de: 'Heute Abend fahre ich.', form: 'guido' },
    { it: 'Mia madre non guida di notte.', de: 'Meine Mutter fährt nachts nicht Auto.', form: 'guida' },
  ] },
  { wort: 'la patente', saetze: [
    { it: 'Mia figlia ha la patente da un mese.', de: 'Meine Tochter hat seit einem Monat den Führerschein.' },
    { it: 'Non ho la patente: non posso guidare.', de: 'Ich habe keinen Führerschein: Ich darf nicht fahren.' },
    { it: 'Hai la patente?', de: 'Hast du einen Führerschein?' },
    { it: 'Mio figlio fa l’esame per la patente.', de: 'Mein Sohn macht die Führerscheinprüfung.' },
    { it: 'La patente è nel portafoglio.', de: 'Der Führerschein ist im Geldbeutel.' },
  ] },
  { wort: 'il pullman', saetze: [
    { it: 'Andiamo all’aeroporto in pullman.', de: 'Wir fahren mit dem Reisebus zum Flughafen.' },
    { it: 'Il pullman per Siena parte dalla stazione.', de: 'Der Bus nach Siena fährt am Bahnhof ab.' },
    { it: 'Il pullman costa meno del treno.', de: 'Der Reisebus kostet weniger als der Zug.' },
    { it: 'Il pullman parte alle sei di mattina.', de: 'Der Reisebus fährt um sechs Uhr morgens ab.' },
    { it: 'In pullman ci sono tanti turisti.', de: 'Im Reisebus sind viele Touristen.', formen: { turisti: 'turista' } },
  ] },
  { wort: 'la nave', saetze: [
    { it: 'Andiamo in Sicilia con la nave.', de: 'Wir fahren mit dem Schiff nach Sizilien.' },
    { it: 'La nave parte alle otto di sera.', de: 'Das Schiff fährt um acht Uhr abends ab.' },
    { it: 'Sulla nave c’è un ristorante.', de: 'Auf dem Schiff gibt es ein Restaurant.' },
    { it: 'La nave è molto grande.', de: 'Das Schiff ist sehr groß.' },
    { it: 'Mi piace viaggiare in nave.', de: 'Ich reise gern mit dem Schiff.' },
  ] },
  { wort: 'il casco', saetze: [
    { it: 'In moto metto sempre il casco.', de: 'Auf dem Motorrad setze ich immer den Helm auf.' },
    { it: 'Dov’è il mio casco?', de: 'Wo ist mein Helm?' },
    { it: 'Questo casco è troppo grande.', de: 'Dieser Helm ist zu groß.' },
    { it: 'Hai il casco?', de: 'Hast du den Helm?' },
    { it: 'Il casco è sulla moto.', de: 'Der Helm liegt auf dem Motorrad.' },
  ] },

  // Päckchen 3
  { wort: 'il motorino', saetze: [
    { it: 'Mio figlio va a scuola in motorino.', de: 'Mein Sohn fährt mit dem Roller zur Schule.' },
    { it: 'In città il motorino è comodo.', de: 'In der Stadt ist der Roller praktisch.' },
    { it: 'Hai un casco per il motorino?', de: 'Hast du einen Helm für den Roller?' },
    { it: 'Il motorino è rotto.', de: 'Der Roller ist kaputt.' },
    { it: 'Vado in centro in motorino.', de: 'Ich fahre mit dem Roller ins Zentrum.' },
  ] },
  { wort: 'il traghetto', saetze: [
    { it: 'Prendiamo il traghetto per l’isola.', de: 'Wir nehmen die Fähre zur Insel.' },
    { it: 'Il traghetto parte ogni ora.', de: 'Die Fähre fährt jede Stunde.' },
    { it: 'Sul traghetto beviamo un caffè.', de: 'Auf der Fähre trinken wir einen Kaffee.', formen: { beviamo: 'bere' } },
    { it: 'Il traghetto per la Sardegna parte la sera.', de: 'Die Fähre nach Sardinien fährt abends ab.' },
    { it: 'Sul traghetto c’è un bar.', de: 'Auf der Fähre gibt es eine Bar.' },
  ] },
  { wort: 'il porto', saetze: [
    { it: 'Il traghetto parte dal porto.', de: 'Die Fähre legt im Hafen ab.' },
    { it: 'Vicino al porto ci sono tanti ristoranti.', de: 'In der Nähe des Hafens gibt es viele Restaurants.' },
    { it: 'Facciamo una passeggiata al porto?', de: 'Machen wir einen Spaziergang am Hafen?' },
    { it: 'Il porto di Genova è molto grande.', de: 'Der Hafen von Genua ist sehr groß.' },
    { it: 'Al porto ci sono tante navi.', de: 'Am Hafen liegen viele Schiffe.' },
  ] },
  { wort: 'la benzina', saetze: [
    { it: 'La macchina non ha più benzina.', de: 'Das Auto hat kein Benzin mehr.' },
    { it: 'In Italia la benzina costa molto.', de: 'In Italien ist Benzin teuer.' },
    { it: 'Prima del viaggio faccio benzina.', de: 'Vor der Fahrt tanke ich.' },
    { it: 'Quanto costa la benzina oggi?', de: 'Wie viel kostet das Benzin heute?' },
    { it: 'Il motorino ha poca benzina.', de: 'Der Roller hat wenig Benzin.' },
  ] },
];

// Lektion 19 „Dov’è la banca?“ – erst Orte in der Stadt (la banca, la posta, il parco …),
// dann Straße und Kreuzung (l’incrocio, il semaforo, attraversare), zuletzt Sehenswürdigkeiten
SAETZE.l05b = [
  // Päckchen 1
  { wort: 'la banca', saetze: [
    { it: 'Scusi, dov’è la banca?', de: 'Entschuldigung, wo ist die Bank?' },
    { it: 'Mia sorella lavora in banca.', de: 'Meine Schwester arbeitet bei der Bank.' },
    { it: 'La banca è chiusa il sabato.', de: 'Die Bank hat samstags geschlossen.' },
    { it: 'Vado in banca a prendere i soldi.', de: 'Ich gehe zur Bank, Geld holen.' },
    { it: 'C’è una banca qui vicino?', de: 'Gibt es hier in der Nähe eine Bank?' },
  ] },
  { wort: 'la posta', saetze: [
    { it: 'Vado alla posta a comprare un francobollo.', de: 'Ich gehe zur Post, um eine Briefmarke zu kaufen.' },
    { it: 'La posta è vicino alla banca.', de: 'Die Post ist in der Nähe der Bank.' },
    { it: 'A che ora apre la posta?', de: 'Um wie viel Uhr öffnet die Post?' },
    { it: 'La posta è aperta il sabato mattina.', de: 'Die Post hat samstags vormittags offen.' },
    { it: 'Lavoro alla posta da dieci anni.', de: 'Ich arbeite seit zehn Jahren bei der Post.' },
  ] },
  { wort: 'il parco', saetze: [
    { it: 'La domenica facciamo una passeggiata nel parco.', de: 'Sonntags gehen wir im Park spazieren.' },
    { it: 'Il parco è vicino alla posta.', de: 'Der Park ist in der Nähe der Post.' },
    { it: 'Il cane gioca nel parco.', de: 'Der Hund spielt im Park.' },
    { it: 'Il parco è molto grande e bello.', de: 'Der Park ist sehr groß und schön.' },
    { it: 'Ci vediamo al parco alle quattro.', de: 'Wir sehen uns um vier im Park.', auch: ['Wir sehen uns im Park um vier.'] },
  ] },
  { wort: 'il palazzo', saetze: [
    { it: 'Abito in un palazzo vecchio.', de: 'Ich wohne in einem alten Gebäude.' },
    { it: 'Il palazzo della banca è molto alto.', de: 'Das Gebäude der Bank ist sehr hoch.' },
    { it: 'In questo palazzo c’è un museo.', de: 'In diesem Palast ist ein Museum.' },
    { it: 'Il mio ufficio è in quel palazzo.', de: 'Mein Büro ist in dem Gebäude dort.' },
    { it: 'Questo palazzo è molto antico.', de: 'Dieser Palast ist sehr alt.' },
  ] },
  { wort: 'di fronte', saetze: [
    { it: 'La posta è di fronte alla banca.', de: 'Die Post ist gegenüber der Bank.' },
    { it: 'Di fronte a casa mia c’è un parco.', de: 'Gegenüber von meinem Haus gibt es einen Park.' },
    { it: 'Il bar è di fronte al parco.', de: 'Die Bar ist gegenüber vom Park.' },
    { it: 'Il mio palazzo è di fronte al parco.', de: 'Mein Haus ist gegenüber vom Park.' },
    { it: 'La fermata dell’autobus è di fronte alla posta.', de: 'Die Bushaltestelle ist gegenüber der Post.' },
  ] },

  // Päckchen 2
  { wort: "l'incrocio", saetze: [
    { it: 'All’incrocio vai a destra.', de: 'An der Kreuzung gehst du nach rechts.' },
    { it: 'La banca è dopo l’incrocio.', de: 'Die Bank ist nach der Kreuzung.' },
    { it: 'Questo incrocio è pericoloso.', de: 'Diese Kreuzung ist gefährlich.' },
    { it: 'Al prossimo incrocio vai dritto.', de: 'An der nächsten Kreuzung geradeaus.' },
    { it: 'C’è un bar all’incrocio.', de: 'An der Kreuzung ist eine Bar.' },
  ] },
  { wort: 'il semaforo', saetze: [
    { it: 'Al semaforo vai a sinistra.', de: 'An der Ampel gehst du links.' },
    { it: 'Il semaforo è rosso.', de: 'Die Ampel ist rot.' },
    { it: 'La posta è dopo il semaforo.', de: 'Die Post ist nach der Ampel.' },
    { it: 'Il semaforo è verde: andiamo!', de: 'Die Ampel ist grün: Los geht’s!' },
    { it: 'Dopo il semaforo c’è la banca.', de: 'Nach der Ampel kommt die Bank.' },
  ] },
  { wort: 'attraversare', saetze: [
    { it: 'Attraversiamo la strada al semaforo.', de: 'Wir gehen an der Ampel über die Straße.', form: 'attraversiamo' },
    { it: 'Attraversa la piazza e vai dritto.', de: 'Geh über den Platz und dann geradeaus.', form: 'attraversa' },
    { it: 'Quando attraversi, guarda a destra e a sinistra!', de: 'Wenn du über die Straße gehst, schau nach rechts und links!', form: 'attraversi' },
    { it: 'Attraverso il parco per andare al lavoro.', de: 'Ich gehe durch den Park zur Arbeit.', form: 'attraverso' },
    { it: 'Non attraversare con il rosso!', de: 'Geh nicht bei Rot über die Straße!' },
  ] },
  { wort: "l'angolo", saetze: [
    { it: 'Il bar è all’angolo.', de: 'Die Bar ist an der Ecke.' },
    { it: 'All’angolo della strada c’è una farmacia.', de: 'An der Straßenecke ist eine Apotheke.' },
    { it: 'Ci vediamo all’angolo, vicino al semaforo.', de: 'Wir treffen uns an der Ecke, bei der Ampel.' },
    { it: 'Ci vediamo all’angolo della piazza.', de: 'Wir sehen uns an der Ecke der Piazza.' },
    { it: 'All’angolo c’è un semaforo.', de: 'An der Ecke ist eine Ampel.' },
  ] },
  { wort: 'il marciapiede', saetze: [
    { it: 'I ragazzi giocano sul marciapiede.', de: 'Die Jungen spielen auf dem Bürgersteig.' },
    { it: 'La moto è sul marciapiede!', de: 'Das Motorrad steht auf dem Bürgersteig!' },
    { it: 'Cammina sul marciapiede, per favore.', de: 'Geh bitte auf dem Bürgersteig.', formen: { cammina: 'camminare' } },
    { it: 'Sul marciapiede ci sono tante biciclette.', de: 'Auf dem Bürgersteig stehen viele Fahrräder.' },
    { it: 'Camminiamo sul marciapiede.', de: 'Wir gehen auf dem Bürgersteig.' },
  ] },

  // Päckchen 3
  { wort: 'il viale', saetze: [
    { it: 'Abito in un viale molto tranquillo.', de: 'Ich wohne in einer sehr ruhigen Allee.' },
    { it: 'Il museo è sul viale, vicino al parco.', de: 'Das Museum ist an der Allee, in der Nähe des Parks.' },
    { it: 'Facciamo una passeggiata sul viale?', de: 'Machen wir einen Spaziergang auf der Allee?' },
    { it: 'Il viale è pieno di alberi.', de: 'Die Allee ist voller Bäume.' },
    { it: 'La banca è sul viale, di fronte al parco.', de: 'Die Bank ist an der Allee, gegenüber vom Park.' },
  ] },
  { wort: 'in fondo', saetze: [
    { it: 'Il bagno è in fondo a destra.', de: 'Die Toilette ist hinten rechts.' },
    { it: 'La stazione è in fondo alla strada.', de: 'Der Bahnhof ist am Ende der Straße.' },
    { it: 'La farmacia è in fondo alla piazza.', de: 'Die Apotheke ist am anderen Ende der Piazza.' },
    { it: 'In fondo alla strada c’è una chiesa.', de: 'Am Ende der Straße gibt es eine Kirche.' },
    { it: 'L’ufficio è in fondo al corridoio.', de: 'Das Büro ist am Ende des Flurs.' },
  ] },
  { wort: 'la torre', saetze: [
    { it: 'Dalla torre vediamo tutta la città.', de: 'Vom Turm aus sehen wir die ganze Stadt.' },
    { it: 'La torre di Pisa è famosa.', de: 'Der Turm von Pisa ist berühmt.' },
    { it: 'La torre è vicino alla piazza.', de: 'Der Turm ist in der Nähe der Piazza.' },
    { it: 'La torre è molto antica.', de: 'Der Turm ist sehr alt.' },
    { it: 'Vicino alla torre c’è un bar.', de: 'In der Nähe des Turms gibt es eine Bar.' },
  ] },
  { wort: 'la fontana', saetze: [
    { it: 'In piazza c’è una bella fontana.', de: 'Auf der Piazza steht ein schöner Brunnen.' },
    { it: 'Ci vediamo alla fontana alle sei.', de: 'Wir treffen uns um sechs am Brunnen.', auch: ['Wir treffen uns am Brunnen um sechs.'] },
    { it: 'L’acqua della fontana è buona.', de: 'Das Wasser aus dem Brunnen ist gut.' },
    { it: 'La fontana di Trevi è a Roma.', de: 'Der Trevi-Brunnen ist in Rom.' },
    { it: 'I ragazzi giocano vicino alla fontana.', de: 'Die Jungen spielen beim Brunnen.' },
  ] },
];

// Lektion 20 „In treno“ – erst Fahrkarte kaufen (la biglietteria, andata e ritorno, solo andata,
// timbrare), dann Fahrplan und Warten, zuletzt im Zug (la carrozza, il finestrino)
SAETZE.l05c = [
  // Päckchen 1
  { wort: 'la biglietteria', saetze: [
    { it: 'Compro il biglietto alla biglietteria.', de: 'Ich kaufe die Fahrkarte am Schalter.', auch: ['Ich kaufe am Schalter die Fahrkarte.'] },
    { it: 'Scusi, dov’è la biglietteria?', de: 'Entschuldigung, wo ist der Fahrkartenschalter?' },
    { it: 'La biglietteria è chiusa: c’è una macchinetta.', de: 'Der Schalter ist zu: Es gibt einen Automaten.', formen: { macchinetta: 'macchina' } },
    { it: 'La biglietteria apre alle sei.', de: 'Der Fahrkartenschalter öffnet um sechs.' },
    { it: 'La biglietteria è vicino al binario uno.', de: 'Der Schalter ist neben Gleis eins.' },
  ] },
  { wort: 'andata e ritorno', saetze: [
    { it: 'Un biglietto per Roma, andata e ritorno.', de: 'Eine Fahrkarte nach Rom, hin und zurück.' },
    { it: 'Quanto costa andata e ritorno?', de: 'Wie viel kostet hin und zurück?' },
    { it: 'Prendo sempre andata e ritorno.', de: 'Ich nehme immer hin und zurück.' },
    { it: 'Il biglietto andata e ritorno costa venti euro.', de: 'Die Rückfahrkarte kostet zwanzig Euro.' },
    { it: 'Due biglietti andata e ritorno, per favore.', de: 'Zwei Rückfahrkarten, bitte.' },
  ] },
  { wort: 'solo andata', saetze: [
    { it: 'Solo andata, per favore.', de: 'Nur hin, bitte.' },
    { it: 'Un biglietto solo andata per Napoli.', de: 'Eine einfache Fahrkarte nach Neapel.' },
    { it: 'Andata e ritorno o solo andata?', de: 'Hin und zurück oder nur hin?' },
    { it: 'Prendo solo andata: torno in macchina.', de: 'Ich nehme nur Hinfahrt: Zurück fahre ich mit dem Auto.' },
    { it: 'Il biglietto solo andata costa dieci euro.', de: 'Die einfache Fahrkarte kostet zehn Euro.' },
  ] },
  { wort: 'timbrare', saetze: [
    { it: 'Prima di partire devi timbrare il biglietto.', de: 'Vor der Abfahrt musst du die Fahrkarte entwerten.' },
    { it: 'Hai timbrato il biglietto?', de: 'Hast du die Fahrkarte entwertet?', form: 'timbrato' },
    { it: 'Timbro il biglietto sul binario.', de: 'Ich entwerte die Fahrkarte am Gleis.', auch: ['Ich entwerte am Gleis die Fahrkarte.'], form: 'timbro' },
    { it: 'Devo timbrare il biglietto?', de: 'Muss ich die Fahrkarte entwerten?' },
    { it: 'In autobus timbri il biglietto.', de: 'Im Bus entwertest du die Fahrkarte.', form: 'timbri' },
  ] },

  // Päckchen 2
  { wort: "l'orario", saetze: [
    { it: 'Guardo l’orario dei treni.', de: 'Ich schaue auf den Fahrplan der Züge.' },
    { it: 'L’orario è sul binario.', de: 'Der Fahrplan hängt am Gleis.' },
    { it: 'Sul sito c’è l’orario del museo.', de: 'Auf der Website stehen die Öffnungszeiten des Museums.' },
    { it: 'L’orario dell’autobus è alla fermata.', de: 'Der Busfahrplan hängt an der Haltestelle.' },
    { it: 'Hai l’orario dei treni?', de: 'Hast du den Zugfahrplan?' },
  ] },
  { wort: 'in orario', saetze: [
    { it: 'Oggi il treno è in orario.', de: 'Heute ist der Zug pünktlich.' },
    { it: 'Il treno per Milano parte in orario.', de: 'Der Zug nach Mailand fährt pünktlich ab.' },
    { it: 'Arrivi sempre in orario!', de: 'Du kommst immer pünktlich!' },
    { it: 'Il pullman arriva in orario.', de: 'Der Reisebus kommt pünktlich an.' },
    { it: 'Siamo in orario?', de: 'Sind wir pünktlich?' },
  ] },
  { wort: "la sala d'attesa", saetze: [
    { it: 'Il treno è in ritardo: andiamo nella sala d’attesa.', de: 'Der Zug hat Verspätung: Gehen wir in den Wartesaal.' },
    { it: 'Nella sala d’attesa fa caldo.', de: 'Im Wartesaal ist es warm.' },
    { it: 'Ci vediamo nella sala d’attesa.', de: 'Wir treffen uns im Wartesaal.' },
    { it: 'La sala d’attesa è piena.', de: 'Der Wartesaal ist voll.' },
    { it: 'Nella sala d’attesa c’è un bar.', de: 'Im Wartesaal gibt es eine Bar.' },
  ] },
  { wort: 'il controllore', saetze: [
    { it: 'Il controllore guarda i biglietti.', de: 'Der Schaffner kontrolliert die Fahrkarten.' },
    { it: 'Il controllore arriva: hai il biglietto?', de: 'Der Schaffner kommt: Hast du die Fahrkarte?' },
    { it: 'Il controllore è molto gentile.', de: 'Der Schaffner ist sehr freundlich.' },
    { it: 'Dov’è il controllore?', de: 'Wo ist der Schaffner?' },
    { it: 'Il controllore parla italiano e inglese.', de: 'Der Schaffner spricht Italienisch und Englisch.' },
  ] },

  // Päckchen 3
  { wort: 'la carrozza', saetze: [
    { it: 'Il mio posto è nella carrozza sei.', de: 'Mein Platz ist in Wagen sechs.' },
    { it: 'La carrozza del bar è in fondo al treno.', de: 'Der Speisewagen ist am Ende des Zuges.' },
    { it: 'Questa carrozza è piena.', de: 'Dieser Wagen ist voll.' },
    { it: 'La carrozza nove è in fondo al treno.', de: 'Wagen neun ist am Ende des Zuges.' },
    { it: 'Nella nostra carrozza fa freddo.', de: 'In unserem Wagen ist es kalt.' },
  ] },
  { wort: 'il finestrino', saetze: [
    { it: 'Mi piace il posto vicino al finestrino.', de: 'Ich mag den Platz am Fenster.' },
    { it: 'Fa caldo: apri il finestrino?', de: 'Es ist warm: Machst du das Fenster auf?' },
    { it: 'Dal finestrino vediamo il lago.', de: 'Vom Fenster aus sehen wir den See.' },
    { it: 'Il finestrino è sporco.', de: 'Das Fenster ist schmutzig.' },
    { it: 'Chiudi il finestrino, per favore.', de: 'Mach bitte das Fenster zu.' },
  ] },
  { wort: 'il viaggiatore', saetze: [
    { it: 'Sul treno ci sono tanti viaggiatori.', de: 'Im Zug sind viele Reisende.', form: 'viaggiatori' },
    { it: 'Il controllore parla con un viaggiatore.', de: 'Der Schaffner spricht mit einem Reisenden.' },
    { it: 'I viaggiatori sono nella sala d’attesa.', de: 'Die Reisenden sind im Wartesaal.', form: 'viaggiatori' },
    { it: 'Ogni viaggiatore ha un biglietto.', de: 'Jeder Reisende hat eine Fahrkarte.' },
    { it: 'Il treno è pieno di viaggiatori.', de: 'Der Zug ist voller Reisender.', form: 'viaggiatori' },
  ] },
];

// Lektion 21 „Bruschetta“ – erst die Zutaten, dann was man mit ihnen tut, zuletzt Rezept und Servieren
SAETZE.l06 = [
  // Päckchen 1
  { wort: 'il pane', saetze: [
    { it: 'Al bar compro il pane e il latte.', de: 'In der Bar kaufe ich das Brot und die Milch.', auch: ['Ich kaufe in der Bar das Brot und die Milch.'] },
    { it: 'Il pane è buonissimo.', de: 'Das Brot ist sehr lecker.' },
    { it: 'Mangi il pane con il prosciutto?', de: 'Isst du das Brot mit dem Schinken?', formen: { mangi: 'mangiare' } },
    { it: 'La mattina mangio pane e marmellata.', de: 'Morgens esse ich Brot und Marmelade.' },
    { it: 'Quanto costa il pane?', de: 'Wie viel kostet das Brot?' },
  ] },
  { wort: 'il pomodoro', saetze: [
    { it: 'Il pomodoro è rosso.', de: 'Die Tomate ist rot.' },
    { it: 'Compro due pomodori e il pane.', de: 'Ich kaufe zwei Tomaten und das Brot.', form: 'pomodori' },
    { it: 'Mi piacciono i pomodori.', de: 'Ich mag Tomaten.', form: 'pomodori' },
    { it: 'Il panino con il pomodoro costa tre euro.', de: 'Das Brötchen mit der Tomate kostet drei Euro.' },
    { it: 'Hai un pomodoro per la pizza?', de: 'Hast du eine Tomate für die Pizza?' },
  ] },
  { wort: "l'olio", saetze: [
    { it: 'Metto un po’ di olio sul pane.', de: 'Ich gebe ein bisschen Öl auf das Brot.' },
    { it: 'L’olio italiano è buonissimo.', de: 'Das italienische Öl ist sehr gut.' },
    { it: 'Pane, pomodoro e olio: ecco la merenda!', de: 'Brot, Tomate und Öl: Hier ist die Zwischenmahlzeit!' },
    { it: 'Quanto costa l’olio?', de: 'Wie viel kostet das Öl?' },
    { it: 'Non c’è più olio.', de: 'Es gibt kein Öl mehr.' },
  ] },
  { wort: 'il sale', saetze: [
    { it: 'Sul tavolo ci sono il sale e l’olio.', de: 'Auf dem Tisch sind das Salz und das Öl.' },
    { it: 'Dov’è il sale?', de: 'Wo ist das Salz?' },
    { it: 'Metto il sale sui pomodori.', de: 'Ich gebe das Salz auf die Tomaten.' },
    { it: 'Il prosciutto ha molto sale.', de: 'Der Schinken hat viel Salz.' },
    { it: 'Un po’ di sale, per favore.', de: 'Ein bisschen Salz, bitte.' },
  ] },
  { wort: 'fresco', saetze: [
    { it: 'Il pane è fresco, è di oggi.', de: 'Das Brot ist frisch, es ist von heute.' },
    { it: 'Compro i pomodori freschi.', de: 'Ich kaufe die frischen Tomaten.', form: 'freschi' },
    { it: 'Questo latte non è fresco.', de: 'Diese Milch ist nicht frisch.' },
    { it: 'Un’acqua fresca, per favore.', de: 'Ein kühles Wasser, bitte.', form: 'fresca' },
    { it: 'L’olio è fresco?', de: 'Ist das Öl frisch?' },
  ] },
  // Päckchen 2
  { wort: "l'aglio", saetze: [
    { it: 'Sul pane metto l’aglio e l’olio.', de: 'Auf das Brot gebe ich den Knoblauch und das Öl.', auch: ['Ich gebe den Knoblauch und das Öl auf das Brot.'] },
    { it: 'Non mi piace l’aglio.', de: 'Mir gefällt der Knoblauch nicht.' },
    { it: 'L’aglio è buono, ma forte.', de: 'Der Knoblauch ist gut, aber stark.' },
    { it: 'Hai l’aglio? – Sì, ecco.', de: 'Hast du den Knoblauch? – Ja, hier.' },
    { it: 'Compro l’aglio e i pomodori.', de: 'Ich kaufe den Knoblauch und die Tomaten.' },
  ] },
  { wort: 'il basilico', saetze: [
    { it: 'Sulla pizza c’è il basilico.', de: 'Auf der Pizza gibt es Basilikum.' },
    { it: 'Il basilico fresco è buonissimo.', de: 'Das frische Basilikum ist sehr lecker.' },
    { it: 'Pomodoro, olio e basilico: perfetto!', de: 'Tomate, Öl und Basilikum: perfekt!' },
    { it: 'Hai il basilico?', de: 'Hast du das Basilikum?' },
    { it: 'Mia nonna compra sempre il basilico.', de: 'Meine Oma kauft immer das Basilikum.' },
  ] },
  { wort: 'la fetta', saetze: [
    { it: 'Mangio una fetta di pane con l’olio.', de: 'Ich esse eine Scheibe Brot mit dem Öl.' },
    { it: 'Una fetta di prosciutto, per favore.', de: 'Eine Scheibe Schinken, bitte.' },
    { it: 'Quante fette di pane mangi?', de: 'Wie viele Scheiben Brot isst du?', form: 'fette', formen: { quante: 'quanto', mangi: 'mangiare' } },
    { it: 'Prendo due fette di pomodoro.', de: 'Ich nehme zwei Scheiben Tomate.', form: 'fette' },
    { it: 'La fetta è grande.', de: 'Die Scheibe ist groß.' },
  ] },
  { wort: 'il pezzo', saetze: [
    { it: 'Mangio un pezzo di pizza.', de: 'Ich esse ein Stück Pizza.' },
    { it: 'Vuoi un pezzo di pane?', de: 'Willst du ein Stück Brot?' },
    { it: 'Un pezzo di cioccolato, per favore.', de: 'Ein Stück Schokolade, bitte.' },
    { it: 'Il pezzo di formaggio è piccolo.', de: 'Das Stück Käse ist klein.' },
    { it: 'Quanto costa un pezzo di pizza?', de: 'Wie viel kostet ein Stück Pizza?' },
  ] },
  { wort: 'tagliare', saetze: [
    { it: 'Taglio il pane a fette.', de: 'Ich schneide das Brot in Scheiben.', form: 'taglio' },
    { it: 'Tagli i pomodori, per favore?', de: 'Schneidest du die Tomaten, bitte?', form: 'tagli', formen: { tagli: 'tagliare' } },
    { it: 'Mia madre taglia l’aglio.', de: 'Meine Mutter schneidet den Knoblauch.', form: 'taglia' },
    { it: 'Tagliamo il basilico.', de: 'Wir schneiden das Basilikum.', form: 'tagliamo' },
    { it: 'Devo tagliare un pezzo di pane.', de: 'Ich muss ein Stück Brot schneiden.' },
  ] },
  // Päckchen 3
  { wort: 'la ciotola', saetze: [
    { it: 'Metto i pomodori nella ciotola.', de: 'Ich gebe die Tomaten in die Schüssel.' },
    { it: 'La ciotola è sul tavolo.', de: 'Die Schüssel ist auf dem Tisch.' },
    { it: 'Hai una ciotola per l’insalata?', de: 'Hast du eine Schüssel für den Salat?' },
    { it: 'Nella ciotola ci sono pane e pomodori.', de: 'In der Schüssel sind Brot und Tomaten.' },
    { it: 'Il gatto mangia dalla ciotola.', de: 'Die Katze frisst aus der Schüssel.' },
  ] },
  { wort: 'mettere', saetze: [
    { it: 'Metto il pane sul tavolo.', de: 'Ich lege das Brot auf den Tisch.', form: 'metto' },
    { it: 'Dove metti il sale?', de: 'Wohin tust du das Salz?', form: 'metti' },
    { it: 'Mettiamo l’olio nella ciotola.', de: 'Wir geben das Öl in die Schüssel.', form: 'mettiamo' },
    { it: 'Lui mette il basilico sulla pizza.', de: 'Er legt das Basilikum auf die Pizza.', form: 'mette' },
    { it: 'Metti l’aglio nella ciotola!', de: 'Gib den Knoblauch in die Schüssel!', form: 'metti' },
  ] },
  { wort: 'mescolare', saetze: [
    { it: 'Mescolo i pomodori con l’olio.', de: 'Ich mische die Tomaten mit dem Öl.', form: 'mescolo' },
    { it: 'Mescoli tu, per favore?', de: 'Rührst du um, bitte?', form: 'mescoli' },
    { it: 'Mescoliamo tutto nella ciotola.', de: 'Wir mischen alles in der Schüssel.', form: 'mescoliamo' },
    { it: 'Devi mescolare bene.', de: 'Du musst gut umrühren.' },
    { it: 'Lei mescola il sale e il basilico.', de: 'Sie mischt das Salz und das Basilikum.', form: 'mescola' },
  ] },
  { wort: 'aggiungere', saetze: [
    { it: 'Aggiungo un po’ di sale.', de: 'Ich füge ein bisschen Salz hinzu.', form: 'aggiungo' },
    { it: 'Aggiungi l’olio, per favore.', de: 'Füg das Öl hinzu, bitte.', form: 'aggiungi' },
    { it: 'Poi aggiungiamo il basilico.', de: 'Dann fügen wir das Basilikum hinzu.', form: 'aggiungiamo' },
    { it: 'Aggiungo l’aglio ai pomodori.', de: 'Ich gebe den Knoblauch zu den Tomaten.', form: 'aggiungo' },
    { it: 'Devo aggiungere il sale?', de: 'Muss ich das Salz hinzufügen?' },
  ] },
  // Päckchen 4
  { wort: 'il forno', saetze: [
    { it: 'Metto il pane nel forno.', de: 'Ich gebe das Brot in den Ofen.' },
    { it: 'Il pane è nel forno.', de: 'Das Brot ist im Ofen.' },
    { it: 'La pizza è nel forno da dieci minuti.', de: 'Die Pizza ist seit zehn Minuten im Ofen.' },
    { it: 'Hai un forno a casa?', de: 'Hast du einen Ofen zu Hause?' },
    { it: 'Il forno è grande.', de: 'Der Ofen ist groß.' },
  ] },
  { wort: 'scaldare', saetze: [
    { it: 'Scaldo il latte per il cappuccino.', de: 'Ich erhitze die Milch für den Cappuccino.', form: 'scaldo' },
    { it: 'Scaldi il pane nel forno?', de: 'Wärmst du das Brot im Ofen auf?', form: 'scaldi' },
    { it: 'Scaldiamo la pizza.', de: 'Wir wärmen die Pizza auf.', form: 'scaldiamo' },
    { it: 'Devo scaldare il forno.', de: 'Ich muss den Ofen vorheizen.' },
    { it: 'Mia madre scalda l’olio.', de: 'Meine Mutter erhitzt das Öl.', form: 'scalda' },
  ] },
  { wort: 'caldo', saetze: [
    { it: 'Il pane è ancora caldo.', de: 'Das Brot ist noch warm.' },
    { it: 'Il caffè è molto caldo.', de: 'Der Kaffee ist sehr heiß.' },
    { it: 'Oggi fa molto caldo.', de: 'Heute ist es sehr warm.' },
    { it: 'Vuoi un tè caldo?', de: 'Willst du einen heißen Tee?' },
    { it: 'La pizza calda è buonissima.', de: 'Die warme Pizza ist sehr lecker.', form: 'calda' },
  ] },
  { wort: 'subito', saetze: [
    { it: 'Il treno parte subito.', de: 'Der Zug fährt sofort ab.' },
    { it: 'Arrivo subito!', de: 'Ich komme sofort!' },
    { it: 'Mangiamo subito la pizza.', de: 'Wir essen die Pizza sofort.', auch: ['Wir essen sofort die Pizza.'] },
    { it: 'Il caffè arriva subito.', de: 'Der Kaffee kommt sofort.' },
    { it: 'Scaldo subito il forno.', de: 'Ich erhitze sofort den Ofen.', auch: ['Ich erhitze den Ofen sofort.'] },
  ] },
  // Päckchen 5
  { wort: 'la persona', saetze: [
    { it: 'Al tavolo ci sono quattro persone.', de: 'Am Tisch sind vier Personen.', form: 'persone' },
    { it: 'Per quante persone?', de: 'Für wie viele Personen?', form: 'persone', formen: { quante: 'quanto' } },
    { it: 'Il pane è per sei persone.', de: 'Das Brot ist für sechs Personen.', form: 'persone' },
    { it: 'Anna è una persona simpatica.', de: 'Anna ist eine nette Person.' },
    { it: 'Una pizza per due persone, per favore.', de: 'Eine Pizza für zwei Personen, bitte.', form: 'persone' },
  ] },
  { wort: 'servire', saetze: [
    { it: 'Servo la pizza calda.', de: 'Ich serviere die Pizza warm.', form: 'servo' },
    { it: 'Il cameriere serve il caffè.', de: 'Der Kellner serviert den Kaffee.', form: 'serve' },
    { it: 'Serviamo il pane con l’olio.', de: 'Wir servieren das Brot mit dem Öl.', form: 'serviamo' },
    { it: 'Quando servi la pizza?', de: 'Wann servierst du die Pizza?', form: 'servi' },
    { it: 'Al bar servono anche il gelato.', de: 'In der Bar servieren sie auch Eis.', form: 'servono' },
  ] },
  { wort: 'la ricetta', saetze: [
    { it: 'Questa è la ricetta di mia nonna.', de: 'Das ist das Rezept meiner Oma.' },
    { it: 'La ricetta è facile.', de: 'Das Rezept ist einfach.' },
    { it: 'Hai la ricetta della pizza?', de: 'Hast du das Rezept für die Pizza?' },
    { it: 'Leggo la ricetta e poi cucino.', de: 'Ich lese das Rezept und dann koche ich.' },
    { it: 'Per la ricetta servono pane e pomodori.', de: 'Für das Rezept braucht man Brot und Tomaten.' },
  ] },
  { wort: 'gli ingredienti', saetze: [
    { it: 'Gli ingredienti sono pane, pomodori, aglio e olio.', de: 'Die Zutaten sind Brot, Tomaten, Knoblauch und Öl.' },
    { it: 'Hai tutti gli ingredienti?', de: 'Hast du alle Zutaten?' },
    { it: 'Compro gli ingredienti al mercato.', de: 'Ich kaufe die Zutaten auf dem Markt.' },
    { it: 'Gli ingredienti della ricetta sono freschi.', de: 'Die Zutaten des Rezepts sind frisch.' },
    { it: 'Metti gli ingredienti nella ciotola.', de: 'Gib die Zutaten in die Schüssel.' },
  ] },
];

// Lektion 22 „Frutta e verdura“ – erst Obst, dann Salat und Gemüse
SAETZE.l06a = [
  // Päckchen 1
  { wort: 'la banana', saetze: [
    { it: 'La banana è gialla.', de: 'Die Banane ist gelb.' },
    { it: 'A colazione mangio una banana.', de: 'Zum Frühstück esse ich eine Banane.', auch: ['Ich esse zum Frühstück eine Banane.'] },
    { it: 'Quanto costano le banane?', de: 'Wie viel kosten die Bananen?', form: 'banane' },
    { it: 'Vuoi una banana?', de: 'Willst du eine Banane?' },
    { it: 'Il gelato alla banana è buonissimo.', de: 'Das Bananeneis ist sehr lecker.' },
  ] },
  { wort: 'la pera', saetze: [
    { it: 'La pera è verde e dolce.', de: 'Die Birne ist grün und süß.' },
    { it: 'Compro quattro pere.', de: 'Ich kaufe vier Birnen.', form: 'pere' },
    { it: 'Mangi una pera o una banana?', de: 'Isst du eine Birne oder eine Banane?', formen: { mangi: 'mangiare' } },
    { it: 'Questa pera è molto buona.', de: 'Diese Birne ist sehr gut.' },
    { it: 'La merenda di oggi: una pera.', de: 'Die Zwischenmahlzeit heute: eine Birne.' },
  ] },
  { wort: 'la fragola', saetze: [
    { it: 'Le fragole sono rosse.', de: 'Die Erdbeeren sind rot.', form: 'fragole', formen: { rosse: 'rosso' } },
    { it: 'Mi piace il gelato alla fragola.', de: 'Ich mag Erdbeereis.' },
    { it: 'Una marmellata di fragole, per favore.', de: 'Eine Erdbeermarmelade, bitte.', form: 'fragole' },
    { it: 'Le fragole costano quattro euro.', de: 'Die Erdbeeren kosten vier Euro.', form: 'fragole' },
    { it: 'Mangiamo le fragole con lo yogurt.', de: 'Wir essen die Erdbeeren mit dem Joghurt.', form: 'fragole' },
  ] },
  { wort: 'la pesca', saetze: [
    { it: 'La pesca è dolce.', de: 'Der Pfirsich ist süß.' },
    { it: 'Compro tre pesche.', de: 'Ich kaufe drei Pfirsiche.', form: 'pesche', formen: { pesche: 'pesca' } },
    { it: 'Il succo di pesca è buono.', de: 'Der Pfirsichsaft ist gut.' },
    { it: 'Vuoi una pesca o una pera?', de: 'Willst du einen Pfirsich oder eine Birne?' },
    { it: 'Le pesche italiane sono buonissime.', de: 'Die italienischen Pfirsiche sind sehr lecker.', form: 'pesche', formen: { pesche: 'pesca', italiane: 'italiano', buonissime: 'buonissimo' } },
  ] },
  { wort: 'la ciliegia', saetze: [
    { it: 'Le ciliegie sono piccole e rosse.', de: 'Die Kirschen sind klein und rot.', form: 'ciliegie', formen: { piccole: 'piccolo', rosse: 'rosso' } },
    { it: 'Mangio tante ciliegie!', de: 'Ich esse so viele Kirschen!', form: 'ciliegie' },
    { it: 'Il gelato alla ciliegia è buono.', de: 'Das Kirscheis ist gut.' },
    { it: 'Quanto costano le ciliegie?', de: 'Wie viel kosten die Kirschen?', form: 'ciliegie' },
    { it: 'Una ciliegia per te!', de: 'Eine Kirsche für dich!' },
  ] },
  // Päckchen 2
  { wort: "l'uva", saetze: [
    { it: 'L’uva è dolce.', de: 'Die Trauben sind süß.' },
    { it: 'Compro l’uva al mercato.', de: 'Ich kaufe die Trauben auf dem Markt.' },
    { it: 'Mangi l’uva?', de: 'Isst du Trauben?', formen: { mangi: 'mangiare' } },
    { it: 'L’uva bianca o l’uva nera?', de: 'Weiße oder dunkle Trauben?' },
    { it: 'Sul tavolo c’è l’uva.', de: 'Auf dem Tisch sind Trauben.' },
  ] },
  { wort: "l'anguria", saetze: [
    { it: 'D’estate mangiamo l’anguria.', de: 'Im Sommer essen wir Wassermelone.', auch: ['Wir essen im Sommer Wassermelone.'] },
    { it: 'L’anguria è grande e rossa.', de: 'Die Wassermelone ist groß und rot.' },
    { it: 'Una fetta di anguria, per favore.', de: 'Eine Scheibe Wassermelone, bitte.' },
    { it: 'L’anguria è fresca e buona.', de: 'Die Wassermelone ist frisch und gut.' },
    { it: 'Quanto costa l’anguria?', de: 'Wie viel kostet die Wassermelone?' },
  ] },
  { wort: 'la lattuga', saetze: [
    { it: 'La lattuga è verde.', de: 'Der Kopfsalat ist grün.' },
    { it: 'Compro la lattuga e i pomodori.', de: 'Ich kaufe den Kopfsalat und die Tomaten.' },
    { it: 'Metto la lattuga nella ciotola.', de: 'Ich gebe den Salat in die Schüssel.' },
    { it: 'Nel panino c’è la lattuga.', de: 'Im Brötchen ist Salat.' },
    { it: 'Taglio la lattuga.', de: 'Ich schneide den Kopfsalat.' },
  ] },
  { wort: 'il cetriolo', saetze: [
    { it: 'Il cetriolo è verde e fresco.', de: 'Die Gurke ist grün und frisch.' },
    { it: 'Taglio il cetriolo a fette.', de: 'Ich schneide die Gurke in Scheiben.' },
    { it: 'Un’insalata con cetriolo e pomodoro.', de: 'Ein Salat mit Gurke und Tomate.' },
    { it: 'Non mi piace il cetriolo.', de: 'Ich mag keine Gurke.' },
    { it: 'Compro due cetrioli.', de: 'Ich kaufe zwei Gurken.', form: 'cetrioli' },
  ] },
  { wort: 'il peperone', saetze: [
    { it: 'Il peperone è rosso o giallo.', de: 'Die Paprika ist rot oder gelb.' },
    { it: 'Metto il peperone sulla pizza.', de: 'Ich lege die Paprika auf die Pizza.' },
    { it: 'I peperoni sono nel forno.', de: 'Die Paprika sind im Ofen.', form: 'peperoni' },
    { it: 'Taglio i peperoni e i pomodori.', de: 'Ich schneide die Paprika und die Tomaten.', form: 'peperoni' },
    { it: 'Quanto costa un peperone?', de: 'Wie viel kostet eine Paprika?' },
  ] },
  // Päckchen 3
  { wort: 'la zucchina', saetze: [
    { it: 'La zucchina è verde.', de: 'Die Zucchini ist grün.' },
    { it: 'Scaldo l’olio e aggiungo le zucchine.', de: 'Ich erhitze das Öl und füge die Zucchini hinzu.', form: 'zucchine' },
    { it: 'Compro tre zucchine.', de: 'Ich kaufe drei Zucchini.', form: 'zucchine' },
    { it: 'La pasta con le zucchine è buonissima.', de: 'Die Nudeln mit Zucchini sind sehr lecker.', form: 'zucchine' },
    { it: 'Tagli la zucchina?', de: 'Schneidest du die Zucchini?', formen: { tagli: 'tagliare' } },
  ] },
  { wort: 'la melanzana', saetze: [
    { it: 'La melanzana è grande.', de: 'Die Aubergine ist groß.' },
    { it: 'Metto le melanzane nel forno.', de: 'Ich gebe die Auberginen in den Ofen.', form: 'melanzane' },
    { it: 'Mi piacciono le melanzane.', de: 'Ich mag Auberginen.', form: 'melanzane' },
    { it: 'Taglio la melanzana a fette.', de: 'Ich schneide die Aubergine in Scheiben.' },
    { it: 'Una pizza con melanzane e zucchine.', de: 'Eine Pizza mit Auberginen und Zucchini.', form: 'melanzane' },
  ] },
  { wort: 'i fagioli', saetze: [
    { it: 'I fagioli sono nella ciotola.', de: 'Die Bohnen sind in der Schüssel.' },
    { it: 'Mangio la pasta con i fagioli.', de: 'Ich esse die Nudeln mit Bohnen.' },
    { it: 'Compro i fagioli al mercato.', de: 'Ich kaufe die Bohnen auf dem Markt.' },
    { it: 'Ti piacciono i fagioli?', de: 'Magst du Bohnen?' },
    { it: 'Aggiungo i fagioli e il sale.', de: 'Ich füge die Bohnen und das Salz hinzu.' },
  ] },
  { wort: 'i piselli', saetze: [
    { it: 'I piselli sono piccoli e verdi.', de: 'Die Erbsen sind klein und grün.' },
    { it: 'Mio figlio non mangia i piselli.', de: 'Mein Sohn isst keine Erbsen.' },
    { it: 'Riso e piselli: una ricetta facile.', de: 'Reis und Erbsen: ein einfaches Rezept.' },
    { it: 'Metto i piselli nella ciotola.', de: 'Ich gebe die Erbsen in die Schüssel.' },
    { it: 'Hai i piselli freschi?', de: 'Hast du frische Erbsen?' },
  ] },
  { wort: 'i funghi', saetze: [
    { it: 'Una pizza con i funghi, per favore.', de: 'Eine Pizza mit Pilzen, bitte.' },
    { it: 'Il mio papà taglia i funghi.', de: 'Mein Papa schneidet die Pilze.' },
    { it: 'Non mi piacciono i funghi.', de: 'Ich mag keine Pilze.' },
    { it: 'Scaldo l’olio e aggiungo i funghi.', de: 'Ich erhitze das Öl und füge die Pilze hinzu.' },
    { it: 'I funghi freschi costano molto.', de: 'Frische Pilze kosten viel.' },
  ] },
];

// Lektion 23 „Un etto di salame“ – erst Lebensmittel, dann Mengen und Gewicht, zuletzt die Verpackungen
SAETZE.l06b = [
  // Päckchen 1
  { wort: 'il salame', saetze: [
    { it: 'Un panino con il salame, per favore.', de: 'Ein Brötchen mit Salami, bitte.' },
    { it: 'Il salame italiano è buonissimo.', de: 'Die italienische Salami ist sehr lecker.' },
    { it: 'Taglio il salame a fette.', de: 'Ich schneide die Salami in Scheiben.' },
    { it: 'Ti piace il salame?', de: 'Magst du Salami?' },
    { it: 'Sul tavolo ci sono pane, salame e formaggio.', de: 'Auf dem Tisch gibt es Brot, Salami und Käse.' },
  ] },
  { wort: 'il tonno', saetze: [
    { it: 'La pizza con il tonno è buona.', de: 'Die Pizza mit Thunfisch ist gut.' },
    { it: 'Mangio la pasta con il tonno.', de: 'Ich esse die Nudeln mit Thunfisch.' },
    { it: 'Metto il tonno nell’insalata.', de: 'Ich gebe den Thunfisch in den Salat.' },
    { it: 'Compro il tonno e i fagioli.', de: 'Ich kaufe den Thunfisch und die Bohnen.' },
    { it: 'Non mi piace il tonno.', de: 'Ich mag keinen Thunfisch.' },
  ] },
  { wort: 'la salsiccia', saetze: [
    { it: 'La salsiccia è nel forno.', de: 'Die Wurst ist im Ofen.' },
    { it: 'Mangiamo pane e salsiccia.', de: 'Wir essen Brot und Wurst.' },
    { it: 'Compro due salsicce.', de: 'Ich kaufe zwei Würste.', form: 'salsicce', formen: { salsicce: 'salsiccia' } },
    { it: 'La pizza con la salsiccia e i funghi.', de: 'Die Pizza mit Wurst und Pilzen.' },
    { it: 'Scaldo l’olio per la salsiccia.', de: 'Ich erhitze das Öl für die Wurst.' },
  ] },
  { wort: "l'aceto", saetze: [
    { it: 'Metto olio e aceto sull’insalata.', de: 'Ich gebe Öl und Essig auf den Salat.' },
    { it: 'L’aceto è in cucina.', de: 'Der Essig ist in der Küche.' },
    { it: 'Un po’ di aceto, per favore.', de: 'Ein bisschen Essig, bitte.' },
    { it: 'Aggiungo l’aceto ai cetrioli.', de: 'Ich füge den Essig zu den Gurken hinzu.' },
    { it: 'Hai l’aceto?', de: 'Hast du Essig?' },
  ] },
  // Päckchen 2
  { wort: "l'etto", saetze: [
    { it: 'Un etto di salame, per favore.', de: 'Hundert Gramm Salami, bitte.' },
    { it: 'Prendo due etti di prosciutto.', de: 'Ich nehme zweihundert Gramm Schinken.', form: 'etti', formen: { etti: 'etto' } },
    { it: 'Quanto costa un etto di tonno?', de: 'Wie viel kosten hundert Gramm Thunfisch?' },
    { it: 'Tre etti di formaggio, per favore.', de: 'Dreihundert Gramm Käse, bitte.', form: 'etti', formen: { etti: 'etto' } },
    { it: 'Solo un etto, grazie.', de: 'Nur hundert Gramm, danke.' },
  ] },
  { wort: 'il peso', saetze: [
    { it: 'Il peso è di due etti.', de: 'Das Gewicht ist zweihundert Gramm.', formen: { etti: 'etto' } },
    { it: 'Che peso ha la salsiccia?', de: 'Wie viel wiegt die Wurst?' },
    { it: 'Il peso giusto è un etto.', de: 'Das richtige Gewicht ist hundert Gramm.' },
    { it: 'Guardo il peso del salame.', de: 'Ich schaue auf das Gewicht der Salami.' },
    { it: 'Qui c’è il peso del tonno.', de: 'Hier steht das Gewicht vom Thunfisch.' },
  ] },
  { wort: 'pesare', saetze: [
    { it: 'Il cassiere pesa le pere.', de: 'Der Kassierer wiegt die Birnen.', form: 'pesa' },
    { it: 'Quanto pesa l’anguria?', de: 'Wie viel wiegt die Wassermelone?', form: 'pesa' },
    { it: 'Pesi il formaggio, per favore?', de: 'Wiegst du bitte den Käse?', form: 'pesi', formen: { pesi: 'pesare' } },
    { it: 'Devo pesare le ciliegie.', de: 'Ich muss die Kirschen wiegen.' },
    { it: 'Il salame pesa due etti.', de: 'Die Salami wiegt zweihundert Gramm.', form: 'pesa', formen: { etti: 'etto' } },
  ] },
  { wort: 'la dozzina', saetze: [
    { it: 'Una dozzina di uova, per favore.', de: 'Ein Dutzend Eier, bitte.' },
    { it: 'Compro una dozzina di pesche.', de: 'Ich kaufe ein Dutzend Pfirsiche.', formen: { pesche: 'pesca' } },
    { it: 'Ho una dozzina di biscotti.', de: 'Ich habe ein Dutzend Kekse.' },
    { it: 'Quanto costa una dozzina di uova?', de: 'Wie viel kostet ein Dutzend Eier?' },
    { it: 'Ci sono una dozzina di persone.', de: 'Es sind ein Dutzend Personen da.' },
  ] },
  // Päckchen 3
  { wort: 'la confezione', saetze: [
    { it: 'La confezione di biscotti è aperta.', de: 'Die Kekspackung ist offen.' },
    { it: 'Compro una confezione di tonno.', de: 'Ich kaufe eine Packung Thunfisch.' },
    { it: 'Sulla confezione c’è il peso.', de: 'Auf der Packung steht das Gewicht.' },
    { it: 'La confezione grande costa cinque euro.', de: 'Die große Packung kostet fünf Euro.' },
    { it: 'Prendo due confezioni di yogurt.', de: 'Ich nehme zwei Packungen Joghurt.', form: 'confezioni', formen: { confezioni: 'confezione' } },
  ] },
  { wort: 'il pacchetto', saetze: [
    { it: 'Un pacchetto di biscotti, per favore.', de: 'Ein Päckchen Kekse, bitte.' },
    { it: 'Il pacchetto è nella borsa.', de: 'Das Päckchen ist in der Tasche.' },
    { it: 'Compro un pacchetto di caffè.', de: 'Ich kaufe ein Päckchen Kaffee.' },
    { it: 'Quanto pesa il pacchetto?', de: 'Wie viel wiegt das Päckchen?' },
    { it: 'Apro il pacchetto.', de: 'Ich öffne das Päckchen.' },
  ] },
  { wort: 'la scatola', saetze: [
    { it: 'Il tonno è nella scatola.', de: 'Der Thunfisch ist in der Dose.' },
    { it: 'Una scatola di fagioli, per favore.', de: 'Eine Dose Bohnen, bitte.' },
    { it: 'Apro la scatola di piselli.', de: 'Ich öffne die Dose Erbsen.' },
    { it: 'La scatola è grande.', de: 'Die Schachtel ist groß.' },
    { it: 'Metto i biscotti nella scatola.', de: 'Ich lege die Kekse in die Schachtel.' },
  ] },
  { wort: 'il vasetto', saetze: [
    { it: 'Un vasetto di marmellata, per favore.', de: 'Ein Glas Marmelade, bitte.' },
    { it: 'Il vasetto di miele è sul tavolo.', de: 'Das Honigglas steht auf dem Tisch.' },
    { it: 'Apro il vasetto di yogurt.', de: 'Ich öffne den Joghurtbecher.' },
    { it: 'Il vasetto è piccolo.', de: 'Das Glas ist klein.' },
    { it: 'Compro due vasetti di marmellata.', de: 'Ich kaufe zwei Gläser Marmelade.', form: 'vasetti' },
  ] },
];

// Lektion 24 „In cucina“ – Tisch decken, sauber machen, Küchengeräte
SAETZE.l06c = [
  // Päckchen 1
  { wort: 'la forchetta', saetze: [
    { it: 'Mangio la pasta con la forchetta.', de: 'Ich esse die Nudeln mit der Gabel.' },
    { it: 'Scusi, mi porta una forchetta?', de: 'Entschuldigung, bringen Sie mir eine Gabel?' },
    { it: 'La forchetta è sul tavolo.', de: 'Die Gabel liegt auf dem Tisch.' },
    { it: 'Ci sono quattro forchette.', de: 'Es gibt vier Gabeln.', form: 'forchette' },
    { it: 'Hai una forchetta per me?', de: 'Hast du eine Gabel für mich?' },
  ] },
  { wort: 'il coltello', saetze: [
    { it: 'Taglio il pane con il coltello.', de: 'Ich schneide das Brot mit dem Messer.' },
    { it: 'Il coltello è grande.', de: 'Das Messer ist groß.' },
    { it: 'Forchetta e coltello, per favore.', de: 'Gabel und Messer, bitte.' },
    { it: 'Dov’è il coltello?', de: 'Wo ist das Messer?' },
    { it: 'Questo coltello non taglia.', de: 'Dieses Messer schneidet nicht.' },
  ] },
  { wort: 'il tovagliolo', saetze: [
    { it: 'Prendo un tovagliolo.', de: 'Ich nehme eine Serviette.' },
    { it: 'Un tovagliolo, per favore.', de: 'Eine Serviette, bitte.' },
    { it: 'I tovaglioli sono sul tavolo.', de: 'Die Servietten liegen auf dem Tisch.', form: 'tovaglioli' },
    { it: 'Il tovagliolo è bianco.', de: 'Die Serviette ist weiß.' },
    { it: 'Al bar non ci sono tovaglioli.', de: 'In der Bar gibt es keine Servietten.', form: 'tovaglioli' },
  ] },
  { wort: 'la tovaglia', saetze: [
    { it: 'Metto la tovaglia sul tavolo.', de: 'Ich lege die Tischdecke auf den Tisch.' },
    { it: 'La tovaglia è rossa.', de: 'Die Tischdecke ist rot.' },
    { it: 'La tovaglia di mia nonna è molto bella.', de: 'Die Tischdecke meiner Oma ist sehr schön.' },
    { it: 'Sulla tovaglia c’è il vino.', de: 'Auf der Tischdecke ist Wein.' },
    { it: 'Dov’è la tovaglia bianca?', de: 'Wo ist die weiße Tischdecke?' },
  ] },
  { wort: 'apparecchiare', saetze: [
    { it: 'Apparecchio il tavolo per quattro persone.', de: 'Ich decke den Tisch für vier Personen.', form: 'apparecchio', formen: { apparecchio: 'apparecchiare' } },
    { it: 'Apparecchi tu, per favore?', de: 'Deckst du bitte den Tisch?', form: 'apparecchi', formen: { apparecchi: 'apparecchiare' } },
    { it: 'Adesso apparecchiamo il tavolo.', de: 'Jetzt decken wir den Tisch.', form: 'apparecchiamo', formen: { apparecchiamo: 'apparecchiare' } },
    { it: 'Mia figlia apparecchia con la tovaglia rossa.', de: 'Meine Tochter deckt den Tisch mit der roten Tischdecke.', form: 'apparecchia', formen: { apparecchia: 'apparecchiare' } },
    { it: 'Chi apparecchia stasera?', de: 'Wer deckt heute Abend den Tisch?', form: 'apparecchia', formen: { apparecchia: 'apparecchiare' } },
  ] },
  // Päckchen 2
  { wort: 'sporco', saetze: [
    { it: 'Il coltello è sporco.', de: 'Das Messer ist schmutzig.' },
    { it: 'La tovaglia è sporca.', de: 'Die Tischdecke ist schmutzig.', form: 'sporca' },
    { it: 'Le forchette sono sporche.', de: 'Die Gabeln sind schmutzig.', form: 'sporche', formen: { sporche: 'sporco' } },
    { it: 'Questo tovagliolo è sporco.', de: 'Diese Serviette ist schmutzig.' },
    { it: 'Il tavolo è sporco di olio.', de: 'Der Tisch ist schmutzig vom Öl.' },
  ] },
  { wort: 'pulito', saetze: [
    { it: 'Il coltello non è sporco, è pulito.', de: 'Das Messer ist nicht schmutzig, es ist sauber.' },
    { it: 'La tovaglia pulita è sul tavolo.', de: 'Die saubere Tischdecke liegt auf dem Tisch.', form: 'pulita' },
    { it: 'Hai una forchetta pulita?', de: 'Hast du eine saubere Gabel?', form: 'pulita' },
    { it: 'La cucina è pulita.', de: 'Die Küche ist sauber.', form: 'pulita' },
    { it: 'I tovaglioli sono puliti.', de: 'Die Servietten sind sauber.', form: 'puliti' },
  ] },
  { wort: 'pulire', saetze: [
    { it: 'Pulisco il tavolo.', de: 'Ich putze den Tisch.', form: 'pulisco', formen: { pulisco: 'pulire' } },
    { it: 'Pulisci la cucina, per favore?', de: 'Putzt du bitte die Küche?', form: 'pulisci', formen: { pulisci: 'pulire' } },
    { it: 'Puliamo insieme.', de: 'Wir putzen zusammen.', form: 'puliamo', formen: { puliamo: 'pulire' } },
    { it: 'Mio marito pulisce le forchette.', de: 'Mein Mann putzt die Gabeln.', form: 'pulisce', formen: { pulisce: 'pulire' } },
    { it: 'Devo pulire il coltello.', de: 'Ich muss das Messer sauber machen.' },
  ] },
  { wort: 'il lavandino', saetze: [
    { it: 'Le forchette sporche sono nel lavandino.', de: 'Die schmutzigen Gabeln sind im Spülbecken.', formen: { sporche: 'sporco' } },
    { it: 'Pulisco il lavandino.', de: 'Ich putze das Spülbecken.', formen: { pulisco: 'pulire' } },
    { it: 'Il lavandino è pieno.', de: 'Das Spülbecken ist voll.' },
    { it: 'L’acqua nel lavandino è calda.', de: 'Das Wasser im Spülbecken ist warm.' },
    { it: 'Il lavandino della cucina è grande.', de: 'Das Spülbecken in der Küche ist groß.' },
  ] },
  { wort: 'la lavastoviglie', saetze: [
    { it: 'Metto i coltelli nella lavastoviglie.', de: 'Ich räume die Messer in die Spülmaschine.' },
    { it: 'La lavastoviglie è piena.', de: 'Die Spülmaschine ist voll.' },
    { it: 'Hai una lavastoviglie?', de: 'Hast du eine Spülmaschine?' },
    { it: 'Nella lavastoviglie ci sono le forchette pulite.', de: 'In der Spülmaschine sind die sauberen Gabeln.' },
    { it: 'La lavastoviglie non funziona.', de: 'Die Spülmaschine funktioniert nicht.' },
  ] },
  // Päckchen 3
  { wort: 'il microonde', saetze: [
    { it: 'Scaldo il latte nel microonde.', de: 'Ich wärme die Milch in der Mikrowelle.' },
    { it: 'La pizza è nel microonde.', de: 'Die Pizza ist in der Mikrowelle.' },
    { it: 'Non ho il forno, solo il microonde.', de: 'Ich habe keinen Ofen, nur die Mikrowelle.' },
    { it: 'Il microonde è pulito?', de: 'Ist die Mikrowelle sauber?' },
    { it: 'Due minuti nel microonde.', de: 'Zwei Minuten in der Mikrowelle.' },
  ] },
  { wort: 'il tagliere', saetze: [
    { it: 'Taglio il salame sul tagliere.', de: 'Ich schneide die Salami auf dem Schneidebrett.' },
    { it: 'Il tagliere è sporco.', de: 'Das Schneidebrett ist schmutzig.' },
    { it: 'Metto il pane sul tagliere.', de: 'Ich lege das Brot auf das Schneidebrett.' },
    { it: 'Dov’è il tagliere?', de: 'Wo ist das Schneidebrett?' },
    { it: 'Un tagliere di salame e formaggio.', de: 'Ein Brett mit Salami und Käse.' },
  ] },
  { wort: 'il mestolo', saetze: [
    { it: 'Mescolo con il mestolo.', de: 'Ich rühre mit der Schöpfkelle um.' },
    { it: 'Il mestolo è nel lavandino.', de: 'Die Schöpfkelle ist im Spülbecken.' },
    { it: 'Prendi il mestolo, per favore.', de: 'Nimm bitte die Kelle.' },
    { it: 'Il mestolo è sporco di pomodoro.', de: 'Die Kelle ist voller Tomate.' },
    { it: 'Hai un mestolo pulito?', de: 'Hast du eine saubere Schöpfkelle?' },
  ] },
  { wort: 'la grattugia', saetze: [
    { it: 'Ecco la grattugia per il formaggio.', de: 'Hier ist die Reibe für den Käse.' },
    { it: 'La grattugia è nella lavastoviglie.', de: 'Die Reibe ist in der Spülmaschine.' },
    { it: 'Non trovo la grattugia.', de: 'Ich finde die Reibe nicht.' },
    { it: 'La grattugia è pulita.', de: 'Die Reibe ist sauber.' },
    { it: 'Hai una grattugia?', de: 'Hast du eine Reibe?' },
  ] },
  { wort: 'grattugiare', saetze: [
    { it: 'Grattugio il formaggio sulla pasta.', de: 'Ich reibe den Käse über die Nudeln.', form: 'grattugio', formen: { grattugio: 'grattugiare' } },
    { it: 'Grattugi il formaggio, per favore?', de: 'Reibst du bitte den Käse?', form: 'grattugi', formen: { grattugi: 'grattugiare' } },
    { it: 'Devo grattugiare il formaggio.', de: 'Ich muss den Käse reiben.' },
    { it: 'Grattugiamo il formaggio insieme.', de: 'Wir reiben den Käse zusammen.', form: 'grattugiamo', formen: { grattugiamo: 'grattugiare' } },
    { it: 'Quanto formaggio grattugi?', de: 'Wie viel Käse reibst du?', form: 'grattugi', formen: { grattugi: 'grattugiare' } },
  ] },
];

// Lektion 25 „In albergo“ – ankommen, Zimmer, Bad; zuletzt die Modalverben (volere, potere, dovere)
SAETZE.l07 = [
  // Päckchen 1
  { wort: "l'albergo", saetze: [
    { it: 'L’albergo è vicino alla stazione.', de: 'Das Hotel ist in der Nähe vom Bahnhof.' },
    { it: 'Siamo in un albergo a Roma.', de: 'Wir sind in einem Hotel in Rom.' },
    { it: 'L’albergo ha un bar.', de: 'Das Hotel hat eine Bar.' },
    { it: 'Quanto costa l’albergo?', de: 'Wie viel kostet das Hotel?' },
    { it: 'Questo albergo è molto bello.', de: 'Dieses Hotel ist sehr schön.' },
  ] },
  { wort: 'la camera', saetze: [
    { it: 'Ho una camera in albergo.', de: 'Ich habe ein Zimmer im Hotel.' },
    { it: 'La camera è grande.', de: 'Das Zimmer ist groß.' },
    { it: 'Una camera per due persone, per favore.', de: 'Ein Zimmer für zwei Personen, bitte.' },
    { it: 'Quanto costa la camera?', de: 'Wie viel kostet das Zimmer?' },
    { it: 'La nostra camera è pulita.', de: 'Unser Zimmer ist sauber.' },
  ] },
  { wort: 'la prenotazione', saetze: [
    { it: 'Ho una prenotazione per due persone.', de: 'Ich habe eine Reservierung für zwei Personen.' },
    { it: 'La prenotazione è per Anna Rossi.', de: 'Die Reservierung ist für Anna Rossi.' },
    { it: 'Avete la mia prenotazione?', de: 'Haben Sie meine Reservierung?' },
    { it: 'La prenotazione è per sabato.', de: 'Die Reservierung ist für Samstag.' },
    { it: 'Faccio la prenotazione al telefono.', de: 'Ich mache die Reservierung am Telefon.' },
  ] },
  { wort: 'la notte', saetze: [
    { it: 'Una camera per una notte, per favore.', de: 'Ein Zimmer für eine Nacht, bitte.' },
    { it: 'Quanto costa una notte?', de: 'Wie viel kostet eine Nacht?' },
    { it: 'Siamo qui tre notti.', de: 'Wir sind drei Nächte hier.', form: 'notti', formen: { notti: 'notte' } },
    { it: 'Di notte dormo.', de: 'Nachts schlafe ich.' },
    { it: 'La notte costa cinquanta euro.', de: 'Die Nacht kostet fünfzig Euro.' },
  ] },
  { wort: 'il passaporto', saetze: [
    { it: 'Ecco il mio passaporto.', de: 'Hier ist mein Reisepass.' },
    { it: 'Dov’è il passaporto?', de: 'Wo ist der Pass?' },
    { it: 'Il passaporto è nella borsa.', de: 'Der Reisepass ist in der Tasche.' },
    { it: 'Hai il passaporto?', de: 'Hast du den Reisepass?' },
    { it: 'In albergo serve il passaporto.', de: 'Im Hotel braucht man den Reisepass.' },
  ] },
  // Päckchen 2
  { wort: 'la chiave', saetze: [
    { it: 'Ecco la chiave della camera.', de: 'Hier ist der Zimmerschlüssel.' },
    { it: 'Dov’è la mia chiave?', de: 'Wo ist mein Schlüssel?' },
    { it: 'La chiave è sul tavolo.', de: 'Der Schlüssel liegt auf dem Tisch.' },
    { it: 'Ho due chiavi.', de: 'Ich habe zwei Schlüssel.', form: 'chiavi', formen: { chiavi: 'chiave' } },
    { it: 'La chiave della camera tre, per favore.', de: 'Den Schlüssel für Zimmer drei, bitte.' },
  ] },
  { wort: 'il piano', saetze: [
    { it: 'La camera è al quarto piano.', de: 'Das Zimmer ist im vierten Stock.' },
    { it: 'A che piano è la camera?', de: 'In welchem Stock ist das Zimmer?' },
    { it: 'L’albergo ha cinque piani.', de: 'Das Hotel hat fünf Stockwerke.', form: 'piani', formen: { piani: 'piano' } },
    { it: 'Il bar è al piano di sotto?', de: 'Ist die Bar im Stock darunter?' },
    { it: 'Il ristorante è a che piano?', de: 'In welchem Stock ist das Restaurant?' },
  ] },
  { wort: "l'ascensore", saetze: [
    { it: 'Prendiamo l’ascensore.', de: 'Wir nehmen den Aufzug.' },
    { it: 'Dov’è l’ascensore?', de: 'Wo ist der Aufzug?' },
    { it: 'C’è un ascensore?', de: 'Gibt es einen Aufzug?' },
    { it: 'L’ascensore non funziona.', de: 'Der Aufzug funktioniert nicht.' },
    { it: 'Con l’ascensore arrivo al quarto piano.', de: 'Mit dem Aufzug komme ich in den vierten Stock.' },
  ] },
  { wort: 'a destra', saetze: [
    { it: 'L’ascensore è a destra.', de: 'Der Aufzug ist rechts.' },
    { it: 'La stazione è a destra.', de: 'Der Bahnhof ist rechts.' },
    { it: 'Al semaforo vai a destra.', de: 'An der Ampel gehst du nach rechts.' },
    { it: 'La mia camera è a destra.', de: 'Mein Zimmer ist rechts.' },
    { it: 'A destra c’è il bar.', de: 'Rechts ist die Bar.' },
  ] },
  { wort: 'a sinistra', saetze: [
    { it: 'L’ascensore non è a destra, è a sinistra.', de: 'Der Aufzug ist nicht rechts, er ist links.' },
    { it: 'All’incrocio vai a sinistra.', de: 'An der Kreuzung gehst du nach links.' },
    { it: 'La banca è a sinistra.', de: 'Die Bank ist links.' },
    { it: 'A sinistra c’è la stazione.', de: 'Links ist der Bahnhof.' },
    { it: 'La forchetta va a sinistra.', de: 'Die Gabel kommt nach links.' },
  ] },
  // Päckchen 3
  { wort: 'il letto', saetze: [
    { it: 'Nella camera c’è un letto grande.', de: 'Im Zimmer gibt es ein großes Bett.' },
    { it: 'Vado a letto alle dieci.', de: 'Ich gehe um zehn ins Bett.' },
    { it: 'Il letto è pulito.', de: 'Das Bett ist sauber.' },
    { it: 'Una camera con due letti.', de: 'Ein Zimmer mit zwei Betten.', form: 'letti' },
    { it: 'Il gatto dorme sul letto.', de: 'Die Katze schläft auf dem Bett.' },
  ] },
  { wort: 'la doccia', saetze: [
    { it: 'La mattina faccio la doccia.', de: 'Morgens dusche ich.' },
    { it: 'La camera ha la doccia.', de: 'Das Zimmer hat eine Dusche.' },
    { it: 'La doccia non funziona.', de: 'Die Dusche funktioniert nicht.' },
    { it: 'L’acqua della doccia è fredda.', de: 'Das Wasser in der Dusche ist kalt.' },
    { it: 'Dopo lo sport faccio la doccia.', de: 'Nach dem Sport dusche ich.' },
  ] },
  { wort: 'il bagno', saetze: [
    { it: 'Scusi, dov’è il bagno?', de: 'Entschuldigung, wo ist die Toilette?' },
    { it: 'Il bagno è a destra.', de: 'Die Toilette ist rechts.' },
    { it: 'La camera ha un bagno grande.', de: 'Das Zimmer hat ein großes Bad.' },
    { it: 'Il bagno è pulito.', de: 'Das Bad ist sauber.' },
    { it: 'Nel bagno c’è la doccia.', de: 'Im Bad ist die Dusche.' },
  ] },
  { wort: "l'asciugamano", saetze: [
    { it: 'Dopo la doccia prendo l’asciugamano.', de: 'Nach der Dusche nehme ich das Handtuch.' },
    { it: 'Gli asciugamani sono in bagno.', de: 'Die Handtücher sind im Bad.', form: 'asciugamani' },
    { it: 'L’asciugamano è sporco.', de: 'Das Handtuch ist schmutzig.' },
    { it: 'Un asciugamano pulito, per favore.', de: 'Ein sauberes Handtuch, bitte.' },
    { it: 'Porto l’asciugamano in piscina.', de: 'Ich nehme das Handtuch mit ins Schwimmbad.' },
  ] },
  { wort: 'la valigia', saetze: [
    { it: 'La mia valigia è grande.', de: 'Mein Koffer ist groß.' },
    { it: 'Metto il passaporto in valigia.', de: 'Ich lege den Reisepass in den Koffer.' },
    { it: 'Dov’è la valigia?', de: 'Wo ist der Koffer?' },
    { it: 'Prendiamo l’ascensore con le valigie.', de: 'Wir nehmen mit den Koffern den Aufzug.', form: 'valigie', formen: { valigie: 'valigia' } },
    { it: 'Quanto pesa la valigia?', de: 'Wie viel wiegt der Koffer?' },
  ] },
  // Päckchen 4
  { wort: 'libero', saetze: [
    { it: 'C’è una camera libera?', de: 'Gibt es ein freies Zimmer?', form: 'libera' },
    { it: 'Il tavolo è libero?', de: 'Ist der Tisch frei?' },
    { it: 'Sabato sono libero.', de: 'Am Samstag habe ich frei.' },
    { it: 'Il bagno è libero.', de: 'Das Bad ist frei.' },
    { it: 'Non ci sono camere libere.', de: 'Es gibt keine freien Zimmer.', form: 'libere', formen: { libere: 'libero', camere: 'camera' } },
  ] },
  { wort: 'occupato', saetze: [
    { it: 'Il bagno non è libero, è occupato.', de: 'Das Bad ist nicht frei, es ist besetzt.' },
    { it: 'Scusi, è occupato?', de: 'Entschuldigung, ist hier besetzt?' },
    { it: 'Il tavolo è occupato.', de: 'Der Tisch ist besetzt.' },
    { it: 'Tutte le camere sono occupate.', de: 'Alle Zimmer sind belegt.', form: 'occupate', formen: { occupate: 'occupato', camere: 'camera' } },
    { it: 'Il telefono è occupato.', de: 'Das Telefon ist besetzt.' },
  ] },
  { wort: 'qui', saetze: [
    { it: 'La chiave è qui.', de: 'Der Schlüssel ist hier.' },
    { it: 'Qui c’è la doccia.', de: 'Hier ist die Dusche.' },
    { it: 'Abiti qui?', de: 'Wohnst du hier?', formen: { abiti: 'abitare' } },
    { it: 'Il bagno è qui a destra.', de: 'Die Toilette ist hier rechts.' },
    { it: 'Qui è libero?', de: 'Ist hier frei?' },
  ] },
  { wort: 'dove', saetze: [
    { it: 'Dove abiti?', de: 'Wo wohnst du?', formen: { abiti: 'abitare' } },
    { it: 'Dove sono le valigie?', de: 'Wo sind die Koffer?', formen: { valigie: 'valigia' } },
    { it: 'Dove prendiamo l’ascensore?', de: 'Wo nehmen wir den Aufzug?' },
    { it: 'Dove metto l’asciugamano?', de: 'Wohin lege ich das Handtuch?' },
    { it: 'Dove sei? – Sono in camera.', de: 'Wo bist du? – Ich bin im Zimmer.' },
  ] },
  // Päckchen 5
  { wort: 'vorrei', saetze: [
    { it: 'Vorrei una camera per due notti.', de: 'Ich hätte gern ein Zimmer für zwei Nächte.', formen: { notti: 'notte' } },
    { it: 'Vorrei un caffè, per favore.', de: 'Ich möchte einen Kaffee, bitte.' },
    { it: 'Vorrei la chiave della camera.', de: 'Ich hätte gern den Zimmerschlüssel.' },
    { it: 'Vorrei pagare.', de: 'Ich möchte bezahlen.' },
    { it: 'Vorrei un asciugamano pulito.', de: 'Ich hätte gern ein sauberes Handtuch.' },
  ] },
  { wort: 'volere', saetze: [
    { it: 'Voglio una camera con la doccia.', de: 'Ich will ein Zimmer mit Dusche.', form: 'voglio', formen: { voglio: 'volere' } },
    { it: 'Vuoi un caffè?', de: 'Willst du einen Kaffee?', form: 'vuoi', formen: { vuoi: 'volere' } },
    { it: 'Vogliamo dormire!', de: 'Wir wollen schlafen!', form: 'vogliamo', formen: { vogliamo: 'volere' } },
    { it: 'Anna vuole prendere l’ascensore.', de: 'Anna will den Aufzug nehmen.', form: 'vuole', formen: { vuole: 'volere' } },
    { it: 'Cosa volete mangiare?', de: 'Was wollt ihr essen?', form: 'volete', formen: { volete: 'volere' } },
  ] },
  { wort: 'potere', saetze: [
    { it: 'Posso prendere l’ascensore?', de: 'Darf ich den Aufzug nehmen?', form: 'posso', formen: { posso: 'potere' } },
    { it: 'Puoi chiudere la porta?', de: 'Kannst du die Tür zumachen?', form: 'puoi', formen: { puoi: 'potere' } },
    { it: 'Possiamo mettere le valigie qui?', de: 'Können wir die Koffer hier hinstellen?', form: 'possiamo', formen: { possiamo: 'potere', valigie: 'valigia' } },
    { it: 'Qui non si può mangiare.', de: 'Hier darf man nicht essen.', form: 'può', formen: { può: 'potere' } },
    { it: 'Potete venire domani?', de: 'Könnt ihr morgen kommen?', form: 'potete', formen: { potete: 'potere' } },
  ] },
  { wort: 'dovere', saetze: [
    { it: 'Devo partire domani mattina.', de: 'Ich muss morgen früh abreisen.', form: 'devo', formen: { devo: 'dovere' } },
    { it: 'Devi prendere la chiave.', de: 'Du musst den Schlüssel nehmen.', form: 'devi', formen: { devi: 'dovere' } },
    { it: 'Dobbiamo pagare la camera.', de: 'Wir müssen das Zimmer bezahlen.', form: 'dobbiamo', formen: { dobbiamo: 'dovere' } },
    { it: 'Lui deve lavorare.', de: 'Er muss arbeiten.', form: 'deve', formen: { deve: 'dovere' } },
    { it: 'Dovete avere il passaporto.', de: 'Ihr müsst den Reisepass dabeihaben.', form: 'dovete', formen: { dovete: 'dovere' } },
  ] },
];

// Lektion 26 „I mobili“ – Wohnzimmer, Schlafzimmer, Arbeitsecke, draußen
SAETZE.l07a = [
  // Päckchen 1
  { wort: 'la sedia', saetze: [
    { it: 'La sedia è vicino al tavolo.', de: 'Der Stuhl steht in der Nähe vom Tisch.' },
    { it: 'In cucina ci sono quattro sedie.', de: 'In der Küche gibt es vier Stühle.', form: 'sedie' },
    { it: 'Questa sedia è libera?', de: 'Ist dieser Stuhl frei?' },
    { it: 'Il gatto dorme sulla sedia.', de: 'Die Katze schläft auf dem Stuhl.' },
    { it: 'Prendi una sedia, per favore.', de: 'Nimm bitte einen Stuhl.' },
  ] },
  { wort: 'il divano', saetze: [
    { it: 'Il divano è grande e comodo.', de: 'Das Sofa ist groß und bequem.' },
    { it: 'La sera guardo la TV sul divano.', de: 'Abends schaue ich auf dem Sofa fern.' },
    { it: 'Sul divano ci sono tre persone.', de: 'Auf dem Sofa sitzen drei Personen.' },
    { it: 'Il divano è rosso.', de: 'Das Sofa ist rot.' },
    { it: 'Compriamo un divano nuovo.', de: 'Wir kaufen ein neues Sofa.' },
  ] },
  { wort: 'la poltrona', saetze: [
    { it: 'Mio nonno legge in poltrona.', de: 'Mein Opa liest im Sessel.' },
    { it: 'La poltrona è vicino al divano.', de: 'Der Sessel steht in der Nähe vom Sofa.' },
    { it: 'Questa poltrona è comoda.', de: 'Dieser Sessel ist bequem.' },
    { it: 'Il gatto è sulla poltrona.', de: 'Die Katze ist auf dem Sessel.' },
    { it: 'Ci sono due poltrone.', de: 'Es gibt zwei Sessel.', form: 'poltrone' },
  ] },
  { wort: 'il tappeto', saetze: [
    { it: 'Il tappeto è sotto il tavolo.', de: 'Der Teppich liegt unter dem Tisch.' },
    { it: 'Il tappeto è sporco.', de: 'Der Teppich ist schmutzig.' },
    { it: 'Pulisco il tappeto.', de: 'Ich mache den Teppich sauber.', formen: { pulisco: 'pulire' } },
    { it: 'Il cane dorme sul tappeto.', de: 'Der Hund schläft auf dem Teppich.' },
    { it: 'Un tappeto rosso vicino al divano.', de: 'Ein roter Teppich in der Nähe vom Sofa.' },
  ] },
  { wort: 'la lampada', saetze: [
    { it: 'La lampada è sul tavolo.', de: 'Die Lampe steht auf dem Tisch.' },
    { it: 'La lampada non funziona.', de: 'Die Lampe funktioniert nicht.' },
    { it: 'Vicino alla poltrona c’è una lampada.', de: 'In der Nähe vom Sessel steht eine Lampe.' },
    { it: 'Compro una lampada nuova.', de: 'Ich kaufe eine neue Lampe.' },
    { it: 'Questa lampada è bella.', de: 'Diese Lampe ist schön.' },
  ] },
  // Päckchen 2
  { wort: 'il comodino', saetze: [
    { it: 'Il comodino è vicino al letto.', de: 'Der Nachttisch steht in der Nähe vom Bett.' },
    { it: 'Sul comodino c’è una lampada.', de: 'Auf dem Nachttisch steht eine Lampe.' },
    { it: 'Metto il telefono sul comodino.', de: 'Ich lege das Telefon auf den Nachttisch.' },
    { it: 'Il libro è sul comodino.', de: 'Das Buch liegt auf dem Nachttisch.' },
    { it: 'Nella camera ci sono due comodini.', de: 'Im Zimmer gibt es zwei Nachttische.', form: 'comodini' },
  ] },
  { wort: 'il cuscino', saetze: [
    { it: 'Il cuscino è sul letto.', de: 'Das Kissen liegt auf dem Bett.' },
    { it: 'Vorrei un altro cuscino, per favore.', de: 'Ich hätte gern noch ein Kissen, bitte.' },
    { it: 'Sul divano ci sono tre cuscini.', de: 'Auf dem Sofa liegen drei Kissen.', form: 'cuscini' },
    { it: 'Questo cuscino è comodo.', de: 'Dieses Kissen ist bequem.' },
    { it: 'Il gatto dorme sul cuscino.', de: 'Die Katze schläft auf dem Kissen.' },
  ] },
  { wort: 'la coperta', saetze: [
    { it: 'Ho freddo: vorrei una coperta.', de: 'Mir ist kalt: Ich hätte gern eine Decke.' },
    { it: 'La coperta è sul letto.', de: 'Die Decke liegt auf dem Bett.' },
    { it: 'Nell’armadio c’è un’altra coperta.', de: 'Im Schrank ist noch eine Decke.' },
    { it: 'La coperta è calda.', de: 'Die Decke ist warm.' },
    { it: 'Sul divano c’è una coperta rossa.', de: 'Auf dem Sofa liegt eine rote Decke.' },
  ] },
  { wort: "l'armadio", saetze: [
    { it: 'L’armadio è grande.', de: 'Der Schrank ist groß.' },
    { it: 'Metto la valigia nell’armadio.', de: 'Ich stelle den Koffer in den Schrank.' },
    { it: 'Gli asciugamani sono nell’armadio.', de: 'Die Handtücher sind im Schrank.', formen: { asciugamani: 'asciugamano' } },
    { it: 'L’armadio è vicino al letto.', de: 'Der Schrank steht in der Nähe vom Bett.' },
    { it: 'Nella camera non c’è un armadio.', de: 'Im Zimmer gibt es keinen Schrank.' },
  ] },
  { wort: 'lo specchio', saetze: [
    { it: 'Lo specchio è in bagno.', de: 'Der Spiegel ist im Bad.' },
    { it: 'Guardo nello specchio.', de: 'Ich schaue in den Spiegel.' },
    { it: 'Lo specchio è sporco.', de: 'Der Spiegel ist schmutzig.' },
    { it: 'Sull’armadio c’è uno specchio.', de: 'Am Schrank ist ein Spiegel.' },
    { it: 'Pulisco lo specchio.', de: 'Ich putze den Spiegel.', formen: { pulisco: 'pulire' } },
  ] },
  // Päckchen 3
  { wort: 'la scrivania', saetze: [
    { it: 'Lavoro alla scrivania.', de: 'Ich arbeite am Schreibtisch.' },
    { it: 'Sulla scrivania c’è il computer.', de: 'Auf dem Schreibtisch steht der Computer.' },
    { it: 'La scrivania è vicino alla finestra.', de: 'Der Schreibtisch steht in der Nähe vom Fenster.' },
    { it: 'Mio figlio studia alla scrivania.', de: 'Mein Sohn lernt am Schreibtisch.' },
    { it: 'La lampada è sulla scrivania.', de: 'Die Lampe steht auf dem Schreibtisch.' },
  ] },
  { wort: 'lo scaffale', saetze: [
    { it: 'I libri sono sullo scaffale.', de: 'Die Bücher stehen im Regal.' },
    { it: 'Metto i vasetti sullo scaffale.', de: 'Ich stelle die Gläser ins Regal.', formen: { vasetti: 'vasetto' } },
    { it: 'Lo scaffale è vicino alla scrivania.', de: 'Das Regal steht in der Nähe vom Schreibtisch.' },
    { it: 'Lo scaffale è pieno.', de: 'Das Regal ist voll.' },
    { it: 'In cucina ci sono due scaffali.', de: 'In der Küche gibt es zwei Regale.', form: 'scaffali' },
  ] },
  { wort: 'il muro', saetze: [
    { it: 'Lo specchio è sul muro.', de: 'Der Spiegel hängt an der Wand.' },
    { it: 'Il muro è bianco.', de: 'Die Wand ist weiß.' },
    { it: 'Il divano è vicino al muro.', de: 'Das Sofa steht an der Wand.' },
    { it: 'Il gatto è sul muro.', de: 'Die Katze ist auf der Mauer.' },
    { it: 'Sul muro c’è una foto.', de: 'An der Wand hängt ein Foto.' },
  ] },
  { wort: 'il balcone', saetze: [
    { it: 'L’appartamento ha un balcone.', de: 'Die Wohnung hat einen Balkon.' },
    { it: 'La mattina prendo il caffè sul balcone.', de: 'Morgens trinke ich den Kaffee auf dem Balkon.', auch: ['Ich trinke morgens den Kaffee auf dem Balkon.'] },
    { it: 'Sul balcone ci sono due sedie.', de: 'Auf dem Balkon stehen zwei Stühle.', formen: { sedie: 'sedia' } },
    { it: 'La camera ha un balcone?', de: 'Hat das Zimmer einen Balkon?' },
    { it: 'Il gatto è sul balcone.', de: 'Die Katze ist auf dem Balkon.' },
  ] },
  { wort: 'la terrazza', saetze: [
    { it: 'L’albergo ha una terrazza grande.', de: 'Das Hotel hat eine große Terrasse.' },
    { it: 'D’estate mangiamo in terrazza.', de: 'Im Sommer essen wir auf der Terrasse.', auch: ['Wir essen im Sommer auf der Terrasse.'] },
    { it: 'Dalla terrazza vedo la città.', de: 'Von der Terrasse sehe ich die Stadt.' },
    { it: 'Sulla terrazza ci sono le poltrone.', de: 'Auf der Terrasse stehen die Sessel.', formen: { poltrone: 'poltrona' } },
    { it: 'La colazione è in terrazza.', de: 'Das Frühstück ist auf der Terrasse.' },
  ] },
];

// Lektion 27 „La casa nuova“ – Räume, Miete und Umzug, Licht und Heizung
SAETZE.l07b = [
  // Päckchen 1
  { wort: 'il soggiorno', saetze: [
    { it: 'Il divano è nel soggiorno.', de: 'Das Sofa steht im Wohnzimmer.' },
    { it: 'Il soggiorno è grande.', de: 'Das Wohnzimmer ist groß.' },
    { it: 'La sera siamo in soggiorno.', de: 'Abends sind wir im Wohnzimmer.', auch: ['Wir sind abends im Wohnzimmer.'] },
    { it: 'Nel soggiorno c’è un tappeto rosso.', de: 'Im Wohnzimmer liegt ein roter Teppich.' },
    { it: 'Il soggiorno ha un balcone.', de: 'Das Wohnzimmer hat einen Balkon.' },
  ] },
  { wort: 'la camera da letto', saetze: [
    { it: 'La camera da letto è piccola.', de: 'Das Schlafzimmer ist klein.' },
    { it: 'L’armadio è nella camera da letto.', de: 'Der Schrank steht im Schlafzimmer.' },
    { it: 'La casa ha due camere da letto.', de: 'Das Haus hat zwei Schlafzimmer.', form: 'camere da letto', formen: { camere: 'camera' } },
    { it: 'Nella camera da letto c’è un comodino.', de: 'Im Schlafzimmer steht ein Nachttisch.' },
    { it: 'Il gatto dorme in camera da letto.', de: 'Die Katze schläft im Schlafzimmer.' },
  ] },
  { wort: 'il corridoio', saetze: [
    { it: 'Il bagno è in fondo al corridoio.', de: 'Das Bad ist am Ende vom Flur.' },
    { it: 'Il corridoio è piccolo.', de: 'Der Flur ist klein.' },
    { it: 'Nel corridoio c’è uno specchio.', de: 'Im Flur hängt ein Spiegel.' },
    { it: 'Metto le scarpe nel corridoio.', de: 'Ich stelle die Schuhe in den Flur.' },
    { it: 'La camera è a sinistra nel corridoio.', de: 'Das Zimmer ist links im Flur.' },
  ] },
  { wort: "l'ingresso", saetze: [
    { it: 'L’ingresso è a destra.', de: 'Der Eingang ist rechts.' },
    { it: 'Ci vediamo all’ingresso.', de: 'Wir sehen uns am Eingang.' },
    { it: 'Nell’ingresso c’è un armadio.', de: 'In der Diele steht ein Schrank.' },
    { it: 'Dov’è l’ingresso dell’albergo?', de: 'Wo ist der Eingang vom Hotel?' },
    { it: 'L’ingresso è piccolo.', de: 'Die Diele ist klein.' },
  ] },
  { wort: 'le scale', saetze: [
    { it: 'Prendo le scale, non l’ascensore.', de: 'Ich nehme die Treppe, nicht den Aufzug.' },
    { it: 'Le scale sono a sinistra.', de: 'Die Treppe ist links.' },
    { it: 'Il gatto dorme sulle scale.', de: 'Die Katze schläft auf der Treppe.' },
    { it: 'Le scale sono sporche.', de: 'Die Treppe ist schmutzig.', formen: { sporche: 'sporco' } },
    { it: 'Dove sono le scale?', de: 'Wo ist die Treppe?' },
  ] },
  // Päckchen 2
  { wort: 'il garage', saetze: [
    { it: 'La macchina è nel garage.', de: 'Das Auto steht in der Garage.' },
    { it: 'La casa ha un garage.', de: 'Das Haus hat eine Garage.' },
    { it: 'Il garage è vicino alla casa.', de: 'Die Garage ist in der Nähe vom Haus.' },
    { it: 'Le biciclette sono in garage.', de: 'Die Fahrräder sind in der Garage.' },
    { it: 'L’albergo ha un garage?', de: 'Hat das Hotel eine Garage?' },
  ] },
  { wort: 'la cantina', saetze: [
    { it: 'Il vino è in cantina.', de: 'Der Wein ist im Keller.' },
    { it: 'La cantina è piena.', de: 'Der Keller ist voll.' },
    { it: 'Metto le valigie in cantina.', de: 'Ich stelle die Koffer in den Keller.', formen: { valigie: 'valigia' } },
    { it: 'Le scale per la cantina sono a destra.', de: 'Die Treppe zum Keller ist rechts.' },
    { it: 'La cantina è fredda.', de: 'Der Keller ist kalt.' },
  ] },
  { wort: 'il proprietario', saetze: [
    { it: 'Il proprietario abita al piano di sopra.', de: 'Der Vermieter wohnt im Stock darüber.' },
    { it: 'Telefono al proprietario.', de: 'Ich rufe den Vermieter an.' },
    { it: 'Il proprietario è molto gentile.', de: 'Der Vermieter ist sehr nett.' },
    { it: 'Il proprietario ha la chiave.', de: 'Der Vermieter hat den Schlüssel.' },
    { it: 'Chi è il proprietario della casa?', de: 'Wer ist der Eigentümer vom Haus?' },
  ] },
  { wort: "l'affitto", saetze: [
    { it: 'L’affitto è alto.', de: 'Die Miete ist hoch.' },
    { it: 'Pago l’affitto al proprietario.', de: 'Ich zahle die Miete an den Vermieter.' },
    { it: 'Quanto costa l’affitto?', de: 'Wie viel kostet die Miete?' },
    { it: 'L’affitto è caro.', de: 'Die Miete ist teuer.' },
    { it: 'Abito in affitto.', de: 'Ich wohne zur Miete.' },
  ] },
  { wort: 'affittare', saetze: [
    { it: 'Affitto un appartamento in centro.', de: 'Ich miete eine Wohnung im Zentrum.', form: 'affitto', formen: { affitto: 'affittare' } },
    { it: 'Il proprietario affitta la casa.', de: 'Der Eigentümer vermietet das Haus.', form: 'affitta', formen: { affitta: 'affittare' } },
    { it: 'Affittiamo una casa con il giardino.', de: 'Wir mieten ein Haus mit Garten.', form: 'affittiamo', formen: { affittiamo: 'affittare' } },
    { it: 'Vorrei affittare una bicicletta.', de: 'Ich möchte ein Fahrrad mieten.' },
    { it: 'Affitti la camera?', de: 'Vermietest du das Zimmer?', form: 'affitti', formen: { affitti: 'affittare' } },
  ] },
  { wort: 'il trasloco', saetze: [
    { it: 'Sabato facciamo il trasloco.', de: 'Am Samstag machen wir den Umzug.' },
    { it: 'Il trasloco è difficile.', de: 'Der Umzug ist schwierig.' },
    { it: 'Mi aiuti con il trasloco?', de: 'Hilfst du mir beim Umzug?', formen: { aiuti: 'aiutare' } },
    { it: 'Dopo il trasloco la casa è sporca.', de: 'Nach dem Umzug ist das Haus schmutzig.', formen: { sporca: 'sporco' } },
    { it: 'Il trasloco costa molto.', de: 'Der Umzug kostet viel.' },
  ] },
  // Päckchen 3
  { wort: 'la luce', saetze: [
    { it: 'Nel soggiorno c’è molta luce.', de: 'Im Wohnzimmer ist viel Licht.' },
    { it: 'La luce in bagno non funziona.', de: 'Das Licht im Bad funktioniert nicht.' },
    { it: 'C’è luce in cantina?', de: 'Gibt es Licht im Keller?' },
    { it: 'La luce della lampada è calda.', de: 'Das Licht der Lampe ist warm.' },
    { it: 'Di sera la luce è bella.', de: 'Abends ist das Licht schön.' },
  ] },
  { wort: 'accendere', saetze: [
    { it: 'Accendo la luce.', de: 'Ich mache das Licht an.', form: 'accendo', formen: { accendo: 'accendere' } },
    { it: 'Accendi la lampada, per favore?', de: 'Machst du bitte die Lampe an?', form: 'accendi', formen: { accendi: 'accendere' } },
    { it: 'Mio marito accende la TV.', de: 'Mein Mann schaltet den Fernseher ein.', form: 'accende', formen: { accende: 'accendere' } },
    { it: 'Accendiamo il forno.', de: 'Wir schalten den Ofen ein.', form: 'accendiamo', formen: { accendiamo: 'accendere' } },
    { it: 'Devo accendere la luce in corridoio.', de: 'Ich muss im Flur das Licht anmachen.' },
  ] },
  { wort: 'spegnere', saetze: [
    { it: 'Spengo la luce.', de: 'Ich mache das Licht aus.', form: 'spengo', formen: { spengo: 'spegnere' } },
    { it: 'Spegni la TV, per favore!', de: 'Mach bitte den Fernseher aus!', form: 'spegni', formen: { spegni: 'spegnere' } },
    { it: 'Prima di dormire spengo la lampada.', de: 'Vor dem Schlafen mache ich die Lampe aus.', form: 'spengo', formen: { spengo: 'spegnere' } },
    { it: 'Spegniamo il forno.', de: 'Wir schalten den Ofen aus.', form: 'spegniamo', formen: { spegniamo: 'spegnere' } },
    { it: 'Puoi spegnere la luce?', de: 'Kannst du das Licht ausmachen?', formen: { puoi: 'potere' } },
  ] },
  { wort: 'il riscaldamento', saetze: [
    { it: 'Fa freddo: accendo il riscaldamento.', de: 'Es ist kalt: Ich schalte die Heizung ein.', formen: { accendo: 'accendere' } },
    { it: 'Il riscaldamento non funziona.', de: 'Die Heizung funktioniert nicht.' },
    { it: 'Spegni il riscaldamento, per favore.', de: 'Schalte bitte die Heizung aus.', formen: { spegni: 'spegnere' } },
    { it: 'D’inverno il riscaldamento costa molto.', de: 'Im Winter kostet die Heizung viel.', auch: ['Die Heizung kostet im Winter viel.'] },
    { it: 'Il riscaldamento è nuovo.', de: 'Die Heizung ist neu.' },
  ] },
];

// Lektion 28 „Un problema in albergo“ – an der Rezeption fragen, Probleme melden
SAETZE.l07c = [
  // Päckchen 1
  { wort: 'la reception', saetze: [
    { it: 'La reception è a destra.', de: 'Die Rezeption ist rechts.' },
    { it: 'Le chiavi sono alla reception.', de: 'Die Schlüssel sind an der Rezeption.', formen: { chiavi: 'chiave' } },
    { it: 'Telefono alla reception.', de: 'Ich rufe an der Rezeption an.' },
    { it: 'La reception è aperta.', de: 'Die Rezeption ist offen.' },
    { it: 'Dov’è la reception?', de: 'Wo ist die Rezeption?' },
  ] },
  { wort: 'la stanza', saetze: [
    { it: 'La stanza è piccola ma pulita.', de: 'Das Zimmer ist klein, aber sauber.' },
    { it: 'Vorrei una stanza con il balcone.', de: 'Ich hätte gern ein Zimmer mit Balkon.' },
    { it: 'La mia stanza è al quarto piano.', de: 'Mein Zimmer ist im vierten Stock.' },
    { it: 'In questa stanza fa freddo.', de: 'In diesem Zimmer ist es kalt.' },
    { it: 'La casa ha cinque stanze.', de: 'Das Haus hat fünf Zimmer.', form: 'stanze' },
  ] },
  { wort: 'disponibile', saetze: [
    { it: 'C’è una camera disponibile?', de: 'Ist ein Zimmer frei?' },
    { it: 'La stanza è disponibile da domani.', de: 'Das Zimmer ist ab morgen frei.' },
    { it: 'Il proprietario è sempre disponibile.', de: 'Der Vermieter ist immer erreichbar.' },
    { it: 'Non ci sono camere disponibili.', de: 'Es gibt keine freien Zimmer.', form: 'disponibili', formen: { disponibili: 'disponibile', camere: 'camera' } },
    { it: 'Il garage è disponibile?', de: 'Ist die Garage frei?' },
  ] },
  { wort: 'la mezza pensione', saetze: [
    { it: 'Vorrei la mezza pensione.', de: 'Ich hätte gern Halbpension.' },
    { it: 'La mezza pensione costa venti euro.', de: 'Die Halbpension kostet zwanzig Euro.' },
    { it: 'Con la mezza pensione c’è la cena.', de: 'Bei Halbpension gibt es das Abendessen.' },
    { it: 'Avete la mezza pensione?', de: 'Haben Sie Halbpension?' },
    { it: 'Prendiamo la mezza pensione.', de: 'Wir nehmen Halbpension.' },
  ] },
  { wort: 'la sveglia', saetze: [
    { it: 'La sveglia suona alle sette.', de: 'Der Wecker klingelt um sieben.' },
    { it: 'Vorrei la sveglia alle sei, per favore.', de: 'Ich hätte gern einen Weckruf um sechs, bitte.' },
    { it: 'La sveglia è sul comodino.', de: 'Der Wecker steht auf dem Nachttisch.' },
    { it: 'La sveglia non funziona.', de: 'Der Wecker funktioniert nicht.' },
    { it: 'Spengo la sveglia.', de: 'Ich mache den Wecker aus.', formen: { spengo: 'spegnere' } },
  ] },
  // Päckchen 2
  { wort: 'il wifi', saetze: [
    { it: 'C’è il wifi in camera?', de: 'Gibt es WLAN im Zimmer?' },
    { it: 'Il wifi non funziona.', de: 'Das WLAN funktioniert nicht.' },
    { it: 'Il wifi è gratis.', de: 'Das WLAN ist kostenlos.' },
    { it: 'In terrazza il wifi non c’è.', de: 'Auf der Terrasse gibt es kein WLAN.' },
    { it: 'Il wifi della reception è buono.', de: 'Das WLAN an der Rezeption ist gut.' },
  ] },
  { wort: 'la password', saetze: [
    { it: 'Vorrei la password del wifi.', de: 'Ich hätte gern das WLAN-Passwort.' },
    { it: 'La password è sulla chiave.', de: 'Das Passwort steht auf dem Schlüssel.' },
    { it: 'Scrivo la password.', de: 'Ich schreibe das Passwort auf.' },
    { it: 'La password non funziona.', de: 'Das Passwort funktioniert nicht.' },
    { it: 'Mi dai la password, per favore?', de: 'Gibst du mir bitte das Passwort?' },
  ] },
  { wort: 'il frigobar', saetze: [
    { it: 'Nel frigobar c’è l’acqua.', de: 'In der Minibar ist Wasser.' },
    { it: 'Il frigobar è vuoto.', de: 'Die Minibar ist leer.' },
    { it: 'Il frigobar non funziona.', de: 'Die Minibar funktioniert nicht.' },
    { it: 'Metto il latte nel frigobar.', de: 'Ich stelle die Milch in die Minibar.' },
    { it: 'Il frigobar è caro.', de: 'Die Minibar ist teuer.' },
  ] },
  { wort: 'il condizionatore', saetze: [
    { it: 'Fa caldo: accendo il condizionatore.', de: 'Es ist heiß: Ich schalte die Klimaanlage ein.', formen: { accendo: 'accendere' } },
    { it: 'Il condizionatore non funziona.', de: 'Die Klimaanlage funktioniert nicht.' },
    { it: 'La camera ha il condizionatore?', de: 'Hat das Zimmer eine Klimaanlage?' },
    { it: 'Spegni il condizionatore, per favore.', de: 'Schalte bitte die Klimaanlage aus.', formen: { spegni: 'spegnere' } },
    { it: 'Di notte spengo il condizionatore.', de: 'Nachts schalte ich die Klimaanlage aus.', formen: { spengo: 'spegnere' } },
  ] },
  { wort: 'il guasto', saetze: [
    { it: 'C’è un guasto in camera.', de: 'Im Zimmer ist etwas kaputt.' },
    { it: 'Il condizionatore ha un guasto.', de: 'Die Klimaanlage hat einen Defekt.' },
    { it: 'Chiamo la reception per il guasto.', de: 'Ich rufe wegen des Defekts die Rezeption an.' },
    { it: 'Il guasto è nel riscaldamento.', de: 'Der Defekt ist an der Heizung.' },
    { it: 'Un guasto all’ascensore.', de: 'Ein Defekt am Aufzug.' },
  ] },
  // Päckchen 3
  { wort: 'il rumore', saetze: [
    { it: 'Di notte c’è molto rumore.', de: 'Nachts ist es sehr laut.' },
    { it: 'Che rumore è?', de: 'Was ist das für ein Geräusch?' },
    { it: 'Il rumore della strada è forte.', de: 'Der Lärm von der Straße ist stark.' },
    { it: 'Non mi piace il rumore.', de: 'Ich mag keinen Lärm.' },
    { it: 'Il condizionatore fa rumore.', de: 'Die Klimaanlage macht Geräusche.' },
  ] },
  { wort: 'rumoroso', saetze: [
    { it: 'La camera è rumorosa.', de: 'Das Zimmer ist laut.', form: 'rumorosa' },
    { it: 'Il condizionatore è rumoroso.', de: 'Die Klimaanlage ist laut.' },
    { it: 'La strada è molto rumorosa.', de: 'Die Straße ist sehr laut.', form: 'rumorosa' },
    { it: 'Il frigobar è rumoroso.', de: 'Die Minibar ist laut.' },
    { it: 'Vorrei una stanza non rumorosa.', de: 'Ich hätte gern ein ruhiges Zimmer.', form: 'rumorosa' },
  ] },
  { wort: 'la pulizia', saetze: [
    { it: 'La pulizia della camera è alle dieci.', de: 'Das Zimmer wird um zehn geputzt.' },
    { it: 'Oggi non serve la pulizia.', de: 'Heute muss nicht geputzt werden.' },
    { it: 'La pulizia è perfetta.', de: 'Die Sauberkeit ist perfekt.' },
    { it: 'Faccio le pulizie il sabato.', de: 'Ich putze samstags.', form: 'pulizie' },
    { it: 'Dopo il trasloco faccio la pulizia.', de: 'Nach dem Umzug putze ich.' },
  ] },
  { wort: 'il servizio', saetze: [
    { it: 'Il servizio in albergo è molto buono.', de: 'Der Service im Hotel ist sehr gut.' },
    { it: 'Quanto costa il servizio?', de: 'Wie viel kostet der Service?' },
    { it: 'Il servizio al ristorante è gentile.', de: 'Die Bedienung im Restaurant ist freundlich.' },
    { it: 'C’è il servizio in camera?', de: 'Gibt es Zimmerservice?' },
    { it: 'Grazie per il servizio!', de: 'Danke für den Service!' },
  ] },
  { wort: 'lamentarsi', saetze: [
    { it: 'Mi lamento alla reception.', de: 'Ich beschwere mich an der Rezeption.', form: 'lamento', formen: { lamento: 'lamentarsi' } },
    { it: 'Ti lamenti sempre!', de: 'Du beschwerst dich immer!', form: 'lamenti', formen: { lamenti: 'lamentarsi' } },
    { it: 'Mio marito si lamenta del rumore.', de: 'Mein Mann beschwert sich über den Lärm.', form: 'lamenta', formen: { lamenta: 'lamentarsi' } },
    { it: 'Ci lamentiamo del servizio.', de: 'Wir beschweren uns über den Service.', form: 'lamentiamo', formen: { lamentiamo: 'lamentarsi' } },
    { it: 'Non voglio lamentarmi.', de: 'Ich will mich nicht beschweren.', form: 'lamentarmi', formen: { lamentarmi: 'lamentarsi', voglio: 'volere' } },
  ] },
];

// Lektion 29 „Una giornata di Giulia“ – der Tag: aufstehen, arbeiten, Freizeit, abends
SAETZE.l08 = [
  // Päckchen 1
  { wort: 'il giorno', saetze: [
    { it: 'Che giorno è oggi?', de: 'Welcher Tag ist heute?' },
    { it: 'Ogni giorno bevo un caffè.', de: 'Jeden Tag trinke ich einen Kaffee.', auch: ['Ich trinke jeden Tag einen Kaffee.'], formen: { bevo: 'bere' } },
    { it: 'Il giorno dopo partiamo.', de: 'Am Tag danach reisen wir ab.' },
    { it: 'Resto tre giorni a Roma.', de: 'Ich bleibe drei Tage in Rom.', form: 'giorni', formen: { resto: 'restare' } },
    { it: 'È un bel giorno.', de: 'Es ist ein schöner Tag.' },
  ] },
  { wort: 'svegliarsi', saetze: [
    { it: 'Mi sveglio alle sette.', de: 'Ich wache um sieben auf.', form: 'sveglio', formen: { sveglio: 'svegliarsi' } },
    { it: 'Ti svegli presto?', de: 'Wachst du früh auf?', form: 'svegli', formen: { svegli: 'svegliarsi' } },
    { it: 'Anna si sveglia con la sveglia.', de: 'Anna wacht mit dem Wecker auf.', form: 'sveglia', formen: { sveglia: 'svegliarsi' } },
    { it: 'La domenica ci svegliamo tardi.', de: 'Sonntags wachen wir spät auf.', form: 'svegliamo', formen: { svegliamo: 'svegliarsi' }, auch: ['Wir wachen sonntags spät auf.'] },
    { it: 'Di notte mi sveglio per il rumore.', de: 'Nachts wache ich wegen des Lärms auf.', form: 'sveglio', formen: { sveglio: 'svegliarsi' } },
  ] },
  { wort: 'alzarsi', saetze: [
    { it: 'Mi alzo alle sette e mezza.', de: 'Ich stehe um halb acht auf.', form: 'alzo', formen: { alzo: 'alzarsi' } },
    { it: 'A che ora ti alzi?', de: 'Um wie viel Uhr stehst du auf?', form: 'alzi', formen: { alzi: 'alzarsi' } },
    { it: 'Anna si alza subito.', de: 'Anna steht sofort auf.', form: 'alza', formen: { alza: 'alzarsi' } },
    { it: 'Ci alziamo e facciamo colazione.', de: 'Wir stehen auf und frühstücken.', form: 'alziamo', formen: { alziamo: 'alzarsi' } },
    { it: 'Non voglio alzarmi!', de: 'Ich will nicht aufstehen!', form: 'alzarmi', formen: { alzarmi: 'alzarsi', voglio: 'volere' } },
  ] },
  { wort: 'presto', saetze: [
    { it: 'Mi alzo presto.', de: 'Ich stehe früh auf.', formen: { alzo: 'alzarsi' } },
    { it: 'È ancora presto.', de: 'Es ist noch früh.' },
    { it: 'A presto!', de: 'Bis bald!' },
    { it: 'Domani parto presto.', de: 'Morgen reise ich früh ab.' },
    { it: 'Il lunedì mi sveglio presto.', de: 'Montags wache ich früh auf.', formen: { sveglio: 'svegliarsi' }, auch: ['Ich wache montags früh auf.'] },
  ] },
  { wort: 'tardi', saetze: [
    { it: 'È tardi!', de: 'Es ist spät!' },
    { it: 'La domenica mi alzo tardi.', de: 'Sonntags stehe ich spät auf.', formen: { alzo: 'alzarsi' }, auch: ['Ich stehe sonntags spät auf.'] },
    { it: 'Arrivo tardi al lavoro.', de: 'Ich komme spät zur Arbeit.', formen: { arrivo: 'arrivare' } },
    { it: 'Ci vediamo più tardi.', de: 'Wir sehen uns später.' },
    { it: 'Non è troppo tardi.', de: 'Es ist nicht zu spät.' },
  ] },
  // Päckchen 2
  { wort: 'lavare', saetze: [
    { it: 'Lavo i piatti.', de: 'Ich spüle das Geschirr.', form: 'lavo', formen: { lavo: 'lavare' } },
    { it: 'Lavi le fragole, per favore?', de: 'Wäschst du bitte die Erdbeeren?', form: 'lavi', formen: { lavi: 'lavare', fragole: 'fragola' } },
    { it: 'Anna lava la tovaglia.', de: 'Anna wäscht die Tischdecke.', form: 'lava', formen: { lava: 'lavare' } },
    { it: 'Prima laviamo la lattuga.', de: 'Zuerst waschen wir den Salat.', form: 'laviamo', formen: { laviamo: 'lavare' } },
    { it: 'Devo lavare la macchina.', de: 'Ich muss das Auto waschen.' },
  ] },
  { wort: 'il lavoro', saetze: [
    { it: 'Vado al lavoro in bicicletta.', de: 'Ich fahre mit dem Fahrrad zur Arbeit.' },
    { it: 'Il lavoro è vicino a casa.', de: 'Die Arbeit ist in der Nähe von zu Hause.' },
    { it: 'Che lavoro fai?', de: 'Was arbeitest du?' },
    { it: 'Dopo il lavoro sono stanca.', de: 'Nach der Arbeit bin ich müde.', formen: { stanca: 'stanco' } },
    { it: 'Il mio lavoro è interessante.', de: 'Meine Arbeit ist interessant.' },
  ] },
  { wort: 'cominciare', saetze: [
    { it: 'Comincio a lavorare alle otto.', de: 'Ich fange um acht an zu arbeiten.', form: 'comincio', formen: { comincio: 'cominciare' } },
    { it: 'A che ora cominci?', de: 'Um wie viel Uhr fängst du an?', form: 'cominci', formen: { cominci: 'cominciare' } },
    { it: 'Il film comincia alle nove.', de: 'Der Film fängt um neun an.', form: 'comincia', formen: { comincia: 'cominciare' } },
    { it: 'Cominciamo subito!', de: 'Fangen wir sofort an!', form: 'cominciamo', formen: { cominciamo: 'cominciare' } },
    { it: 'Domani comincia il trasloco.', de: 'Morgen beginnt der Umzug.', form: 'comincia', formen: { comincia: 'cominciare' } },
  ] },
  { wort: 'finire', saetze: [
    { it: 'Finisco di lavorare alle cinque.', de: 'Ich höre um fünf auf zu arbeiten.', form: 'finisco', formen: { finisco: 'finire' } },
    { it: 'Quando finisci?', de: 'Wann bist du fertig?', form: 'finisci', formen: { finisci: 'finire' } },
    { it: 'Il film finisce tardi.', de: 'Der Film hört spät auf.', form: 'finisce', formen: { finisce: 'finire' } },
    { it: 'Finiamo il caffè e andiamo.', de: 'Wir trinken den Kaffee aus und gehen.', form: 'finiamo', formen: { finiamo: 'finire' } },
    { it: 'Devo finire il lavoro.', de: 'Ich muss die Arbeit beenden.' },
  ] },
  { wort: 'stanco', saetze: [
    { it: 'Sono stanco.', de: 'Ich bin müde.' },
    { it: 'Anna è stanca dopo il lavoro.', de: 'Anna ist nach der Arbeit müde.', form: 'stanca' },
    { it: 'Sei stanca?', de: 'Bist du müde?', form: 'stanca' },
    { it: 'Siamo stanchi: andiamo a casa.', de: 'Wir sind müde: Wir gehen nach Hause.', form: 'stanchi', formen: { stanchi: 'stanco' } },
    { it: 'La sera sono sempre stanco.', de: 'Abends bin ich immer müde.', auch: ['Ich bin abends immer müde.'] },
  ] },
  { wort: 'dopo', saetze: [
    { it: 'Dopo il lavoro prendo un caffè.', de: 'Nach der Arbeit trinke ich einen Kaffee.' },
    { it: 'Ci vediamo dopo!', de: 'Bis später!' },
    { it: 'Dopo la cena leggo.', de: 'Nach dem Abendessen lese ich.', formen: { leggo: 'leggere' } },
    { it: 'Prima lavoro, dopo leggo.', de: 'Erst arbeite ich, danach lese ich.' },
    { it: 'Dopo due giorni partiamo.', de: 'Nach zwei Tagen reisen wir ab.', formen: { giorni: 'giorno' } },
  ] },
  // Päckchen 3
  { wort: 'cucinare', saetze: [
    { it: 'Cucino la pasta.', de: 'Ich koche die Nudeln.', form: 'cucino', formen: { cucino: 'cucinare' } },
    { it: 'Chi cucina stasera?', de: 'Wer kocht heute Abend?', form: 'cucina', formen: { cucina: 'cucinare' } },
    { it: 'Mi piace cucinare.', de: 'Ich koche gern.' },
    { it: 'Cuciniamo insieme?', de: 'Kochen wir zusammen?', form: 'cuciniamo', formen: { cuciniamo: 'cucinare' } },
    { it: 'Anna cucina molto bene.', de: 'Anna kocht sehr gut.', form: 'cucina', formen: { cucina: 'cucinare' } },
  ] },
  { wort: 'la torta', saetze: [
    { it: 'La torta è nel forno.', de: 'Der Kuchen ist im Ofen.' },
    { it: 'Faccio una torta per il compleanno.', de: 'Ich backe einen Kuchen zum Geburtstag.' },
    { it: 'Una fetta di torta, per favore.', de: 'Ein Stück Kuchen, bitte.' },
    { it: 'La torta di mia nonna è buonissima.', de: 'Der Kuchen meiner Oma ist sehr lecker.' },
    { it: 'Vuoi un pezzo di torta?', de: 'Willst du ein Stück Kuchen?', formen: { vuoi: 'volere' } },
  ] },
  { wort: 'qualcosa', saetze: [
    { it: 'Vuoi qualcosa da bere?', de: 'Willst du etwas trinken?', formen: { vuoi: 'volere' } },
    { it: 'Mangio qualcosa.', de: 'Ich esse etwas.' },
    { it: 'Ho qualcosa per te.', de: 'Ich habe etwas für dich.' },
    { it: 'C’è qualcosa nel frigobar?', de: 'Ist etwas in der Minibar?' },
    { it: 'Cuciniamo qualcosa insieme.', de: 'Wir kochen etwas zusammen.', formen: { cuciniamo: 'cucinare' } },
  ] },
  { wort: 'uscire', saetze: [
    { it: 'Esco di casa alle otto.', de: 'Ich gehe um acht aus dem Haus.', form: 'esco', formen: { esco: 'uscire' } },
    { it: 'Esci stasera?', de: 'Gehst du heute Abend aus?', form: 'esci', formen: { esci: 'uscire' } },
    { it: 'Anna esce con le amiche.', de: 'Anna geht mit den Freundinnen aus.', form: 'esce', formen: { esce: 'uscire' } },
    { it: 'Usciamo dopo il lavoro.', de: 'Wir gehen nach der Arbeit aus.', form: 'usciamo', formen: { usciamo: 'uscire' } },
    { it: 'Non voglio uscire, sono stanca.', de: 'Ich will nicht ausgehen, ich bin müde.', formen: { voglio: 'volere', stanca: 'stanco' } },
  ] },
  // Päckchen 4
  { wort: 'leggere', saetze: [
    { it: 'La sera leggo sul divano.', de: 'Abends lese ich auf dem Sofa.', form: 'leggo', formen: { leggo: 'leggere' }, auch: ['Ich lese abends auf dem Sofa.'] },
    { it: 'Cosa leggi?', de: 'Was liest du?', form: 'leggi', formen: { leggi: 'leggere' } },
    { it: 'Anna legge un libro.', de: 'Anna liest ein Buch.', form: 'legge', formen: { legge: 'leggere' } },
    { it: 'Leggiamo la ricetta insieme.', de: 'Wir lesen das Rezept zusammen.', form: 'leggiamo', formen: { leggiamo: 'leggere' } },
    { it: 'Mi piace leggere.', de: 'Ich lese gern.' },
  ] },
  { wort: 'il libro', saetze: [
    { it: 'Il libro è in camera da letto.', de: 'Das Buch ist im Schlafzimmer.' },
    { it: 'Leggo un libro.', de: 'Ich lese ein Buch.', formen: { leggo: 'leggere' } },
    { it: 'Questo libro è molto bello.', de: 'Dieses Buch ist sehr schön.' },
    { it: 'Compro due libri.', de: 'Ich kaufe zwei Bücher.', form: 'libri' },
    { it: 'Ti piace il libro?', de: 'Gefällt dir das Buch?' },
  ] },
  { wort: 'lungo', saetze: [
    { it: 'Il libro è lungo.', de: 'Das Buch ist lang.' },
    { it: 'Il corridoio è lungo.', de: 'Der Flur ist lang.' },
    { it: 'È un giorno lungo.', de: 'Es ist ein langer Tag.' },
    { it: 'La strada è lunga.', de: 'Der Weg ist lang.', form: 'lunga' },
    { it: 'Anna ha i capelli lunghi.', de: 'Anna hat lange Haare.', form: 'lunghi', formen: { lunghi: 'lungo' } },
  ] },
  { wort: 'dormire', saetze: [
    { it: 'Dormo otto ore.', de: 'Ich schlafe acht Stunden.', form: 'dormo', formen: { dormo: 'dormire' } },
    { it: 'Dormi bene?', de: 'Schläfst du gut?', form: 'dormi', formen: { dormi: 'dormire' } },
    { it: 'Il cane dorme in cucina.', de: 'Der Hund schläft in der Küche.', form: 'dorme', formen: { dorme: 'dormire' } },
    { it: 'La domenica dormiamo tanto.', de: 'Sonntags schlafen wir viel.', form: 'dormiamo', formen: { dormiamo: 'dormire' }, auch: ['Wir schlafen sonntags viel.'] },
    { it: 'Non posso dormire: c’è rumore.', de: 'Ich kann nicht schlafen: Es ist laut.', formen: { posso: 'potere' } },
  ] },
];

// Lektion 30 „La mia giornata“ – der eigene Tagesablauf, viele reflexive Verben
SAETZE.l08a = [
  // Päckchen 1
  { wort: 'fare colazione', saetze: [
    { it: 'Faccio colazione alle sette.', de: 'Ich frühstücke um sieben.', form: 'faccio colazione' },
    { it: 'Fai colazione al bar?', de: 'Frühstückst du in der Bar?', form: 'fai colazione' },
    { it: 'Anna fa colazione con un cornetto.', de: 'Anna frühstückt mit einem Hörnchen.', form: 'fa colazione' },
    { it: 'La domenica facciamo colazione in terrazza.', de: 'Sonntags frühstücken wir auf der Terrasse.', form: 'facciamo colazione', auch: ['Wir frühstücken sonntags auf der Terrasse.'] },
    { it: 'Non ho tempo per fare colazione.', de: 'Ich habe keine Zeit zum Frühstücken.' },
  ] },
  { wort: 'farsi la doccia', saetze: [
    { it: 'Mi faccio la doccia la mattina.', de: 'Ich dusche morgens.', form: 'mi faccio la doccia' },
    { it: 'Ti fai la doccia adesso?', de: 'Duschst du jetzt?', form: 'ti fai la doccia' },
    { it: 'Dopo lo sport Anna si fa la doccia.', de: 'Nach dem Sport duscht Anna.', form: 'si fa la doccia' },
    { it: 'Prima mi faccio la doccia, poi faccio colazione.', de: 'Zuerst dusche ich, dann frühstücke ich.', form: 'mi faccio la doccia' },
    { it: 'Ci facciamo la doccia e usciamo.', de: 'Wir duschen und gehen aus.', form: 'ci facciamo la doccia', formen: { usciamo: 'uscire' } },
  ] },
  { wort: 'lavarsi i denti', saetze: [
    { it: 'Mi lavo i denti dopo colazione.', de: 'Ich putze mir nach dem Frühstück die Zähne.', form: 'mi lavo i denti' },
    { it: 'Ti lavi i denti?', de: 'Putzt du dir die Zähne?', form: 'ti lavi i denti' },
    { it: 'Anna si lava i denti in bagno.', de: 'Anna putzt sich im Bad die Zähne.', form: 'si lava i denti' },
    { it: 'Prima di dormire mi lavo i denti.', de: 'Vor dem Schlafen putze ich mir die Zähne.', form: 'mi lavo i denti' },
    { it: 'Ci laviamo i denti tre volte al giorno.', de: 'Wir putzen uns dreimal am Tag die Zähne.', form: 'ci laviamo i denti' },
  ] },
  { wort: 'vestirsi', saetze: [
    { it: 'Mi vesto in camera da letto.', de: 'Ich ziehe mich im Schlafzimmer an.', form: 'mi vesto', formen: { vesto: 'vestirsi' } },
    { it: 'Ti vesti? Usciamo subito.', de: 'Ziehst du dich an? Wir gehen sofort los.', form: 'ti vesti', formen: { vesti: 'vestirsi', usciamo: 'uscire' } },
    { it: 'Anna si veste in camera da letto.', de: 'Anna zieht sich im Schlafzimmer an.', form: 'si veste', formen: { veste: 'vestirsi' } },
    { it: 'Ci vestiamo e andiamo al lavoro.', de: 'Wir ziehen uns an und gehen zur Arbeit.', form: 'ci vestiamo', formen: { vestiamo: 'vestirsi' } },
    { it: 'Dopo la doccia mi vesto.', de: 'Nach dem Duschen ziehe ich mich an.', form: 'mi vesto', formen: { vesto: 'vestirsi' } },
  ] },
  { wort: 'pettinarsi', saetze: [
    { it: 'Mi pettino in camera.', de: 'Ich kämme mich im Zimmer.', form: 'mi pettino', formen: { pettino: 'pettinarsi' } },
    { it: 'Ti pettini?', de: 'Kämmst du dich?', form: 'ti pettini', formen: { pettini: 'pettinarsi' } },
    { it: 'Anna si pettina in bagno.', de: 'Anna kämmt sich im Bad.', form: 'si pettina', formen: { pettina: 'pettinarsi' } },
    { it: 'Mi vesto e mi pettino.', de: 'Ich ziehe mich an und kämme mich.', form: 'mi pettino', formen: { vesto: 'vestirsi', pettino: 'pettinarsi' } },
    { it: 'Mia figlia non vuole pettinarsi.', de: 'Meine Tochter will sich nicht kämmen.', formen: { vuole: 'volere' } },
  ] },
  // Päckchen 2
  { wort: 'prepararsi', saetze: [
    { it: 'Mi preparo per il lavoro.', de: 'Ich mache mich für die Arbeit fertig.', form: 'mi preparo' },
    { it: 'Ti prepari? È tardi!', de: 'Machst du dich fertig? Es ist spät!', form: 'ti prepari' },
    { it: 'Anna si prepara subito.', de: 'Anna macht sich sofort fertig.', form: 'si prepara' },
    { it: 'Ci prepariamo e usciamo.', de: 'Wir machen uns fertig und gehen aus.', form: 'ci prepariamo', formen: { usciamo: 'uscire' } },
    { it: 'Devo prepararmi.', de: 'Ich muss mich fertig machen.', form: 'prepararmi', formen: { prepararmi: 'prepararsi' } },
  ] },
  { wort: 'puntuale', saetze: [
    { it: 'Anna è sempre puntuale.', de: 'Anna ist immer pünktlich.' },
    { it: 'Il treno è puntuale.', de: 'Der Zug ist pünktlich.' },
    { it: 'Sei puntuale?', de: 'Bist du pünktlich?' },
    { it: 'Arrivo puntuale al lavoro.', de: 'Ich komme pünktlich zur Arbeit.', formen: { arrivo: 'arrivare' } },
    { it: 'Gli italiani non sono sempre puntuali.', de: 'Die Italiener sind nicht immer pünktlich.', form: 'puntuali', formen: { puntuali: 'puntuale' } },
  ] },
  { wort: 'in ritardo', saetze: [
    { it: 'Sono in ritardo!', de: 'Ich bin zu spät!' },
    { it: 'Il treno è in ritardo.', de: 'Der Zug hat Verspätung.' },
    { it: 'Non sono puntuale, sono in ritardo.', de: 'Ich bin nicht pünktlich, ich bin zu spät.' },
    { it: 'Anna arriva sempre in ritardo.', de: 'Anna kommt immer zu spät.', formen: { arriva: 'arrivare' } },
    { it: 'Scusa, sono in ritardo.', de: 'Entschuldige, ich bin zu spät.' },
  ] },
  { wort: 'la pausa', saetze: [
    { it: 'Faccio una pausa.', de: 'Ich mache eine Pause.' },
    { it: 'La pausa è alle dodici.', de: 'Die Pause ist um zwölf.' },
    { it: 'Durante la pausa prendo un caffè.', de: 'In der Pause trinke ich einen Kaffee.' },
    { it: 'Facciamo una pausa?', de: 'Machen wir eine Pause?' },
    { it: 'La pausa è lunga.', de: 'Die Pause ist lang.' },
  ] },
  { wort: 'pranzare', saetze: [
    { it: 'Pranzo all’una.', de: 'Ich esse um eins zu Mittag.', form: 'pranzo', formen: { pranzo: 'pranzare' } },
    { it: 'Dove pranzi oggi?', de: 'Wo isst du heute zu Mittag?', form: 'pranzi', formen: { pranzi: 'pranzare' } },
    { it: 'Anna pranza al lavoro.', de: 'Anna isst bei der Arbeit zu Mittag.', form: 'pranza', formen: { pranza: 'pranzare' } },
    { it: 'Pranziamo insieme?', de: 'Essen wir zusammen zu Mittag?', form: 'pranziamo', formen: { pranziamo: 'pranzare' } },
    { it: 'Durante la pausa pranzo con le amiche.', de: 'In der Pause esse ich mit den Freundinnen zu Mittag.', form: 'pranzo', formen: { pranzo: 'pranzare' } },
  ] },
  // Päckchen 3
  { wort: 'fare la spesa', saetze: [
    { it: 'Faccio la spesa al supermercato.', de: 'Ich kaufe im Supermarkt ein.', form: 'faccio la spesa' },
    { it: 'Chi fa la spesa oggi?', de: 'Wer kauft heute ein?', form: 'fa la spesa' },
    { it: 'Dopo il lavoro facciamo la spesa.', de: 'Nach der Arbeit kaufen wir ein.', form: 'facciamo la spesa' },
    { it: 'Fai la spesa al mercato?', de: 'Kaufst du auf dem Markt ein?', form: 'fai la spesa' },
    { it: 'Devo fare la spesa.', de: 'Ich muss einkaufen.' },
  ] },
  { wort: 'riposarsi', saetze: [
    { it: 'Dopo il lavoro mi riposo.', de: 'Nach der Arbeit ruhe ich mich aus.', form: 'mi riposo', formen: { riposo: 'riposarsi' } },
    { it: 'Ti riposi un po’?', de: 'Ruhst du dich ein bisschen aus?', form: 'ti riposi', formen: { riposi: 'riposarsi' } },
    { it: 'Anna si riposa sul divano.', de: 'Anna ruht sich auf dem Sofa aus.', form: 'si riposa', formen: { riposa: 'riposarsi' } },
    { it: 'La domenica ci riposiamo.', de: 'Sonntags ruhen wir uns aus.', form: 'ci riposiamo', auch: ['Wir ruhen uns sonntags aus.'], formen: { riposiamo: 'riposarsi' } },
    { it: 'Sono stanca, devo riposarmi.', de: 'Ich bin müde, ich muss mich ausruhen.', form: 'riposarmi', formen: { riposarmi: 'riposarsi', stanca: 'stanco' } },
  ] },
  { wort: 'cenare', saetze: [
    { it: 'Ceno alle otto.', de: 'Ich esse um acht zu Abend.', form: 'ceno', formen: { ceno: 'cenare' } },
    { it: 'A che ora ceni?', de: 'Um wie viel Uhr isst du zu Abend?', form: 'ceni', formen: { ceni: 'cenare' } },
    { it: 'Stasera ceniamo al ristorante.', de: 'Heute Abend essen wir im Restaurant.', form: 'ceniamo', formen: { ceniamo: 'cenare' } },
    { it: 'Anna cena con la famiglia.', de: 'Anna isst mit der Familie zu Abend.', form: 'cena', formen: { cena: 'cenare' } },
    { it: 'In Italia si cena tardi.', de: 'In Italien isst man spät zu Abend.', form: 'cena', formen: { cena: 'cenare' } },
  ] },
  { wort: 'andare a letto', saetze: [
    { it: 'Vado a letto alle undici.', de: 'Ich gehe um elf ins Bett.', form: 'vado a letto' },
    { it: 'Quando vai a letto?', de: 'Wann gehst du ins Bett?', form: 'vai a letto' },
    { it: 'I ragazzi vanno a letto presto.', de: 'Die Jungs gehen früh ins Bett.', form: 'vanno a letto' },
    { it: 'Sono stanca: vado a letto.', de: 'Ich bin müde: Ich gehe ins Bett.', form: 'vado a letto', formen: { stanca: 'stanco' } },
    { it: 'Prima di andare a letto leggo.', de: 'Bevor ich ins Bett gehe, lese ich.', formen: { leggo: 'leggere' } },
  ] },
  { wort: 'addormentarsi', saetze: [
    { it: 'Mi addormento subito.', de: 'Ich schlafe sofort ein.', form: 'mi addormento', formen: { addormento: 'addormentarsi' } },
    { it: 'Ti addormenti sul divano?', de: 'Schläfst du auf dem Sofa ein?', form: 'ti addormenti', formen: { addormenti: 'addormentarsi' } },
    { it: 'Anna si addormenta con un libro.', de: 'Anna schläft mit einem Buch ein.', form: 'si addormenta', formen: { addormenta: 'addormentarsi' } },
    { it: 'C’è rumore e non mi addormento.', de: 'Es ist laut und ich schlafe nicht ein.', form: 'mi addormento', formen: { addormento: 'addormentarsi' } },
    { it: 'La sera ci addormentiamo tardi.', de: 'Abends schlafen wir spät ein.', form: 'ci addormentiamo', auch: ['Wir schlafen abends spät ein.'], formen: { addormentiamo: 'addormentarsi' } },
  ] },
];

SAETZE.l08b = [
  // Päckchen 1
  { wort: 'la maglietta', saetze: [
    { it: 'Ho una maglietta nuova.', de: 'Ich habe ein neues T-Shirt.' },
    { it: 'La maglietta è troppo piccola.', de: 'Das T-Shirt ist zu klein.' },
    { it: 'D’estate porto sempre una maglietta.', de: 'Im Sommer trage ich immer ein T-Shirt.', auch: ['Ich trage im Sommer immer ein T-Shirt.'], formen: { porto: 'portare' } },
    { it: 'Quanto costa questa maglietta?', de: 'Wie viel kostet dieses T-Shirt?' },
    { it: 'Compro due magliette.', de: 'Ich kaufe zwei T-Shirts.', form: 'magliette' },
  ] },
  { wort: 'i pantaloni', saetze: [
    { it: 'Questi pantaloni sono belli.', de: 'Diese Hose ist schön.' },
    { it: 'Cerco dei pantaloni per l’estate.', de: 'Ich suche eine Hose für den Sommer.' },
    { it: 'I pantaloni sono troppo lunghi.', de: 'Die Hose ist zu lang.' },
    { it: 'Oggi Marco porta i pantaloni lunghi.', de: 'Heute trägt Marco eine lange Hose.', auch: ['Marco trägt heute eine lange Hose.'], formen: { porta: 'portare' } },
    { it: 'Quanto costano i pantaloni?', de: 'Wie viel kostet die Hose?' },
  ] },
  { wort: 'la gonna', saetze: [
    { it: 'Anna ha una gonna nuova.', de: 'Anna hat einen neuen Rock.' },
    { it: 'La gonna è lunga.', de: 'Der Rock ist lang.' },
    { it: 'Oggi porto la gonna.', de: 'Heute trage ich den Rock.', auch: ['Ich trage heute den Rock.'], formen: { porto: 'portare' } },
    { it: 'Questa gonna è bella.', de: 'Dieser Rock ist schön.' },
    { it: 'Cerco una gonna lunga.', de: 'Ich suche einen langen Rock.' },
  ] },
  { wort: 'la camicia', saetze: [
    { it: 'Oggi Marco porta una camicia bianca.', de: 'Heute trägt Marco ein weißes Hemd.', auch: ['Marco trägt heute ein weißes Hemd.'], formen: { porta: 'portare' } },
    { it: 'La camicia è nell’armadio.', de: 'Das Hemd ist im Schrank.' },
    { it: 'Questa camicia è troppo grande.', de: 'Dieses Hemd ist zu groß.' },
    { it: 'Compro una camicia per la festa.', de: 'Ich kaufe ein Hemd für die Feier.' },
    { it: 'Anna ha due camicie nuove.', de: 'Anna hat zwei neue Blusen.', form: 'camicie', formen: { nuove: 'nuovo' } },
  ] },
  { wort: 'le scarpe', saetze: [
    { it: 'Le scarpe sono nuove.', de: 'Die Schuhe sind neu.', formen: { nuove: 'nuovo' } },
    { it: 'Queste scarpe sono troppo piccole.', de: 'Diese Schuhe sind zu klein.', formen: { piccole: 'piccolo' } },
    { it: 'Quanto costano le scarpe?', de: 'Wie viel kosten die Schuhe?' },
    { it: 'Le scarpe sono sotto il letto.', de: 'Die Schuhe sind unter dem Bett.' },
    { it: 'Anna ha molte scarpe.', de: 'Anna hat viele Schuhe.', form: 'scarpe' },
  ] },
  // Päckchen 2
  { wort: 'nero', saetze: [
    { it: 'Ho una maglietta nera.', de: 'Ich habe ein schwarzes T-Shirt.', form: 'nera' },
    { it: 'Il gatto è nero.', de: 'Die Katze ist schwarz.' },
    { it: 'Mio fratello porta pantaloni neri.', de: 'Mein Bruder trägt eine schwarze Hose.', form: 'neri', formen: { porta: 'portare' } },
    { it: 'Bevo il caffè nero.', de: 'Ich trinke den Kaffee schwarz.', formen: { bevo: 'bere' } },
    { it: 'Le scarpe nere sono belle.', de: 'Die schwarzen Schuhe sind schön.', form: 'nere', formen: { nere: 'nero', belle: 'bello' } },
  ] },
  { wort: 'blu', saetze: [
    { it: 'La gonna è blu.', de: 'Der Rock ist blau.' },
    { it: 'La porta è blu.', de: 'Die Tür ist blau.' },
    { it: 'Cerco una camicia blu.', de: 'Ich suche ein blaues Hemd.' },
    { it: 'Ho scarpe blu.', de: 'Ich habe blaue Schuhe.' },
    { it: 'Anna ha una maglietta blu.', de: 'Anna hat ein blaues T-Shirt.' },
  ] },
  { wort: 'giallo', saetze: [
    { it: 'Il limone è giallo.', de: 'Die Zitrone ist gelb.' },
    { it: 'Anna porta una gonna gialla.', de: 'Anna trägt einen gelben Rock.', form: 'gialla', formen: { porta: 'portare' } },
    { it: 'Ho una maglietta gialla.', de: 'Ich habe ein gelbes T-Shirt.', form: 'gialla' },
    { it: 'Il sole è giallo.', de: 'Die Sonne ist gelb.' },
    { it: 'Compro due magliette gialle.', de: 'Ich kaufe zwei gelbe T-Shirts.', form: 'gialle', formen: { gialle: 'giallo' } },
  ] },
  { wort: 'marrone', saetze: [
    { it: 'Le scarpe sono marroni.', de: 'Die Schuhe sind braun.', form: 'marroni' },
    { it: 'Il cane è marrone.', de: 'Der Hund ist braun.' },
    { it: 'Ho una gonna marrone.', de: 'Ich habe einen braunen Rock.' },
    { it: 'Cerco pantaloni marroni.', de: 'Ich suche eine braune Hose.', form: 'marroni' },
    { it: 'Il tavolo è marrone.', de: 'Der Tisch ist braun.' },
  ] },
  { wort: 'mettersi', saetze: [
    { it: 'Mi metto la maglietta nera.', de: 'Ich ziehe das schwarze T-Shirt an.', form: 'mi metto', formen: { metto: 'mettersi' } },
    { it: 'Ti metti la gonna o i pantaloni?', de: 'Ziehst du den Rock oder die Hose an?', form: 'ti metti', formen: { metti: 'mettersi' } },
    { it: 'Anna si mette le scarpe.', de: 'Anna zieht die Schuhe an.', form: 'si mette', formen: { mette: 'mettersi' } },
    { it: 'Oggi mi metto la camicia blu.', de: 'Heute ziehe ich das blaue Hemd an.', form: 'mi metto', auch: ['Ich ziehe heute das blaue Hemd an.'], formen: { metto: 'mettersi' } },
    { it: 'Cosa mi metto?', de: 'Was ziehe ich an?', form: 'mi metto', formen: { metto: 'mettersi' } },
  ] },
  // Päckchen 3
  { wort: 'il vestito', saetze: [
    { it: 'Anna ha un vestito rosso.', de: 'Anna hat ein rotes Kleid.' },
    { it: 'Il vestito è troppo lungo.', de: 'Das Kleid ist zu lang.' },
    { it: 'Per la festa Marco si mette il vestito.', de: 'Für die Feier zieht Marco den Anzug an.', auch: ['Marco zieht für die Feier den Anzug an.'], formen: { mette: 'mettersi' } },
    { it: 'Questo vestito è molto bello.', de: 'Dieses Kleid ist sehr schön.' },
    { it: 'Quanto costa il vestito blu?', de: 'Wie viel kostet das blaue Kleid?' },
  ] },
  { wort: 'la giacca', saetze: [
    { it: 'Fa freddo: mi metto la giacca.', de: 'Es ist kalt: Ich ziehe die Jacke an.', formen: { metto: 'mettersi' } },
    { it: 'La giacca è nera.', de: 'Die Jacke ist schwarz.' },
    { it: 'Dov’è la mia giacca?', de: 'Wo ist meine Jacke?' },
    { it: 'Mio padre ha una giacca marrone.', de: 'Mein Vater hat eine braune Jacke.' },
    { it: 'Cerco una giacca per l’inverno.', de: 'Ich suche eine Jacke für den Winter.' },
  ] },
  { wort: 'il cappotto', saetze: [
    { it: 'D’inverno porto il cappotto.', de: 'Im Winter trage ich den Mantel.', auch: ['Ich trage im Winter den Mantel.'], formen: { porto: 'portare' } },
    { it: 'Il cappotto è lungo e nero.', de: 'Der Mantel ist lang und schwarz.' },
    { it: 'Ti metti il cappotto?', de: 'Ziehst du den Mantel an?', formen: { metti: 'mettersi' } },
    { it: 'Questo cappotto è caro.', de: 'Dieser Mantel ist teuer.' },
    { it: 'Il cappotto è nell’armadio.', de: 'Der Mantel ist im Schrank.' },
  ] },
  { wort: 'il maglione', saetze: [
    { it: 'Ho freddo: mi metto il maglione.', de: 'Mir ist kalt: Ich ziehe den Pullover an.', formen: { metto: 'mettersi' } },
    { it: 'Il maglione è troppo grande.', de: 'Der Pullover ist zu groß.' },
    { it: 'Anna porta un maglione giallo.', de: 'Anna trägt einen gelben Pullover.', formen: { porta: 'portare' } },
    { it: 'Compro un maglione blu.', de: 'Ich kaufe einen blauen Pullover.' },
    { it: 'Questo maglione costa cinquanta euro.', de: 'Dieser Pullover kostet fünfzig Euro.' },
  ] },
  { wort: 'la taglia', saetze: [
    { it: 'Che taglia porti?', de: 'Welche Größe trägst du?', formen: { porti: 'portare' } },
    { it: 'Porto la taglia quaranta.', de: 'Ich trage Größe vierzig.', formen: { porto: 'portare' } },
    { it: 'Ha una taglia più grande?', de: 'Haben Sie eine größere Größe?' },
    { it: 'Questa taglia è troppo piccola.', de: 'Diese Größe ist zu klein.' },
    { it: 'Che taglia è questa giacca?', de: 'Welche Größe hat diese Jacke?' },
  ] },
];

SAETZE.l08c = [
  // Päckchen 1
  { wort: 'che lavoro fai?', saetze: [
    { it: 'E tu, che lavoro fai?', de: 'Und du, was machst du beruflich?' },
    { it: 'Ciao Marco, che lavoro fai?', de: 'Hallo Marco, was machst du beruflich?' },
    { it: 'Che lavoro fai a Milano?', de: 'Was machst du beruflich in Mailand?' },
    { it: 'Che lavoro fa Anna?', de: 'Was macht Anna beruflich?', form: 'che lavoro fa' },
    { it: 'Che lavoro fate?', de: 'Was macht ihr beruflich?', form: 'che lavoro fate' },
  ] },
  { wort: "l'impiegato", saetze: [
    { it: 'Mio fratello è impiegato in banca.', de: 'Mein Bruder ist Angestellter in einer Bank.', form: 'impiegato' },
    { it: 'Sono impiegata.', de: 'Ich bin Angestellte.', form: 'impiegata' },
    { it: 'L’impiegato lavora in ufficio.', de: 'Der Angestellte arbeitet im Büro.' },
    { it: 'Anna è impiegata alla posta.', de: 'Anna ist Angestellte bei der Post.', form: 'impiegata' },
    { it: 'Gli impiegati arrivano alle nove.', de: 'Die Angestellten kommen um neun an.', form: 'impiegati' },
  ] },
  { wort: "l'insegnante", saetze: [
    { it: 'Sono insegnante.', de: 'Ich bin Lehrerin.', form: 'insegnante' },
    { it: 'L’insegnante parla italiano.', de: 'Die Lehrerin spricht Italienisch.' },
    { it: 'Mio padre è insegnante.', de: 'Mein Vater ist Lehrer.', form: 'insegnante' },
    { it: 'L’insegnante di Anna è simpatica.', de: 'Annas Lehrerin ist nett.' },
    { it: 'Gli insegnanti lavorano a scuola.', de: 'Die Lehrer arbeiten in der Schule.', form: 'insegnanti' },
  ] },
  { wort: "l'infermiera", saetze: [
    { it: 'Anna è infermiera.', de: 'Anna ist Krankenschwester.', form: 'infermiera' },
    { it: 'L’infermiera lavora in ospedale.', de: 'Die Krankenschwester arbeitet im Krankenhaus.' },
    { it: 'Mia sorella fa l’infermiera.', de: 'Meine Schwester ist Krankenschwester.' },
    { it: 'L’infermiera è molto gentile.', de: 'Die Krankenschwester ist sehr freundlich.' },
    { it: 'Le infermiere lavorano anche di notte.', de: 'Die Krankenschwestern arbeiten auch nachts.', form: 'infermiere' },
  ] },
  { wort: 'il commesso', saetze: [
    { it: 'Il commesso è gentile.', de: 'Der Verkäufer ist freundlich.' },
    { it: 'Mio figlio fa il commesso in un negozio.', de: 'Mein Sohn ist Verkäufer in einem Geschäft.' },
    { it: 'La commessa parla inglese.', de: 'Die Verkäuferin spricht Englisch.', form: 'commessa' },
    { it: 'Il commesso cerca una giacca per me.', de: 'Der Verkäufer sucht eine Jacke für mich.' },
    { it: 'Il commesso ha la mia taglia.', de: 'Der Verkäufer hat meine Größe.' },
  ] },
  // Päckchen 2
  { wort: "l'operaio", saetze: [
    { it: 'Mio padre è operaio.', de: 'Mein Vater ist Arbeiter.', form: 'operaio' },
    { it: 'L’operaio lavora in fabbrica.', de: 'Der Arbeiter arbeitet in der Fabrik.' },
    { it: 'Gli operai cominciano alle sei.', de: 'Die Arbeiter fangen um sechs an.', form: 'operai', formen: { operai: 'operaio' } },
    { it: 'Mio zio fa l’operaio.', de: 'Mein Onkel ist Arbeiter.' },
    { it: 'L’operaio è stanco.', de: 'Der Arbeiter ist müde.' },
  ] },
  { wort: "l'avvocato", saetze: [
    { it: 'Mia madre è avvocato.', de: 'Meine Mutter ist Anwältin.', form: 'avvocato' },
    { it: 'L’avvocato lavora molto.', de: 'Der Anwalt arbeitet viel.' },
    { it: 'Ho bisogno di un avvocato.', de: 'Ich brauche einen Anwalt.', form: 'avvocato' },
    { it: 'L’ufficio dell’avvocato è in centro.', de: 'Das Büro des Anwalts ist im Zentrum.', form: 'avvocato' },
    { it: 'Mia figlia vuole fare l’avvocato.', de: 'Meine Tochter will Anwältin werden.', formen: { vuole: 'volere' } },
  ] },
  { wort: 'il parrucchiere', saetze: [
    { it: 'Vado dal parrucchiere.', de: 'Ich gehe zum Friseur.' },
    { it: 'Il parrucchiere apre alle nove.', de: 'Der Friseur öffnet um neun.' },
    { it: 'Anna fa la parrucchiera.', de: 'Anna ist Friseurin.', form: 'parrucchiera', formen: { parrucchiera: 'parrucchiere' } },
    { it: 'Il mio parrucchiere è molto bravo.', de: 'Mein Friseur ist sehr gut.' },
    { it: 'Domani vado dal parrucchiere.', de: 'Morgen gehe ich zum Friseur.', auch: ['Ich gehe morgen zum Friseur.'] },
  ] },
  { wort: 'la studentessa', saetze: [
    { it: 'Sono una studentessa.', de: 'Ich bin Studentin.' },
    { it: 'Anna è studentessa a Bologna.', de: 'Anna ist Studentin in Bologna.', form: 'studentessa' },
    { it: 'La studentessa studia italiano.', de: 'Die Studentin lernt Italienisch.' },
    { it: 'Le studentesse sono in classe.', de: 'Die Schülerinnen sind in der Klasse.', form: 'studentesse' },
    { it: 'La studentessa abita con due amiche.', de: 'Die Studentin wohnt mit zwei Freundinnen.' },
  ] },
  // Päckchen 3
  { wort: 'il pensionato', saetze: [
    { it: 'Mio nonno è pensionato.', de: 'Mein Opa ist Rentner.', form: 'pensionato' },
    { it: 'Il pensionato beve un caffè al bar.', de: 'Der Rentner trinkt einen Kaffee in der Bar.', formen: { beve: 'bere' } },
    { it: 'Sono pensionata e viaggio molto.', de: 'Ich bin Rentnerin und reise viel.', form: 'pensionata' },
    { it: 'I pensionati giocano a carte.', de: 'Die Rentner spielen Karten.', form: 'pensionati' },
    { it: 'Il pensionato ha tempo.', de: 'Der Rentner hat Zeit.' },
  ] },
  { wort: 'il turno', saetze: [
    { it: 'Oggi ho il turno di notte.', de: 'Heute habe ich Nachtschicht.', auch: ['Ich habe heute Nachtschicht.'] },
    { it: 'Il turno comincia alle sei.', de: 'Die Schicht fängt um sechs an.' },
    { it: 'Anna lavora a turni.', de: 'Anna arbeitet in Schichten.', form: 'turni' },
    { it: 'Il mio turno finisce alle due.', de: 'Meine Schicht endet um zwei.' },
    { it: 'Domani ho il turno di mattina.', de: 'Morgen habe ich Frühschicht.', auch: ['Ich habe morgen Frühschicht.'] },
  ] },
  { wort: 'guadagnare', saetze: [
    { it: 'Guadagno poco.', de: 'Ich verdiene wenig.', form: 'guadagno', formen: { guadagno: 'guadagnare' } },
    { it: 'L’avvocato guadagna molto.', de: 'Der Anwalt verdient viel.', form: 'guadagna', formen: { guadagna: 'guadagnare' } },
    { it: 'Quanto guadagni?', de: 'Wie viel verdienst du?', form: 'guadagni', formen: { guadagni: 'guadagnare' } },
    { it: 'Voglio guadagnare di più.', de: 'Ich will mehr verdienen.', formen: { voglio: 'volere' } },
    { it: 'Guadagniamo abbastanza.', de: 'Wir verdienen genug.', form: 'guadagniamo', formen: { guadagniamo: 'guadagnare' } },
  ] },
  { wort: 'il mestiere', saetze: [
    { it: 'Il mio mestiere è bello.', de: 'Mein Beruf ist schön.' },
    { it: 'Che mestiere fai?', de: 'Welchen Beruf hast du?' },
    { it: 'Mio figlio impara un mestiere.', de: 'Mein Sohn lernt ein Handwerk.', formen: { impara: 'imparare' } },
    { it: 'Fare l’insegnante è un bel mestiere.', de: 'Lehrerin ist ein schöner Beruf.' },
    { it: 'Mio padre ama il suo mestiere.', de: 'Mein Vater liebt seinen Beruf.', formen: { ama: 'amare' } },
  ] },
];
