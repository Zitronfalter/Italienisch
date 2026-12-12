// Tests: Fehlertagebuch (fehlertagebuch.js) – Stolpersteine, „geschafft“, Fehler-Arten erkennen.
// Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

function mitTag(k) {
  let tag = '2026-12-01';
  k.Vokabeln.heute = () => tag;
  return (d) => { tag = d; };
}

test('Fehler-Arten werden erkannt', () => {
  const F = laden().Fehlertagebuch;
  assert.strictEqual(F.fehlerArt('e', 'è'), 'akzent');
  assert.strictEqual(F.fehlerArt('la mare', 'il mare'), 'artikel');
  assert.strictEqual(F.fehlerArt('mare', 'il mare'), 'artikel');
  assert.strictEqual(F.fehlerArt('lo acqua', "l'acqua"), 'artikel');
  assert.strictEqual(F.fehlerArt('nono', 'nonno'), 'doppel');
  assert.strictEqual(F.fehlerArt('mangia', 'mangio'), 'endung');
  assert.strictEqual(F.fehlerArt('andiamo', 'andremo'), 'endung');
  assert.strictEqual(F.fehlerArt('cosa', 'casa', true), 'verwechslung');
  assert.strictEqual(F.fehlerArt(['casa', 'la', 'è', 'bella'], 'la casa è bella'), 'wortstellung');
  assert.strictEqual(F.fehlerArt(['il', 'casa', 'è', 'bella'], ['la', 'casa', 'è', 'bella']), 'artikel');
  assert.strictEqual(F.fehlerArt('gatto', 'casa'), null);       // einfach anderes Wort: keine Art
  assert.strictEqual(F.fehlerArt('', 'casa'), null);
});

test('Stolperstein ab 2 Tagen, falsch zählt einmal pro Tag', () => {
  const k = laden();
  const F = k.Fehlertagebuch;
  const tag = mitTag(k);
  const id = k.WORTSCHATZ[0].id;
  F.antwort({ art: 'wort', id }, false);
  F.antwort({ art: 'wort', id }, false);
  assert.strictEqual(F.stolpersteine().length, 0);            // nur ein Tag
  tag('2026-12-02');
  F.antwort({ art: 'wort', id }, false);
  const s = F.stolpersteine();
  assert.strictEqual(s.length, 1);
  assert.strictEqual(s[0].tage, 2);
});

test('geschafft nach 3 Tagen richtig, neuer Fehler setzt zurück', () => {
  const k = laden();
  const F = k.Fehlertagebuch;
  const tag = mitTag(k);
  const sache = { art: 'kapitel', id: 'artikel' };
  F.antwort(sache, false);
  tag('2026-12-02');
  F.antwort(sache, false);
  F.antwort(sache, true);                                     // am Tag des Fehlers: zählt nicht
  tag('2026-12-03'); F.antwort(sache, true); F.antwort(sache, true);   // zweimal am selben Tag: einmal
  tag('2026-12-04'); F.antwort(sache, true);
  assert.strictEqual(F.stolpersteine()[0].serie, 2);
  tag('2026-12-05'); F.antwort(sache, true);
  assert.strictEqual(F.stolpersteine().length, 0);
  assert.strictEqual(F.geschafft().length, 1);
  tag('2026-12-06'); F.antwort(sache, false);
  assert.strictEqual(F.geschafft().length, 0);
  assert.strictEqual(F.stolpersteine().length, 1);
});

test('Fehler-Arten: ab 2 in 30 Tagen, mit Beispiel; „weiß nicht“ zählt nicht', () => {
  const k = laden();
  const F = k.Fehlertagebuch;
  const tag = mitTag(k);
  F.antwort(null, false, { getippt: 'la mare', richtig: 'il mare' });
  assert.strictEqual(F.arten().length, 0);
  F.antwort(null, false, { getippt: '', richtig: 'il mare', weissNicht: true });
  assert.strictEqual(F.arten().length, 0);
  F.antwort(null, false, { getippt: 'il casa', richtig: 'la casa' });
  const a = F.arten();
  assert.strictEqual(a[0].art, 'artikel');
  assert.strictEqual(a[0].anzahl, 2);
  assert.strictEqual(a[0].beispiele[0].getippt, 'il casa');
  assert.strictEqual(a[0].kapitel, 'artikel');
  tag('2027-02-01');
  assert.strictEqual(F.arten().length, 0);                    // älter als 30 Tage
});
