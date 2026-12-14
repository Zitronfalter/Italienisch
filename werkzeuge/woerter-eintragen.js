// Mehr Wörter (seit 14.12.2026). Trägt eine Etappe ein (werkzeuge/woerter-etappen/etappeN.js):
// Themen in wortschatz.js vor der Marke, Wörter hinten an die Lektionen. Nur EINMAL pro Etappe ausführen.
// Aufruf: node werkzeuge/woerter-eintragen.js . werkzeuge/woerter-etappen/etappe1.js B1 "  // ==================== B2"
const fs = require('fs');
const path = require('path');
const [wurzel, datei, stufe, vorMarke] = process.argv.slice(2);
const etappe = require(path.resolve(datei));
const q = (s) => (s.includes("'") ? JSON.stringify(s) : `'${s}'`);

// 1) wortschatz.js
const wsDatei = path.join(wurzel, 'wortschatz.js');
let ws = fs.readFileSync(wsDatei, 'utf8');
const marke = vorMarke;
const pos = ws.indexOf(marke);
if (pos < 0) throw new Error('Marke fehlt: ' + marke);
const block = etappe.map((e) => `  { thema: ${q(e.thema)}, stufe: '${stufe}', woerter: [\n` +
  e.woerter.map(([it, de]) => `    [${q(it)}, ${q(de)}],`).join('\n') + '\n  ]},\n').join('\n');
ws = ws.slice(0, pos) + block + '\n' + ws.slice(pos);
fs.writeFileSync(wsDatei, ws);

// 2) Lektionen: Wörter hinten anhängen
const dateien = ['lektionen-inhalt.js', 'lektionen-a1.js', 'lektionen-a2.js', 'lektionen-b1.js', 'lektionen-b2.js'].map((d) => path.join(wurzel, d));
const inhalt = Object.fromEntries(dateien.map((d) => [d, fs.readFileSync(d, 'utf8')]));
for (const e of etappe) {
  const suche = new RegExp(`id: '${e.id}',`);
  const d = dateien.find((x) => suche.test(inhalt[x]));
  if (!d) throw new Error('Lektion fehlt: ' + e.id);
  let s = inhalt[d];
  const start = s.search(suche);
  const w = s.indexOf('woerter: [', start);
  // passende schließende Klammer finden (Strings beachten)
  let i = w + 'woerter: ['.length, tiefe = 1, inStr = null;
  for (; i < s.length && tiefe; i++) {
    const c = s[i];
    if (inStr) { if (c === '\\') i++; else if (c === inStr) inStr = null; continue; }
    if (c === "'" || c === '"') inStr = c;
    else if (c === '[') tiefe++;
    else if (c === ']') tiefe--;
  }
  const ende = i - 1; // Position der ]
  let vor = s.slice(0, ende).replace(/\s*$/, '');
  const mehrzeilig = /\n\s*$/.test(s.slice(0, ende));
  const neu = e.woerter.map(([it]) => q(it)).join(', ');
  const einschub = (vor.endsWith(',') ? ' ' : ', ') + neu + (mehrzeilig ? ',\n    ' : '');
  s = vor + einschub + s.slice(mehrzeilig ? ende : ende);
  inhalt[d] = s;
}
for (const d of dateien) fs.writeFileSync(d, inhalt[d]);
console.log('eingetragen:', etappe.reduce((n, e) => n + e.woerter.length, 0), 'Wörter');
