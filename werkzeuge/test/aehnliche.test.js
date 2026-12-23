// Tests: Übung „Ähnliche Wörter“ (aehnliche.js).
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');
const { lektionVonTabelle, klein } = require('../lektionen-pruefen');
const { ladeBekannt } = require('../saetze-pruefen');

const NAMEN = new Set(['luca', 'marco', 'anna', 'roma']);

// Aktuelle Lektion setzen, damit nur Gruppen bis dahin drankommen
function mitLektion(id) {
  const k = laden();
  k.Lektionen.beginnen(id);
  return k;
}

test('Daten: IDs eindeutig, Lücke, Optionen, Erklärung', () => {
  const k = laden();
  const ids = k.AEHNLICHE.map((g) => g.id);
  assert.strictEqual(new Set(ids).size, ids.length);
  for (const g of k.AEHNLICHE) {
    const woerter = Object.keys(g.woerter);
    assert.ok(woerter.length >= 2, g.id);
    assert.ok(g.aufgaben.length >= 4, `${g.id}: zu wenige Aufgaben`);
    for (const e of k.Aehnliche.erklaerung(g)) assert.ok(e.wann, `${g.id}: ${e.it} ohne Erklärung`);
    for (const w of woerter) assert.ok(g.aufgaben.some((a) => a.wort === w), `${g.id}: keine Aufgabe zu ${w}`);
    for (const a of g.aufgaben) {
      assert.ok(woerter.includes(a.wort), `${g.id}: ${a.wort}`);
      assert.strictEqual(a.satz.split('___').length, 2, a.satz);
      assert.ok(a.de.trim(), a.satz);
      assert.ok(a.optionen.length >= 2 && new Set(a.optionen).size === a.optionen.length, a.satz);
    }
  }
});

test('Jedes Wort ist bekannt, wenn die Gruppe drankommt', () => {
  const k = laden();
  const bekannt = ladeBekannt(k);
  const lektionVon = lektionVonTabelle(k);
  const fehler = [];
  // Verbformen über die Konjugation (dico → dire)
  const formen = new Map();
  for (const w of k.WORTSCHATZ) {
    if (!/(are|ere|ire|rsi)$/.test(w.it)) continue;
    const v = k.Konjugation.verb(w.it);
    for (const z of (v && v.zeiten) || []) {
      for (const [, f] of z.zeilen || []) {
        for (const s of k.Lesen.stuecke(f)) if (s.wort) formen.set(klein(s.text), [...(formen.get(klein(s.text)) || []), w.it]);
      }
    }
  }
  for (const g of k.AEHNLICHE) {
    const ab = k.Aehnliche.abNr(g);
    const ok = (f) => Boolean(k.GRUNDWOERTER[f]) || bekannt.has(f) || NAMEN.has(f)
      || (lektionVon.has(f) && lektionVon.get(f) <= ab);
    for (const a of g.aufgaben) {
      for (const o of a.optionen) {
        const satz = a.satz.replace('___', o);
        k.Lesen.stuecke(satz).filter((s) => s.wort).forEach((s, i) => {
          const f = klein(s.text);
          if (ok(f) || (i > 0 && /^\p{Lu}/u.test(s.text))) return;
          if (k.Woerterbuch.kandidaten(f).some(ok) || (formen.get(f) || []).some(ok)) return;
          fehler.push(`${g.id} (ab ${ab}): „${f}“ – ${satz}`);
        });
      }
    }
  }
  assert.deepStrictEqual(fehler, []);
});

test('Runde: nur Gruppen bis zur aktuellen Lektion, höchstens 2 je Gruppe', () => {
  const k = mitLektion('l06');
  const akt = k.Lektionen.aktuelle();
  for (let i = 0; i < 20; i++) {
    const r = k.Aehnliche.runde();
    assert.strictEqual(r.length, k.Aehnliche.ANZAHL);
    const zahl = {};
    for (const a of r) {
      assert.ok(k.Aehnliche.abNr(k.Aehnliche.gruppe(a.gruppe)) <= akt.nr, a.gruppe);
      zahl[a.gruppe] = (zahl[a.gruppe] || 0) + 1;
      assert.ok(zahl[a.gruppe] <= 2);
    }
  }
});

test('Heute richtig gelöst kommt nicht noch einmal, solange anderes da ist', () => {
  const k = mitLektion('l06');
  const [a] = k.Aehnliche.runde(1);
  k.Wiederholung.fehlerMerken(a, true);
  assert.ok(k.Wiederholung.heuteGeloest(a));
  for (let i = 0; i < 30; i++) {
    assert.ok(!k.Aehnliche.runde().some((x) => x.gruppe === a.gruppe && x.nr === a.nr));
  }
});

test('Gruppe mit Fehler kommt zuerst, nach richtiger Antwort nicht mehr', () => {
  const k = mitLektion('l06');
  const [a] = k.Aehnliche.runde(1);
  k.Aehnliche.merken(a, false);
  for (let i = 0; i < 10; i++) assert.strictEqual(k.Aehnliche.runde(1)[0].gruppe, a.gruppe);
  k.Aehnliche.merken(a, true);
  assert.notStrictEqual(k.Aehnliche.runde(1)[0].gruppe, a.gruppe);
});

test('Fehlertagebuch: Wort, wenn es eine Vokabel ist', () => {
  const k = laden();
  const nr = k.Aehnliche.gruppe('giocare-suonare').aufgaben.findIndex((a) => a.wort === 'giocare');
  assert.strictEqual(k.Aehnliche.sache({ gruppe: 'giocare-suonare', nr }).id, k.wortId('giocare'));
  assert.strictEqual(k.Aehnliche.sache({ gruppe: 'ce-e', nr: 0 }), null);
});
