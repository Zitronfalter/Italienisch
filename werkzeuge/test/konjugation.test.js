// Verben konjugieren (Nachschlagen → Verben)
const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden.js');

function zeit(k, id) {
  return JSON.parse(JSON.stringify(k.zeiten.find((z) => z.id === id).zeilen.map((z) => z[1])));
}

test('stimmt mit dem Erzeuger überein (Gegenwart, Zukunft, würde, imperfetto, Partizip)', () => {
  const c = laden();
  for (const v of c.Erzeuger.VERBEN) {
    const k = c.Konjugation.verb(v);
    for (let p = 0; p < 6; p++) {
      assert.strictEqual(zeit(k, 'presente')[p], c.Erzeuger.praesens(v, p), `${v} presente ${p}`);
      assert.strictEqual(zeit(k, 'futuro')[p], c.Erzeuger.zukunft(v, p), `${v} futuro ${p}`);
      assert.strictEqual(zeit(k, 'condizionale')[p], c.Erzeuger.konditional(v, p), `${v} condizionale ${p}`);
      assert.strictEqual(zeit(k, 'imperfetto')[p], c.Erzeuger.imperfetto(v, p), `${v} imperfetto ${p}`);
    }
    assert.strictEqual(k.partizip, c.Erzeuger.partizip(v), `${v} Partizip`);
    assert.strictEqual(k.gerundio, c.Erzeuger.gerundio(v), `${v} gerundio`);
  }
});

test('bekannte Formen', () => {
  const { Konjugation: K } = laden();
  const pruefe = (v, id, erwartet) => assert.deepStrictEqual(zeit(K.verb(v), id), erwartet, `${v} ${id}`);
  pruefe('cercare', 'presente', ['cerco', 'cerchi', 'cerca', 'cerchiamo', 'cercate', 'cercano']);
  pruefe('capire', 'presente', ['capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono']);
  pruefe('andare', 'passato', ['sono andato/a', 'sei andato/a', 'è andato/a', 'siamo andati/e', 'siete andati/e', 'sono andati/e']);
  pruefe('fare', 'remoto', ['feci', 'facesti', 'fece', 'facemmo', 'faceste', 'fecero']);
  pruefe('essere', 'cong-imperfetto', ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero']);
  pruefe('avere', 'congiuntivo', ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano']);
  pruefe('andare', 'imperativo', ["va'", 'vada', 'andiamo', 'andate']);
  pruefe('tradurre', 'presente', ['traduco', 'traduci', 'traduce', 'traduciamo', 'traducete', 'traducono']);
  pruefe('ottenere', 'futuro', ['otterrò', 'otterrai', 'otterrà', 'otterremo', 'otterrete', 'otterranno']);
  pruefe('alzarsi', 'presente', ['mi alzo', 'ti alzi', 'si alza', 'ci alziamo', 'vi alzate', 'si alzano']);
  pruefe('alzarsi', 'imperativo', ['alzati', 'si alzi', 'alziamoci', 'alzatevi']);
  assert.strictEqual(K.verb('riprendere').partizip, 'ripreso');
  assert.strictEqual(K.verb('scoprire').partizip, 'scoperto');
  assert.strictEqual(K.verb('leggere').partizip, 'letto');
  assert.strictEqual(K.verb('rispondere').partizip, 'risposto');
  assert.strictEqual(K.verb('vendere').partizip, 'venduto');
  assert.strictEqual(K.verb('sparire').hilfsverb, 'essere');
  assert.ok(K.verb('volere').keinBefehl);
});

test('Formen und Nicht-Verben erkennen', async () => {
  const c = laden(undefined, '', { woerterbuch: true });
  await c.Woerterbuch.laden();
  const K = c.Konjugation;
  assert.strictEqual(K.suche('vado').inf, 'andare');
  assert.strictEqual(K.suche('ho mangiato').inf, 'mangiare');
  assert.strictEqual(K.suche('che io vada').inf, 'andare');
  assert.strictEqual(K.suche('parlavano').inf, 'parlare');
  assert.strictEqual(K.suche('mare').fehler, 'keinVerb');
  assert.strictEqual(K.suche('casa').fehler, 'unbekannt');
  assert.strictEqual(K.suche('').fehler, 'leer');
});

test('alle Verben im Wortschatz lassen sich konjugieren, nichts unsicher', () => {
  const c = laden();
  const unsicher = [];
  for (const w of c.WORTSCHATZ) {
    if (!/^[a-zàèéìòù]+(are|ere|ire|rre|rsi)$/.test(w.it) || !c.Konjugation.deutschVerb(w.de)) continue;
    const k = c.Konjugation.verb(w.it);
    assert.ok(!k.fehler, w.it);
    if (!k.sicher || k.iscVermutet) unsicher.push(w.it);
  }
  assert.strictEqual(unsicher.join(', '), '');
});

test('Kapitel-Verweise gibt es', () => {
  const c = laden();
  for (const z of c.Konjugation.ZEITEN) assert.ok(c.KAPITEL.some((k) => k.id === z.kapitel), z.kapitel);
  assert.ok(c.KAPITEL.some((k) => k.id === 'passato-essere'));
});
