// Tests für „Formen zuordnen“ (formen.js).  Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

test('Präposition + Artikel: Formen stimmen mit der Tabelle', () => {
  const { Formen } = laden();
  const erwartet = {
    a: ['al', 'allo', 'alla', "all'", 'ai', 'agli', 'alle'],
    da: ['dal', 'dallo', 'dalla', "dall'", 'dai', 'dagli', 'dalle'],
    di: ['del', 'dello', 'della', "dell'", 'dei', 'degli', 'delle'],
    in: ['nel', 'nello', 'nella', "nell'", 'nei', 'negli', 'nelle'],
    su: ['sul', 'sullo', 'sulla', "sull'", 'sui', 'sugli', 'sulle'],
  };
  const artikel = ['il', 'lo', 'la', "l'", 'i', 'gli', 'le'];
  for (const [p, formen] of Object.entries(erwartet)) {
    artikel.forEach((a, i) => assert.strictEqual(Formen.praepArtikel(p, a), formen[i], `${p} + ${a}`));
  }
});

test('jedes Kapitel mit Paaren gibt es, Paare ohne Doppelte', () => {
  const { Formen, Grammatik } = laden();
  assert.ok(Formen.kapitel().length > 0);
  for (const id of Formen.kapitel()) {
    assert.ok(Grammatik.kapitel(id), id);
    for (let n = 0; n < 20; n++) {
      const p = Formen.paare(id);
      assert.strictEqual(p.length, Formen.PAARE, id);
      assert.strictEqual(new Set(p.map((x) => x.links)).size, p.length, id);
      assert.strictEqual(new Set(p.map((x) => x.rechts)).size, p.length, id);
    }
  }
});

test('Runde: aus einem Kapitel, gemischt, unbekanntes Kapitel leer', () => {
  const { Formen } = laden();
  const r = Formen.runde('praepositionen');
  assert.strictEqual(r.length, Formen.RUNDEN);
  assert.ok(r.every((t) => t.kapitel === 'praepositionen' && t.paare.length === Formen.PAARE));
  assert.ok(Formen.runde(null).length === Formen.RUNDEN);
  assert.strictEqual(Formen.runde('gibt-es-nicht').length, 0);
});

test('Grammatik-Wiederholung: Kapitel mit Paaren bekommt eine Paar-Tafel statt einer Aufgabe', () => {
  const { Wiederholung, Formen } = laden();
  const liste = Wiederholung.aufgabenFuer('praepositionen');
  assert.strictEqual(liste.length, 3);
  const tafeln = liste.filter((a) => a.art === 'formen');
  assert.strictEqual(tafeln.length, 1);
  assert.strictEqual(tafeln[0].kapitel, 'praepositionen');
  assert.strictEqual(tafeln[0].paare.length, Formen.PAARE);
  // Kapitel ohne Paare: wie bisher, keine Tafel
  assert.ok(Wiederholung.aufgabenFuer('vergleiche').every((a) => a.art !== 'formen'));
});

test('Stichproben: Formen weiterer Kapitel stimmen', () => {
  const { Formen } = laden();
  const hat = (id, links, rechts) => assert.ok(
    Formen.alle(id).some((p) => p.links === links && p.rechts === rechts), `${id}: ${links} = ${rechts}`);
  hat('essere-avere', 'noi + essere', 'siamo');
  hat('verben-are', 'tu + parlare', 'parli');
  hat('verben-ere-ire', 'io + capire', 'capisco');
  hat('reflexiv', 'io + alzarsi', 'mi alzo');
  hat('passato-essere', 'lui/lei + andare', 'è andato/a');
  hat('possessiv', 'noi + la casa', 'la nostra');
  hat('piacere', 'a lui + i pantaloni', 'gli piacciono');
  hat('pronomi-combinati', 'gli + la', 'gliela');
  hat('imperativo-pronomi', 'prendi! + lo', 'prendilo!');
  hat('artikel', '___ libro', 'il');
});

test('Verb-Tafeln: höchstens 3 Verben pro Tafel', () => {
  const { Formen } = laden();
  for (let n = 0; n < 30; n++) {
    const verben = new Set(Formen.paare('verben-are').map((p) => p.links.split(' + ')[1]));
    assert.ok(verben.size <= 3, [...verben].join(', '));
  }
});
