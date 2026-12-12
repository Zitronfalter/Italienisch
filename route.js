// Reiseroute (Reiter „Lektionen“, seit 12.12.2026, Entwurf 11): die Lektionen einer Stufe als Halte
// auf einer gezeichneten Strecke. Hier nur, was wo liegt und wie es steht – gezeichnet wird in app.js
// (zeigeLektionen, routeZeichnen).
//   zustand: 'fertig' (Stempel „fatto“) | 'jetzt' (Fahrkarte) | 'offen' (Bleistift)
//   gefahren: liegt vor der aktuellen Lektion → Tusche-Linie
//   etappe: große Lektion (keine Wort-Lektion, keine Wiederholung) → mit Skizze
//   rast: Wiederholung → Bank am Weg

const Route = (() => {
  const STUFEN = ['A1', 'A2', 'B1', 'B2'];

  function stufen() {
    const da = new Set(Lektionen.alle().map((l) => l.stufe));
    return STUFEN.filter((s) => da.has(s));
  }

  // Stufe der aktuellen Lektion; alles geschafft: die letzte Stufe
  function stufeJetzt() {
    const a = Lektionen.aktuelle();
    const s = stufen();
    return a && s.includes(a.stufe) ? a.stufe : s[s.length - 1] || 'A1';
  }

  // „2026-11-09“ → „9.11.“
  function kurzDatum(text) {
    const m = /^\d{4}-(\d\d)-(\d\d)$/.exec(typeof text === 'string' ? text : '');
    return m ? `${Number(m[2])}.${Number(m[1])}.` : '';
  }

  // Schlangenlinie: waagerechte Lage eines Halts in Prozent der Breite
  function lage(k) {
    return Math.round((50 + Math.sin(k * 0.9) * 26) * 10) / 10;
  }

  function halte(stufe) {
    const alle = Lektionen.alle();
    const a = Lektionen.aktuelle();
    const jetztIdx = a ? alle.findIndex((l) => l.id === a.id) : alle.length;
    let k = 0;
    const liste = [];
    alle.forEach((l, i) => {
      if (l.stufe !== stufe) return;
      const rast = l.art === 'ripasso';
      const fertig = Lektionen.istErledigt(l);
      liste.push({
        l,
        rast,
        etappe: !rast && !l.wortLektion,
        zustand: a && l.id === a.id ? 'jetzt' : fertig ? 'fertig' : 'offen',
        gefahren: i < jetztIdx,
        datum: fertig ? kurzDatum(Lektionen.erledigtAm(l)) : '',
        x: lage(k++),
      });
    });
    return liste;
  }

  function geschafft(stufe) {
    const h = halte(stufe).filter((x) => !x.rast);
    return { fertig: h.filter((x) => x.zustand === 'fertig').length, von: h.length };
  }

  // Weiche Kurve durch Punkte [[x, y], …] als SVG-Pfad
  function kurve(punkte) {
    return punkte.map((p, k) => {
      if (k === 0) return `M${p[0]},${p[1]}`;
      const q = punkte[k - 1];
      const my = (q[1] + p[1]) / 2;
      return `C${q[0]},${my} ${p[0]},${my} ${p[0]},${p[1]}`;
    }).join(' ');
  }

  // Schritte EINER Lektion als Halte (Lektionsseite): wie halte(), aber aus Lektionen.weg(l).
  //   etappe: Beginn eines Päckchens (Neue Wörter) · ziel: Abschluss (Fahne)
  function schritte(l) {
    const w = Lektionen.weg(l);
    const jetzt = Lektionen.istErledigt(l) ? w.length : Math.min(Lektionen.schrittNr(l), w.length);
    return w.map((s, i) => ({
      s,
      i,
      zustand: i < jetzt ? 'fertig' : i === jetzt ? 'jetzt' : 'offen',
      gefahren: i < jetzt,
      etappe: s.art === 'woerter' && i > 0,
      ziel: s.art === 'abschluss',
      x: lage(i),
    }));
  }

  return { STUFEN, stufen, stufeJetzt, kurzDatum, halte, geschafft, schritte, kurve };
})();
