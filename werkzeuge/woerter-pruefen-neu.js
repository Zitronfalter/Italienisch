// Prüft Wort-Kandidaten für neue Wörter: schon im Wortschatz? doppelt? gleiche deutsche Bedeutung wie ein vorhandenes Wort?
// Aufruf: node werkzeuge/woerter-pruefen-neu.js . <datei mit { lektionId: [[it, de], …] }>
const { laden } = require(require('path').resolve(process.argv[2], 'werkzeuge/test/laden.js'));
const a = laden();
const k = require(require('path').resolve(process.argv[3]));
const ohne = (s) => s.toLowerCase().replace(/^(il|lo|la|i|gli|le|l'|un|una|uno)\s+|^l'/, '').trim();
const vorhanden = new Map(a.WORTSCHATZ.map((w) => [ohne(w.it), w]));
const deKern = (d) => d.split(/[;(]/)[0].trim().toLowerCase();
const deVorhanden = new Map(a.WORTSCHATZ.map((w) => [deKern(w.de), w.it]));
const neu = new Set();
for (const [l, liste] of Object.entries(k)) {
  const gut = [], weg = [];
  for (const [it, de] of liste) {
    const v = vorhanden.get(ohne(it));
    if (v) { weg.push(`${it} (da: ${v.it})`); continue; }
    if (neu.has(ohne(it))) { weg.push(`${it} (doppelt neu)`); continue; }
    const dd = deVorhanden.get(deKern(de));
    if (dd) { weg.push(`${it} (Bedeutung wie ${dd})`); continue; }
    neu.add(ohne(it)); gut.push(it);
  }
  console.log(l, gut.length, 'neu:', gut.join(', '), '| WEG:', weg.join(', '));
}
