// Übung „Ähnliche Wörter“ (seit 23.12.2026, Zitronfalters Wunsch): Welches von zwei oder drei leicht
// verwechselten Wörtern passt in den Satz? Nach jeder Antwort steht da, wann man welches nimmt.
//
// AEHNLICHE: je Gruppe
//   id        fester Name (Merker im Lernstand hängt daran – nicht ändern)
//   woerter   Wort → wann man es nimmt (fehlt der Text: Erklärung aus unterschiede.js)
//   aufgaben  { wort, de, satz (mit ___), optionen: [richtig, falsch, …] } – neue nur hinten anhängen
//             Es darf immer nur EINE Option passen; der deutsche Satz macht es eindeutig.
// Eine Gruppe kommt erst dran, wenn man alle ihre Wörter kennt (abNr).
// Lernstand: Speicher.daten.fortschritt.aehnlich[id] = { zuletzt: Datum, falsch: Anzahl offener Fehler }
// Unter „Üben“ als eigene Runde, in Lektionen je eine Aufgabe bei „Sicher?“ und in Wiederholungen.
// Test: werkzeuge/test/aehnliche.test.js

const AEHNLICHE = [
  { id: 'come-va', woerter: { 'come stai?': '', 'come va?': '' }, aufgaben: [
    { wort: 'come va?', de: 'Wie läuft die Arbeit?', satz: 'Come ___ il lavoro?', optionen: ['va', 'stai'] },
    { wort: 'come stai?', de: 'Und du, wie geht es dir?', satz: 'E tu, come ___?', optionen: ['stai', 'va'] },
    { wort: 'come va?', de: 'Wie läuft es in der Schule?', satz: 'Come ___ la scuola?', optionen: ['va', 'stai'] },
    { wort: 'come stai?', de: 'Geht es dir heute gut, Luca?', satz: '___ bene oggi, Luca?', optionen: ['Stai', 'Va'] },
    { wort: 'come va?', de: 'Wie läuft das Projekt?', satz: 'Come ___ il progetto?', optionen: ['va', 'stai'] },
  ] },
  { id: 'come-sta', woerter: { 'come stai?': '', 'come sta?': '' }, aufgaben: [
    { wort: 'come sta?', de: 'Guten Tag, Herr Rossi, wie geht es Ihnen?', satz: 'Buongiorno, signor Rossi, come ___?', optionen: ['sta', 'stai'] },
    { wort: 'come stai?', de: 'Hallo Mama, wie geht es dir?', satz: 'Ciao mamma, come ___?', optionen: ['stai', 'sta'] },
    { wort: 'come sta?', de: 'Und Ihnen, Frau Doktor, wie geht es Ihnen?', satz: 'E Lei, dottoressa, come ___?', optionen: ['sta', 'stai'] },
    { wort: 'come stai?', de: 'Und du, Anna, wie geht es dir?', satz: 'E tu, Anna, come ___?', optionen: ['stai', 'sta'] },
    { wort: 'come sta?', de: 'Guten Abend, gnädige Frau, wie geht es Ihnen?', satz: 'Buonasera, signora, come ___?', optionen: ['sta', 'stai'] },
  ] },
  { id: 'scusa', woerter: { 'scusa': '', 'scusi': '' }, aufgaben: [
    { wort: 'scusi', de: 'Entschuldigen Sie, Herr Ober, die Rechnung bitte!', satz: '___, cameriere, il conto per favore!', optionen: ['Scusi', 'Scusa'] },
    { wort: 'scusa', de: 'Entschuldige, Marco, hast du einen Stift?', satz: '___, Marco, hai una penna?', optionen: ['Scusa', 'Scusi'] },
    { wort: 'scusi', de: 'Entschuldigung, gnädige Frau, wo ist der Bahnhof?', satz: '___, signora, dov’è la stazione?', optionen: ['Scusi', 'Scusa'] },
    { wort: 'scusa', de: 'Entschuldige, Mama, ich bin spät dran.', satz: '___, mamma, sono in ritardo.', optionen: ['Scusa', 'Scusi'] },
    { wort: 'scusi', de: 'Entschuldigung, Herr Doktor, ich habe eine Frage.', satz: '___, dottore, ho una domanda.', optionen: ['Scusi', 'Scusa'] },
  ] },
  { id: 'buonasera', woerter: { 'buongiorno': '', 'buonasera': '', 'buonanotte': '' }, aufgaben: [
    { wort: 'buonanotte', de: 'Ich bin müde, ich gehe ins Bett. Gute Nacht!', satz: 'Sono stanco, vado a letto. ___!', optionen: ['Buonanotte', 'Buonasera', 'Buongiorno'] },
    { wort: 'buonasera', de: 'Guten Abend! Ein Tisch für zwei, bitte.', satz: '___! Un tavolo per due, per favore.', optionen: ['Buonasera', 'Buonanotte', 'Buongiorno'] },
    { wort: 'buongiorno', de: 'Guten Morgen! Einen Cappuccino und ein Hörnchen, bitte.', satz: '___! Un cappuccino e un cornetto, per favore.', optionen: ['Buongiorno', 'Buonasera', 'Buonanotte'] },
    { wort: 'buonasera', de: 'Guten Abend, gnädige Frau! Ist das Restaurant offen?', satz: '___, signora! È aperto il ristorante?', optionen: ['Buonasera', 'Buonanotte', 'Buongiorno'] },
    { wort: 'buonanotte', de: 'Gute Nacht, Papa! Bis morgen.', satz: '___, papà! A domani.', optionen: ['Buonanotte', 'Buonasera', 'Buongiorno'] },
  ] },
  { id: 'prego', woerter: { 'prego': '', 'per favore': '' }, aufgaben: [
    { wort: 'prego', de: '– Danke! – Bitte!', satz: '– Grazie! – ___!', optionen: ['Prego', 'Per favore'] },
    { wort: 'per favore', de: 'Einen Kaffee, bitte.', satz: 'Un caffè, ___.', optionen: ['per favore', 'prego'] },
    { wort: 'prego', de: '– Vielen Dank, Herr Ober! – Bitte, gnädige Frau!', satz: '– Grazie mille, cameriere! – ___, signora!', optionen: ['Prego', 'Per favore'] },
    { wort: 'per favore', de: 'Kannst du mir bitte helfen?', satz: 'Mi puoi aiutare, ___?', optionen: ['per favore', 'prego'] },
    { wort: 'per favore', de: 'Die Rechnung, bitte!', satz: 'Il conto, ___!', optionen: ['per favore', 'prego'] },
  ] },
  { id: 'bene-buono', woerter: { 'bene': '', 'buono': '' }, aufgaben: [
    { wort: 'buono', de: 'Der Kaffee ist gut.', satz: 'Il caffè è ___.', optionen: ['buono', 'bene'] },
    { wort: 'bene', de: 'Mir geht es gut, danke.', satz: 'Sto ___, grazie.', optionen: ['bene', 'buono'] },
    { wort: 'bene', de: 'Du sprichst gut Italienisch.', satz: 'Parli ___ italiano.', optionen: ['bene', 'buono'] },
    { wort: 'buono', de: 'Das Eis ist sehr gut.', satz: 'Il gelato è molto ___.', optionen: ['buono', 'bene'] },
    { wort: 'bene', de: 'Mein Opa kocht gut.', satz: 'Mio nonno cucina ___.', optionen: ['bene', 'buono'] },
    { wort: 'buono', de: 'Dieser Käse ist nicht gut.', satz: 'Questo formaggio non è ___.', optionen: ['buono', 'bene'] },
  ] },
  { id: 'buono-bravo', woerter: {
    'buono': 'nimmst du für Essen, Trinken und Dinge: il gelato è buono',
    'bravo': 'nimmst du für Menschen, die etwas gut können: un bravo cuoco',
  }, aufgaben: [
    { wort: 'bravo', de: 'Marco kocht sehr gut: Er ist ein guter Koch.', satz: 'Marco cucina molto bene: è un cuoco ___.', optionen: ['bravo', 'buono'] },
    { wort: 'buono', de: 'Der Fisch ist heute gut.', satz: 'Il pesce oggi è ___.', optionen: ['buono', 'bravo'] },
    { wort: 'bravo', de: 'Bravo, Luca! Du spielst gut.', satz: '___, Luca! Giochi bene.', optionen: ['Bravo', 'Buono'] },
    { wort: 'buono', de: 'Das belegte Brötchen ist gut!', satz: 'Il panino è ___!', optionen: ['buono', 'bravo'] },
    { wort: 'bravo', de: 'Mein Bruder ist gut in Mathematik.', satz: 'Mio fratello è ___ in matematica.', optionen: ['bravo', 'buono'] },
  ] },
  { id: 'sapere-conoscere', woerter: { 'sapere': '', 'conoscere': '' }, aufgaben: [
    { wort: 'conoscere', de: 'Kennst du meinen Bruder?', satz: '___ mio fratello?', optionen: ['Conosci', 'Sai'] },
    { wort: 'sapere', de: 'Weißt du, wo die Bank ist?', satz: '___ dov’è la banca?', optionen: ['Sai', 'Conosci'] },
    { wort: 'sapere', de: 'Meine Schwester kann gut schwimmen.', satz: 'Mia sorella ___ nuotare bene.', optionen: ['sa', 'conosce'] },
    { wort: 'conoscere', de: 'Ich kenne Rom gut.', satz: '___ bene Roma.', optionen: ['Conosco', 'So'] },
    { wort: 'sapere', de: 'Ich weiß nicht, wie spät es ist.', satz: 'Non ___ che ore sono.', optionen: ['so', 'conosco'] },
    { wort: 'conoscere', de: 'Kennt ihr dieses Restaurant?', satz: '___ questo ristorante?', optionen: ['Conoscete', 'Sapete'] },
  ] },
  { id: 'essere-stare', woerter: { 'essere': '', 'stare': '' }, aufgaben: [
    { wort: 'stare', de: 'Mir geht es heute schlecht.', satz: 'Oggi ___ male.', optionen: ['sto', 'sono'] },
    { wort: 'essere', de: 'Ich bin müde.', satz: '___ stanco.', optionen: ['Sono', 'Sto'] },
    { wort: 'essere', de: 'Meine Schwester ist Ärztin.', satz: 'Mia sorella ___ dottoressa.', optionen: ['è', 'sta'] },
    { wort: 'stare', de: 'Wie geht es deinem Opa?', satz: 'Come ___ tuo nonno?', optionen: ['sta', 'è'] },
    { wort: 'essere', de: 'Bist du Italiener?', satz: '___ italiano?', optionen: ['Sei', 'Stai'] },
  ] },
  { id: 'essere-avere', woerter: {
    'essere': 'sagt, wer oder wie jemand ist: sono stanco',
    'avere': 'heißt haben – auch bei Hunger, Durst und Alter: ho fame, ho vent’anni',
  }, aufgaben: [
    { wort: 'avere', de: 'Ich habe Hunger.', satz: '___ fame.', optionen: ['Ho', 'Sono'] },
    { wort: 'avere', de: 'Meine Tochter ist zehn Jahre alt.', satz: 'Mia figlia ___ dieci anni.', optionen: ['ha', 'è'] },
    { wort: 'essere', de: 'Ich bin sehr müde.', satz: '___ molto stanco.', optionen: ['Sono', 'Ho'] },
    { wort: 'avere', de: 'Bist du durstig?', satz: '___ sete?', optionen: ['Hai', 'Sei'] },
    { wort: 'essere', de: 'Du bist sehr nett.', satz: '___ molto gentile.', optionen: ['Sei', 'Hai'] },
    { wort: 'avere', de: 'Ich habe Angst vor dem Hund.', satz: '___ paura del cane.', optionen: ['Ho', 'Sono'] },
  ] },
  { id: 'ce-e', woerter: {
    'c’è': 'heißt „es gibt, da ist“ – etwas ist irgendwo da: c’è una banca?',
    'è': 'heißt „ist“ – wer, was oder wie etwas ist: la banca è chiusa',
  }, aufgaben: [
    { wort: 'c’è', de: 'Gibt es hier eine Apotheke?', satz: '___ una farmacia qui?', optionen: ['C’è', 'È'] },
    { wort: 'è', de: 'Die Apotheke ist geschlossen.', satz: 'La farmacia ___ chiusa.', optionen: ['è', 'c’è'] },
    { wort: 'c’è', de: 'Im Kühlschrank ist Milch.', satz: 'Nel frigorifero ___ il latte.', optionen: ['c’è', 'è'] },
    { wort: 'è', de: 'Mein Bruder ist groß.', satz: 'Mio fratello ___ alto.', optionen: ['è', 'c’è'] },
    { wort: 'c’è', de: 'Auf dem Tisch liegt ein Buch.', satz: 'Sul tavolo ___ un libro.', optionen: ['c’è', 'è'] },
  ] },
  { id: 'vedere-guardare', woerter: { 'vedere': '', 'guardare': '' }, aufgaben: [
    { wort: 'guardare', de: 'Abends schaue ich fern.', satz: 'La sera ___ la televisione.', optionen: ['guardo', 'vedo'] },
    { wort: 'vedere', de: 'Ich habe keine Brille, ich sehe nicht gut.', satz: 'Non ho gli occhiali, non ___ bene.', optionen: ['vedo', 'guardo'] },
    { wort: 'vedere', de: 'Siehst du die Kirche dort?', satz: '___ la chiesa lì?', optionen: ['Vedi', 'Guardi'] },
    { wort: 'guardare', de: 'Meine Kinder schauen sich die Fotos an.', satz: 'I miei figli ___ le foto.', optionen: ['guardano', 'vedono'] },
    { wort: 'vedere', de: 'Vom Balkon aus sehe ich den Platz.', satz: 'Dal balcone ___ la piazza.', optionen: ['vedo', 'guardo'] },
  ] },
  { id: 'sentire-ascoltare', woerter: { 'sentire': '', 'ascoltare': '' }, aufgaben: [
    { wort: 'ascoltare', de: 'Ich höre gern Musik.', satz: 'Mi piace ___ la musica.', optionen: ['ascoltare', 'sentire'] },
    { wort: 'sentire', de: 'Ich höre nicht gut, können Sie lauter sprechen?', satz: 'Non ___ bene, può parlare più forte?', optionen: ['sento', 'ascolto'] },
    { wort: 'ascoltare', de: 'Die Schüler hören dem Lehrer zu.', satz: 'Gli studenti ___ il professore.', optionen: ['ascoltano', 'sentono'] },
    { wort: 'sentire', de: 'Hörst du diesen Lärm?', satz: '___ questo rumore?', optionen: ['Senti', 'Ascolti'] },
    { wort: 'ascoltare', de: 'Du hörst mir nicht zu!', satz: 'Non mi ___!', optionen: ['ascolti', 'senti'] },
  ] },
  { id: 'giocare-suonare', woerter: { 'giocare': '', 'suonare': '' }, aufgaben: [
    { wort: 'giocare', de: 'Mein Sohn spielt Fußball.', satz: 'Mio figlio ___ a calcio.', optionen: ['gioca', 'suona'] },
    { wort: 'suonare', de: 'Ich spiele Gitarre.', satz: '___ la chitarra.', optionen: ['Suono', 'Gioco'] },
    { wort: 'suonare', de: 'Anna spielt sehr gut Klavier.', satz: 'Anna ___ molto bene il pianoforte.', optionen: ['suona', 'gioca'] },
    { wort: 'giocare', de: 'Meine Kinder spielen im Park.', satz: 'I miei figli ___ nel parco.', optionen: ['giocano', 'suonano'] },
    { wort: 'giocare', de: 'Spielt ihr Volleyball?', satz: '___ a pallavolo?', optionen: ['Giocate', 'Suonate'] },
  ] },
  { id: 'portare-prendere', woerter: { 'portare': '', 'prendere': '' }, aufgaben: [
    { wort: 'prendere', de: 'Ich nehme einen Kaffee und ein Wasser.', satz: '___ un caffè e un’acqua.', optionen: ['Prendo', 'Porto'] },
    { wort: 'portare', de: 'Der Kellner bringt die Rechnung an den Tisch.', satz: 'Il cameriere ___ il conto al tavolo.', optionen: ['porta', 'prende'] },
    { wort: 'prendere', de: 'Wir fahren jeden Tag mit dem Bus.', satz: 'Ogni giorno ___ l’autobus.', optionen: ['prendiamo', 'portiamo'] },
    { wort: 'portare', de: 'Ich bringe meiner Oma ein Geschenk mit.', satz: '___ un regalo a mia nonna.', optionen: ['Porto', 'Prendo'] },
    { wort: 'prendere', de: 'Nimmst du den Zug oder das Auto?', satz: '___ il treno o la macchina?', optionen: ['Prendi', 'Porti'] },
  ] },
  { id: 'parlare-dire', woerter: { 'parlare': '', 'dire': '' }, aufgaben: [
    { wort: 'parlare', de: 'Sprichst du Italienisch?', satz: '___ italiano?', optionen: ['Parli', 'Dici'] },
    { wort: 'dire', de: 'Luca sagt immer nein.', satz: 'Luca ___ sempre di no.', optionen: ['dice', 'parla'] },
    { wort: 'parlare', de: 'Meine Oma redet viel.', satz: 'Mia nonna ___ molto.', optionen: ['parla', 'dice'] },
    { wort: 'dire', de: 'Was sagst du?', satz: 'Che cosa ___?', optionen: ['dici', 'parli'] },
    { wort: 'parlare', de: 'Ich spreche mit dem Kellner.', satz: '___ con il cameriere.', optionen: ['Parlo', 'Dico'] },
  ] },
  { id: 'cioccolato', woerter: { 'il cioccolato': '', 'la cioccolata': '' }, aufgaben: [
    { wort: 'la cioccolata', de: 'Es ist kalt: Ich trinke eine heiße Schokolade.', satz: 'Fa freddo: bevo una ___ calda.', optionen: ['cioccolata', 'cioccolato'] },
    { wort: 'il cioccolato', de: 'Ich esse ein Eis mit Schokolade.', satz: 'Mangio un gelato al ___.', optionen: ['cioccolato', 'cioccolata'] },
    { wort: 'il cioccolato', de: 'Der Schokoladenkuchen ist gut.', satz: 'La torta al ___ è buona.', optionen: ['cioccolato', 'cioccolata'] },
    { wort: 'la cioccolata', de: 'In der Bar bestellt Anna eine heiße Schokolade.', satz: 'Al bar Anna ordina una ___ calda.', optionen: ['cioccolata', 'cioccolato'] },
    { wort: 'il cioccolato', de: 'Schwarze Schokolade gefällt mir nicht.', satz: 'Non mi piace il ___ nero.', optionen: ['cioccolato', 'cioccolata'] },
  ] },
  { id: 'andare-venire', woerter: {
    'andare': 'heißt gehen, fahren – irgendwohin, weg von hier: vado a Roma',
    'venire': 'heißt kommen – zu dem, der spricht, oder mit ihm: vieni con me? Auch für die Herkunft: vengo da Berlino',
  }, aufgaben: [
    { wort: 'venire', de: 'Ich gehe ins Museum. Kommst du mit mir?', satz: 'Vado al museo. ___ con me?', optionen: ['Vieni', 'Vai'] },
    { wort: 'andare', de: 'Morgen fahre ich nach Rom.', satz: 'Domani ___ a Roma.', optionen: ['vado', 'vengo'] },
    { wort: 'venire', de: 'Ich komme aus Deutschland.', satz: '___ dalla Germania.', optionen: ['Vengo', 'Vado'] },
    { wort: 'andare', de: 'Meine Kinder gehen in die Schule.', satz: 'I miei figli ___ a scuola.', optionen: ['vanno', 'vengono'] },
    { wort: 'venire', de: 'Heute Abend kommen meine Freunde zu mir.', satz: 'Stasera i miei amici ___ da me.', optionen: ['vengono', 'vanno'] },
  ] },
  { id: 'uscire-partire', woerter: {
    'uscire': 'heißt hinausgehen oder ausgehen: esco di casa, esco con gli amici',
    'partire': 'heißt abfahren, abreisen: il treno parte, parto per l’Italia',
  }, aufgaben: [
    { wort: 'partire', de: 'Der Zug fährt um acht Uhr ab.', satz: 'Il treno ___ alle otto.', optionen: ['parte', 'esce'] },
    { wort: 'uscire', de: 'Am Samstag gehe ich mit meinen Freunden aus.', satz: 'Sabato ___ con i miei amici.', optionen: ['esco', 'parto'] },
    { wort: 'partire', de: 'Morgen reisen wir nach Italien ab.', satz: 'Domani ___ per l’Italia.', optionen: ['partiamo', 'usciamo'] },
    { wort: 'uscire', de: 'Ich gehe um sieben Uhr aus dem Haus.', satz: '___ di casa alle sette.', optionen: ['Esco', 'Parto'] },
    { wort: 'partire', de: 'Wann fliegt das Flugzeug ab?', satz: 'Quando ___ l’aereo?', optionen: ['parte', 'esce'] },
  ] },
  { id: 'imparare-insegnare', woerter: {
    'imparare': 'heißt lernen – du bekommst etwas Neues in den Kopf: imparo l’italiano',
    'insegnare': 'heißt unterrichten, beibringen – du gibst es weiter: insegna matematica',
  }, aufgaben: [
    { wort: 'imparare', de: 'Ich lerne Italienisch.', satz: '___ l’italiano.', optionen: ['Imparo', 'Insegno'] },
    { wort: 'insegnare', de: 'Die Lehrerin unterrichtet Mathematik in einer Schule.', satz: 'La professoressa ___ matematica in una scuola.', optionen: ['insegna', 'impara'] },
    { wort: 'imparare', de: 'Mein Sohn lernt schwimmen.', satz: 'Mio figlio ___ a nuotare.', optionen: ['impara', 'insegna'] },
    { wort: 'insegnare', de: 'Mein Vater ist Lehrer: Er unterrichtet Englisch.', satz: 'Mio padre è professore: ___ inglese.', optionen: ['insegna', 'impara'] },
    { wort: 'imparare', de: 'Dieses Jahr lernen wir Französisch.', satz: 'Quest’anno ___ il francese.', optionen: ['impariamo', 'insegniamo'] },
  ] },
  { id: 'cercare-trovare', woerter: {
    'cercare': 'heißt suchen – du hast es noch nicht: cerco le chiavi',
    'trovare': 'heißt finden – jetzt hast du es: trovo le chiavi',
  }, aufgaben: [
    { wort: 'cercare', de: 'Ich suche eine Wohnung in der Stadtmitte.', satz: '___ un appartamento in centro.', optionen: ['Cerco', 'Trovo'] },
    { wort: 'trovare', de: 'Ich finde meine Brille nicht!', satz: 'Non ___ i miei occhiali!', optionen: ['trovo', 'cerco'] },
    { wort: 'cercare', de: 'Was suchen Sie, gnädige Frau?', satz: 'Che cosa ___, signora?', optionen: ['cerca', 'trova'] },
    { wort: 'trovare', de: 'Auf dem Markt findest du immer frisches Obst.', satz: 'Al mercato ___ sempre la frutta fresca.', optionen: ['trovi', 'cerchi'] },
    { wort: 'cercare', de: 'Mein Bruder sucht Arbeit.', satz: 'Mio fratello ___ lavoro.', optionen: ['cerca', 'trova'] },
  ] },
  { id: 'molto-troppo', woerter: {
    'molto': 'heißt viel oder sehr – ganz ohne Kritik: molto buono',
    'troppo': 'heißt zu viel oder zu sehr – mehr, als gut ist: troppo caro',
  }, aufgaben: [
    { wort: 'troppo', de: 'Diese Jacke ist zu teuer, ich nehme sie nicht.', satz: 'Questa giacca è ___ cara, non la prendo.', optionen: ['troppo', 'molto'] },
    { wort: 'molto', de: 'Dieses Eis ist sehr gut.', satz: 'Questo gelato è ___ buono.', optionen: ['molto', 'troppo'] },
    { wort: 'troppo', de: 'Der Kaffee ist zu heiß, ich kann ihn nicht trinken.', satz: 'Il caffè è ___ caldo, non posso bere.', optionen: ['troppo', 'molto'] },
    { wort: 'molto', de: 'Meine Katze schläft viel.', satz: 'Il mio gatto dorme ___.', optionen: ['molto', 'troppo'] },
    { wort: 'troppo', de: 'Diese Hose ist zu klein für mich.', satz: 'Questi pantaloni sono ___ piccoli per me.', optionen: ['troppo', 'molto'] },
  ] },
  { id: 'anche-ancora', woerter: {
    'anche': 'heißt auch: anch’io, anche tu',
    'ancora': 'heißt noch oder noch einmal: dorme ancora, ancora un caffè',
  }, aufgaben: [
    { wort: 'anche', de: 'Auch mein Bruder arbeitet in der Bank.', satz: '___ mio fratello lavora in banca.', optionen: ['Anche', 'Ancora'] },
    { wort: 'ancora', de: 'Die Katze schläft noch.', satz: 'Il gatto dorme ___.', optionen: ['ancora', 'anche'] },
    { wort: 'anche', de: 'Ich nehme einen Salat und auch ein Wasser.', satz: 'Prendo un’insalata e ___ un’acqua.', optionen: ['anche', 'ancora'] },
    { wort: 'ancora', de: 'Wohnst du noch in Rom?', satz: 'Abiti ___ a Roma?', optionen: ['ancora', 'anche'] },
    { wort: 'ancora', de: 'Möchtest du noch Kuchen?', satz: 'Vuoi ___ torta?', optionen: ['ancora', 'anche'] },
  ] },
  { id: 'gia-ancora', woerter: {
    'già': 'heißt schon: sei già qui?',
    'ancora': 'heißt noch: sei ancora qui? – non … ancora = noch nicht',
  }, aufgaben: [
    { wort: 'già', de: 'Es ist schon spät.', satz: 'È ___ tardi.', optionen: ['già', 'ancora'] },
    { wort: 'ancora', de: 'Es ist noch früh.', satz: 'È ___ presto.', optionen: ['ancora', 'già'] },
    { wort: 'ancora', de: 'Das Abendessen ist noch nicht fertig.', satz: 'La cena non è ___ pronta.', optionen: ['ancora', 'già'] },
    { wort: 'già', de: 'Bist du schon zu Hause?', satz: 'Sei ___ a casa?', optionen: ['già', 'ancora'] },
    { wort: 'ancora', de: 'Arbeitet dein Vater noch?', satz: 'Tuo padre lavora ___?', optionen: ['ancora', 'già'] },
  ] },
  { id: 'fra-fa', woerter: {
    'tra': 'heißt „in“ bei der Zeit, die noch kommt, und steht vorn: tra due giorni',
    'fa': 'heißt „vor“ bei der Zeit, die vorbei ist, und steht hinten: due giorni fa',
  }, aufgaben: [
    { wort: 'tra', de: 'Der Zug fährt in zehn Minuten ab.', satz: 'Il treno parte ___.', optionen: ['tra dieci minuti', 'dieci minuti fa'] },
    { wort: 'fa', de: 'Ich bin vor zwei Tagen angekommen.', satz: 'Sono arrivato ___.', optionen: ['due giorni fa', 'tra due giorni'] },
    { wort: 'tra', de: 'Wir sehen uns in einer Woche!', satz: 'Ci vediamo ___!', optionen: ['tra una settimana', 'una settimana fa'] },
    { wort: 'fa', de: 'Vor einem Jahr habe ich in Rom gearbeitet.', satz: '___ ho lavorato a Roma.', optionen: ['Un anno fa', 'Tra un anno'] },
    { wort: 'tra', de: 'In drei Monaten ist Sommer.', satz: '___ è estate.', optionen: ['Tra tre mesi', 'Tre mesi fa'] },
  ] },
  { id: 'questo-quello', woerter: {
    'questo': 'heißt dieser hier – es ist nah bei dir: questo qui',
    'quello': 'heißt der da, jener – es ist weiter weg: quello lì',
  }, aufgaben: [
    { wort: 'questo', de: 'Nehmen Sie den hier oder den dort?', satz: 'Prende ___ qui o quello lì?', optionen: ['questo', 'quello'] },
    { wort: 'quello', de: 'Ich möchte den dort, bitte.', satz: 'Vorrei ___ lì, per favore.', optionen: ['quello', 'questo'] },
    { wort: 'questo', de: 'Das hier ist mein Mann.', satz: '___ qui è mio marito.', optionen: ['Questo', 'Quello'] },
    { wort: 'quello', de: 'Der dort ist der Zug nach Rom.', satz: '___ lì è il treno per Roma.', optionen: ['Quello', 'Questo'] },
    { wort: 'questo', de: 'Wie viel kostet das hier?', satz: 'Quanto costa ___ qui?', optionen: ['questo', 'quello'] },
  ] },
  { id: 'ogni-tutto', woerter: {
    'ogni': 'heißt jeder – danach immer Einzahl und ohne Artikel: ogni giorno',
    'tutto': 'heißt ganz oder alle – danach kommt der Artikel: tutto il giorno, tutti i giorni',
  }, aufgaben: [
    { wort: 'ogni', de: 'Ich trinke jeden Morgen einen Kaffee.', satz: '___ mattina bevo un caffè.', optionen: ['Ogni', 'Tutta'] },
    { wort: 'tutto', de: 'Am Sonntag schläft mein Bruder den ganzen Tag.', satz: 'La domenica mio fratello dorme ___ il giorno.', optionen: ['tutto', 'ogni'] },
    { wort: 'ogni', de: 'Wir gehen jeden Samstag auf den Markt.', satz: '___ sabato andiamo al mercato.', optionen: ['Ogni', 'Tutto'] },
    { wort: 'tutto', de: 'Alle meine Enkel spielen im Garten.', satz: '___ i miei nipoti giocano in giardino.', optionen: ['Tutti', 'Ogni'] },
    { wort: 'ogni', de: 'Jedes Zimmer hat ein Bad.', satz: '___ camera ha un bagno.', optionen: ['Ogni', 'Tutta'] },
  ] },
  { id: 'restare-tornare', woerter: {
    'restare': 'heißt bleiben – du gehst nicht weg: resto a casa',
    'tornare': 'heißt zurückkommen – du warst weg: torno a casa',
  }, aufgaben: [
    { wort: 'tornare', de: 'Nach der Arbeit komme ich nach Hause zurück.', satz: 'Dopo il lavoro ___ a casa.', optionen: ['torno', 'resto'] },
    { wort: 'restare', de: 'Es regnet: Wir bleiben zu Hause.', satz: 'Piove: ___ a casa.', optionen: ['restiamo', 'torniamo'] },
    { wort: 'tornare', de: 'Wann kommst du aus Rom zurück?', satz: 'Quando ___ da Roma?', optionen: ['torni', 'resti'] },
    { wort: 'restare', de: 'Ich bin krank, ich bleibe im Bett.', satz: 'Sono malato, ___ a letto.', optionen: ['resto', 'torno'] },
    { wort: 'tornare', de: 'Ich gehe zum Markt und komme gleich zurück.', satz: 'Vado al mercato e ___ subito.', optionen: ['torno', 'resto'] },
  ] },
  { id: 'subito-presto', woerter: {
    'subito': 'heißt sofort, in diesem Moment: arrivo subito',
    'presto': 'heißt früh oder bald: mi alzo presto, a presto',
  }, aufgaben: [
    { wort: 'presto', de: 'Morgens gehe ich früh aus dem Haus.', satz: 'La mattina esco ___.', optionen: ['presto', 'subito'] },
    { wort: 'subito', de: 'Kellner! – Ich komme sofort!', satz: 'Cameriere! – Arrivo ___!', optionen: ['subito', 'presto'] },
    { wort: 'presto', de: 'Es ist sechs Uhr, es ist noch früh.', satz: 'Sono le sei, è ancora ___.', optionen: ['presto', 'subito'] },
    { wort: 'presto', de: 'Tschüss, bis bald!', satz: 'Ciao, a ___!', optionen: ['presto', 'subito'] },
  ] },
  { id: 'tempo-volta', woerter: {
    'il tempo': 'ist die Zeit, die vergeht (oder das Wetter): non ho tempo',
    'la volta': 'ist das Mal – wie oft: una volta, due volte',
  }, aufgaben: [
    { wort: 'la volta', de: 'Ich gehe zweimal in der Woche ins Fitnessstudio.', satz: 'Vado in palestra due ___ alla settimana.', optionen: ['volte', 'tempi'] },
    { wort: 'il tempo', de: 'Heute habe ich keine Zeit.', satz: 'Oggi non ho ___.', optionen: ['tempo', 'volta'] },
    { wort: 'la volta', de: 'Das ist das erste Mal, dass ich Italien besuche.', satz: 'È la prima ___ che visito l’Italia.', optionen: ['volta', 'tempo'] },
    { wort: 'il tempo', de: 'Wie viel Zeit haben wir?', satz: 'Quanto ___ abbiamo?', optionen: ['tempo', 'volta'] },
    { wort: 'la volta', de: 'Ich war einmal in Venedig.', satz: 'Sono stato a Venezia una ___.', optionen: ['volta', 'tempo'] },
  ] },
  { id: 'smettere-finire', woerter: {
    'finire': 'heißt fertig werden, zu Ende gehen: finisco il libro, il film finisce',
    'smettere': 'heißt mit etwas aufhören, das man macht: smetto di mangiare dolci',
  }, aufgaben: [
    { wort: 'finire', de: 'Der Film ist um zehn Uhr zu Ende.', satz: 'Il film ___ alle dieci.', optionen: ['finisce', 'smette'] },
    { wort: 'smettere', de: 'Mein Vater will keine Süßigkeiten mehr essen: Er will damit aufhören.', satz: 'Mio padre vuole ___ di mangiare dolci.', optionen: ['smettere', 'finire'] },
    { wort: 'finire', de: 'Ich mache das Buch heute Abend fertig.', satz: '___ il libro stasera.', optionen: ['Finisco', 'Smetto'] },
    { wort: 'finire', de: 'Die Schule endet im Juni.', satz: 'La scuola ___ a giugno.', optionen: ['finisce', 'smette'] },
  ] },
  { id: 'chiedere-rispondere', woerter: {
    'chiedere': 'heißt fragen oder um etwas bitten: chiedo il prezzo',
    'rispondere': 'heißt antworten: rispondo alla domanda',
  }, aufgaben: [
    { wort: 'chiedere', de: 'Ich frage den Verkäufer nach dem Preis.', satz: '___ il prezzo al commesso.', optionen: ['Chiedo', 'Rispondo'] },
    { wort: 'rispondere', de: 'Warum antwortest du nicht auf meine Frage?', satz: 'Perché non ___ alla mia domanda?', optionen: ['rispondi', 'chiedi'] },
    { wort: 'chiedere', de: 'Wir bitten den Kellner um die Rechnung.', satz: '___ il conto al cameriere.', optionen: ['Chiediamo', 'Rispondiamo'] },
    { wort: 'rispondere', de: 'Ich rufe Marco an, aber er antwortet nicht.', satz: 'Chiamo Marco, ma lui non ___.', optionen: ['risponde', 'chiede'] },
  ] },
  { id: 'conto-scontrino', woerter: {
    'il conto': 'bekommst du im Restaurant, bevor du bezahlst: il conto, per favore!',
    'lo scontrino': 'ist der Kassenbon – im Geschäft oder in der Bar, nach dem Bezahlen',
  }, aufgaben: [
    { wort: 'il conto', de: 'Kellner, die Rechnung, bitte!', satz: 'Cameriere, ___, per favore!', optionen: ['il conto', 'lo scontrino'] },
    { wort: 'lo scontrino', de: 'Im Supermarkt bekommst du an der Kasse den Kassenbon.', satz: 'Al supermercato, alla cassa, prendi ___.', optionen: ['lo scontrino', 'il conto'] },
    { wort: 'lo scontrino', de: 'In der Apotheke bezahle ich und nehme den Kassenbon.', satz: 'In farmacia pago e prendo ___.', optionen: ['lo scontrino', 'il conto'] },
    { wort: 'il conto', de: 'Nach dem Abendessen im Restaurant bezahlt mein Vater die Rechnung.', satz: 'Dopo la cena al ristorante mio padre paga ___.', optionen: ['il conto', 'lo scontrino'] },
  ] },
];

const Aehnliche = (() => {
  const ANZAHL = 8;          // Aufgaben pro Runde unter „Üben“
  const norm = (t) => t.replace(/’/g, "'");

  function gruppe(id) { return AEHNLICHE.find((g) => g.id === id) || null; }

  // [{ it, wann }] – eigene Erklärung, sonst die aus unterschiede.js
  function erklaerung(g) {
    return Object.entries(g.woerter).map(([it, wann]) => {
      if (wann) return { it, wann };
      const u = UNTERSCHIEDE.find((x) => Object.keys(g.woerter).every((w) => x[w]));
      return { it, wann: u ? u[it] : '' };
    });
  }

  // Ab welcher Lektion (nr) kennt man alle Wörter der Gruppe? 0 = von Anfang an
  function abNr(g) {
    const nr = (it) => {
      if (GRUNDWOERTER[it] || GRUNDWOERTER[norm(it)] || SchonBekannt.enthaelt(it) || SchonBekannt.enthaelt(norm(it))) return 0;
      const l = Lektionen.alle().find((x) => x.wortIds.includes(wortId(it)));
      return l ? l.nr : 0;
    };
    return Math.max(...Object.keys(g.woerter).map(nr));
  }

  // Gruppen, deren Wörter man bis zur aktuellen Lektion kennt (ohne offene Lektion: alle)
  function verfuegbar() {
    const akt = Lektionen.aktuelle();
    return akt ? AEHNLICHE.filter((g) => abNr(g) <= akt.nr) : [...AEHNLICHE];
  }

  function merker() {
    const f = Speicher.daten.fortschritt;
    f.aehnlich = f.aehnlich || {};
    return f.aehnlich;
  }

  function alleVon(g) {
    return g.aufgaben.map((a, nr) => ({ art: 'aehnlich', gruppe: g.id, nr }));
  }
  function frei(g) {
    return alleVon(g).filter((a) => !Wiederholung.heuteGeloest(a));
  }

  // Welche Gruppe zuerst? Erst die mit Fehlern, dann nie geübte, dann die, die am längsten her sind
  function reihenfolge() {
    const m = merker();
    const rang = (g) => (!m[g.id] ? 1 : m[g.id].falsch ? 0 : 2);
    return mischen(verfuegbar()).sort((a, b) => rang(a) - rang(b)
      || String((m[a.id] || {}).zuletzt || '').localeCompare(String((m[b.id] || {}).zuletzt || '')));
  }

  // Aufgaben: je Gruppe höchstens proGruppe, heute schon richtige nicht noch einmal
  // (ist heute wirklich alles gelöst, darf es sich wiederholen)
  function runde(anzahl = ANZAHL, proGruppe = 2) {
    const sammeln = (vorrat) => {
      const liste = [];
      for (const g of reihenfolge()) {
        if (liste.length >= anzahl) break;
        liste.push(...mischen(vorrat(g)).slice(0, Math.min(proGruppe, anzahl - liste.length)));
      }
      return liste;
    };
    const liste = sammeln(frei);
    return mischen(liste.length ? liste : sammeln(alleVon));
  }

  function aufgabe(a) {
    const g = gruppe(a.gruppe);
    return g ? g.aufgaben[a.nr] || null : null;
  }

  // Antwort merken: falsch → Gruppe kommt bald wieder, richtig → ein Fehler weniger offen
  function merken(a, gut) {
    const m = merker();
    const alt = m[a.gruppe] || { falsch: 0 };
    m[a.gruppe] = { zuletzt: Vokabeln.heute(), falsch: gut ? Math.max(0, alt.falsch - 1) : Math.min(3, alt.falsch + 1) };
    Speicher.speichern();
  }

  // Wort fürs Fehlertagebuch (nur, wenn es eine Vokabel ist)
  function sache(a) {
    const x = aufgabe(a);
    const id = x && wortId(x.wort);
    return id && Vokabeln.wort(id) ? { art: 'wort', id } : null;
  }

  return { gruppe, erklaerung, abNr, verfuegbar, runde, aufgabe, merken, sache, ANZAHL };
})();
