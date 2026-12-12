// Tests für gelöste Grammatik-Übungen (grammatik.js).  Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

test('ungeloeste: am Anfang alle Übungen', () => {
  const k = laden();
  const n = k.Grammatik.kapitel('artikel').uebungen.length;
  assert.deepStrictEqual([...k.Grammatik.ungeloeste('artikel')], [...Array(n).keys()]);
});

test('uebungGeloest: gelöste fallen weg, doppelt zählt einmal', () => {
  const k = laden();
  k.Grammatik.uebungGeloest('artikel', 1);
  k.Grammatik.uebungGeloest('artikel', 1);
  k.Grammatik.uebungGeloest('artikel', 3);
  assert.deepStrictEqual([...k.Speicher.daten.fortschritt.grammatik.artikel.geloest], [1, 3]);
  assert.ok(!k.Grammatik.ungeloeste('artikel').includes(1));
  assert.ok(!k.Grammatik.ungeloeste('artikel').includes(3));
});

test('ungeloeste: leer, wenn alle gelöst sind', () => {
  const k = laden();
  const n = k.Grammatik.kapitel('artikel').uebungen.length;
  for (let i = 0; i < n; i++) k.Grammatik.uebungGeloest('artikel', i);
  assert.deepStrictEqual([...k.Grammatik.ungeloeste('artikel')], []);
});

test('ergebnisSpeichern behält gelöste Übungen', () => {
  const k = laden();
  k.Grammatik.uebungGeloest('artikel', 0);
  k.Grammatik.ergebnisSpeichern('artikel', 5, 6);
  assert.deepStrictEqual([...k.Speicher.daten.fortschritt.grammatik.artikel.geloest], [0]);
  assert.strictEqual(k.Speicher.daten.fortschritt.grammatik.artikel.geuebt, true);
});

test('Kapitel gilt als geübt, wenn alle Übungen einmal gelöst sind', () => {
  const k = laden();
  const n = k.Grammatik.kapitel('artikel').uebungen.length;
  for (let i = 0; i < n; i++) k.Grammatik.uebungGeloest('artikel', i);
  k.Grammatik.ergebnisSpeichern('artikel', 1, 2);    // letzte Runde nur 1 von 2
  assert.strictEqual(k.Speicher.daten.fortschritt.grammatik.artikel.geuebt, true);
});

test('kein Übungssatz kommt doppelt vor', () => {
  const k = laden();
  const doppelt = [];
  for (const kap of k.KAPITEL) {
    const gesehen = new Set();
    for (const u of kap.uebungen) {
      const satz = (u.art === 'kacheln' ? u.it : u.satz.replace(/\s*\([^)]*\)\s*$/, '')).toLowerCase();
      if (gesehen.has(satz)) doppelt.push(`${kap.id}: ${satz}`);
      gesehen.add(satz);
    }
  }
  assert.deepStrictEqual([...doppelt], []);
});

test('jedes Kapitel hat mindestens 8 Übungen', () => {
  const k = laden();
  const zuWenig = k.KAPITEL.filter((x) => x.uebungen.length < 8).map((x) => `${x.id}: ${x.uebungen.length}`);
  assert.deepStrictEqual([...zuWenig], []);
});

test('feste Grammatik-Übungen: jedes Wort an seiner Stelle im Lernweg bekannt (grammatik-pruefen.js)', async () => {
  const { pruefeGrammatik } = require('../grammatik-pruefen');
  const { ladeBekannt } = require('../saetze-pruefen');
  const k = laden(undefined, '', { woerterbuch: true });
  await k.Woerterbuch.laden();
  assert.deepStrictEqual(pruefeGrammatik(k, { bekannt: ladeBekannt(k) }), []);
});

test('Formen zuordnen und erzeugte Aufgaben: nur bekannte Wörter (grammatik-pruefen.js --erzeugt)', async () => {
  const { pruefeErzeugt } = require('../grammatik-pruefen');
  const { ladeBekannt } = require('../saetze-pruefen');
  const k = laden(undefined, '', { woerterbuch: true });
  await k.Woerterbuch.laden();
  assert.deepStrictEqual(pruefeErzeugt(k, { bekannt: ladeBekannt(k), runden: 60 }), []);
});

test('Lücke mit Kacheln: falsche Formen passen zur Lücke und sind nie richtig (seit 12.12.2026)', () => {
  const k = laden();
  const G = k.Grammatik;
  let mitKacheln = 0;
  let alle = 0;
  for (const kap of k.KAPITEL) {
    for (const u of kap.uebungen) {
      if (u.art !== 'luecke') continue;
      alle += 1;
      const falsch = G.ablenker(u, kap.id);
      if (falsch.length) mitKacheln += 1;
      assert.ok(falsch.length <= 3);
      assert.strictEqual(new Set(falsch).size, falsch.length, `${kap.id}: doppelt ${falsch}`);
      for (const f of falsch) assert.strictEqual(G.pruefeLuecke(f, u).stufe, 'falsch', `${kap.id}: „${f}“ gälte als richtig`);
    }
  }
  assert.ok(mitKacheln / alle > 0.95, `nur ${mitKacheln} von ${alle} Lücken haben Kacheln`);
  // Verb: Formen desselben Verbs in derselben Zeit
  const prendo = { art: 'luecke', satz: 'Io ___ un caffè. (prendere)', loesung: 'prendo' };
  for (const f of G.ablenker(prendo, 'verben-ere-ire')) assert.ok(['prendi', 'prende', 'prendiamo', 'prendete', 'prendono'].includes(f), f);
  // piace/piacciono: nur die andere Form, keine Pronomen dazu
  assert.deepStrictEqual([...G.ablenker({ art: 'luecke', satz: 'Mi ___ il caffè.', loesung: 'piace' }, 'piacere')], ['piacciono']);
  // reflexiv ohne Pronomen in der Lösung: Formen ohne mi/ti/si
  for (const f of G.ablenker({ art: 'luecke', satz: 'Mi ___ il sabato. (allenarsi)', loesung: 'alleno' }, 'reflexiv')) assert.ok(!f.includes(' '), f);
});

test('Lücke: erst Kacheln, ab Fach 2 im Grammatik-Kasten schreiben', () => {
  const k = laden();
  assert.strictEqual(k.Grammatik.lueckeSchreiben('verben-are'), false);
  k.Speicher.daten.fortschritt.grammatik = { 'verben-are': { fach: 1 } };
  assert.strictEqual(k.Grammatik.lueckeSchreiben('verben-are'), false);
  k.Speicher.daten.fortschritt.grammatik['verben-are'].fach = 2;
  assert.strictEqual(k.Grammatik.lueckeSchreiben('verben-are'), true);
});
