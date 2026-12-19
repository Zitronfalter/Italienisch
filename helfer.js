// Kleine Helfer, die mehrere Dateien brauchen. Wird als erste App-Datei geladen.

// Neue Liste in zufälliger Reihenfolge (die alte bleibt, wie sie ist)
function mischen(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Deutsche Bedeutung eines italienischen Wortes (seit 12.12.2026, Zitronfalters Wunsch): aus dem
// Wortschatz, nur der erste Teil ohne Klammern („können (möglich sein); dürfen“ → „können“).
// Wörter, die im Wortschatz fehlen, in DE_EXTRA eintragen. Leer = unbekannt.
const DE_EXTRA = { lavarsi: 'sich waschen', chiamarsi: 'heißen', fermarsi: 'anhalten', allenarsi: 'trainieren', 'le fragole': 'die Erdbeeren' };
function deutschWort(it) {
  if (DE_EXTRA[it]) return DE_EXTRA[it];
  const w = (typeof WORTSCHATZ !== 'undefined' ? WORTSCHATZ : []).find((x) => x.it === it);
  return w ? w.de.split(';')[0].replace(/\s*\(.*?\)/g, '').trim() : '';
}

// Lücken-Satz: steht hinten in Klammern ein Verb oder Eigenschaftswort ohne Deutsch – „(prendere)“,
// „(andare, noi)“ –, kommt die Bedeutung dazu: „(prendere = nehmen)“. essere/avere sind klar genug.
const DE_OFFENSICHTLICH = ['essere', 'avere'];
function hinweisMitDeutsch(satz) {
  const m = satz.match(/\(([^()=+]*)\)\s*$/);
  if (!m) return satz;
  const [wort, ...rest] = m[1].split(',').map((t) => t.trim());
  if (/^(il|lo|la|l'|i|gli|le|un|una|uno) /.test(wort) || DE_OFFENSICHTLICH.includes(wort)) return satz;
  const de = deutschWort(wort);
  if (!de || de === wort) return satz;
  return satz.slice(0, m.index) + `(${[`${wort} = ${de}`, ...rest].join(', ')})` + satz.slice(m.index + m[0].length);
}
