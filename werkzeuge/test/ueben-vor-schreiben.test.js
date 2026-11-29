// Neue Wörter länger üben, bevor geschrieben wird (29.11.2026):
// 6 statt 4 gelöste Übungen; im ersten Fach Kacheln (Italienisch → Deutsch) statt Schreiben.
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

const karte = (extra = {}) => ({ fach: 1, faellig: '2026-01-01', richtig: 0, falsch: 0, ...extra });

test('Kennenlernen braucht 6 gelöste Übungen', () => {
  const k = laden();
  assert.strictEqual(k.Vokabeln.KENNEN_FERTIG, 6);
  const id = k.wortId('ciao');
  k.Speicher.daten.karten[id] = karte({ kennen: 4 });
  assert.ok(k.Vokabeln.istJung(k.Speicher.daten.karten[id]));
  k.Vokabeln.kennenGelernt(id);
  assert.ok(k.Vokabeln.istJung(k.Speicher.daten.karten[id]));
  k.Vokabeln.kennenGelernt(id);
  const c = k.Speicher.daten.karten[id];
  assert.ok(!k.Vokabeln.istJung(c));
  assert.strictEqual(c.fach, 1);
  assert.ok(c.faellig > k.Vokabeln.heute(), 'geschrieben wird erst ab morgen');
});

test('Übergang: alte fertige Wörter (kennen 4) bleiben fertig – nur einmal', () => {
  const k = laden();
  const fertig = k.wortId('ciao');
  const jung = k.wortId('grazie');
  k.Speicher.daten.karten[fertig] = karte({ kennen: 4 });
  k.Speicher.daten.karten[jung] = karte({ kennen: 2 });
  k.Vokabeln.kennenUebergang();
  assert.strictEqual(k.Speicher.daten.karten[fertig].kennen, 6);
  assert.strictEqual(k.Speicher.daten.karten[jung].kennen, 2);
  // danach: ein neues Wort auf 4 bleibt jung
  k.Speicher.daten.karten[jung].kennen = 4;
  k.Vokabeln.kennenUebergang();
  assert.strictEqual(k.Speicher.daten.karten[jung].kennen, 4);
});

test('Fach 1: Kacheln (Deutsch legen) statt Schreiben, ab Fach 2 auch schreiben', () => {
  const k = laden();
  const id = k.wortId('grazie');
  k.Speicher.daten.karten[id] = karte({ kennen: 6 });
  assert.strictEqual(k.Vokabeln.richtungFuer(id), 'de');
  k.Vokabeln.eintragen(id, true, 'de');
  assert.strictEqual(k.Speicher.daten.karten[id].fach, 2);
  assert.strictEqual(k.Vokabeln.richtungFuer(id), 'it');
});

test('Satz-Wörter: nach Stufe 3 noch zwei Mal Stufe 3', () => {
  const k = laden();
  const id = k.wortId(Object.values(k.SAETZE)[0][0].wort);
  assert.ok(k.Saetze.hat(id));
  k.Speicher.daten.karten[id] = karte({ kennen: 3 });
  const liste = k.Saetze.aufgabenFuerJunge([id], { maxStufen: 3 });
  assert.deepStrictEqual([...liste.map((a) => a.stufe)], [3, 3, 3]);
  for (const a of liste) assert.ok(k.Saetze.stufeGeschafft(a, true));
  assert.ok(!k.Vokabeln.istJung(k.Speicher.daten.karten[id]));
  assert.strictEqual(k.Saetze.stufe(id), null);
});
