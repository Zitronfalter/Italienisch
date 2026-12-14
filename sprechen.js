// Sprechen (unter „Üben“, nie in den Lektionen): Sätze nachsprechen oder einen deutschen Satz
// auf Italienisch sagen. Safari schreibt mit (Spracherkennung, it-IT) – oder man diktiert über
// das Mikrofon der Tastatur. Ohne Wertung: ändert nichts am Karteikasten.
//
// Sätze aus Hören & Üben (Uebungen.frischeSaetze: nur Bekanntes bis zur aktuellen Lektion).

const Sprechen = (() => {
  const RUNDE = 6;

  // Eine Runde: abwechselnd nachsprechen und übersetzen (übersetzen nur mit deutschem Satz, kurz)
  function runde(optionen = {}) {
    const anzahl = optionen.anzahl || RUNDE;
    const woerter = (s) => s.split(/\s+/).filter(Boolean).length;
    const pool = mischen(Uebungen.frischeSaetze().filter((s) => woerter(s.it) <= 10));
    const uebersetzbar = pool.filter((s) => s.de && woerter(s.it) <= 8);
    const genommen = new Set();
    const nimm = (liste) => {
      const s = liste.find((x) => !genommen.has(x.it));
      if (s) genommen.add(s.it);
      return s;
    };
    const aufgaben = [];
    for (let i = 0; aufgaben.length < anzahl && i < anzahl * 2; i++) {
      const art = i % 2 === 0 ? 'nach' : 'uebersetzen';
      const satz = nimm(art === 'nach' ? pool : uebersetzbar) || nimm(pool);
      if (!satz) break;
      aufgaben.push({ art: satz.de || art === 'nach' ? art : 'nach', satz });
    }
    return aufgaben;
  }

  // ---------- Zahlen: die Erkennung schreibt oft „alle 7“ statt „alle sette“ ----------

  const EINER = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove',
    'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove'];
  const ZEHNER = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];

  function zahlWort(n) {
    if (n < 20) return EINER[n];
    if (n === 100) return 'cento';
    if (n > 100) return String(n);
    const z = ZEHNER[Math.floor(n / 10)];
    const e = n % 10;
    if (!e) return z;
    const vorn = e === 1 || e === 8 ? z.slice(0, -1) : z;   // ventuno, ventotto
    return vorn + (e === 3 ? 'tré' : EINER[e]);
  }

  // ---------- Vergleichen ----------

  // Was die Erkennung nicht hören kann, zählt nicht: Akzente (è/e), stummes h (ho/o, ha/a, hanno/anno),
  // Groß-/Kleinschreibung, Satzzeichen. Zahlen als Ziffern werden zu Wörtern.
  function hoerbar(text) {
    return text
      .replace(/\d+/g, (z) => zahlWort(Number(z)))
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[’`´]/g, "'")
      .split(/\s+/)
      .map((w) => w.replace(/^h(?=[aeiou])/, ''))
      .join(' ');
  }

  const wortKern = (w) => hoerbar(w).replace(/[^\p{L}]/gu, '');

  // Gleiches Wort? Genau gleich oder nur ein „Fehlerchen“ (Erkennung hat sich verhört)
  function gleich(a, b) {
    if (a === b) return true;
    const s = Tippfehler.pruefeWort(a, b).stufe;
    return s === 'richtig' || s === 'tippfehler';
  }

  // Welche Wörter des Satzes wurden erkannt? Abgleich der Reihenfolge nach (längste gemeinsame Folge),
  // damit ein fehlendes Wort nicht alle danach falsch macht.
  // Ergebnis: { stufe: richtig|fast|falsch, falscheStellen: [Nummern in satz.split(' ')] }
  function vergleiche(gesagt, satz) {
    const s = satz.split(' ').map(wortKern);
    const g = hoerbar(gesagt).split(/\s+/).map(wortKern).filter(Boolean);
    if (!g.length) return { stufe: 'falsch', falscheStellen: s.map((w, i) => i).filter((i) => s[i]) };
    const n = s.length, m = g.length;
    const t = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        t[i][j] = s[i] && gleich(g[j], s[i]) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
      }
    }
    const gefunden = new Set();
    for (let i = 0, j = 0; i < n && j < m;) {
      if (s[i] && gleich(g[j], s[i]) && t[i][j] === t[i + 1][j + 1] + 1) { gefunden.add(i); i++; j++; }
      else if (t[i + 1][j] >= t[i][j + 1]) i++;
      else j++;
    }
    const falsch = s.map((w, i) => i).filter((i) => s[i] && !gefunden.has(i));
    const zuviel = m - gefunden.size;
    const stufe = !falsch.length && !zuviel ? 'richtig'
      : falsch.length + zuviel <= 1 && n >= 4 ? 'fast' : 'falsch';
    return { stufe, falscheStellen: falsch };
  }

  // Kann das Gerät mitschreiben? (Safari: webkitSpeechRecognition)
  function erkennungDa() {
    return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  return { runde, zahlWort, hoerbar, vergleiche, erkennungDa };
})();
