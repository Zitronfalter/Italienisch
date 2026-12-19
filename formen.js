// Formen zuordnen: reine Grammatik-Paare (links z. B. „a + il“, rechts „al“).
// Die Paare werden für jedes Kapitel selbst erzeugt; die Übung zählt nicht als gelöste Kapitel-Übung.
// Neue Kapitel: einen Eintrag in ERZEUGER (Liste aller möglichen Paare { links, rechts }).
// Verbformen kommen aus konjugation.js (nur Verben, die dort „sicher“ sind).

const Formen = (() => {
  const RUNDEN = 3;   // Tafeln pro Übung
  const PAARE = 5;    // Paare pro Tafel

  // ---------- Präposition + Artikel ----------
  // Stamm der Präposition + Ende des Artikels (de+l = del, ne+lla = nella)
  const PRAEP_STAMM = { a: 'a', da: 'da', di: 'de', in: 'ne', su: 'su' };
  const ARTIKEL_ENDE = { il: 'l', lo: 'llo', la: 'lla', "l'": "ll'", i: 'i', gli: 'gli', le: 'lle' };

  function praepArtikel(praep, artikel) {
    return PRAEP_STAMM[praep] + ARTIKEL_ENDE[artikel];
  }

  // ---------- Verbformen ----------
  const ARE = (v) => v.endsWith('are');
  const ERE_IRE = (v) => v.endsWith('ere') || v.endsWith('ire');
  const UNREGELMAESSIG = ['essere', 'avere', 'fare', 'volere', 'potere', 'dovere', 'sapere', 'dire', 'dare', 'stare', 'andare', 'venire', 'uscire', 'bere'];
  const REFLEXIV = ['alzarsi', 'lavarsi', 'chiamarsi', 'svegliarsi', 'vestirsi', 'divertirsi', 'sedersi', 'fermarsi', 'riposarsi', 'prepararsi'];

  // Verben, die die App kennt (Listen in erzeuger.js), ohne Unregelmäßige
  function regelmaessig(filter) {
    return Erzeuger.VERBEN.filter((v) => !UNREGELMAESSIG.includes(v) && filter(v));
  }

  // Deutsche Hilfe unter dem linken Kärtchen (seit 12.12.2026, Zitronfalters Wunsch): deutschWort() aus helfer.js
  const deutsch = deutschWort;

  // Paare „Person + Verb“ → Form, z. B. „noi + dormire“ → „dormiamo“
  // zeit: id aus Konjugation (presente, passato, …); hilfsverb: nur Verben mit diesem Hilfsverb
  function verbPaare(verben, zeit, hilfsverb) {
    const liste = [];
    for (const inf of verben) {
      const v = Konjugation.verb(inf);
      if (!v || !v.sicher || (hilfsverb && v.hilfsverb !== hilfsverb)) continue;
      const z = v.zeiten.find((x) => x.id === zeit);
      if (!z) continue;
      for (const [person, form] of z.zeilen) {
        if (!form) continue;
        liste.push({ links: `${person.replace(' / ', '/')} + ${inf}`, rechts: form, gruppe: inf, hilfe: deutsch(inf), wort: inf });
      }
    }
    return liste;
  }

  // ---------- Feste kleine Listen ----------
  const PERSONEN_POSS = {
    io: ['mio', 'mia', 'miei', 'mie'], tu: ['tuo', 'tua', 'tuoi', 'tue'], 'lui/lei': ['suo', 'sua', 'suoi', 'sue'],
    noi: ['nostro', 'nostra', 'nostri', 'nostre'], voi: ['vostro', 'vostra', 'vostri', 'vostre'], loro: ['loro', 'loro', 'loro', 'loro'],
  };
  const POSS_NOMEN = [['il', 'libro', 0], ['la', 'casa', 1], ['i', 'libri', 2], ['le', 'scarpe', 3], ['il', 'telefono', 0], ['la', 'borsa', 1]];

  // die Pronomen aus Regel und Tabelle des Kapitels piacere (ci/vi seit 12.12.2026 auch dort)
  const WEM = { 'a me': 'mi', 'a te': 'ti', 'a lui': 'gli', 'a lei': 'le', 'a noi': 'ci', 'a voi': 'vi' };
  const WEM_DE = { 'a me': 'mir', 'a te': 'dir', 'a lui': 'ihm', 'a lei': 'ihr', 'a noi': 'uns', 'a voi': 'euch' };
  // nur Wörter, die man bei piacere (Lektion 4) schon kennt
  const PIACERE_DING = [['il caffè', 'piace'], ['la pizza', 'piace'], ['il vino', 'piace'], ['i pantaloni', 'piacciono'], ['le fragole', 'piacciono'], ['gli occhiali', 'piacciono']];

  const DIREKT_OBJEKT = [['il pane', 'lo'], ['il vino', 'lo'], ['la pizza', 'la'], ['la torta', 'la'], ['i biscotti', 'li'], ['i pomodori', 'li'], ['le mele', 'le'], ['le patate', 'le'], ['un po’ di pane', 'ne'], ['tre mele', 'ne']];
  const DIREKT_VERB = ['compro', 'prendo', 'mangio', 'cerco', 'vedo', 'porto'];

  const INDIREKT_EMPF = [['a Marco', 'gli'], ['a Maria', 'le'], ['a me', 'mi'], ['a te', 'ti'], ['a voi', 'vi'], ['a noi', 'ci'], ['ai ragazzi', 'gli']];
  const INDIREKT_VERB = ['telefono', 'scrivo', 'porto un caffè', 'parlo', 'regalo un libro', 'do la chiave'];

  const SI_VERB = ['tagliare', 'mescolare', 'mettere', 'cuocere', 'aggiungere', 'servire', 'preparare', 'lavare'];
  const SI_DING = [['la pasta', 2], ['il sale', 2], ['l’acqua', 2], ['le patate', 5], ['i pomodori', 5], ['le uova', 5]];

  // indirektes + direktes Pronomen → zusammen (mi + lo = me lo, gli + la = gliela)
  const KOMB_WEM = { mi: 'me ', ti: 'te ', gli: 'glie', le: 'glie', ci: 'ce ', vi: 've ' };
  const KOMB_WAS = ['lo', 'la', 'li', 'le', 'ne'];

  const IMP_VERB = ['mangiare', 'comprare', 'chiamare', 'aspettare', 'prendere', 'mettere', 'aprire', 'leggere', 'scrivere', 'finire'];
  const IMP_PRON = ['lo', 'la', 'li', 'le', 'mi', 'ci'];

  function lui(inf, spalte) {
    return Konjugation.verb(inf).zeiten.find((z) => z.id === 'presente').zeilen[spalte][1];
  }

  const ERZEUGER = {
    praepositionen: () => Object.keys(PRAEP_STAMM).flatMap((p) =>
      Object.keys(ARTIKEL_ENDE).map((a) => ({ links: `${p} + ${a}`, rechts: praepArtikel(p, a) }))),

    // Nomen aus dem Grundwortschatz → bestimmter Artikel
    artikel: () => WORTSCHATZ
      .filter((w) => w.stufe === 'A1' && /^(il|lo|la|i|gli|le) [a-zà-ù]+$|^l'[a-zà-ù]+$/.test(w.it))
      .map((w) => {
        const m = w.it.match(/^(l')(.+)$/) || w.it.match(/^(\S+) (.+)$/);
        return { links: `___ ${m[2]}`, rechts: m[1], wort: w.it };
      }),

    // essere + unbestimmter Artikel
    'essere-un': () => [
      ...verbPaare(['essere'], 'presente'),
      ...WORTSCHATZ.filter((w) => w.stufe === 'A1' && /^(il|lo|la) [a-zà-ù]+$/.test(w.it)).map((w) => {
        const [art, nomen] = w.it.split(' ');
        return { links: `___ ${nomen}`, rechts: { il: 'un', lo: 'uno', la: 'una' }[art], wort: w.it };
      }),
    ],

    possessiv: () => Object.entries(PERSONEN_POSS).flatMap(([person, formen]) =>
      POSS_NOMEN.map(([art, nomen, i]) => ({ links: `${person} + ${art} ${nomen}`, rechts: `${art} ${formen[i]}` }))),

    piacere: () => Object.entries(WEM).flatMap(([wem, kurz]) =>
      PIACERE_DING.map(([ding, form]) => ({ links: `${wem} + ${ding}`, rechts: `${kurz} ${form}`, hilfe: `${WEM_DE[wem]} + ${deutsch(ding)}` }))),

    'pronomi-diretti': () => DIREKT_VERB.flatMap((verb) =>
      DIREKT_OBJEKT.map(([ding, pron]) => ({ links: `${verb} + ${ding}`, rechts: pron }))),

    'pronomi-indiretti': () => INDIREKT_VERB.flatMap((verb) =>
      INDIREKT_EMPF.map(([wem, pron]) => ({ links: `${verb} + ${wem}`, rechts: pron }))),

    'si-impersonale': () => SI_VERB.flatMap((verb) =>
      SI_DING.map(([ding, spalte]) => ({ links: `${verb} + ${ding}`, rechts: `si ${lui(verb, spalte)}`, gruppe: verb, hilfe: deutsch(verb), wort: verb }))),

    'pronomi-combinati': () => Object.entries(KOMB_WEM).flatMap(([wem, vorn]) =>
      KOMB_WAS.map((was) => ({ links: `${wem} + ${was}`, rechts: vorn + was }))),

    'imperativo-pronomi': () => IMP_VERB.flatMap((inf) => {
      const tu = Konjugation.verb(inf).zeiten.find((z) => z.id === 'imperativo').zeilen[0][1];
      return IMP_PRON.map((pron) => ({ links: `${tu}! + ${pron}`, rechts: tu + pron + '!', gruppe: inf, hilfe: deutsch(inf), wort: inf }));
    }),

    gerundio: () => Erzeuger.VERBEN.map((inf) => Konjugation.verb(inf))
      .filter((v) => v && v.sicher && v.gerundio)
      .map((v) => ({ links: v.inf, rechts: v.gerundio, hilfe: deutsch(v.inf), wort: v.inf })),

    'verben-are': () => verbPaare(regelmaessig(ARE), 'presente'),
    'verben-ere-ire': () => verbPaare(regelmaessig(ERE_IRE), 'presente'),
    'essere-avere': () => verbPaare(['essere', 'avere'], 'presente'),
    modalverben: () => verbPaare(['volere', 'potere', 'dovere'], 'presente'),
    reflexiv: () => verbPaare(REFLEXIV, 'presente'),
    'passato-avere': () => verbPaare(Erzeuger.VERBEN, 'passato', 'avere'),
    'passato-essere': () => verbPaare(Erzeuger.VERBEN, 'passato', 'essere'),
    imperativ: () => verbPaare(Erzeuger.VERBEN, 'imperativo'),
    imperfetto: () => verbPaare(Erzeuger.VERBEN, 'imperfetto'),
    futuro: () => verbPaare(Erzeuger.VERBEN, 'futuro'),
    condizionale: () => verbPaare(Erzeuger.VERBEN, 'condizionale'),
    trapassato: () => verbPaare(Erzeuger.VERBEN, 'trapassato'),
    congiuntivo: () => verbPaare(Erzeuger.VERBEN, 'congiuntivo'),
    'congiuntivo-passato': () => verbPaare(Erzeuger.VERBEN, 'cong-passato'),
    'congiuntivo-imperfetto': () => verbPaare(Erzeuger.VERBEN, 'cong-imperfetto'),
    'condizionale-passato': () => verbPaare(Erzeuger.VERBEN, 'cond-passato'),
    'periodo-irreale': () => verbPaare(Erzeuger.VERBEN, 'cong-trapassato'),
    'passato-remoto': () => verbPaare(Erzeuger.VERBEN, 'remoto'),
  };

  const vorrat = {};   // erzeugte Listen merken (Konjugation ist nicht ganz billig)
  function alle(kapitelId) {
    if (!vorrat[kapitelId]) vorrat[kapitelId] = ERZEUGER[kapitelId]();
    return vorrat[kapitelId];
  }

  function kapitel() {
    return Object.keys(ERZEUGER).filter((id) => Grammatik.kapitel(id));
  }

  function hat(kapitelId) {
    return kapitel().includes(kapitelId);
  }

  // Paare mit „gruppe“ (z. B. dasselbe Verb): nur so wenige Gruppen pro Tafel, wie für n
  // verschiedene Formen nötig sind – sonst erkennt man das Paar schon am Verb statt an der Form.
  function auswahl(liste, n) {
    if (!liste.some((p) => p.gruppe)) return liste;
    const gruppen = mischen([...new Set(liste.map((p) => p.gruppe))]);
    const genommen = new Set();
    const rechts = new Set();
    for (const g of gruppen) {
      genommen.add(g);
      liste.filter((p) => p.gruppe === g).forEach((p) => rechts.add(p.rechts));
      if (rechts.size >= n + 1) break;   // eine Form Spielraum, damit nicht immer dieselben kommen
    }
    return liste.filter((p) => genommen.has(p.gruppe));
  }

  // Nur Wörter, die man schon kennt (Paar-Feld „wort“, seit 12.12.2026 – vorher kamen alle Wörter
  // der Listen): Karte fertig kennengelernt, Grundwort, schon bekannt (Duolingo) oder das Wort kommt
  // in einer Lektion bis zur aktuellen dran. Ohne aktuelle Lektion: alles. Ohne „wort“: immer.
  // Reicht das nicht für eine Tafel (n + 1 verschiedene Formen rechts), kommen nur so viele Wörter
  // aus den nächsten Lektionen dazu wie nötig.
  function bekannte(liste, n) {
    const akt = Lektionen.aktuelle();
    if (!akt) return liste;
    const nr = new Map();
    for (const l of Lektionen.alle()) for (const id of l.wortIds) if (!nr.has(id)) nr.set(id, l.nr);
    const karten = Speicher.daten.karten;
    const kennt = (it) => {
      const id = wortId(it);
      const k = karten[id];
      return (nr.has(id) && nr.get(id) <= akt.nr) || Boolean(GRUNDWOERTER[it]) || SchonBekannt.enthaelt(it)
        || Boolean(k && !(typeof k.kennen === 'number' && k.kennen < Vokabeln.KENNEN_FERTIG));
    };
    const da = liste.filter((p) => !p.wort || kennt(p.wort));
    const formen = new Set(da.map((p) => p.rechts));
    if (formen.size > n) return da;
    const spaeter = (p) => nr.get(wortId(p.wort)) || Infinity;
    const rest = liste.filter((p) => !da.includes(p)).sort((x, y) => spaeter(x) - spaeter(y));
    for (const p of rest) {
      if (formen.size > n) break;
      if (formen.has(p.rechts)) continue;
      da.push(p);
      formen.add(p.rechts);
    }
    return da;
  }

  // n Paare, links und rechts jeweils ohne Doppelte; [{ id, links, rechts, hilfe? }]
  function paare(kapitelId, n = PAARE) {
    const liste = [];
    const links = new Set();
    const rechts = new Set();
    for (const p of mischen(auswahl(bekannte(alle(kapitelId), n), n))) {
      if (links.has(p.links) || rechts.has(p.rechts)) continue;
      links.add(p.links);
      rechts.add(p.rechts);
      liste.push({ id: String(liste.length), links: p.links, rechts: p.rechts, ...(p.hilfe ? { hilfe: p.hilfe } : {}) });
      if (liste.length === n) break;
    }
    return liste;
  }

  // Kapitel mit Paaren bis zur aktuellen Lektion – ohne Lektion (oder wenn noch keins dran war) alle
  function verfuegbar() {
    const ids = kapitel();
    const akt = Lektionen.aktuelle();
    if (!akt) return ids;
    const bis = new Set(Lektionen.alle().filter((l) => l.nr <= akt.nr).flatMap((l) => l.kapitel || []));
    const dran = ids.filter((id) => bis.has(id));
    return dran.length ? dran : ids;
  }

  // Eine Übung: RUNDEN Tafeln, aus einem Kapitel oder gemischt aus den verfügbaren
  function runde(kapitelId) {
    const auswahl = kapitelId ? (hat(kapitelId) ? [kapitelId] : []) : verfuegbar();
    if (!auswahl.length) return [];
    return Array.from({ length: RUNDEN }, () => {
      const k = auswahl[Math.floor(Math.random() * auswahl.length)];
      return { kapitel: k, paare: paare(k) };
    });
  }

  return { kapitel, hat, paare, alle, verfuegbar, runde, praepArtikel, RUNDEN, PAARE };
})();
