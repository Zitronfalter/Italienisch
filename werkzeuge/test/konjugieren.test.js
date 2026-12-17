// Konjugieren üben (konjugieren.js): Verb finden, Kern + Endung, Kacheln, Prüfen
const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden.js');

async function app() {
  const a = laden(undefined, '', { woerterbuch: true });
  await a.Woerterbuch.laden();
  return a;
}

test('Verb auf Italienisch, als Form und auf Deutsch finden', async () => {
  const { Konjugieren } = await app();
  assert.strictEqual(Konjugieren.finde('parlare').verb.inf, 'parlare');
  assert.strictEqual(Konjugieren.finde('vado').verb.inf, 'andare');
  assert.strictEqual(Konjugieren.finde('essen').verb.inf, 'mangiare');
  const waschen = Konjugieren.finde('sich waschen').verb;
  assert.strictEqual(waschen.inf, 'lavare');
  assert.ok(waschen.reflexiv);
  assert.ok(Konjugieren.finde('gehen').auswahl.some((x) => x.inf === 'andare'));
  assert.strictEqual(Konjugieren.finde('').fehler, 'leer');
});

test('Am Anfang kennt man nur die Gegenwart', async () => {
  const { Konjugieren } = await app();
  assert.deepStrictEqual([...Konjugieren.bekannteZeiten()], ['presente']);
});

test('Kern steht da, wo die Form ihn hat – sonst ganze Form', async () => {
  const { Konjugieren } = await app();
  const parlare = Konjugieren.aufgabe(Konjugieren.finde('parlare').verb, 'presente');
  assert.deepStrictEqual([...parlare.zeilen.map((z) => z.kern + '|' + z.loesungen[0])],
    ['parl|o', 'parl|i', 'parl|a', 'parl|iamo', 'parl|ate', 'parl|ano']);
  // mangi ist bei tu schon die ganze Form → Kern „mang“, damit überall etwas zu ergänzen bleibt
  const mangiare = Konjugieren.aufgabe(Konjugieren.finde('mangiare').verb, 'presente');
  assert.ok(mangiare.zeilen.every((z) => z.kern === 'mang' && z.loesungen[0].length > 0));
  const andare = Konjugieren.aufgabe(Konjugieren.finde('andare').verb, 'presente');
  assert.strictEqual(andare.zeilen[0].kern, '');
  assert.strictEqual(andare.zeilen[0].loesungen[0], 'vado');
  assert.strictEqual(andare.zeilen[3].kern, 'and');
  const alzarsi = Konjugieren.aufgabe(Konjugieren.finde('alzarsi').verb, 'presente');
  assert.strictEqual(alzarsi.zeilen[0].vor, 'mi');
  assert.strictEqual(alzarsi.zeilen[0].kern + alzarsi.zeilen[0].loesungen[0], 'alzo');
  // zusammengesetzt: ganze Form, beide Endungen gelten
  const passato = Konjugieren.aufgabe(Konjugieren.finde('andare').verb, 'passato');
  assert.strictEqual(passato.zeilen[0].kern, '');
  assert.deepStrictEqual([...passato.zeilen[0].loesungen], ['sono andato', 'sono andata']);
});

test('Kacheln enthalten alle Lösungen und einige falsche', async () => {
  const { Konjugieren } = await app();
  const k = Konjugieren.finde('parlare').verb;
  const a = Konjugieren.aufgabe(k, 'presente');
  const t = Konjugieren.kacheln(a, k);
  for (const z of a.zeilen) assert.ok(t.includes(z.loesungen[0]));
  assert.ok(t.length > 6);
  const p = Konjugieren.aufgabe(k, 'passato');
  for (const z of p.zeilen) assert.ok(Konjugieren.kacheln(p, k).includes(z.loesungen[0]));
});

test('Prüfen: richtig, Akzent vergessen, andere Form', async () => {
  const { Konjugieren } = await app();
  const k = Konjugieren.finde('parlare').verb;
  const f = Konjugieren.alleFormen(k);
  const io = Konjugieren.aufgabe(k, 'futuro').zeilen[0];
  assert.strictEqual(Konjugieren.pruefe(io, 'erò', f).stufe, 'richtig');
  assert.strictEqual(Konjugieren.pruefe(io, ' ERÒ ', f).stufe, 'richtig');
  assert.strictEqual(Konjugieren.pruefe(io, 'ero', f).stufe, 'tippfehler');
  assert.strictEqual(Konjugieren.pruefe(io, 'erà', f).stufe, 'falsch');
  assert.strictEqual(Konjugieren.pruefe(io, '', f).stufe, 'falsch');
  const sono = Konjugieren.aufgabe(Konjugieren.finde('andare').verb, 'passato').zeilen[0];
  assert.strictEqual(Konjugieren.pruefe(sono, 'sono andata', f).stufe, 'richtig');
  assert.strictEqual(Konjugieren.pruefe(sono, 'ho andato', f).stufe, 'falsch');
});
