// Fehlertagebuch: welche Fehler kommen immer wieder?
//
// Speicher.daten.fortschritt.tagebuch = {
//   sachen: { 'w:<wortId>' | 'k:<kapitelId>': { art: 'wort'|'kapitel', id, tage, zuletzt, serie, richtigAm, geschafft } },
//   arten:  { artikel|endung|akzent|doppel|verwechslung|wortstellung: { tage: { datum: anzahl }, beispiele: [{ getippt, richtig }] } }
// }
// Sachen: ein Wort oder ein Grammatik-Kapitel. Falsch zählt höchstens einmal pro Tag (tage = an wie vielen Tagen falsch).
// Geschafft: an 3 verschiedenen Tagen hintereinander richtig (nicht am Tag des Fehlers).
// Fehler-Arten erkennt die App selbst am Unterschied zwischen Getipptem und Lösung (letzte 30 Tage).

const Fehlertagebuch = (() => {
  const GESCHAFFT_NACH = 3;
  const ARTEN_TAGE = 30;
  const BEISPIELE = 3;

  const ARTEN = {
    artikel: { name: 'Artikel (il, la, un …)', tipp: 'Lern Wörter immer mit Artikel. Die Regel steht im Kapitel „Der Artikel“.', kapitel: 'artikel' },
    endung: { name: 'Endung oder Form', tipp: 'Das Wort stimmt, nur die Form nicht. Schau, wer etwas tut (ich, du, wir …) und wann.' },
    akzent: { name: 'Akzente (è, à, ù …)', tipp: 'Auf dem iPhone: Buchstaben lange drücken und den Akzent wählen. è (ist) ist nicht e (und).' },
    doppel: { name: 'Doppelte Buchstaben', tipp: 'Doppelte Buchstaben spricht man länger: nono – nonno. Beim Hören darauf achten.' },
    verwechslung: { name: 'Ähnliche Wörter verwechselt', tipp: 'Du hast ein anderes echtes Wort genommen. Beide Wörter einmal nebeneinander anschauen hilft.' },
    wortstellung: { name: 'Reihenfolge im Satz', tipp: 'Die Wörter stimmen, nur die Reihenfolge nicht. Lies den Satz einmal laut.' },
  };

  const ARTIKEL = /^(?:(il|lo|la|i|gli|le|un|uno|una)\s+|(l'|un')\s*)/;

  // ---------- Fehler-Art erkennen ----------

  const klein = (t) => String(t || '').toLowerCase().replace(/[’`]/g, "'").replace(/[.,!?;:«»"“”„()]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  const ohneAkzente = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '');
  const ohneDoppel = (t) => t.replace(/(.)\1/g, '$1');
  const teilen = (t) => klein(Array.isArray(t) ? t.join(' ') : t).split(' ').filter(Boolean);
  function artikelWeg(t) {
    const m = t.match(ARTIKEL);
    return m ? { artikel: m[1] || m[2], rest: t.slice(m[0].length) } : { artikel: '', rest: t };
  }

  // Ein Wort (oder Wort mit Artikel): getippt g, Lösung r
  function artWort(g, r, verwechslung) {
    g = klein(g); r = klein(r);
    if (!g || !r || g === r) return null;
    if (ohneAkzente(g) === ohneAkzente(r)) return 'akzent';
    const a = artikelWeg(g);
    const b = artikelWeg(r);
    if (a.rest && ohneAkzente(a.rest) === ohneAkzente(b.rest) && a.artikel !== b.artikel) return 'artikel';
    if (verwechslung) return 'verwechslung';
    if (ohneDoppel(g) === ohneDoppel(r)) return 'doppel';
    const x = a.rest; const y = b.rest;
    if (!x.includes(' ') && !y.includes(' ') && x.length >= 3 && y.length >= 3) {
      let p = 0;
      while (p < x.length && p < y.length && x[p] === y[p]) p += 1;
      if (p >= 3 && x.length - p <= 4 && y.length - p <= 4) return 'endung';
    }
    return null;
  }

  // Getippt/gelegt (Text oder Liste von Kacheln) gegen die Lösung
  function fehlerArt(getippt, richtig, verwechslung = false) {
    const g = teilen(getippt);
    const r = teilen(richtig);
    if (!g.length || !r.length) return null;
    if (g.length <= 2 && r.length <= 2) {
      const art = artWort(g.join(' '), r.join(' '), verwechslung);
      if (art || g.length === 1) return art;
    }
    const sortiert = (l) => [...l].sort().join(' ');
    if (g.join(' ') !== r.join(' ') && sortiert(g) === sortiert(r)) return 'wortstellung';
    if (g.length === r.length) {
      const zaehl = {};
      for (let i = 0; i < g.length; i++) {
        if (g[i] === r[i]) continue;
        const ar = ARTIKEL.test(g[i] + ' ') && ARTIKEL.test(r[i] + ' ') ? 'artikel' : artWort(g[i], r[i], false);
        if (ar) zaehl[ar] = (zaehl[ar] || 0) + 1;
      }
      const beste = Object.keys(zaehl).sort((p, q) => zaehl[q] - zaehl[p])[0];
      if (beste) return beste;
    }
    // ein Artikel zu viel oder fehlt
    if (Math.abs(g.length - r.length) === 1) {
      const [lang, kurz] = g.length > r.length ? [g, r] : [r, g];
      for (let i = 0; i < lang.length; i++) {
        if ([...lang.slice(0, i), ...lang.slice(i + 1)].join(' ') === kurz.join(' ')) {
          return ARTIKEL.test(lang[i] + ' ') ? 'artikel' : null;
        }
      }
    }
    return null;
  }

  // ---------- Speichern ----------

  function buch() {
    const f = Speicher.daten.fortschritt;
    f.tagebuch = f.tagebuch || {};
    f.tagebuch.sachen = f.tagebuch.sachen || {};
    f.tagebuch.arten = f.tagebuch.arten || {};
    return f.tagebuch;
  }

  // sache: { art: 'wort', id } | { art: 'kapitel', id } | null (z. B. Hören: nur die Fehler-Art zählt)
  // mehr: { getippt, richtig, weissNicht, verwechslung }
  function antwort(sache, gut, mehr = {}) {
    const b = buch();
    const heute = Vokabeln.heute();
    let geaendert = false;
    if (sache && sache.id) {
      const key = (sache.art === 'kapitel' ? 'k:' : 'w:') + sache.id;
      let s = b.sachen[key];
      if (!gut) {
        if (!s) s = b.sachen[key] = { art: sache.art, id: sache.id, tage: 0, zuletzt: '' };
        if (s.zuletzt !== heute) s.tage += 1;
        s.zuletzt = heute;
        s.serie = 0;
        s.richtigAm = '';
        s.geschafft = false;
        geaendert = true;
      } else if (s && !s.geschafft && s.zuletzt !== heute && s.richtigAm !== heute) {
        s.serie = (s.serie || 0) + 1;
        s.richtigAm = heute;
        if (s.serie >= GESCHAFFT_NACH) { s.geschafft = true; s.geschafftAm = heute; }
        geaendert = true;
      }
    }
    if (!gut && !mehr.weissNicht) {
      const art = fehlerArt(mehr.getippt, mehr.richtig, mehr.verwechslung);
      if (art) {
        const a = b.arten[art] = b.arten[art] || { tage: {}, beispiele: [] };
        a.tage[heute] = (a.tage[heute] || 0) + 1;
        const bsp = { getippt: Array.isArray(mehr.getippt) ? mehr.getippt.join(' ') : String(mehr.getippt),
          richtig: Array.isArray(mehr.richtig) ? mehr.richtig.join(' ') : String(mehr.richtig) };
        a.beispiele = [bsp, ...a.beispiele.filter((x) => x.getippt !== bsp.getippt || x.richtig !== bsp.richtig)]
          .slice(0, BEISPIELE);
        geaendert = true;
      }
    }
    if (geaendert) Speicher.speichern();
  }

  // ---------- Lesen ----------

  function vorTagen(n) {
    const d = new Date(Vokabeln.heute() + 'T12:00:00');
    d.setDate(d.getDate() - n);
    return d.toISOString().slice(0, 10);
  }

  // Sachen, die an mindestens 2 Tagen falsch waren und noch nicht geschafft sind – die häufigsten zuerst
  function stolpersteine() {
    return Object.values(buch().sachen)
      .filter((s) => !s.geschafft && s.tage >= 2 && sacheGibtEs(s))
      .sort((a, b) => b.tage - a.tage || (b.zuletzt > a.zuletzt ? 1 : b.zuletzt < a.zuletzt ? -1 : 0));
  }

  function geschafft(max = 5) {
    return Object.values(buch().sachen)
      .filter((s) => s.geschafft && sacheGibtEs(s))
      .sort((a, b) => (b.geschafftAm > a.geschafftAm ? 1 : -1))
      .slice(0, max);
  }

  function sacheGibtEs(s) {
    return s.art === 'kapitel' ? Boolean(Grammatik.kapitel(s.id)) : Boolean(Vokabeln.wort(s.id));
  }

  // Fehler-Arten der letzten 30 Tage, ab 2 Fehlern, die häufigsten zuerst
  function arten() {
    const grenze = vorTagen(ARTEN_TAGE);
    return Object.entries(buch().arten)
      .map(([art, a]) => ({
        art, ...ARTEN[art],
        anzahl: Object.entries(a.tage).filter(([d]) => d > grenze).reduce((n, [, x]) => n + x, 0),
        beispiele: a.beispiele,
      }))
      .filter((a) => a.name && a.anzahl >= 2)
      .sort((a, b) => b.anzahl - a.anzahl);
  }

  return { antwort, fehlerArt, stolpersteine, geschafft, arten, ARTEN, GESCHAFFT_NACH };
})();
