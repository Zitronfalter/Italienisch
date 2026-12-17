// Redewendungen: vollständige Einträge, nichts doppelt
const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden.js');

const { REDEWENDUNGEN } = laden(['redewendungen.js']);

test('jede Gruppe hat Thema und Einträge mit Italienisch und Deutsch', () => {
  assert.ok(REDEWENDUNGEN.length > 0);
  for (const g of REDEWENDUNGEN) {
    assert.ok(g.thema, 'Thema fehlt');
    assert.ok(g.eintraege.length > 0, `${g.thema}: leer`);
    for (const e of g.eintraege) {
      assert.ok(e.it && e.it.trim(), `${g.thema}: Italienisch fehlt`);
      assert.ok(e.de && e.de.trim(), `${e.it}: Deutsch fehlt`);
    }
  }
});

test('keine Redewendung doppelt', () => {
  const gesehen = new Set();
  for (const g of REDEWENDUNGEN) {
    for (const e of g.eintraege) {
      const k = e.it.toLowerCase().replace(/[.!?]/g, '').trim();
      assert.ok(!gesehen.has(k), `doppelt: ${e.it}`);
      gesehen.add(k);
    }
  }
});
