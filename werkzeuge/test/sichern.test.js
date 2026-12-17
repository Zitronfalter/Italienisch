// Tests für die Erinnerung ans Sichern (Speicher.sicherungFaellig).
// Ausführen: node --test werkzeuge/test/sichern.test.js

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

test('Sichern-Erinnerung: ohne Lernstand nicht', () => {
  const k = laden();
  k.Speicher.daten.karten = {};
  k.Speicher.daten.zuletztGesichert = null;
  assert.strictEqual(k.Speicher.sicherungFaellig(), false);
});

test('Sichern-Erinnerung: noch nie gesichert = null', () => {
  const k = laden();
  k.Speicher.daten.karten = { x: { fach: 1 } };
  k.Speicher.daten.zuletztGesichert = null;
  assert.strictEqual(k.Speicher.sicherungFaellig(), null);
});

test('Sichern-Erinnerung: erst ab 7 Tagen', () => {
  const k = laden();
  k.Speicher.daten.karten = { x: { fach: 1 } };
  k.Speicher.daten.zuletztGesichert = '2026-12-10T10:00:00.000Z';
  assert.strictEqual(k.Speicher.sicherungFaellig(new Date('2026-12-16T10:00:00Z')), false);
  assert.strictEqual(k.Speicher.sicherungFaellig(new Date('2026-12-17T10:00:00Z')), 7);
  assert.strictEqual(k.Speicher.sicherungFaellig(new Date('2026-12-30T10:00:00Z')), 20);
});
