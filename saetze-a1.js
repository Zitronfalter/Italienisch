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
// schon-bekannt.js (kennt Nicole schon), Eigennamen und Wörter dieser Lektion,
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
