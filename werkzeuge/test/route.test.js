// Tests für die Reiseroute (route.js): Halte einer Stufe, Zustände, Datum, Kurve.
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

// Werte aus der App liegen in einem anderen Kontext: über JSON vergleichen
const gleich = (a, b) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b);

const L = (id, nr, stufe, extra = {}) => ({
  id, nr, titel: 'T' + id, situation: '', stufe, art: 'lektion', woerter: [], kapitel: [], texte: [], ...extra,
});
const BEISPIEL = [
  L('a', 1, 'A1'),
  L('a1', 1.1, 'A1', { wortLektion: true }),
  L('r', 1.5, 'A1', { art: 'ripasso', lektionen: ['a', 'a1'] }),
  L('b', 2, 'A1'),
  L('b1', 2.1, 'A1', { wortLektion: true }),
  L('c', 3, 'A2'),
];

function frisch(lektionen) {
  const daten = { format: 3, fortschritt: { lektionen } };
  return laden(undefined, `LEKTIONEN = ${JSON.stringify(BEISPIEL)};`, { gespeichert: JSON.stringify(daten) });
}

test('Halte: fertig, jetzt, offen; Etappe, Rast, gefahren', () => {
  const k = frisch({ a: { erledigt: '2026-11-09' }, a1: { erledigt: '2026-11-12' }, r: { erledigt: '2026-11-13' },
    b: { begonnen: '2026-11-14' } });
  const h = k.Route.halte('A1');
  gleich(h.map((x) => x.l.id), ['a', 'a1', 'r', 'b', 'b1']);
  gleich(h.map((x) => x.zustand), ['fertig', 'fertig', 'fertig', 'jetzt', 'offen']);
  gleich(h.map((x) => x.etappe), [true, false, false, true, false]);
  gleich(h.map((x) => x.rast), [false, false, true, false, false]);
  gleich(h.map((x) => x.gefahren), [true, true, true, false, false]);
  assert.strictEqual(h[0].datum, '9.11.');
  assert.strictEqual(h[4].datum, '');
  assert.ok(h.every((x) => x.x >= 24 && x.x <= 76));
});

test('Stufen, Stufe der aktuellen Lektion und Zähler ohne Wiederholungen', () => {
  const k = frisch({ a: { erledigt: '2026-11-09' } });
  gleich(k.Route.stufen(), ['A1', 'A2']);
  assert.strictEqual(k.Route.stufeJetzt(), 'A1');
  gleich(k.Route.geschafft('A1'), { fertig: 1, von: 4 });
  // spätere Stufe: alles offen und nicht gefahren
  assert.ok(k.Route.halte('A2').every((x) => x.zustand === 'offen' && !x.gefahren));
});

test('Alles geschafft: letzte Stufe, alles gefahren, keine Fahrkarte', () => {
  const fertig = Object.fromEntries(BEISPIEL.map((l) => [l.id, { erledigt: '2026-12-01' }]));
  const k = frisch(fertig);
  assert.strictEqual(k.Route.stufeJetzt(), 'A2');
  const h = k.Route.halte('A1');
  assert.ok(h.every((x) => x.gefahren && x.zustand === 'fertig'));
});

test('Altes „erledigt“ ohne Datum: Stempel ohne Datum', () => {
  const k = frisch({ a: { erledigt: true } });
  assert.strictEqual(k.Route.halte('A1')[0].zustand, 'fertig');
  assert.strictEqual(k.Route.halte('A1')[0].datum, '');
  assert.strictEqual(k.Route.kurzDatum('2026-01-05'), '5.1.');
});

test('Kurve: ein Startpunkt und je eine Kurve pro weiterem Punkt', () => {
  const k = frisch({});
  const d = k.Route.kurve([[10, 0], [50, 80], [20, 160]]);
  assert.match(d, /^M10,0 C/);
  assert.strictEqual((d.match(/C/g) || []).length, 2);
});

test('Schritte einer Lektion: gemacht, jetzt, später; Ziel am Ende', () => {
  const k = laden();
  const l = k.Lektionen.finde('l05a');
  const w = k.Lektionen.weg(l);
  const leer = k.Route.schritte(l);
  assert.strictEqual(leer.length, w.length);
  assert.strictEqual(leer[0].zustand, 'jetzt');
  assert.ok(leer.slice(1).every((x) => x.zustand === 'offen' && !x.gefahren));
  assert.ok(leer[leer.length - 1].ziel);
  assert.ok(leer.filter((x) => x.etappe).every((x) => x.s.art === 'woerter' && x.i > 0));
  k.Speicher.daten.fortschritt.lektionen = { l05a: { schritt: 3 } };
  gleich(k.Route.schritte(l).slice(0, 5).map((x) => x.zustand), ['fertig', 'fertig', 'fertig', 'jetzt', 'offen']);
  k.Speicher.daten.fortschritt.lektionen = { l05a: { schritt: w.length, erledigt: '2026-12-01' } };
  assert.ok(k.Route.schritte(l).every((x) => x.zustand === 'fertig'));
});

test('Echte Lektionen: jede Stufe hat Halte, Etappen haben eine Skizze', () => {
  const k = laden();
  for (const s of k.Route.stufen()) {
    const h = k.Route.halte(s);
    assert.ok(h.length > 0, s);
    for (const x of h.filter((y) => y.etappe)) assert.ok(k.Skizzen.fuer(x.l), x.l.id);
  }
});
