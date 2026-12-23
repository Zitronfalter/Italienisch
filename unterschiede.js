// Wörter, die man leicht verwechselt (seit 06.12.2026).
// Je Gruppe: italienisches Wort (genau wie in wortschatz.js) → kurz, wann man es nimmt.
// Tippt man beim Italienisch-Schreiben ein anderes Wort derselben Gruppe, ist das nicht falsch:
// „Gute Idee!“ mit beiden Erklärungen, dann noch einmal versuchen (vokabeln.js, pruefeUebersetzung).
// Test: werkzeuge/test/unterschiede.test.js (jedes Wort muss im Wortschatz stehen).

const UNTERSCHIEDE = [
  {
    'come stai?': 'fragst du eine Person, die du duzt: „Wie geht es dir?“',
    'come sta?': 'ist höflich, für jemanden, den du siezt: „Wie geht es Ihnen?“',
    'come va?': 'ist allgemeiner und lockerer: „Wie geht’s?“ – auch „Wie läuft’s?“ (Come va il lavoro?)',
  },
  {
    'scusa': 'sagst du zu jemandem, den du duzt',
    'scusi': 'sagst du zu jemandem, den du siezt',
  },
  {
    'buongiorno': 'sagt man morgens und tagsüber',
    'buonasera': 'sagt man ab dem späten Nachmittag zur Begrüßung',
    'buonanotte': 'sagt man nur zum Schlafengehen oder ganz spät zum Abschied',
  },
  {
    'prego': 'ist „bitte“ als Antwort auf „danke“ (oder: „Bitte schön, kommen Sie herein“)',
    'per favore': 'ist „bitte“, wenn du um etwas bittest',
  },
  {
    'bene': 'beschreibt, wie etwas ist oder läuft: sto bene, parli bene',
    'buono': 'beschreibt ein Ding oder eine Person: un buon caffè, la pizza è buona',
  },
  {
    'sapere': 'heißt wissen oder etwas gelernt haben: so nuotare = ich kann schwimmen',
    'conoscere': 'heißt kennen – eine Person, eine Stadt, ein Lied',
  },
  {
    'essere': 'sagt, wer oder was etwas ist: sono stanca, è italiano',
    'stare': 'sagt, wie es jemandem geht oder wo er bleibt: sto bene, sto a casa',
  },
  {
    'vedere': 'heißt sehen – es passiert einfach',
    'guardare': 'heißt bewusst hinschauen, anschauen: guardo un film',
  },
  {
    'sentire': 'heißt hören – es kommt einfach an dein Ohr (auch: fühlen)',
    'ascoltare': 'heißt bewusst zuhören: ascolto la musica',
  },
  {
    'giocare': 'heißt spielen wie ein Spiel oder Sport: gioco a calcio',
    'suonare': 'heißt ein Instrument spielen: suono la chitarra',
  },
  {
    'portare': 'heißt bringen oder tragen – du nimmst etwas mit zu jemandem',
    'prendere': 'heißt nehmen – auch Essen bestellen oder den Bus nehmen',
  },
  {
    'parlare': 'heißt sprechen, reden: parlo italiano',
    'dire': 'heißt sagen – etwas Bestimmtes: dico la verità',
  },
  {
    'poi': 'heißt dann, danach – in einer Reihenfolge',
    'dopo': 'heißt nach oder später: dopo cena, a dopo',
    'allora': 'heißt also oder dann – oft als Füllwort am Satzanfang',
  },
  {
    'il cioccolato': 'ist die Schokolade zum Essen – auch als Geschmack: gelato al cioccolato',
    'la cioccolata': 'ist die heiße Schokolade zum Trinken: una cioccolata calda',
  },
];

const Unterschiede = (() => {
  // Gruppe, in der beide Wörter stehen → [{ it, wann }, { it, wann }] (zuerst a, dann b), sonst null
  function fuer(a, b) {
    if (!a || !b || a === b) return null;
    const g = UNTERSCHIEDE.find((x) => x[a] && x[b]);
    return g ? [{ it: a, wann: g[a] }, { it: b, wann: g[b] }] : null;
  }
  return { fuer };
})();
