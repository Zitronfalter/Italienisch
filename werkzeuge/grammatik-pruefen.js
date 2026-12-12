// Prüft die festen Übungen der Grammatik-Kapitel (KAPITEL in grammatik.js):
// Kennt man jedes Wort schon, wenn das Kapitel im Lernweg drankommt?
//
// Aufruf:  node werkzeuge/grammatik-pruefen.js [kapitel-id …] [--ab N]
//   ohne Kapitel: alle Kapitel, die zu einer Lektion gehören
//   --ab N: nur Übungen ab Nummer N (0 = erste) – z. B. nur neu angehängte
// Ergebnis: Liste von Fehlern; Rückgabewert 1, wenn es Fehler gibt.
//
// Ein Wort ist bekannt, wenn es ein Grundwort ist, aus dieser oder einer früheren Lektion stammt
// (die erste Lektion, in der das Kapitel vorkommt), in schon-bekannt.js steht, eine Form davon ist
// (Woerterbuch.kandidaten) oder ein Eigenname ist (Großbuchstabe, nicht am Satzanfang).
// Außerdem: jede Übung braucht Deutsch; Lücke mit ___ und Lösung; Kacheln-Extras nicht in der Lösung.

const { lektionVonTabelle, klein } = require('./lektionen-pruefen');
const { ladeBekannt } = require('./saetze-pruefen');

// Namen, die auch am Satzanfang als Name gelten
const NAMEN = new Set(['marco', 'anna', 'paolo', 'giulia', 'sara', 'luca', 'chiara', 'davide', 'elena', 'francesca',
  'giorgio', 'laura', 'matteo', 'maria', 'roma', 'milano', 'napoli', 'firenze', 'venezia', 'italia', 'germania', 'dante', 'sofia']);

function ersteLektion(k, kid) {
  return [...k.LEKTIONEN].sort((a, b) => a.nr - b.nr)
    .find((l) => (l.kapitel || []).includes(kid) || (l.uebenKapitel || []).includes(kid));
}

// Italienischer Satz einer Übung (Lücke gefüllt, Hinweis in Klammern weg)
function satzVon(u) {
  if (u.art === 'luecke') return u.satz.replace(/\s*\([^)]*\)\s*$/, '').replace('___', u.loesung);
  return u.it || '';
}

function pruefeGrammatik(k, { kapitel = null, ab = 0, bekannt = new Set() } = {}) {
  const fehler = [];
  const lektionVon = lektionVonTabelle(k);
  const ids = kapitel || k.KAPITEL.map((x) => x.id).filter((id) => ersteLektion(k, id));
  for (const kid of ids) {
    const kap = k.Grammatik.kapitel(kid);
    if (!kap) { fehler.push(`${kid}: Kapitel gibt es nicht`); continue; }
    const l = ersteLektion(k, kid);
    const bis = l ? l.nr : Infinity;
    // Wörter, die das Kapitel selbst zeigt (Regel, Tabelle), lernt man hier
    const imKapitel = new Set();
    const zeigt = [...(kap.regel || []), kap.kurz || '', ...((kap.tabelle && kap.tabelle.zeilen) || []).flat(),
      ...((kap.tabelle && kap.tabelle.kopf) || [])];
    for (const t of zeigt) for (const st of k.Lesen.stuecke(t)) if (st.wort) imKapitel.add(klein(st.text));
    // Formen der schon gelernten Verben (Konjugation, alle Zeiten): ti svegli, vengo …
    // (Verben aus den Lektionen bis hier, aus schon-bekannt.js und den Grundwörtern)
    const verben = [...[...lektionVon].filter(([, nr]) => nr <= bis).map(([f]) => f), ...bekannt,
      ...Object.keys(k.GRUNDWOERTER)];
    for (const f of new Set(verben)) {
      if (!/(are|ere|ire|rsi)$/.test(f)) continue;
      const v = k.Konjugation.verb(f);
      if (!v || !v.zeiten) continue;
      for (const x of [v.gerundio, v.partizip]) if (x) imKapitel.add(x);
      for (const z of v.zeiten) for (const [, form] of z.zeilen || []) {
        for (const st of k.Lesen.stuecke(form.replace(/\/[ae]\b/g, ''))) if (st.wort) imKapitel.add(klein(st.text));
      }
    }
    const grund = (f) => Boolean(k.GRUNDWOERTER[f]) || bekannt.has(f) || imKapitel.has(f)
      || (lektionVon.has(f) && lektionVon.get(f) <= bis);
    // angehängte Pronomen: chiamarmi → chiamar(e), mandamelo → manda, dimmi → di
    const ANGEHAENGT = /(mi|ti|ci|vi|si|lo|la|li|le|ne|gli|me|te|ce|ve|se)$/;
    const ok = (f) => {
      if (grund(f)) return true;
      let r = f;
      for (let i = 0; i < 2 && ANGEHAENGT.test(r) && r.length > 4; i++) {
        r = r.replace(ANGEHAENGT, '');
        if (grund(r) || grund(r + 'e') || grund(r.replace(/(.)\1$/, '$1'))) return true;
      }
      return false;
    };
    const saetze = new Set();
    kap.uebungen.forEach((u, nr) => {
      if (nr < ab) return;
      const wo = `${kid} #${nr}`;
      if (!['luecke', 'kacheln'].includes(u.art)) fehler.push(`${wo}: Art „${u.art}“ – feste Übungen nur luecke/kacheln`);
      if (!u.de) fehler.push(`${wo}: kein Deutsch`);
      if (u.art === 'luecke' && (!u.satz.includes('___') || !u.loesung)) fehler.push(`${wo}: Lücke ohne ___ oder Lösung`);
      if (u.art === 'kacheln') {
        const teile = new Set(k.Lesen.stuecke(u.it).filter((s) => s.wort).map((s) => klein(s.text)));
        for (const x of u.extra || []) if (teile.has(klein(x))) fehler.push(`${wo}: Extra „${x}“ steht auch in der Lösung`);
      }
      const satz = satzVon(u);
      if (saetze.has(satz)) fehler.push(`${wo}: Satz „${satz}“ gibt es im Kapitel schon`);
      saetze.add(satz);
      let anfang = true;
      const texte = [...k.Lesen.stuecke(satz).map((s) => ({ ...s, anfang: false }))];
      for (const x of u.extra || []) texte.push({ wort: true, text: x, extra: true });
      for (const s of texte) {
        if (!s.wort) { if (/[.!?:–«»"]/.test(s.text)) anfang = true; continue; }
        const f = klein(s.text);
        const amAnfang = anfang && !s.extra;
        anfang = false;
        if (ok(f)) continue;
        // Extra-Kachel: absichtlich falsche Formen (cercarò) sind erlaubt – nur echte spätere Lektionswörter nicht
        if (s.extra && !(lektionVon.has(f) && lektionVon.get(f) > bis)) continue;
        if (!s.extra && /^\p{Lu}/u.test(s.text) && (!amAnfang || NAMEN.has(f))) continue;   // Name
        if (k.Woerterbuch.kandidaten(f).find(ok)) continue;
        const spaeter = lektionVon.has(f) ? ` (kommt erst in Lektion nr ${lektionVon.get(f)}, Kapitel ab ${bis})` : '';
        fehler.push(`${wo}: „${f}“ ist noch unbekannt${spaeter} – „${satz}“${s.extra ? ' (Extra-Kachel)' : ''}`);
      }
    });
  }
  return fehler;
}

module.exports = { pruefeGrammatik };

if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--ab');
  const ab = i >= 0 ? Number(args[i + 1]) : 0;
  const kapitel = args.filter((a, j) => a !== '--ab' && j !== i + 1);
  const { laden } = require('./test/laden');
  const k = laden();
  const fehler = pruefeGrammatik(k, { kapitel: kapitel.length ? kapitel : null, ab, bekannt: ladeBekannt(k) });
  for (const f of fehler) console.log('FEHLER:  ' + f);
  console.log(`\n${fehler.length} Fehler`);
  process.exitCode = fehler.length ? 1 : 0;
}
