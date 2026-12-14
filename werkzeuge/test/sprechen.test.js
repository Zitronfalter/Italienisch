// Sprechen: Runde (nur unter „Üben“), Vergleich mit dem, was die Spracherkennung schreibt
const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

test('Zahlen als Wörter (Erkennung schreibt Ziffern)', () => {
  const k = laden();
  assert.strictEqual(k.Sprechen.zahlWort(7), 'sette');
  assert.strictEqual(k.Sprechen.zahlWort(21), 'ventuno');
  assert.strictEqual(k.Sprechen.zahlWort(28), 'ventotto');
  assert.strictEqual(k.Sprechen.zahlWort(33), 'trentatré');
  assert.strictEqual(k.Sprechen.zahlWort(40), 'quaranta');
});

test('Vergleich: gleich, Ziffern, Akzente, stummes h zählen als richtig', () => {
  const k = laden();
  const v = (g, s) => k.Sprechen.vergleiche(g, s);
  assert.strictEqual(v('io sono anna', 'Io sono Anna.').stufe, 'richtig');
  assert.strictEqual(v('Mi alzo alle 7', 'Mi alzo alle sette.').stufe, 'richtig');
  assert.strictEqual(v('Lui e Marco', 'Lui è Marco.').stufe, 'richtig');
  assert.strictEqual(v('o un cane', 'Ho un cane.').stufe, 'richtig');
});

test('Vergleich: fehlendes Wort markiert nur dieses Wort', () => {
  const k = laden();
  const r = k.Sprechen.vergleiche('oggi vado al mare', 'Oggi vado al mare con Anna.');
  assert.deepStrictEqual([...r.falscheStellen], [4, 5]);
  assert.strictEqual(r.stufe, 'falsch');
  const f = k.Sprechen.vergleiche('oggi vado mare con Anna', 'Oggi vado al mare con Anna.');
  assert.deepStrictEqual([...f.falscheStellen], [2]);
  assert.strictEqual(f.stufe, 'fast');
  assert.strictEqual(k.Sprechen.vergleiche('', 'Io sono Anna.').stufe, 'falsch');
});

test('Runde: 6 Aufgaben, nachsprechen und übersetzen, nichts doppelt', () => {
  const k = laden();
  const r = k.Sprechen.runde();
  assert.strictEqual(r.length, 6);
  assert.ok(r.some((a) => a.art === 'nach'));
  assert.ok(r.some((a) => a.art === 'uebersetzen'));
  assert.ok(r.filter((a) => a.art === 'uebersetzen').every((a) => a.satz.de));
  assert.strictEqual(new Set(r.map((a) => a.satz.it)).size, r.length);
});
