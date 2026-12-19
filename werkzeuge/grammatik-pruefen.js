// Prüft die festen Übungen der Grammatik-Kapitel (KAPITEL in grammatik.js):
// Kennt man jedes Wort schon, wenn das Kapitel im Lernweg drankommt?
//
// Aufruf:  node werkzeuge/grammatik-pruefen.js [kapitel-id …] [--ab N] [--erzeugt]
//   ohne Kapitel: alle Kapitel, die zu einer Lektion gehören
//   --ab N: nur Übungen ab Nummer N (0 = erste) – z. B. nur neu angehängte
//   --erzeugt: statt der festen Übungen die selbst erzeugten prüfen (Formen zuordnen und
//              erzeuger.js) – für jemanden, der gerade bei der ersten Lektion des Kapitels ist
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

// Was kennt man, wenn das Kapitel kid zum ersten Mal drankommt? → { ok(wort), bis, lektionVon }
function wasBekannt(k, kid, bekannt) {
  const kap = k.Grammatik.kapitel(kid);
  const lektionVon = lektionVonTabelle(k);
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
  return { ok, bis, lektionVon, lektion: l };
}

// Unbekannte Wörter in einem Text; extra = Extra-Kachel (absichtlich falsche Formen erlaubt)
function unbekannte(k, text, { ok, bis, lektionVon }, extra = []) {
  const raus = [];
  let anfang = true;
  const texte = [...k.Lesen.stuecke(text).map((s) => ({ ...s, anfang: false }))];
  for (const x of extra) texte.push({ wort: true, text: x, extra: true });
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
    raus.push({ wort: f, text: `„${f}“ ist noch unbekannt${spaeter}${s.extra ? ' (Extra-Kachel)' : ''}` });
  }
  return raus;
}

function pruefeGrammatik(k, { kapitel = null, ab = 0, bekannt = new Set() } = {}) {
  const fehler = [];
  const ids = kapitel || k.KAPITEL.map((x) => x.id).filter((id) => ersteLektion(k, id));
  for (const kid of ids) {
    const kap = k.Grammatik.kapitel(kid);
    if (!kap) { fehler.push(`${kid}: Kapitel gibt es nicht`); continue; }
    const wissen = wasBekannt(k, kid, bekannt);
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
      for (const x of unbekannte(k, satz, wissen, u.extra || [])) fehler.push(`${wo}: ${x.text} – „${satz}“`);
    });
  }
  return fehler;
}

// Selbst erzeugte Aufgaben (Formen zuordnen, erzeuger.js) für jemanden, der gerade bei der ersten
// Lektion des Kapitels ist und alle Wörter bis dahin gelernt hat. Pro Kapitel und Wort eine Meldung.
function pruefeErzeugt(k, { kapitel = null, bekannt = new Set(), runden = 150 } = {}) {
  const fehler = [];
  const ids = kapitel || k.KAPITEL.map((x) => x.id).filter((id) => ersteLektion(k, id));
  const sicherung = JSON.stringify(k.Speicher.daten);
  for (const kid of ids) {
    if (!k.Grammatik.kapitel(kid)) continue;
    const wissen = wasBekannt(k, kid, bekannt);
    if (!wissen.lektion) continue;
    // Lernstand nachspielen: Lektion ist dran, alle Wörter bis dahin sitzen
    const d = JSON.parse(sicherung);
    d.karten = {};
    for (const l of k.Lektionen.alle()) {
      if (l.nr > wissen.bis) continue;
      for (const id of l.wortIds) d.karten[id] = { fach: 2, kennen: k.Vokabeln.KENNEN_FERTIG };
    }
    // Zitronfalters Duolingo-Wörter haben in der App Karten (Vokabeln.duolingoUebernehmen)
    for (const w of k.WORTSCHATZ) if (k.SchonBekannt.enthaelt(w.it) && !d.karten[w.id]) d.karten[w.id] = { fach: 3 };
    d.fortschritt = { ...(d.fortschritt || {}), aktuelleLektion: wissen.lektion.id };
    Object.assign(k.Speicher.daten, d);
    const gemeldet = new Set();
    const melden = (quelle, text, extra) => {
      for (const x of unbekannte(k, text, wissen, extra)) {
        if (gemeldet.has(quelle + x.wort)) continue;
        gemeldet.add(quelle + x.wort);
        fehler.push(`${kid} (${quelle}): ${x.text} – „${text}“`);
      }
    };
    if (k.Formen.hat(kid)) {
      for (let i = 0; i < Math.ceil(runden / 15); i++) {
        for (const t of k.Formen.runde(kid)) for (const p of t.paare) melden('Formen', `${p.links} – ${p.rechts}`);
      }
    }
    if (k.Erzeuger.hat(kid)) {
      for (let i = 0; i < runden; i++) {
        const u = k.Erzeuger.aufgabe(kid);
        if (!u) break;
        melden('erzeugt', satzVon(u), u.extra || []);
      }
    }
  }
  Object.keys(k.Speicher.daten).forEach((x) => delete k.Speicher.daten[x]);
  Object.assign(k.Speicher.daten, JSON.parse(sicherung));
  return fehler;
}

module.exports = { pruefeGrammatik, pruefeErzeugt };

if (require.main === module) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--ab');
  const ab = i >= 0 ? Number(args[i + 1]) : 0;
  const erzeugt = args.includes('--erzeugt');
  const kapitel = args.filter((a, j) => a !== '--ab' && a !== '--erzeugt' && j !== i + 1);
  const { laden } = require('./test/laden');
  const k = laden(undefined, '', { woerterbuch: true });
  (async () => {
    await k.Woerterbuch.laden();
    const wahl = { kapitel: kapitel.length ? kapitel : null, ab, bekannt: ladeBekannt(k) };
    const fehler = erzeugt ? pruefeErzeugt(k, wahl) : pruefeGrammatik(k, wahl);
    for (const f of fehler) console.log('FEHLER:  ' + f);
    console.log(`\n${fehler.length} Fehler`);
    process.exitCode = fehler.length ? 1 : 0;
  })();
}
