// Tests für silben.js (Wörter aus Silben bauen).  Ausführen: node --test "werkzeuge/test/*.test.js"

const test = require('node:test');
const assert = require('node:assert');
const { laden } = require('./laden');

const k = laden();
const teilen = (t) => [...k.Silben.teilen(t)].join(' · ');

test('teilen: einfache Wörter', () => {
  assert.strictEqual(teilen('il cioccolato'), 'il · cioc · co · la · to');
  assert.strictEqual(teilen('la cioccolata'), 'la · cioc · co · la · ta');
  assert.strictEqual(teilen('la casa'), 'la · ca · sa');
  assert.strictEqual(teilen('la pasta'), 'la · pa · sta');
  assert.strictEqual(teilen('buongiorno'), 'buon · gior · no');
  assert.strictEqual(teilen('grazie'), 'gra · zie');
});

test('teilen: Doppelkonsonanten, Gruppen, Apostroph, Satzzeichen', () => {
  assert.strictEqual(teilen('la mamma'), 'la · mam · ma');
  assert.strictEqual(teilen("l'acqua"), "l' · ac · qua");
  assert.strictEqual(teilen('il bagno'), 'il · ba · gno');
  assert.strictEqual(teilen('il pesce'), 'il · pe · sce');
  assert.strictEqual(teilen('la persona'), 'la · per · so · na');
  assert.strictEqual(teilen('il libro'), 'il · li · bro');
  assert.strictEqual(teilen('il paese'), 'il · pa · e · se');
  assert.strictEqual(teilen('come stai?'), 'co · me · stai');
  assert.strictEqual(teilen('ciao'), 'ciao');
});

test('pruefe: Reihenfolge zählt, Groß/klein und Leerzeichen egal', () => {
  const w = { it: 'il cioccolato', de: 'die Schokolade' };
  assert.ok(k.Silben.pruefe(['il', 'cioc', 'co', 'la', 'to'], w));
  assert.ok(!k.Silben.pruefe(['il', 'co', 'cioc', 'la', 'to'], w));
  assert.ok(!k.Silben.pruefe(['il', 'cioc', 'co', 'la', 'ta'], w));
  assert.ok(k.Silben.pruefe(['come', 'stai'].flatMap((x) => [...k.Silben.teilen(x)]), { it: 'Come stai?', de: 'Wie geht es dir?' }));
});

test('kacheln: alle Silben des Worts plus 2–3 falsche, die nicht dazugehören', () => {
  for (const w of k.WORTSCHATZ.filter(k.Silben.geeignet)) {
    const { ziel, kacheln } = k.Silben.kacheln(w);
    assert.ok(k.Silben.pruefe(ziel, w), w.it);
    const rest = [...kacheln];
    for (const s of ziel) rest.splice(rest.indexOf(s), 1);
    assert.ok(rest.length >= 2 && rest.length <= 3, `${w.it}: ${rest}`);
    // eine falsche Silbe darf das Wort nicht auch richtig machen
    assert.ok(rest.every((s) => !ziel.includes(s)), `${w.it}: ${rest}`);
  }
});

test('teilen: Doppel-Mitlaut vor weiterem Mitlaut (pull-man, nicht pul-lman)', () => {
  assert.strictEqual(teilen('il pullman'), 'il · pull · man');
  assert.strictEqual(teilen('quattro'), 'quat · tro');
  assert.strictEqual(teilen("l'occhio"), "l' · oc · chio");
});

test('geeignet: keine Fremdwörter und Abkürzungen; jede Kachel hat einen Selbstlaut', () => {
  for (const it of ['la password', "l'hobby", 'q.b.', 'la ZTL', 'il check-in', "l'overbooking"]) {
    assert.strictEqual(k.Silben.geeignet({ it }), false, it);
  }
  for (const w of k.WORTSCHATZ.filter(k.Silben.geeignet)) {
    for (const x of k.Silben.teilen(w.it)) {
      assert.ok(x.endsWith("'") || /[aeiouàèéìíòóùú]/.test(x), `${w.it}: ${x}`);
    }
    for (let i = 0; i < 3; i++) {
      for (const x of k.Silben.kacheln(w).kacheln) assert.ok(/[aeiouàèéìíòóùú]/.test(x) || x.endsWith("'"), `${w.it}: ${x}`);
    }
  }
});
