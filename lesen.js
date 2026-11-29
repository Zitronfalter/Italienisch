// Lesen: Wörter nachschlagen, Vorlesen, gelesene Texte merken

const Lesen = (() => {
  // ---------- Text zerlegen ----------

  // Zerlegt eine Zeile in Wörter und den Rest (Leerzeichen, Satzzeichen, Zahlen).
  // "dell'olio" → "dell'" + "olio"
  function stuecke(zeile) {
    const teile = [];
    const muster = /\p{L}+['’]?/gu;
    let letzte = 0;
    for (const treffer of zeile.matchAll(muster)) {
      if (treffer.index > letzte) teile.push({ text: zeile.slice(letzte, treffer.index) });
      teile.push({ text: treffer[0], wort: true });
      letzte = treffer.index + treffer[0].length;
    }
    if (letzte < zeile.length) teile.push({ text: zeile.slice(letzte) });
    return teile;
  }

  // Text in Blöcke: { art: 'h' | 'li' | 'p', zeile }
  function bloecke(text) {
    const liste = [];
    let absatz = [];
    const absatzFertig = () => {
      if (absatz.length) liste.push({ art: 'p', zeile: absatz.join(' ') });
      absatz = [];
    };
    for (const roh of text.split('\n')) {
      const zeile = roh.trim();
      if (!zeile) absatzFertig();
      else if (zeile.startsWith('## ')) { absatzFertig(); liste.push({ art: 'h', zeile: zeile.slice(3) }); }
      else if (zeile.startsWith('- ')) { absatzFertig(); liste.push({ art: 'li', zeile: zeile.slice(2) }); }
      else absatz.push(zeile);
    }
    absatzFertig();
    return liste;
  }

  // Reiner Text zum Vorlesen (ohne ## und -)
  function vorleseText(text) {
    return bloecke(text).map((b) => b.zeile).join('. ').replace(/\.\s*\./g, '.');
  }

  // ---------- Nachschlagen ----------

  function klein(wort) {
    return wort.toLowerCase().replace(/’/g, "'");
  }

  // Wort im Grundwortschatz suchen: "caffè" → il caffè, "mangiare" → mangiare
  function imWortschatz(form) {
    return WORTSCHATZ.find((w) => {
      const it = klein(w.it).replace(/^(il|lo|la|i|gli|le) /, '').replace(/^l'/, '');
      return it === form || klein(w.it) === form;
    });
  }

  // Eigenes Wort: passt die Grundform oder eine gespeicherte Form (z. B. „tagliate“ zu „tagliare“)?
  function eigenes(form) {
    const eigene = Speicher.daten.eigeneWoerter || {};
    return Object.entries(eigene).find(([, w]) =>
      klein(w.it).replace(/^(il|lo|la|i|gli|le) /, '').replace(/^l'/, '') === form
      || (w.formen || []).includes(form));
  }

  // Bedeutung selbst eintragen. Gibt die Karte zurück.
  function bedeutungSpeichern(form, grundform, bedeutung) {
    const id = 'e-' + wortId(grundform);
    const eigene = Speicher.daten.eigeneWoerter = Speicher.daten.eigeneWoerter || {};
    const alt = eigene[id] || {};
    const formen = new Set(alt.formen || []);
    const f = klein(form).replace(/'$/, '');
    if (f !== klein(grundform)) formen.add(f);
    eigene[id] = { ...alt, it: grundform.trim(), de: bedeutung.trim(), formen: [...formen], selbst: true };
    Speicher.speichern();
    return { id, it: eigene[id].it, de: eigene[id].de, eigen: true };
  }

  // ---------- Eigene Texte ----------

  function eigeneTexte() {
    return (Speicher.daten.eigeneTexte || []).map((t) => ({
      id: t.id, titel: t.titel, text: t.text, datum: t.datum,
      art: 'Eigener Text', stufe: '', woerter: {}, fragen: [], eigen: true,
    }));
  }

  function textSpeichern(titel, text) {
    const sauberText = text.replace(/\r\n?/g, '\n').trim();
    const t = {
      id: 't-' + Date.now(),
      titel: titel.trim() || sauberText.split('\n')[0].slice(0, 40),
      text: sauberText,
      datum: Vokabeln.heute(),
    };
    Speicher.daten.eigeneTexte = [t, ...(Speicher.daten.eigeneTexte || [])];
    Speicher.speichern();
    return eigeneTexte()[0];
  }

  function textLoeschen(id) {
    Speicher.daten.eigeneTexte = (Speicher.daten.eigeneTexte || []).filter((t) => t.id !== id);
    Speicher.speichern();
  }

  // Ergebnis: { form, grundform, bedeutung, karte: { id, it, de } | null } oder null
  function nachschlagen(wort, text) {
    const form = klein(wort);
    const ohneApostroph = form.replace(/'$/, '');

    // Selbst eingetragene Bedeutungen haben Vorrang vor allem anderen
    const selbst = eigenes(ohneApostroph);
    if (selbst && selbst[1].selbst) {
      return { form: wort, grundform: selbst[1].it, bedeutung: selbst[1].de, selbst: true,
        karte: { id: selbst[0], it: selbst[1].it, de: selbst[1].de } };
    }
    const imText = (text && (text.woerter[form] || text.woerter[ohneApostroph])) || null;
    const klein_ = GRUNDWOERTER[form] || GRUNDWOERTER[ohneApostroph] || null;
    const eintrag = imText || klein_;

    if (eintrag) {
      const [grundform, bedeutung, grundbedeutung] = eintrag;
      // Gibt es die Grundform im Grundwortschatz? Dann diese Karteikarte nehmen.
      const ws = imWortschatz(klein(grundform)) || WORTSCHATZ.find((w) => klein(w.it) === klein(grundform));
      let karte = null;
      if (ws) karte = { id: ws.id, it: ws.it, de: ws.de };
      else if (imText && !grundform.includes('+') && !/^[A-Z]/.test(grundform)) {
        // Kleine Wörter (Artikel usw.), Namen (Großbuchstabe) und
        // zusammengezogene Wörter (a + il) nicht als Karte anbieten
        karte = { id: 'e-' + wortId(grundform), it: grundform, de: grundbedeutung || bedeutung, eigen: true };
      }
      return { form: wort, grundform, bedeutung, karte };
    }

    const ws = imWortschatz(form);
    if (ws) return { form: wort, grundform: ws.it, bedeutung: ws.de, karte: { id: ws.id, it: ws.it, de: ws.de } };

    const e = eigenes(form);
    if (e) return { form: wort, grundform: e[1].it, bedeutung: e[1].de, karte: { id: e[0], it: e[1].it, de: e[1].de } };

    // Form eines Wortes aus dem Grundwortschatz? (trita → tritare, pomodori → pomodoro)
    for (const k of Woerterbuch.kandidaten(ohneApostroph)) {
      const ws3 = imWortschatz(k);
      if (ws3) return { form: wort, grundform: ws3.it, bedeutung: ws3.de, vermutlich: true, karte: { id: ws3.id, it: ws3.it, de: ws3.de } };
    }

    // Zuletzt: das große Wörterbuch (WikDict)
    const wb = Woerterbuch.suche(form);
    if (wb) {
      // Gibt es die Grundform im Grundwortschatz? Dann lieber diese Bedeutung.
      const ws2 = imWortschatz(wb.grundform);
      if (ws2) return { form: wort, grundform: ws2.it, bedeutung: ws2.de, vermutlich: wb.vermutlich, karte: { id: ws2.id, it: ws2.it, de: ws2.de } };
      const kurz = wb.bedeutung.split('; ').slice(0, 2).join('; ');
      return {
        form: wort, grundform: wb.grundform, bedeutung: wb.bedeutung, vermutlich: wb.vermutlich, quelle: 'WikDict',
        karte: { id: 'e-' + wortId(wb.grundform), it: wb.grundform, de: kurz, eigen: true },
      };
    }

    return null;
  }

  // Wort in die Karteikarten aufnehmen (eigene Wörter werden zusätzlich gespeichert)
  function inKarteikarten(karte) {
    if (karte.eigen) {
      Speicher.daten.eigeneWoerter = Speicher.daten.eigeneWoerter || {};
      const alt = Speicher.daten.eigeneWoerter[karte.id] || {};
      Speicher.daten.eigeneWoerter[karte.id] = { ...alt, it: karte.it, de: karte.de };
    }
    Vokabeln.aufnehmen(karte.id);
    Speicher.speichern();
  }

  function istInKarteikarten(id) {
    return Boolean(Speicher.daten.karten[id]);
  }

  // ---------- Vorlesen (Stimme des iPhones) ----------

  // geraetKann: das Gerät hat eine Sprachausgabe.
  // „Leise“ (Einstellung): Nicole will gerade niemanden stören – dann wird nichts vorgelesen,
  // und Lesen.kannSprechen ist false. Alle Hörübungen kommen dann als Text.
  let geraetKann = 'speechSynthesis' in window;
  const kannSprechen = geraetKann;      // nur für die Stimmen-Suche beim Start
  let stimme = null;

  function leise() {
    return typeof Speicher !== 'undefined' && Boolean((Speicher.daten.einstellungen || {}).leise);
  }

  function leiseSetzen(an) {
    Speicher.daten.einstellungen = { ...(Speicher.daten.einstellungen || {}), leise: Boolean(an) };
    Speicher.speichern();
    if (an) stopp();
  }

  // Italienische Stimmen, die beste zuerst (Premium > Verbessert > Standard)
  function italienischeStimmen() {
    if (!kannSprechen) return [];
    const guete = (s) => (/premium/i.test(s.name) ? 3 : /enhanced|verbessert|erweitert|siri/i.test(s.name) ? 2 : 1)
      + (s.localService ? 0.5 : 0);
    return speechSynthesis.getVoices()
      .filter((s) => s.lang && s.lang.replace('_', '-').toLowerCase().startsWith('it'))
      .sort((a, b) => guete(b) - guete(a));
  }

  function stimmeSuchen() {
    const liste = italienischeStimmen();
    const gewuenscht = (Speicher.daten.einstellungen || {}).stimme;
    stimme = liste.find((s) => s.name === gewuenscht) || liste[0] || null;
  }
  if (kannSprechen) {
    stimmeSuchen();
    speechSynthesis.addEventListener('voiceschanged', stimmeSuchen);
  }

  // art: '' = normale Stimme, 'M' = für männliche Wörter, 'W' = für weibliche Wörter
  // (name '' bei M/W = wie die normale Stimme)
  function stimmeWaehlen(name, art = '') {
    Speicher.daten.einstellungen = { ...(Speicher.daten.einstellungen || {}), ['stimme' + art]: name };
    Speicher.speichern();
    stimmeSuchen();
  }

  function stimmeName(art = '') {
    if (art) return (Speicher.daten.einstellungen || {})['stimme' + art] || '';
    return stimme ? stimme.name : '';
  }

  // Stimme für ein einzelnes Wort: männlich/weiblich, wenn eingestellt – sonst die normale
  function stimmeFuerWort(text) {
    const art = { m: 'M', w: 'W' }[geschlecht(text)];
    const name = art && stimmeName(art);
    return (name && italienischeStimmen().find((s) => s.name === name)) || stimme;
  }

  // ---------- Geschlecht eines Worts (für die Stimme) ----------
  //
  // Am Artikel: il, lo, i, gli, un, uno → männlich; la, le, una, un' → weiblich.
  // Bei l' entscheidet die Endung; unklare Wörter (l'insegnante) → null = normale Stimme.

  const L_MAENNLICH = new Set(['amore', 'esame', 'ombrellone', 'albume', 'aspirapolvere', 'ascensore', 'attore',
    'animale', 'ospedale', 'odore', 'avvenire', 'ambiente', 'affare', 'ordine', 'imperatore', 'interesse',
    'uomo', 'elefante', 'errore', 'esempio', 'orecchio', 'occhio', 'ufficio', 'ospedale', 'autore', 'inverno',
    'aereo', 'abbigliamento', 'ingegnere', 'infermiere', 'accendino', 'abito', 'arrosto']);
  const L_WEIBLICH = new Set(['estate', 'ape', 'arte', 'anagrafe', 'attrice', 'automobile', 'auto', 'immagine',
    'acqua', 'origine', 'ambasciatrice', 'arance', 'eco']);

  function geschlecht(text) {
    const t = String(text).trim().toLowerCase().replace(/’/g, "'");
    if (/^(il|lo|i|gli|un|uno)\s/.test(t)) return 'm';
    if (/^(la|le|una)\s/.test(t) || /^un'/.test(t)) return 'w';
    const l = t.match(/^l'([\p{L}]+)/u);
    if (!l) return null;
    const wort = l[1];
    if (L_MAENNLICH.has(wort)) return 'm';
    if (L_WEIBLICH.has(wort)) return 'w';
    if (/ista$/.test(wort)) return null;                       // l'artista: beides
    if (/(zione|sione|ione|trice|ice|tà|tù)$/.test(wort)) return 'w';
    if (/o$/.test(wort)) return 'm';
    if (/a$/.test(wort)) return 'w';
    return null;
  }

  // Sprechtempo: 0.55 sehr langsam, 0.7 langsam, 0.85 etwas langsamer (Standard), 1 normal
  // (frühere Werte 0.8 / 0.9 bleiben gültig)
  const TEMPI = [0.55, 0.7, 0.85, 1];
  function tempo() { return Number((Speicher.daten.einstellungen || {}).tempo) || 0.85; }
  // nächste Stufe zur Anzeige im Auswahlfeld
  function tempoStufe() { return TEMPI.reduce((a, b) => (Math.abs(b - tempo()) < Math.abs(a - tempo()) ? b : a)); }
  function tempoWaehlen(wert) {
    Speicher.daten.einstellungen = { ...(Speicher.daten.einstellungen || {}), tempo: Number(wert) };
    Speicher.speichern();
  }

  // Wird aufgerufen, wenn das Vorlesen nach kurzer Zeit nicht startet
  // (z. B. iPhone im Stumm-Modus). Die App zeigt dann einen Hinweis.
  let beiStille = null;
  function wennStill(fn) { beiStille = fn; }

  // Satzzeichen so säubern, dass die Stimme Fragen und Satzenden sicher erkennt:
  // «Vuole un cornetto?», chiede …  →  Vuole un cornetto? Chiede …
  function fuerStimme(text) {
    return text
      .replace(/[«»“”„"]/g, '')
      .replace(/\s+[–—-]\s+/g, ', ')
      .replace(/([.!?])\s*,/g, '$1')
      .replace(/([.!?])\.+/g, '$1')
      .replace(/([.!?])\s+(\p{Ll})/gu, (_, z, b) => z + ' ' + b.toUpperCase())
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Text in Teile mit Pausen zerlegen:
  // - nach jedem Satz eine längere Pause
  // - bei Komma eine kurze Pause
  // - Fragen bleiben ganz, damit die Stimme am Ende nach oben geht
  const PAUSE_SATZ = 550;
  const PAUSE_KOMMA = 220;
  function teile(text) {
    const liste = [];
    const saetze = fuerStimme(text).split(/(?<=[.!?:;])\s+/).filter(Boolean);
    for (const satz of saetze) {
      if (satz.endsWith('?')) { liste.push({ text: satz, pause: PAUSE_SATZ }); continue; }
      const stuecke = satz.split(/(?<=,)\s+/).filter(Boolean);
      stuecke.forEach((s, i) => liste.push({ text: s, pause: i === stuecke.length - 1 ? PAUSE_SATZ : PAUSE_KOMMA }));
    }
    return liste;
  }

  // iPhone: Ohne Angabe gilt die Stimme als „anderer Ton“ und ist im Stumm-Modus still.
  // Als „Medien“ (wie Videos) angemeldet, soll sie trotz Stummschalter zu hören sein.
  // (Safari ab iOS 17; ältere Geräte kennen navigator.audioSession nicht – dann bleibt alles wie bisher.)
  function alsMedienTon() {
    try {
      if (typeof navigator !== 'undefined' && navigator.audioSession
        && navigator.audioSession.type !== 'playback') {
        navigator.audioSession.type = 'playback';
      }
    } catch (e) { /* nicht unterstützt – egal */ }
    stillerTonAn();
  }

  // Zweiter Trick: Ein stiller Ton läuft, solange vorgelesen wird. Dann behandelt das iPhone
  // die Seite als Medien-App, und der Stummschalter soll die Stimme nicht mehr abschalten.
  // Muss beim Antippen starten (sonst blockt Safari play()), daher ganz am Anfang von sprich().
  let stillerTon = null;
  function stillerTonAn() {
    try {
      if (typeof Audio === 'undefined' || typeof Blob === 'undefined') return;
      if (!stillerTon) {
        // 0,5 s Stille als WAV (8000 Hz, 8 Bit, mono; Wert 128 = Stille)
        const n = 4000;
        const b = new Uint8Array(44 + n);
        const v = new DataView(b.buffer);
        const txt = (o, s) => [...s].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
        txt(0, 'RIFF'); v.setUint32(4, 36 + n, true); txt(8, 'WAVE'); txt(12, 'fmt ');
        v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
        v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true);
        v.setUint16(34, 8, true); txt(36, 'data'); v.setUint32(40, n, true);
        b.fill(128, 44);
        stillerTon = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
        stillerTon.loop = true;
        stillerTon.setAttribute('playsinline', '');
      }
      const p = stillerTon.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) { /* egal – dann eben ohne */ }
  }
  function stillerTonAus() {
    try { if (stillerTon) stillerTon.pause(); } catch (e) { /* egal */ }
  }

  let lauf = 0;            // jede neue Ausgabe bekommt eine Nummer; alte laufen nicht weiter
  let pausenUhr = null;

  // Liest Text vor. fertig() wird aufgerufen, wenn das Vorlesen endet.
  // Die Teile werden nacheinander gesprochen, dazwischen eine echte Pause.
  // optionen.langsam: deutlich langsamer als eingestellt (Knopf „Langsam“)
  // optionen.wort: einzelnes Wort – Stimme nach Geschlecht (falls eingestellt)
  function sprich(text, fertig, optionen = {}) {
    if (!geraetKann || leise()) return;
    if (!stimme) stimmeSuchen();
    const dieseStimme = optionen.wort ? stimmeFuerWort(text) : stimme;
    const diesesTempo = optionen.langsam ? Math.max(0.4, tempo() * 0.7) : tempo();
    const liste = teile(text);
    if (!liste.length) return;
    alsMedienTon();

    const meinLauf = ++lauf;
    clearTimeout(pausenUhr);
    let gestartet = false;
    let erledigt = false;
    const ende = () => { if (!erledigt) { erledigt = true; stillerTonAus(); if (fertig) fertig(); } };

    const sprichTeil = (i) => {
      if (meinLauf !== lauf) return;               // inzwischen angehalten oder neu gestartet
      if (i >= liste.length) { ende(); return; }
      const u = new SpeechSynthesisUtterance(liste[i].text);
      u.lang = 'it-IT';
      if (dieseStimme) u.voice = dieseStimme;
      u.rate = diesesTempo;
      u.onstart = () => { gestartet = true; };
      u.onend = () => {
        if (meinLauf !== lauf) return;
        pausenUhr = setTimeout(() => sprichTeil(i + 1), liste[i].pause);
      };
      u.onerror = (e) => { if (e.error !== 'interrupted' && e.error !== 'canceled') ende(); };
      speechSynthesis.speak(u);
    };

    const los = () => {
      speechSynthesis.resume();                     // iOS: falls die Ausgabe „hängt“
      sprichTeil(0);
      setTimeout(() => {
        if (meinLauf === lauf && !gestartet && !erledigt) {
          if (beiStille) beiStille();
          ende();
        }
      }, 2500);
    };

    if (speechSynthesis.speaking || speechSynthesis.pending) {
      speechSynthesis.cancel();
      setTimeout(los, 120);                         // nach cancel() kurz warten, sonst bleibt Safari stumm
    } else {
      los();
    }
  }

  function hatItalienischeStimme() {
    if (!stimme) stimmeSuchen();
    return Boolean(stimme);
  }

  function stopp() {
    lauf += 1;
    clearTimeout(pausenUhr);
    stillerTonAus();
    if (geraetKann) speechSynthesis.cancel();
  }

  // Den Satz finden, in dem ein Wort steht (für „Satz anhören“)
  function satzMit(blockText, position) {
    const saetze = [...blockText.matchAll(/[^.!?]+[.!?»]*/g)];
    const treffer = saetze.find((m) => position >= m.index && position < m.index + m[0].length);
    return (treffer ? treffer[0] : blockText).trim();
  }

  // ---------- Gelesene Texte ----------

  function stand(id) {
    const f = Speicher.daten.fortschritt;
    return (f.texte && f.texte[id]) || null;
  }

  function ergebnisSpeichern(id, richtig, von) {
    const f = Speicher.daten.fortschritt;
    f.texte = f.texte || {};
    const alt = f.texte[id] || {};
    f.texte[id] = {
      verstanden: alt.verstanden || richtig === von,   // einmal verstanden bleibt verstanden
      richtig,
      von,
      datum: Vokabeln.heute(),
    };
    Speicher.speichern();
  }

  function anzahlVerstanden() {
    return LESETEXTE.filter((t) => stand(t.id) && stand(t.id).verstanden).length;
  }

  return {
    stuecke, bloecke, vorleseText,
    nachschlagen, inKarteikarten, istInKarteikarten, bedeutungSpeichern,
    eigeneTexte, textSpeichern, textLoeschen,
    // kannSprechen: Gerät kann sprechen UND „Leise“ ist aus (Tests setzen es direkt = Gerät)
    get kannSprechen() { return geraetKann && !leise(); },
    set kannSprechen(wert) { geraetKann = Boolean(wert); },
    leise, leiseSetzen,
    sprich, stopp, wennStill, hatItalienischeStimme, teile, satzMit,
    italienischeStimmen, stimmeWaehlen, stimmeName, tempo, tempoWaehlen, tempoStufe, geschlecht,
    stand, ergebnisSpeichern, anzahlVerstanden,
  };
})();
