// Tests: leicht verwechselte Wörter (unterschiede.js) und „das Getippte ist selbst eine Vokabel“ (vokabeln.js).
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

const k = laden();
const V = k.Vokabeln;
const wort = (it) => V.wort(k.wortId(it));

test('jedes Wort in UNTERSCHIEDE steht genau so im Wortschatz, jede Gruppe hat mindestens 2', () => {
  const alle = new Set(k.WORTSCHATZ.map((w) => w.it));
  for (const g of k.UNTERSCHIEDE) {
    assert.ok(Object.keys(g).length >= 2, JSON.stringify(g));
    for (const [it, wann] of Object.entries(g)) {
      assert.ok(alle.has(it), `${it} fehlt im Wortschatz`);
      assert.ok(wann.trim(), `${it} ohne Erklärung`);
    }
  }
});

test('Unterschiede.fuer: Paar aus einer Gruppe, sonst null', () => {
  const p = k.Unterschiede.fuer('come va?', 'come stai?');
  assert.strictEqual(p.length, 2);
  assert.strictEqual(p[0].it, 'come va?');
  assert.strictEqual(p[1].it, 'come stai?');
  assert.strictEqual(k.Unterschiede.fuer('come va?', 'scusi'), null);
  assert.strictEqual(k.Unterschiede.fuer('scusa', 'scusa'), null);
});

test('come va statt come stai: nicht falsch, Unterschied, noch einmal', () => {
  const r = V.pruefeUebersetzung('come va', wort('come stai?'));
  assert.strictEqual(r.stufe, 'andere');
  assert.strictEqual(r.wort, 'come va?');
  assert.strictEqual(r.unterschied.length, 2);
});

test('Akzente und Satzzeichen egal: Come sta! statt come stai?', () => {
  const r = V.pruefeUebersetzung('Come sta!', wort('come stai?'));
  assert.strictEqual(r.stufe, 'andere');
});

test('anderes Wort ohne Unterschied: falsch, aber sagt, was es heißt', () => {
  const r = V.pruefeUebersetzung('il lavoro', wort('il tempo'));
  assert.strictEqual(r.stufe, 'falsch');
  assert.strictEqual(r.anders.it, 'il lavoro');
  assert.strictEqual(r.anders.de, 'die Arbeit');
});

test('gleiches Wort, falscher Artikel: bleibt der Artikel-Hinweis', () => {
  const r = V.pruefeUebersetzung('la lavoro', wort('il lavoro'));
  assert.strictEqual(r.stufe, 'falsch');
  assert.ok(!r.anders);
});

test('richtige Antwort bleibt richtig, Unsinn bleibt einfach falsch', () => {
  assert.strictEqual(V.pruefeUebersetzung('come stai', wort('come stai?')).stufe, 'richtig');
  const r = V.pruefeUebersetzung('blabla', wort('come stai?'));
  assert.strictEqual(r.stufe, 'falsch');
  assert.ok(!r.anders && !r.unterschied);
});
