// Tests: Grammatik am Anfang einer Lektion (Lektionen.startGrammatik).
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

test('Lektion mit eigener Grammatik zeigt ihre Kapitel', () => {
  const k = laden();
  const l = k.Lektionen.alle().find((x) => x.art !== 'ripasso' && x.kapitel && x.kapitel.length);
  assert.deepStrictEqual([...k.Lektionen.startGrammatik(l)], [...l.kapitel].filter((id) => k.Grammatik.kapitel(id)));
  assert.ok(k.Lektionen.startGrammatik(l).length > 0);
});

test('Wort-Lektion zeigt die Kapitel, die sie übt', () => {
  const k = laden();
  const l = k.Lektionen.finde('l01a');
  assert.deepStrictEqual([...k.Lektionen.startGrammatik(l)], ['essere-un']);
});

test('nur einmal: nach „Los geht’s“ nicht mehr', () => {
  const k = laden();
  const l = k.Lektionen.finde('l01a');
  k.Lektionen.startGrammatikGezeigt('l01a');
  assert.deepStrictEqual([...k.Lektionen.startGrammatik(l)], []);
});

test('Wiederholungen und erledigte Lektionen: keine Grammatik-Seite', () => {
  const k = laden();
  const r = k.Lektionen.alle().find((x) => x.art === 'ripasso');
  assert.deepStrictEqual([...k.Lektionen.startGrammatik(r)], []);
  const l = k.Lektionen.finde('l01b');
  k.Speicher.daten.fortschritt.lektionen = { l01b: { erledigt: '2026-12-01' } };
  assert.deepStrictEqual([...k.Lektionen.startGrammatik(l)], []);
});

test('jede Lektion außer Wiederholungen hat Grammatik für den Anfang', () => {
  const k = laden();
  const ohne = k.Lektionen.alle()
    .filter((l) => l.art !== 'ripasso' && !k.Lektionen.startGrammatik(l).length)
    .map((l) => l.id);
  assert.deepStrictEqual([...ohne], []);
});
