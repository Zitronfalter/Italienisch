// Wörter aus Silben bauen (seit 29.11.2026): Das deutsche Wort steht da, das italienische
// wird aus Silben-Kacheln gelegt – Italienisch üben, ohne schon jeden Buchstaben selbst zu tippen.
//
// Silben-Trennung (vereinfacht, reicht für Kacheln):
// - ein Mitlaut zwischen zwei Selbstlauten gehört zur nächsten Silbe:   ca-sa
// - Doppel-Mitlaut wird geteilt:                                        mam-ma, cioc-co-la-to
// - s + Mitlaut und Gruppen wie br, pl, tr, ch, gh, gn, sc bleiben vorn: pa-sta, li-bro, ba-gno
// - sonst Grenze vor dem letzten Mitlaut:                                per-so-na, lun-go
// - Selbstlaute bleiben zusammen (buon, gior, zie, ciao), außer zwei „starke“ (a, e, o)
//   wie in pa-e-se, i-de-a, mu-se-o
// - Artikel mit Apostroph ist eine eigene Kachel: l' · ac · qua

const Silben = (() => {
  const SELBSTLAUT = /[aeiouàèéìíòóùú]/;
  const GETRENNT = new Set(['ae', 'ea', 'eo', 'oe', 'oa', 'aa', 'ee', 'oo']);
  const ZEICHEN = /[?!.,;:«»"“”„()]/g;

  function klein(t) { return String(t).toLowerCase().replace(/[’`]/g, "'"); }

  // Darf diese Mitlaut-Gruppe eine Silbe beginnen?
  function anfang(g) {
    if (g.length <= 1) return true;
    if (g[0] === 's') return anfang(g.slice(1));
    if (g.length === 2) return /^[bcdfgptv][lr]$/.test(g) || ['ch', 'gh', 'gn'].includes(g);
    return false;
  }

  // Wie viele Mitlaute der Gruppe gehen zur nächsten Silbe?
  function nachVorn(g) {
    if (g.length <= 1) return g.length;
    // Doppel-Mitlaut wird geteilt (mam-ma, oc-chio, quat-tro); der Rest muss trotzdem
    // eine Silbe beginnen dürfen: pull-man, nicht pul-lman
    const hoechstens = g[0] === g[1] ? g.length - 1 : g.length;
    for (let n = Math.min(3, hoechstens); n > 1; n--) if (anfang(g.slice(g.length - n))) return n;
    return 1;
  }

  // Ein Wort (ohne Leerzeichen, ohne Apostroph) in Silben
  function wortSilben(wort) {
    // Abschnitte: Mitlaut-Gruppen und Selbstlaut-Kerne (Kerne bei „starken“ Paaren geteilt)
    const kerne = [];       // [{ vor: Mitlaute davor, kern }]
    let mitlaute = '';
    let kern = '';
    for (const c of wort) {
      if (SELBSTLAUT.test(c)) {
        if (kern && GETRENNT.has(kern.slice(-1) + c)) { kerne.push({ vor: mitlaute, kern }); mitlaute = ''; kern = ''; }
        if (!kern) { kern = c; } else { kern += c; }
      } else {
        if (kern) { kerne.push({ vor: mitlaute, kern }); mitlaute = ''; kern = ''; }
        mitlaute += c;
      }
    }
    if (kern) { kerne.push({ vor: mitlaute, kern }); mitlaute = ''; }
    if (!kerne.length) return [wort];
    const silben = [];
    let vorn = kerne[0].vor;
    kerne.forEach((x, i) => {
      if (i > 0) {
        const n = nachVorn(x.vor);
        silben[silben.length - 1] += x.vor.slice(0, x.vor.length - n);
        vorn = x.vor.slice(x.vor.length - n);
      }
      silben.push(vorn + x.kern);
    });
    silben[silben.length - 1] += mitlaute;                  // Mitlaute am Wortende
    return silben;
  }

  // Ganzer Ausdruck → Kacheln: „il cioccolato“ → il · cioc · co · la · to
  function teilen(text) {
    const teile = [];
    for (let wort of klein(text).replace(ZEICHEN, ' ').split(/\s+/).filter(Boolean)) {
      const ap = wort.indexOf("'");
      if (ap >= 0 && ap < wort.length - 1) {
        teile.push(wort.slice(0, ap + 1));
        wort = wort.slice(ap + 1);
      }
      teile.push(...(wort.includes("'") ? [wort] : wortSilben(wort)));
    }
    return teile;
  }

  // Passt das Wort für diese Übung? Nicht bei Schrägstrichen oder Klammern („il/la …“),
  // Abkürzungen (q.b., ZTL) und englischen Wörtern mit w, k, y, j (password, hobby):
  // deren Silben folgen nicht den italienischen Regeln.
  function geeignet(w) {
    if (!w || !w.it || /[/()….\-]/.test(w.it) || /[wkyj]/i.test(w.it) || /[A-Z]{2}/.test(w.it)) return false;
    const t = teilen(w.it);
    return t.length >= 2 && t.every((x) => x.endsWith("'") || SELBSTLAUT.test(x));
  }

  function sauber(t) { return klein(t).replace(ZEICHEN, '').replace(/\s+/g, ''); }

  function pruefe(gelegt, w) {
    return gelegt.length > 0 && sauber(gelegt.join('')) === sauber(w.it);
  }


  // Kacheln: alle Silben des Worts + 2 falsche (3 bei kurzen Wörtern) aus anderen Wörtern,
  // am liebsten aus demselben Thema. Artikel werden nie als falsche Silbe genommen.
  const ARTIKEL = new Set(['il', 'lo', 'la', 'i', 'gli', 'le', "l'", 'un', 'uno', 'una', "un'"]);
  function kacheln(w) {
    const ziel = teilen(w.it);
    const anzahl = ziel.length <= 2 ? 3 : 2;
    const nicht = new Set(ziel);
    const falsche = [];
    const vorrat = typeof WORTSCHATZ !== 'undefined' ? WORTSCHATZ : [];
    const gleich = vorrat.filter((x) => x.it !== w.it && w.thema && x.thema === w.thema);
    const andere = vorrat.filter((x) => x.it !== w.it);
    for (const x of [...mischen(gleich), ...mischen(andere)]) {
      if (falsche.length >= anzahl) break;
      if (!geeignet(x)) continue;
      const s = mischen(teilen(x.it).filter((t) => !ARTIKEL.has(t) && !nicht.has(t)))[0];
      if (!s) continue;
      nicht.add(s);
      falsche.push(s);
    }
    return { ziel, kacheln: mischen([...ziel, ...falsche]) };
  }

  return { teilen, geeignet, pruefe, kacheln };
})();
