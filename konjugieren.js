// Verben konjugieren üben (nur unter „Üben“).
// Verb auf Italienisch oder Deutsch eingeben, Zeiten wählen (vorgewählt: die, die man schon kennt),
// dann alle Personen ausfüllen. Bei jeder Form steht der unveränderte Kern schon da (parl|o),
// wenn die Form ihn hat; sonst (vado, sono andato) schreibt man die ganze Form.
// Keine Wertung, kein Karteikasten – Fehler gehen nur ins Fehlertagebuch (macht app.js).

const Konjugieren = (() => {
  // ---------- Verb finden ----------

  const klein = (t) => String(t || '').trim().toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ');
  const ohneKlammern = (t) => t.replace(/\(.*?\)/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

  // Passt die deutsche Eingabe zu einer Bedeutung? „gehen“ passt zu „gehen; fahren (irgendwohin)“
  function bedeutetDas(de, gesucht) {
    return String(de).split(/[;,]/).some((teil) => ohneKlammern(teil) === gesucht);
  }

  // Italienische Verben zu einem deutschen Verb: Grundwortschatz, nur wenn dort nichts ist das Wörterbuch.
  // „sich waschen“ findet auch lavare und macht lavarsi daraus. [{ inf, de }]
  function deutschSuche(eingabe, max = 6) {
    const s = klein(eingabe).replace(/^zu /, '');
    if (s.length < 2) return [];
    const suchen = (wort, quelle) => {
      const liste = [];
      for (const { it, de } of quelle) {
        if (liste.length >= max || liste.some((x) => x.inf === it)) continue;
        if (bedeutetDas(de, wort) && Konjugation.zerlege(it)) liste.push({ inf: it, de });
      }
      return liste;
    };
    const ws = typeof WORTSCHATZ !== 'undefined' ? WORTSCHATZ : [];
    const wb = () => (typeof Woerterbuch !== 'undefined' && Woerterbuch.bereit() ? Woerterbuch.finde(s.replace(/^sich /, ''), 60) : []);
    let liste = suchen(s, ws);
    if (!liste.length) liste = suchen(s, wb());
    if (!liste.length && s.startsWith('sich ')) {
      // reflexiv: Grundverb suchen und „-si“ anhängen (lavare → lavarsi)
      const ohne = s.slice(5);
      let grund = suchen(ohne, ws);
      if (!grund.length) grund = suchen(ohne, wb());
      liste = grund
        .filter((g) => /(are|ere|ire)$/.test(g.inf))
        .map((g) => ({ inf: g.inf.slice(0, -1) + 'si', de: 'sich ' + ohne }));
    }
    return liste;
  }

  // { verb } (Ergebnis von Konjugation.suche) | { auswahl: [{ inf, de }] } | { fehler }
  function finde(eingabe) {
    const w = klein(eingabe);
    if (!w) return { fehler: 'leer' };
    const k = Konjugation.suche(w);
    if (!k.fehler) return { verb: k };
    const de = deutschSuche(w);
    if (de.length === 1) return { verb: Konjugation.suche(de[0].inf) };
    if (de.length > 1) return { auswahl: de };
    return { fehler: k.fehler, bedeutung: k.bedeutung };
  }

  // ---------- Zeiten ----------

  // Kapitel bis zur aktuellen Lektion (wie Formen.verfuegbar)
  function kapitelBisJetzt() {
    const akt = Lektionen.aktuelle();
    const alle = Lektionen.alle();
    const bis = akt ? alle.filter((l) => l.nr <= akt.nr) : [];
    const ids = new Set(bis.flatMap((l) => l.kapitel || []));
    // auch schon geübte Kapitel zählen
    const g = (Speicher.daten.fortschritt && Speicher.daten.fortschritt.grammatik) || {};
    for (const [id, f] of Object.entries(g)) if (f && ((f.geloest && f.geloest.length) || f.fach)) ids.add(id);
    return ids;
  }

  // Zeiten, die man schon kennt (mindestens die Gegenwart)
  function bekannteZeiten() {
    const ids = kapitelBisJetzt();
    const kennt = Konjugation.ZEITEN
      .filter((z) => z.id === 'presente' || ids.has(z.kapitel) || (z.id === 'passato' && ids.has('passato-essere')))
      .map((z) => z.id);
    return kennt;
  }

  // ---------- Aufgabe ----------

  // Kern = Grundform ohne -are/-ere/-ire (tradurre → tradu)
  function kernVon(inf) {
    return inf.slice(0, -3);
  }

  // Kern für eine Zeit: so lang wie möglich, aber jede Form mit Kern braucht noch etwas zum Ergänzen
  // (mangiare: „mangi“ wäre bei tu schon alles → Kern „mang“)
  function kernFuer(inf, formen) {
    let kern = kernVon(inf);
    const mit = formen.filter((f) => f.startsWith(kern));
    while (kern && mit.some((f) => f.length <= kern.length)) kern = kern.slice(0, -1);
    return kern.length >= 2 ? kern : '';
  }

  // Aus einer Form (evtl. mit Reflexiv-Pronomen, „sono andato/a“) die Zeile machen:
  // { person, vor (fest davor, z. B. „mi“), kern, loesung (zu ergänzen), form (ganz), varianten }
  function zeile(person, form, kern, einfach) {
    let vor = '', rest = form;
    const m = form.match(/^(mi|ti|si|ci|vi) (.+)$/);
    if (m && einfach) { vor = m[1]; rest = m[2]; }
    // „andato/a“ → beide Formen gelten
    const varianten = [];
    const v = rest.match(/^(.*?)([oi])\/([ae])$/);
    if (v) varianten.push(v[1] + v[2], v[1] + v[3]);
    else varianten.push(rest);
    const mitKern = einfach && kern && varianten.every((x) => x.startsWith(kern) && x.length > kern.length);
    return {
      person, vor, form,
      kern: mitKern ? kern : '',
      loesungen: varianten.map((x) => (mitKern ? x.slice(kern.length) : x)),
      anzeige: mitKern ? rest.slice(kern.length) : rest,
    };
  }

  // Eine Zeit eines Verbs als Aufgabe
  function aufgabe(k, zeitId) {
    const z = k.zeiten.find((x) => x.id === zeitId);
    if (!z) return null;
    const einfach = !['passato', 'trapassato', 'cond-passato', 'cong-passato', 'cong-trapassato'].includes(z.id);
    const kern = einfach ? kernFuer(k.inf, z.zeilen.map(([, f]) => f.replace(/^(mi|ti|si|ci|vi) /, ''))) : '';
    return {
      verb: k.anzeige, inf: k.inf, bedeutung: k.bedeutung || '',
      zeit: z.id, name: z.name, de: z.de, kapitel: z.kapitel, einfach,
      hinweis: einfach ? '' : `Partizip: ${k.partizip} · Hilfsverb: ${k.hilfsverb}`,
      zeilen: z.zeilen.map(([person, form]) => zeile(person, form, kern, einfach)),
    };
  }

  // Alle Formen eines Verbs (alle Zeiten) – um „andere Form“ zu erkennen
  function alleFormen(k) {
    const s = new Set();
    for (const z of k.zeiten) for (const [, f] of z.zeilen) {
      const rest = f.replace(/^(mi|ti|si|ci|vi) /, '');
      const v = rest.match(/^(.*?)([oi])\/([ae])$/);
      if (v) { s.add(v[1] + v[2]); s.add(v[1] + v[3]); } else s.add(rest);
    }
    return s;
  }

  // Kacheln für eine Aufgabe: alle Lösungen (jede einmal) + bis zu 3 falsche aus anderen Zeiten
  function kacheln(a, k) {
    const richtige = [...new Set(a.zeilen.map((z) => z.loesungen[0]))];
    const kern = (a.zeilen.find((z) => z.kern) || {}).kern || '';
    const falsche = new Set();
    for (const z of k.zeiten) {
      if (z.id === a.zeit) continue;
      for (const [, f] of z.zeilen) {
        const rest = f.replace(/^(mi|ti|si|ci|vi) /, '').replace(/\/[ae]$/, '');
        if (a.einfach && rest.includes(' ')) continue;
        if (!a.einfach && !rest.includes(' ')) continue;
        const teil = kern && rest.startsWith(kern) ? rest.slice(kern.length) : (kern ? '' : rest);
        if (teil && !richtige.includes(teil)) falsche.add(teil);
      }
    }
    // Zusammengesetzte Zeit: auch mit dem anderen Hilfsverb als Ablenker
    if (!a.einfach) {
      const tausch = { ho: 'sono', hai: 'sei', ha: 'è', abbiamo: 'siamo', avete: 'siete', hanno: 'sono',
        sono: 'ho', sei: 'hai', 'è': 'ha', siamo: 'abbiamo', siete: 'avete' };
      for (const r of richtige.slice(0, 3)) {
        const [h, ...p] = r.split(' ');
        if (tausch[h] && p.length) falsche.add(`${tausch[h]} ${p.join(' ')}`);
      }
    }
    const ablenker = mischen([...falsche]).slice(0, 3);
    return mischen([...richtige, ...ablenker]);
  }

  // ---------- Prüfen ----------

  // getippt: nur der ergänzte Teil. Ergebnis: { stufe: 'richtig' | 'tippfehler' | 'falsch', hinweis }
  function pruefe(z, getippt, formen) {
    const e = klein(getippt);
    if (!e) return { stufe: 'falsch', hinweis: '' };
    for (const l of z.loesungen) if (e === l) return { stufe: 'richtig', hinweis: '' };
    const ganz = z.kern + e;
    // eine andere Form desselben Verbs ist nie ein Tippfehler
    if (formen && formen.has(ganz)) return { stufe: 'falsch', hinweis: `„${ganz}“ ist eine andere Form.` };
    for (const l of z.loesungen) {
      const soll = z.kern + l;
      const t = typeof Tippfehler !== 'undefined' ? Tippfehler.pruefeSatz(ganz, soll) : { stufe: 'falsch' };
      if (t.stufe === 'richtig') return { stufe: 'richtig', hinweis: '' };
      if (t.stufe === 'fast') return { stufe: 'tippfehler', hinweis: t.hinweis || 'Fast – nur vertippt.' };
    }
    return { stufe: 'falsch', hinweis: '' };
  }

  return { finde, deutschSuche, bekannteZeiten, aufgabe, kacheln, pruefe, alleFormen, kernVon };
})();
