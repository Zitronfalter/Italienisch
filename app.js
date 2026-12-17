// Italienisch-App – Hauptprogramm

// Zu welchem Reiter der Leiste unten gehört ein Bildschirm?
// Nicht aufgeführt (Runde, Übung, Lesen, Test …) = Leiste ausgeblendet.
const REITER_VON = {
  lektionen: 'lektionen', lektion: 'lektionen',
  ueben: 'ueben', kasten: 'ueben', texte: 'ueben', grammatik: 'ueben', kapitel: 'ueben', woerterbuch: 'ueben',
  nachschlagen: 'nachschlagen',
  fortschritt: 'stand', woerter: 'stand', tagebuch: 'stand',
  einstellungen: 'einst', daten: 'einst',
};

// Zwischen den Bildschirmen wechseln: genau einer ist sichtbar.
function zeige(name) {
  document.querySelectorAll('.screen').forEach((el) => {
    el.hidden = el.id !== 'screen-' + name;
  });
  // Kapitel aus dem Nachschlagen gehört zum Reiter Nachschlagen
  const reiter = name === 'kapitel' && typeof gram !== 'undefined' && gram.zurueckZu === 'nachschlagen' ? 'nachschlagen' : REITER_VON[name];
  const leiste = document.getElementById('leiste');
  leiste.hidden = !reiter;
  document.body.classList.toggle('mit-leiste', Boolean(reiter));
  leiste.querySelectorAll('[data-reiter]').forEach((k) => {
    if (k.dataset.reiter === reiter) k.setAttribute('aria-current', 'page');
    else k.removeAttribute('aria-current');
  });
  obenLeisteZeigen();
  setTimeout(obenLeisteZeigen, 0);   // falls die Seite ihren Zurück-Text gleich danach ändert
  window.scrollTo(0, 0);
}

// Leiste oben: „‹ Zurück“ (bzw. „✕ Übung beenden“) für den Zurück-Knopf der sichtbaren Seite.
// Der Knopf unten bleibt im HTML, wird aber ausgeblendet (body.mit-oben).
function zurueckKnopfDerSeite() {
  const seite = [...document.querySelectorAll('.screen')].find((s) => !s.hidden);
  return seite && [...seite.querySelectorAll('.knopf-zurueck')].find((k) => !k.hidden);
}
function obenLeisteZeigen() {
  const knopf = zurueckKnopfDerSeite();
  document.getElementById('oben-leiste').hidden = !knopf;
  document.body.classList.toggle('mit-oben', Boolean(knopf));
  if (!knopf) return;
  const text = knopf.textContent.trim();
  const beenden = /beenden|abbrechen/i.test(text);
  document.querySelector('#oben-leiste .oben-zeichen').textContent = beenden ? '✕' : '‹';
  document.getElementById('oben-zurueck-text').textContent = text;
}
document.getElementById('knopf-oben-zurueck').addEventListener('click', () => {
  const knopf = zurueckKnopfDerSeite();
  if (knopf) knopf.click();
});

// Einen Reiter der Leiste öffnen
function oeffneReiter(reiter) {
  if (reiter === 'ueben') {
    zeigeLesenStand(); zeigeGrammatikStand(); zeigeHoerenStand(); zeigeKastenStand();
    Begleiter.zeigen(el('begleiter-ueben'), Begleiter.uebenNachricht());
    zeige('ueben');
  }
  else if (reiter === 'nachschlagen') oeffneNachschlagen();
  else if (reiter === 'stand') zeigeFortschritt();
  else if (reiter === 'einst') zeigeEinstellungen();
  else zeigeStart();
}

// „Leise“: Knopf auf der Startseite (Reiseroute) und Schalter in den Einstellungen zeigen denselben Stand
function zeigeLeise() {
  const an = Lesen.leise();
  el('einst-leise').checked = an;
  const knopf = el('knopf-leise');
  knopf.setAttribute('aria-pressed', String(an));
  knopf.classList.toggle('knopf-klein-voll', an);
  knopf.textContent = an ? 'Leise ✓' : 'Leise';
}

function leiseUmschalten(an) {
  Lesen.leiseSetzen(an);
  zeigeLeise();
}
// (hier noch document.getElementById: el() ist erst weiter unten definiert)
document.getElementById('knopf-leise').addEventListener('click', () => leiseUmschalten(!Lesen.leise()));
document.getElementById('einst-leise').addEventListener('change', (e) => leiseUmschalten(e.target.checked));

// Knopf-Farbe: Farbfelder (je ein Knopf in der Grundfarbe) und Regler
function fuelleKnopfFarbe() {
  const a = Hintergrund.akzentWahl();
  const art = Hintergrund.gezeigteArt();
  const box = el('einst-farben');
  if (!box.children.length) {
    Hintergrund.AKZENTE.forEach((f) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'farb-feld';
      b.dataset.farbe = f.id;
      b.setAttribute('aria-label', f.name);
      b.addEventListener('click', () => { Hintergrund.akzentSetzen({ farbe: f.id }); fuelleKnopfFarbe(); });
      box.appendChild(b);
    });
  }
  box.querySelectorAll('.farb-feld').forEach((b) => {
    // jedes Feld zeigt seine Farbe mit den eingestellten Reglern
    b.style.background = Hintergrund.akzentFarben(art, { ...a, farbe: b.dataset.farbe }).akzent;
    b.setAttribute('aria-pressed', String(b.dataset.farbe === a.farbe));
  });
  el('einst-farbe-name').textContent = 'Gewählt: ' + Hintergrund.AKZENTE.find((f) => f.id === a.farbe).name;
  el('einst-farbe-hell').value = a.hell;
  el('einst-farbe-saett').value = a.saettigung;
}

function zeigeEinstellungen() {
  zeigeLeise();
  fuelleStimmWahl();
  fuelleAussehen();
  fuelleKnopfFarbe();
  zeige('einstellungen');
}

// Aussehen: Hintergrund (Papier/Pappe) und die Regler für den gerade gezeigten Hintergrund
function fuelleAussehen() {
  const w = Hintergrund.wahl();
  const art = Hintergrund.gezeigteArt();
  el('einst-grund').value = w.art;
  el('einst-hell').value = w[art].hell;
  el('einst-waerme').value = w[art].waerme;
  el('einst-grund-jetzt').textContent = (w.art === 'auto' ? 'iPhone hell = Papier, dunkel = Pappe. ' : '')
    + 'Gerade: ' + (art === 'pappe' ? 'Pappe' : 'Papier') + ' – die Regler gelten dafür.';
}

// ---------- Sichern & Laden ----------

function zeigeZuletztGesichert() {
  const wann = Speicher.daten.zuletztGesichert;
  document.getElementById('zuletzt-gesichert').textContent = wann
    ? new Date(wann).toLocaleString('de-DE', { dateStyle: 'long', timeStyle: 'short' }) + ' Uhr'
    : 'noch nie';
}

function meldung(text, istFehler = false) {
  const el = document.getElementById('daten-meldung');
  el.textContent = text;
  el.classList.toggle('fehler', istFehler);
  el.hidden = !text;
}

function oeffneDaten() {
  meldung('');
  zeigeZuletztGesichert();
  zeige('daten');
}

document.getElementById('knopf-sichern').addEventListener('click', async () => {
  const ergebnis = await Speicher.sichern();
  zeigeZuletztGesichert();
  if (ergebnis === 'geteilt') meldung('Gesichert.');
  else if (ergebnis === 'heruntergeladen') meldung('Gesichert. Die Datei liegt bei deinen Downloads.');
  else meldung('Sichern abgebrochen.');
});

// Leise Erinnerung auf der Startseite: noch nie oder vor mehr als 7 Tagen gesichert
function zeigeSicherErinnerung() {
  const tage = Speicher.sicherungFaellig();
  el('sicher-erinnerung').hidden = tage === false;
  if (tage === false) return;
  el('sicher-erinnerung-text').textContent = tage === null
    ? 'Dein Lernstand liegt nur auf diesem iPhone. Sichere ihn ab und zu in iCloud Drive.'
    : `Letzte Sicherung vor ${tage} Tagen.`;
}

document.getElementById('knopf-sicher-erinnerung').addEventListener('click', async () => {
  const ergebnis = await Speicher.sichern();
  if (ergebnis !== 'abgebrochen') el('sicher-erinnerung').hidden = true;
});

const dateiFeld = document.getElementById('datei-laden');
document.getElementById('knopf-laden').addEventListener('click', () => dateiFeld.click());

dateiFeld.addEventListener('change', async () => {
  const datei = dateiFeld.files[0];
  dateiFeld.value = '';            // damit dieselbe Datei nochmal gewählt werden kann
  if (!datei) return;
  const ok = confirm('Dein jetziger Lernstand wird durch die Sicherung ersetzt. Fortfahren?');
  if (!ok) return;
  try {
    await Speicher.ausDateiLaden(datei);
    Hintergrund.anwenden();          // Hintergrund aus der Sicherung übernehmen
    zeigeZuletztGesichert();
    Vokabeln.kennenUebergang();      // fertige Wörter nach alter Regel bleiben fertig
    Lektionen.uebergang();
    Vokabeln.duolingoUebernehmen();   // ältere Sicherung ohne Merker: Duolingo-Wörter noch einmal übernehmen
    meldung('Geladen. Dein Lernstand ist wiederhergestellt.');
  } catch (fehler) {
    meldung(fehler.message, true);
  }
});

// ---------- Was kommt nach den Vokabeln? ----------
//
// Abwechselnd ein Text, der noch nicht verstanden ist, und ein Grammatik-Kapitel,
// das noch nicht geübt ist (immer von leicht nach schwer).

// Nur Texte und Kapitel bis zur Stufe der aktuellen Lektion (sonst zu schwer).
// Hören nur, wenn heute noch Sätze übrig sind. Ist nichts mehr da: „Meine Wörter“ zum Selbsttest.
const STUFEN = ['A1', 'A2', 'B1', 'B2'];
function naechsterInhalt() {
  const akt = Lektionen.aktuelle();
  const bisStufe = STUFEN.indexOf(akt ? akt.stufe : 'B2');
  const passt = (x) => STUFEN.indexOf(x.stufe) <= bisStufe;
  const texte = LESETEXTE.filter((t) => passt(t) && !(Lesen.stand(t.id) && Lesen.stand(t.id).verstanden));
  const kapitel = KAPITEL.filter((k) => passt(k) && !(Grammatik.stand(k.id) && Grammatik.stand(k.id).geuebt));
  const letzte = (Speicher.daten.fortschritt.runde || {}).art;
  const text = texte[0] && { art: 'text', obj: texte[0], name: `Text „${texte[0].titel}“` };
  const kap = kapitel[0] && { art: 'kapitel', obj: kapitel[0], name: `Grammatik „${kapitel[0].titel}“` };
  const hoeren = Uebungen.frischeSaetze().length && { art: 'hoeren', name: 'Hören & Üben' };
  // Reihenfolge: Text → Grammatik → Hören → Text …; was fertig ist, fällt weg
  const kreis = [text, kap, hoeren].filter(Boolean);
  if (!kreis.length) return { art: 'woerter', name: 'Meine Wörter: Deutsch verdecken und dich selbst prüfen' };
  const i = kreis.findIndex((x) => x.art === letzte);
  return kreis[(i + 1) % kreis.length];
}

// Nach den Vokabeln: fällige Grammatik, dann der nächste Schritt der aktuellen Lektion – oder,
// wenn keine Lektion offen ist, etwas aus „Frei üben“ (naechsterInhalt).

// „Lektion 3“ oder „Wiederholung“
function lektionName(l) {
  return l.art === 'ripasso' ? 'Wiederholung' : `Lektion ${Lektionen.anzeigeNr(l)}`;
}

function naechsterSchritt() {
  // Zuerst fällige Grammatik wiederholen (wie beim Karteikasten), dann weiter in der Lektion
  // und Übungen, die an einem früheren Tag falsch waren
  if (Wiederholung.etwasFaellig()) {
    const wdh = Wiederholung.fuerRunde();
    const namen = wdh.map((id) => `„${Grammatik.kapitel(id).titel}“`).join(' und ');
    return {
      art: 'wiederholen',
      name: namen ? `Grammatik wiederholen: ${namen}` : 'Wiederholen: Übungen, die neulich noch nicht saßen',
    };
  }
  // Nächster Schritt des Wegs der aktuellen Lektion (fertige Schritte werden übersprungen;
  // ist eine Lektion dadurch zu Ende, kommt die nächste)
  for (let i = 0; i < 50; i++) {
    const l = Lektionen.aktuelle();
    if (!l) break;
    const w = Lektionen.naechsterWegSchritt(l);
    // Läuft es gerade schwer, kommt vor neuen Wörtern einmal eine Festigen-Runde (zählt nicht als Schritt)
    if (w && w.schritt.art === 'woerter' && Vokabeln.festigenNoetig(l.id, w.nr) && Vokabeln.schwersteWoerter(1).length) {
      return { art: 'festigen', lektion: l, nr: w.nr, name: 'Erst festigen, was gerade schwer ist – dann kommen neue Wörter.' };
    }
    if (w) {
      return {
        art: 'weg', lektion: l, nr: w.nr, schritt: w.schritt,
        name: `${lektionName(l)}, Schritt ${w.nr + 1} von ${Lektionen.weg(l).length}: ${w.schritt.name}`,
      };
    }
    lekt.geschafft.push(l);
  }
  return naechsterInhalt();
}

function oeffneNaechstes(n) {
  if (n.art === 'weg') { starteWegSchritt(n.lektion, n.nr); return; }
  if (n.art === 'festigen') { starteFestigen(n); return; }
  if (n.art === 'wiederholen') { starteGrammatikWiederholung(); return; }
  if (n.art === 'woerter') {
    woerterAnsicht.verdeckt = true;
    woerterAnsicht.filter = 'alle';
    zeigeWoerter();
    return;
  }
  Speicher.daten.fortschritt.runde = { art: n.art, datum: Vokabeln.heute() };
  Speicher.speichern();
  if (n.art === 'text') oeffneText(n.obj);
  else if (n.art === 'kapitel') oeffneKapitel(n.obj, 'grammatik');
  else starteHoeren();
}

// ---------- Lektionen ----------

const lekt = { offen: null, geschafft: [] };   // offene Lektionsseite; neu erledigte Lektionen zum Melden

// Nach jedem gespeicherten Ergebnis: Sind Lektionen jetzt erledigt?
function lektionenPruefen() {
  for (const l of Lektionen.aktualisieren()) lekt.geschafft.push(l);
}

// Zeigt eine Meldung „Lektion geschafft“, falls es eine gibt. Gibt true zurück, wenn ja.
function geschafftZeigen(element) {
  const l = lekt.geschafft.shift();
  if (!l) return false;
  lekt.geschafft = [];
  Begleiter.zeigen(element, Begleiter.lektionGeschafft(l.titel));
  return true;
}

// Fortschrittsbalken (Anteil gemachter Schritte, kleine Skala je Schritt) und darunter
// „Schritt 3 von 10 · Grammatik“ (kurz: nur „Grammatik“)
function wegZeile(l, kurz = false) {
  const w = Lektionen.weg(l);
  const nr = Math.min(Lektionen.schrittNr(l), w.length - 1);
  const zeile = document.createElement('span');
  zeile.className = 'weg-zeile';
  const balken = document.createElement('span');
  balken.className = 'weg-balken';
  balken.setAttribute('aria-hidden', 'true');
  const fuellung = document.createElement('span');
  fuellung.style.width = Math.round((nr / w.length) * 100) + '%';
  balken.appendChild(fuellung);
  const skala = document.createElement('span');
  skala.className = 'weg-skala';
  for (let i = 1; i < w.length; i++) {
    const strich = document.createElement('i');
    strich.style.left = (i / w.length) * 100 + '%';
    skala.appendChild(strich);
  }
  balken.appendChild(skala);
  const text = document.createElement('span');
  text.className = 'weg-text';
  text.textContent = kurz ? w[nr].name : `Schritt ${nr + 1} von ${w.length} · ${w[nr].name}`;
  zeile.append(balken, text);
  return zeile;
}

// heute: kurze Form für die Startseite (ohne „jetzt dran“, ohne deutschen Untertitel)
function lektionKnopf(l, art, mitSkizze = false, heute = false) {
  const knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.className = 'karte karte-knopf lektion-eintrag ' + art;
  knopf.innerHTML = `
    <span class="lektion-nr"></span>
    <span class="karte-titel" lang="it"></span>
    <span class="karte-text"></span>
    <span class="pfeil" aria-hidden="true">›</span>`;
  knopf.querySelector('.lektion-nr').textContent =
    `${lektionName(l)} · ${l.stufe}` + (art === 'jetzt' && !heute ? ' · jetzt dran' : '');
  knopf.querySelector('.karte-titel').textContent = l.titel;
  if (heute) knopf.querySelector('.karte-text').remove();
  else knopf.querySelector('.karte-text').textContent = l.situation;
  if (art === 'jetzt') knopf.appendChild(wegZeile(l, heute));
  if (mitSkizze) {
    const bild = document.createElement('span');
    bild.className = 'lektion-skizze';
    bild.setAttribute('aria-hidden', 'true');
    knopf.appendChild(bild);
    if (Skizzen.einhaengen(bild, l)) knopf.classList.add('mit-skizze');
  }
  knopf.addEventListener('click', () => {
    if (art === 'spaeter' && !confirm(`Schon ${lektionName(l)} „${l.titel}“ anfangen?`)) return;
    oeffneLektion(l);
  });
  return knopf;
}

// ---------- Reiter „Lektionen“: Reiseroute (route.js) ----------
// Halte stehen im normalen Fluss (feste Höhen, waagerecht über --x); die Linie wird danach
// aus den gemessenen Punkten gezeichnet (routeZeichnen) – Tusche bis zur Fahrkarte, dann Bleistift.

let routeStufe = null;

const ROUTE_BANK = `<svg viewBox="0 0 30 26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
  <path d="M3 12h24M4 8h22M5 12v10M25 12v10M3 17h24"/><path d="M6 8V4M24 8V4" stroke-width="1.2"/></svg>`;

function routeStempel(datum) {
  return `<svg viewBox="0 0 50 50" aria-hidden="true"><g fill="none" stroke="currentColor">
    <circle cx="25" cy="25" r="22" stroke-width="2"/><circle cx="25" cy="25" r="17.5" stroke-width="1"/></g>
    <text x="25" y="${datum ? 25 : 30}" text-anchor="middle" font-size="15" font-weight="600">fatto</text>
    ${datum ? `<text x="25" y="36" text-anchor="middle" font-size="10">${datum}</text>` : ''}</svg>`;
}

function routeOeffnen(h) {
  if (h.zustand === 'offen' && !h.gefahren && !confirm(`Schon ${lektionName(h.l)} „${h.l.titel}“ anfangen?`)) return;
  oeffneLektion(h.l);
}

function routeHalt(h) {
  const halt = document.createElement('div');
  halt.className = `route-halt ${h.zustand}` + (h.etappe ? ' etappe' : '') + (h.rast ? ' rast' : '')
    + (h.x < 50 ? ' rechts' : ' links');
  halt.style.setProperty('--x', h.x + '%');
  halt.dataset.teil = h.gefahren ? 'g' : 'o';
  const name = h.rast ? `Rast · ${h.l.titel}` : h.l.titel;

  if (h.zustand === 'jetzt') {
    halt.innerHTML = `
      <span class="route-anker oben"></span>
      <button type="button" class="karte route-fahrkarte">
        <span class="route-fahrkarte-innen">
          <span class="lektion-skizze route-mini" aria-hidden="true"></span>
          <span class="route-fahrkarte-text">
            <span class="route-oben"></span>
            <span class="route-titel" lang="it"></span>
          </span>
        </span>
        <span class="route-abriss"><b></b><span></span></span>
      </button>
      <div class="route-hinweis" hidden>
        <p class="karte-text route-heute"></p>
        <p class="karte-text route-stelle"></p>
        <button class="knopf-leise route-verwerfen" type="button">Lieber neu anfangen</button>
      </div>
      <button type="button" class="knopf-los route-weiter">Los</button>
      <span class="route-anker unten"></span>`;
    startHinweisZeigen(halt);
    halt.querySelector('.route-oben').textContent = `${lektionName(h.l)} · jetzt`;
    halt.querySelector('.route-titel').textContent = h.l.titel;
    halt.querySelector('.route-fahrkarte-text').appendChild(wegZeile(h.l));
    halt.querySelector('.route-abriss b').textContent = Lektionen.anzeigeNr(h.l) || '↺';
    halt.querySelector('.route-abriss span').textContent = h.l.stufe;
    Skizzen.einhaengen(halt.querySelector('.route-mini'), h.l);
    halt.querySelector('.route-fahrkarte').addEventListener('click', () => oeffneLektion(h.l));
    halt.querySelector('.route-weiter').addEventListener('click', losKlick);
    return halt;
  }

  halt.innerHTML = `
    <span class="route-punkt">${h.rast ? ROUTE_BANK : ''}</span>
    <button type="button" class="route-text"><span class="route-name"></span><span class="route-nr"></span></button>`;
  const knopfName = halt.querySelector('.route-name');
  knopfName.textContent = name;
  if (!h.rast) knopfName.lang = 'it';
  halt.querySelector('.route-nr').textContent = h.rast ? '' : lektionName(h.l);
  if (h.rast) halt.querySelector('.route-nr').remove();
  halt.querySelector('.route-text').addEventListener('click', () => routeOeffnen(h));
  if (h.zustand === 'fertig') {
    const s = document.createElement('span');
    s.className = 'route-stempel';
    s.innerHTML = routeStempel(h.datum);
    halt.appendChild(s);
  }
  if (h.etappe) {
    const bild = document.createElement('span');
    bild.className = 'lektion-skizze route-skizze';
    bild.setAttribute('aria-hidden', 'true');
    halt.appendChild(bild);
    Skizzen.einhaengen(bild, h.l);
  }
  return halt;
}

function zeigeLektionen() {
  const stufen = Route.stufen();
  if (!routeStufe || !stufen.includes(routeStufe)) routeStufe = Route.stufeJetzt();
  const wahl = el('route-stufen');
  wahl.innerHTML = '';
  for (const s of stufen) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'route-stufe';
    b.textContent = s;
    b.setAttribute('aria-pressed', String(s === routeStufe));
    b.addEventListener('click', () => { routeStufe = s; zeigeLektionen(); });
    wahl.appendChild(b);
  }
  const g = Route.geschafft(routeStufe);
  el('route-stand').textContent = `${routeStufe} · ${g.fertig} von ${g.von} Lektionen geschafft`;
  const route = el('route');
  Skizzen.vergessen(route);
  route.innerHTML = '';
  for (const h of Route.halte(routeStufe)) route.appendChild(routeHalt(h));
  // Keine Fahrkarte auf der Route (z. B. alles geschafft): „Los“ unter der Route
  const ohneKarte = !route.querySelector('.route-fahrkarte') && routeStufe === Route.stufeJetzt();
  el('knopf-los').hidden = !ohneKarte;
  if (ohneKarte) el('knopf-los').textContent = gemerkteStelle() ? 'Weitermachen' : 'Los';
  // erst zeichnen, wenn die Seite sichtbar ist (zeige() läuft gleich danach)
  requestAnimationFrame(() => routeZeichnen(route, true));
}

// Linie einer Route (Lektionen-Übersicht oder Schritte einer Lektion) aus den gemessenen Punkten
function routeZeichnen(route, springen) {
  if (!route || !route.offsetParent) return;
  route.querySelector('svg.route-linie')?.remove();
  const r0 = route.getBoundingClientRect();
  const mitte = (e) => {
    const r = e.getBoundingClientRect();
    return [Math.round(r.left + r.width / 2 - r0.left), Math.round(r.top + r.height / 2 - r0.top)];
  };
  const gefahren = [];
  const offen = [];
  let unten = null;
  route.querySelectorAll('.route-halt').forEach((halt) => {
    if (halt.classList.contains('jetzt')) {
      gefahren.push(mitte(halt.querySelector('.route-anker.oben')));
      unten = mitte(halt.querySelector('.route-anker.unten'));
      return;
    }
    (halt.dataset.teil === 'g' ? gefahren : offen).push(mitte(halt.querySelector('.route-punkt')));
  });
  if (offen.length) {
    if (unten) offen.unshift(unten);
    else if (gefahren.length) offen.unshift(gefahren[gefahren.length - 1]);
  }
  const svg = `<svg class="route-linie" width="${r0.width}" height="${r0.height}" viewBox="0 0 ${r0.width} ${r0.height}" aria-hidden="true">
    <defs><filter id="route-zittern"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter></defs>
    <g filter="url(#route-zittern)">
      ${gefahren.length > 1 ? `<path class="gefahren" d="${Route.kurve(gefahren)}"/>` : ''}
      ${offen.length > 1 ? `<path class="offen" d="${Route.kurve(offen)}"/>` : ''}
    </g></svg>`;
  route.insertAdjacentHTML('afterbegin', svg);
  const karte = route.querySelector('.route-fahrkarte');
  if (springen === true && karte) karte.scrollIntoView({ block: 'center' });
  // Lektionsseite: nur springen, wenn die Fahrkarte sonst unter dem Bildschirmrand läge
  if (springen === 'wenn-noetig' && karte && karte.getBoundingClientRect().bottom > window.innerHeight - 90) {
    karte.scrollIntoView({ block: 'center' });
  }
}

// Breite geändert (Drehen): Linie neu zeichnen
let routeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(routeTimer);
  routeTimer = setTimeout(() => document.querySelectorAll('.route').forEach((r) => routeZeichnen(r, false)), 150);
});

function wortStand(id) {
  const k = Speicher.daten.karten[id];
  if (!k) return 'neu';
  return Vokabeln.istJung(k) ? 'am Kennenlernen' : 'gelernt';
}

const ROUTE_HAKEN = `<svg viewBox="0 0 50 50" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="25" cy="25" r="20" stroke-width="2"/><path d="M15 26l7 7 13-15" stroke-width="3"/></g></svg>`;
const ROUTE_FAHNE = `<svg viewBox="0 0 30 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 32V3"/><path d="M6 4c6-3 10 3 18 0v13c-8 3-12-3-18 0" fill="var(--akzent)"/></svg>`;

function wegHalt(l, h, anzahl) {
  const halt = document.createElement('div');
  halt.className = `route-halt ${h.zustand}` + (h.etappe ? ' etappe' : '') + (h.ziel ? ' ziel' : '')
    + (h.x < 50 ? ' rechts' : ' links');
  halt.style.setProperty('--x', h.x + '%');
  halt.dataset.teil = h.gefahren ? 'g' : 'o';

  if (h.zustand === 'jetzt') {
    halt.innerHTML = `
      <span class="route-anker oben"></span>
      <button type="button" class="karte route-fahrkarte">
        <span class="route-fahrkarte-innen">
          <span class="route-fahrkarte-text">
            <span class="route-oben"></span>
            <span class="route-titel"></span>
          </span>
        </span>
        <span class="route-abriss"><b></b><span></span></span>
      </button>
      <button type="button" class="knopf-los route-weiter">Los geht’s</button>
      <span class="route-anker unten"></span>`;
    halt.querySelector('.route-oben').textContent = `Schritt ${h.i + 1} von ${anzahl} · jetzt`;
    halt.querySelector('.route-titel').textContent = h.s.name;
    halt.querySelector('.route-abriss b').textContent = h.i + 1;
    halt.querySelector('.route-abriss span').textContent = 'von ' + anzahl;
    halt.querySelector('.route-fahrkarte').addEventListener('click', () => starteWegSchritt(l, h.i));
    halt.querySelector('.route-weiter').addEventListener('click', () => starteWegSchritt(l, h.i));
    return halt;
  }

  halt.innerHTML = `
    <span class="route-punkt">${h.ziel ? ROUTE_FAHNE : ''}</span>
    <button type="button" class="route-text"><span class="route-name"></span><span class="route-nr"></span></button>`;
  halt.querySelector('.route-name').textContent = h.s.name;
  halt.querySelector('.route-nr').textContent = h.zustand === 'fertig' ? `Schritt ${h.i + 1} · nochmal` : `Schritt ${h.i + 1}`;
  const knopf = halt.querySelector('.route-text');
  if (h.zustand === 'fertig') knopf.addEventListener('click', () => starteWegSchritt(l, h.i));
  else knopf.disabled = true;
  if (h.zustand === 'fertig') {
    const s = document.createElement('span');
    s.className = 'route-stempel route-haken';
    s.innerHTML = ROUTE_HAKEN;
    halt.appendChild(s);
  }
  return halt;
}

function zeigeLektionsWeg(l) {
  const box = el('lektion-teile');
  Skizzen.vergessen(box);
  box.innerHTML = '';
  const bild = document.createElement('figure');
  bild.className = 'skizze-heute route-start';
  bild.innerHTML = '<div class="skizze-flaeche lektion-skizze route-start-bild" aria-hidden="true"></div>';
  box.appendChild(bild);
  if (!Skizzen.einhaengen(bild.querySelector('.route-start-bild'), l, { sofort: true })) bild.remove();
  const route = document.createElement('div');
  route.className = 'route route-weg';
  const halte = Route.schritte(l);
  for (const h of halte) route.appendChild(wegHalt(l, h, halte.length));
  box.appendChild(route);
  requestAnimationFrame(() => routeZeichnen(route, 'wenn-noetig'));
}

function oeffneLektion(l) {
  lekt.offen = l;               // nur ansehen – aktuell wird die Lektion erst mit einem Schritt (Lektionen.beginnen)
  el('lektion-meta').textContent = `${lektionName(l)} · ${l.stufe}` + (Lektionen.istErledigt(l) ? ' · erledigt ✓' : '');
  el('lektion-titel').textContent = l.titel;
  el('lektion-situation').textContent = l.situation;
  el('begleiter-lektion').hidden = !geschafftZeigen(el('begleiter-lektion'));

  // Der Weg als kleine Route (Route.schritte): gemacht = Tusche + Haken (antippen = nochmal),
  // jetzt = Fahrkarte mit „Los geht's“, später = Bleistift. Oben die Skizze der Lektion.
  if (!Lektionen.istErledigt(l)) Lektionen.naechsterWegSchritt(l);   // fertige Schritte überspringen
  zeigeLektionsWeg(l);
  zeigeLektionGrammatik(l);

  if (l.art === 'ripasso') {
    el('lektion-woerter').hidden = true;
    el('lektion-extra').innerHTML = '';
    zeige('lektion');
    return;
  }

  const wl = el('lektion-wortliste');
  wl.innerHTML = '';
  for (const id of l.wortIds) {
    const w = Vokabeln.wort(id);
    if (!w) continue;
    const li = document.createElement('li');
    li.innerHTML = '<span><span class="wort-it" lang="it"></span> – <span class="wort-de"></span></span><span class="wort-stand"></span>';
    li.querySelector('.wort-it').textContent = w.it;
    li.querySelector('.wort-de').textContent = w.de;
    li.querySelector('.wort-stand').textContent = wortStand(id);
    wl.appendChild(li);
  }
  el('lektion-woerter').hidden = true;

  // Unten: „Kann ich schon“ (offene Lektion) oder „Wörter üben“ (erledigte Lektion)
  const extra = el('lektion-extra');
  extra.innerHTML = '';
  const knopf = (text, aktion) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'knopf-zweit';
    b.textContent = text;
    b.addEventListener('click', aktion);
    extra.appendChild(b);
  };
  const gelernt = l.wortIds.filter((id) => wortStand(id) === 'gelernt').length;
  knopf(`Wörter ansehen (${gelernt} von ${l.wortIds.length} gelernt)`, () => {
    const box = el('lektion-woerter');
    box.hidden = !box.hidden;
    if (!box.hidden) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  if (Lektionen.istErledigt(l)) knopf('Wörter üben', () => starteRunde({ ids: l.wortIds }));
  else knopf('Kann ich schon', () => starteKannIch(l));
  zeige('lektion');
}

// Grammatik der Lektion als kleine Karte(n): Titel + erster Satz der Regel, antippen → Kapitel
function zeigeLektionGrammatik(l) {
  const box = el('lektion-grammatik');
  box.innerHTML = '';
  for (const id of l.kapitel || []) {
    const k = Grammatik.kapitel(id);
    if (!k) continue;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'karte karte-knopf grammatik-kurz';
    b.innerHTML = '<span class="grammatik-kurz-meta"></span><span class="karte-titel"></span>'
      + '<span class="karte-text"></span><span class="grammatik-kurz-mehr">Regel und Tabelle ansehen ›</span>';
    const geuebt = (Grammatik.stand(id) || {}).geuebt;
    b.querySelector('.grammatik-kurz-meta').textContent = geuebt ? 'Grammatik · geübt ✓' : 'Neue Grammatik';
    b.querySelector('.karte-titel').textContent = k.titel;
    b.querySelector('.karte-text').textContent = k.regel[0] || '';
    b.addEventListener('click', () => oeffneKapitel(k, 'lektion'));
    box.appendChild(b);
  }
  box.hidden = !box.children.length;
}

// Zurück zur zuletzt geöffneten Lektion (oder zur Startseite)
function zurueckZurLektion() {
  if (lekt.offen) oeffneLektion(Lektionen.finde(lekt.offen.id));
  else zeigeStart();
}

// --- Wörter: kenne ich / neu ---

// ids: nur diese Wörter fragen (z. B. ein Päckchen des Wegs) – sonst alle Wörter der Lektion ohne Karte
function zeigeWortCheck(l, danach, ids = l.wortIds) {
  el('wortcheck-meta').textContent = `${lektionName(l)} · ${l.titel}`;
  const liste = el('wortcheck-liste');
  liste.innerHTML = '';
  const bekannt = new Set();
  for (const id of ids.filter((x) => !Speicher.daten.karten[x])) {
    const w = Vokabeln.wort(id);
    if (!w) continue;
    // Wörter aus Nicoles Duolingo-Liste (schon-bekannt.js) stehen schon auf „kenne ich“
    const vorgemerkt = SchonBekannt.enthaelt(w.it);
    if (vorgemerkt) bekannt.add(id);
    const zeile = document.createElement('div');
    zeile.className = 'wortcheck-zeile';
    zeile.innerHTML = `
      <span class="wortcheck-wort"><span class="wort-it" lang="it"></span><span class="wort-de"></span></span>
      <span class="wortcheck-wahl">
        <button type="button" data-wahl="kenne"${vorgemerkt ? ' class="gewaehlt"' : ''}>kenne ich</button>
        <button type="button" data-wahl="neu"${vorgemerkt ? '' : ' class="gewaehlt"'}>neu</button>
      </span>`;
    zeile.querySelector('.wort-it').textContent = w.it;
    zeile.querySelector('.wort-de').textContent = w.de;
    zeile.querySelectorAll('[data-wahl]').forEach((b) => {
      b.addEventListener('click', () => {
        const kenne = b.dataset.wahl === 'kenne';
        if (kenne) bekannt.add(id); else bekannt.delete(id);
        zeile.querySelectorAll('[data-wahl]').forEach((x) => x.classList.toggle('gewaehlt', x === b));
      });
    });
    liste.appendChild(zeile);
  }
  el('wortcheck-duolingo').hidden = !bekannt.size;
  el('knopf-wortcheck-fertig').onclick = () => {
    Lektionen.woerterEinordnen(l.id, [...bekannt]);
    lektionenPruefen();
    danach();
  };
  zeige('wortcheck');
}

// „Los“: erst fällige Wörter, dann fällige Grammatik, dann der nächste Schritt der Lektion.
// Ohne offene Lektion: Vokabel-Runde wie früher (mit neuen Wörtern ohne Lektion).
function losKlick() {
  if (gemerkteStelle()) { weitermachen(); return; }     // nach einer Pause: an derselben Stelle weiter
  wegAktiv = null;
  if (!Lektionen.aktuelle()) { starteRunde(); return; }
  if (Vokabeln.rundeZusammenstellen().wiederholen.length) { starteRunde({ nurFaellig: true }); return; }
  const n = naechsterSchritt();
  if (n) oeffneNaechstes(n);
  else starteRunde();
}

// ---------- Lektion als Weg ----------
//
// Jede Lektion ist ein Weg aus kurzen Schritten (Lektionen.weg). wegAktiv merkt, welcher Schritt
// gerade läuft. Jede Aktivität meldet am Ende wegSchrittFertig() – aber nur, wenn sie zum
// laufenden Schritt passt (wegPasst). Neue Aktivitäten im Weg brauchen so einen Haken.

let wegAktiv = null;   // { lektion: id, nr, fertig? }

function wegPasst(pruef) {
  const a = wegAktiv;
  if (!a || a.fertig) return false;
  const l = Lektionen.finde(a.lektion);
  const s = l && Lektionen.weg(l)[a.nr];
  return Boolean(s && pruef(s, l));
}

function wegSchrittFertig() {
  const a = wegAktiv;
  if (!a || a.fertig) return;
  const l = Lektionen.finde(a.lektion);
  const vorher = Lektionen.istErledigt(l);
  Lektionen.schrittGemacht(a.lektion, a.nr);
  a.fertig = true;
  const f = Speicher.daten.fortschritt;
  const h = Vokabeln.heute();
  f.wegHeute = { datum: h, anzahl: (f.wegHeute && f.wegHeute.datum === h ? f.wegHeute.anzahl : 0) + 1 };
  Speicher.speichern();
  if (!vorher && Lektionen.istErledigt(l)) lekt.geschafft.push(l);
}

function starteWegSchritt(l, nr) {
  const s = Lektionen.weg(l)[nr];
  if (!s) { zeigeStart(); return; }
  // Erster Schritt der Lektion: vorher kurz die Grammatik zeigen (nur einmal)
  const grammatik = Lektionen.startGrammatik(l);
  if (grammatik.length) { zeigeLektionStart(l, grammatik, () => starteWegSchritt(l, nr)); return; }
  wegAktiv = { lektion: l.id, nr };
  lekt.offen = l;
  Lektionen.beginnen(l.id);
  const leer = () => { wegSchrittFertig(); zeigeWegEnde(); };
  if (s.art === 'woerter') {
    const ohneKarte = s.ids.filter((id) => !Speicher.daten.karten[id] && Vokabeln.wort(id));
    if (ohneKarte.length) zeigeWortCheck(l, () => starteRunde({ weg: s }), ohneKarte);
    else starteRunde({ weg: s });
  } else if (s.art === 'ueben') {
    starteRunde({ weg: s });
  } else if (s.art === 'kapitel') {
    const k = Grammatik.kapitel(s.kapitel);
    if (k) oeffneKapitel(k, 'lektion'); else leer();
  } else if (s.art === 'text') {
    const t = LESETEXTE.find((x) => x.id === s.text);
    if (t) oeffneText(t, 'lektion'); else leer();
  } else if (s.art === 'hoeren') {
    starteHoeren({ lektion: l });
  } else if (s.art === 'uebungen') {
    starteRipasso(l);
  } else if (s.art === 'sicher') {
    starteSicher(l);
  } else {
    starteAbschluss(l);
  }
}

// Seite „Darum geht es“: Regel und Tabelle jedes Kapitels; „Los geht’s“ merkt sich das und startet den Schritt
function zeigeLektionStart(l, kapitelIds, weiter) {
  el('lstart-meta').textContent = `${lektionName(l)} · ${l.titel}`;
  const box = el('lstart-kapitel');
  box.innerHTML = '';
  for (const id of kapitelIds) {
    const k = Grammatik.kapitel(id);
    const titel = document.createElement('h2');
    titel.className = 'kopf-klein';
    titel.textContent = k.titel;
    const regel = document.createElement('div');
    regel.className = 'karte regel';
    regelAbsaetze(regel, k.regel);
    box.append(titel, regel);
    if (k.tabelle) {
      const rahmen = document.createElement('div');
      rahmen.className = 'tabelle-rahmen';
      rahmen.innerHTML = '<div class="tabelle-scroll"><table class="tabelle" lang="it"></table></div>';
      tabelleFuellen(rahmen.querySelector('table'), k.tabelle);
      box.appendChild(rahmen);
    }
  }
  el('knopf-lstart-los').onclick = () => {
    Lektionen.startGrammatikGezeigt(l.id);
    weiter();
  };
  zeige('lektion-start');
  window.scrollTo(0, 0);
}

// Abschluss einer Lektion: 10 gemischte Aufgaben – zu Ende gespielt = Lektion erledigt
// „Sicher?“ vor dem Abschluss: das Schwere der Lektion noch einmal. Zählt immer als Schritt (kein Druck);
// was falsch war, kommt über die Fehler-Liste in den nächsten Tagen wieder.
function starteSicher(l, gespeichert = null) {
  lekt.offen = l;
  const liste = gespeichert || Lektionen.sicherAufgaben(l);
  if (!liste.length) { wegSchrittFertig(); zeigeWegEnde(); return; }
  starteAufgaben(liste, 'Sicher? ' + l.titel, (richtig, von) => {
    wegSchrittFertig();
    const gut = richtig >= von - 1;
    return {
      gut,
      titel: gut ? 'Sitzt sicher ✓' : 'Schon vieles sitzt',
      text: gut ? '' : 'Was schwer war, kommt in den nächsten Tagen noch einmal.',
      weiter: () => zeigeWegEnde(),
    };
  }, zurueckZurLektion, { typ: 'sicher', lektion: l.id });
}

function starteAbschluss(l, gespeichert = null) {
  lekt.offen = l;
  const liste = gespeichert || Lektionen.aufgabenFuer(l, 10);
  if (!liste.length) { wegSchrittFertig(); zeigeWegEnde(); return; }
  starteAufgaben(liste, 'Abschluss: ' + l.titel, () => {
    wegSchrittFertig();
    return { gut: true, titel: 'Abschluss geschafft ✓', text: '', weiter: () => zeigeWegEnde() };
  }, zurueckZurLektion, { typ: 'abschluss', lektion: l.id });
}

// Ende-Karte unten: was als Nächstes kommt (n aus naechsterSchritt) – oder nichts
function naechstesAnbieten(n) {
  el('ende-naechstes').hidden = !n;
  el('knopf-naechstes').hidden = !n;
  if (!n) return;
  el('ende-naechstes-text').textContent = n.name;
  el('knopf-naechstes').textContent = n.art === 'weg'
    ? `Weiter: Schritt ${n.nr + 1}`
    : { festigen: 'Festigen', text: 'Text lesen', kapitel: 'Grammatik ansehen', hoeren: 'Hören & Üben', uebungen: 'Übungen', wiederholen: 'Grammatik wiederholen', woerter: 'Meine Wörter' }[n.art];
  el('knopf-naechstes').onclick = () => oeffneNaechstes(n);
}

// Nach einem Schritt: kurz loben, nach jedem 3. Schritt am Tag eine Pause vorschlagen, „Weiter“ anbieten
function zeigeWegEnde(info = '') {
  const a = wegAktiv;
  wegAktiv = null;
  const l = a && Lektionen.finde(a.lektion);
  const s = l && Lektionen.weg(l)[a.nr];
  el('ende-titel').textContent = 'Schritt geschafft';
  el('ende-text').textContent = [s ? `${s.name} ✓` : '', info].filter(Boolean).join(' – ');
  el('ende-sicher').textContent = Vokabeln.anzahlSicher();
  const heute = Speicher.daten.fortschritt.wegHeute;
  const anzahl = heute && heute.datum === Vokabeln.heute() ? heute.anzahl : 0;
  if (!geschafftZeigen(el('begleiter-ende'))) {
    Begleiter.zeigen(el('begleiter-ende'), anzahl && anzahl % 3 === 0
      ? { stimmung: 'ruhig', text: 'Schön gemacht! Eine kleine Pause hilft dem Gedächtnis. Weitermachen geht natürlich auch.' }
      : { stimmung: 'freut', text: 'Ein Schritt weiter – brava!' });
  }
  const n = naechsterSchritt();
  naechstesAnbieten(n);
  el('knopf-vorschlag').hidden = true;
  el('knopf-ende-start').textContent = n ? 'Für heute reicht’s' : 'Zur Startseite';
  zeige('ende');
}

// ---------- Festigen (vor neuen Wörtern, wenn es gerade schwer läuft) ----------

// Kurze Runde mit den schwersten Wörtern – ändert keine Fächer. Gilt als gemacht, sobald sie startet.
function starteFestigen(n) {
  Vokabeln.festigenGemacht(n.lektion.id, n.nr);
  const ids = Vokabeln.schwersteWoerter(7);
  if (!ids.length) { zeigeStart(); return; }
  lekt.offen = n.lektion;
  abfrage.weg = false;
  abfrage.festigen = true;
  abfrage.zurueck = '';
  abfrageBeginnen(Saetze.festigenAufgaben(ids), true);
  zeige('runde');
  zeigeSchritt();
}

// Nach dem Festigen: weiter zu den neuen Wörtern – und die Notiz schlägt eine Übung unter „Üben“ vor
function zeigeFestigenEnde() {
  abfrage.festigen = false;
  const g = new Set([...abfrage.gewertet, ...abfrage.kennen]).size;   // „wählen“ zählt in kennen
  el('ende-titel').textContent = 'Gefestigt';
  el('ende-text').textContent = `${g} ${g === 1 ? 'Wort' : 'Wörter'} gefestigt, ${abfrage.aufAnhieb} davon auf Anhieb gewusst.`;
  el('ende-sicher').textContent = Vokabeln.anzahlSicher();
  const v = Wiederholung.festigenVorschlag();
  const k = v.art === 'kapitel' ? Grammatik.kapitel(v.kapitel) : null;
  const vorschlag = k
    ? { name: `Grammatik „${k.titel}“`, knopf: 'Grammatik üben', los: () => oeffneKapitel(k, 'grammatik') }
    : v.art === 'hoeren'
      ? { name: 'Hören & Üben', knopf: 'Hören & Üben', los: () => starteHoeren() }
      : { name: 'deine Vokabeln im Vokabelkasten', knopf: 'Vokabelkasten', los: () => zeigeKasten() };
  Begleiter.zeigen(el('begleiter-ende'), {
    stimmung: 'freut',
    text: `Gut gefestigt! Wenn du magst, probier noch ${vorschlag.name} – oder mach gleich mit neuen Wörtern weiter.`,
  });
  naechstesAnbieten(naechsterSchritt());
  el('knopf-vorschlag').hidden = false;
  el('knopf-vorschlag').textContent = vorschlag.knopf;
  el('knopf-vorschlag').onclick = vorschlag.los;
  el('knopf-ende-start').textContent = 'Für heute reicht’s';
  zeige('ende');
}

// ---------- Startseite ----------

// Was „Los“ heute macht – steht unter der Fahrkarte der Reiseroute
function startHinweis() {
  const r = Vokabeln.rundeZusammenstellen();
  const { wiederholen } = r;
  // Mit offener Lektion kommen neue Wörter über die Schritte
  const mitWeg = Boolean(Lektionen.aktuelle());
  const jung = mitWeg ? [] : r.jung;
  const neu = mitWeg ? [] : r.neu;
  const teile = [];
  if (wiederholen.length) teile.push(`${wiederholen.length} ${wiederholen.length === 1 ? 'Vokabel' : 'Vokabeln'} zum Wiederholen`);
  if (jung.length) teile.push(`${jung.length} zum Kennenlernen`);
  if (neu.length) teile.push(`${neu.length} neue ${neu.length === 1 ? 'Wort' : 'Wörter'}`);
  const n = naechsterSchritt();
  // Der nächste Weg-Schritt steht schon auf der Fahrkarte – hier nicht noch einmal
  const nZeigen = n && n.art !== 'weg';
  const text = ((teile.length
    ? 'Heute zuerst: ' + teile.join(', ') + '.'
    : mitWeg ? '' : 'Keine Vokabeln fällig.')
    + (nZeigen ? ` ${teile.length ? 'Danach' : 'Als Nächstes'}: ${n.name}` : '')).trim();
  return { text, stelle: gemerkteStelle() };
}

function startHinweisZeigen(halt) {
  const { text, stelle } = startHinweis();
  const box = halt.querySelector('.route-hinweis');
  box.hidden = !text && !stelle;
  halt.querySelector('.route-heute').textContent = text;
  halt.querySelector('.route-heute').hidden = !text;
  const st = halt.querySelector('.route-stelle');
  st.hidden = !stelle;
  st.innerHTML = stelle ? '<strong>Du warst gerade hier:</strong> ' : '';
  if (stelle) st.append(stelleBeschreibung(stelle));
  halt.querySelector('.route-verwerfen').hidden = !stelle;
  halt.querySelector('.route-verwerfen').addEventListener('click', () => { stelleVergessen(); zeigeStart(); });
  halt.querySelector('.route-weiter').textContent = stelle ? 'Weitermachen' : 'Los';
}

// Startseite = Reiseroute „Il mio viaggio“ (seit 13.12.2026; vorher eigene Seite „Heute“)
function zeigeStart() {
  zeigeLeise();
  zeigeSicherErinnerung();
  if (!geschafftZeigen(el('begleiter-start'))) Begleiter.zeigen(el('begleiter-start'), Begleiter.startNachricht());
  lekt.offen = null;
  zeigeLektionen();
  zeige('lektionen');
}

// ---------- Vokabel-Abfrage ----------
//
// Eine Runde ist eine Liste von Schritten:
//   { art: 'frage', id }          → Wort schreiben (nur Wörter, die du schon kennst)
//   { art: 'deutsch', id }        → italienisches Wort sehen, deutsche Bedeutung aus Kacheln legen
//   { art: 'neu', id }            → neues Wort zeigen und vorlesen
//   { art: 'paare', ids }         → Wortpaare zuordnen
//   { art: 'waehlen', id, modus } → richtiges Wort antippen: zum deutschen Wort ('de') oder nach Gehör ('hoeren')
//   { art: 'satz', id, stufe, modus, satz, kacheln } → Satz-Aufgabe für Wörter mit Sätzen (siehe saetze.js)
//   { art: 'silben', id }         → deutsches Wort sehen, italienisches aus Silben legen (siehe silben.js)
// Neue Wörter werden erst geschrieben, wenn du sie ein paar Mal so geübt hast (siehe vokabeln.js).

// Silben bauen kommt für junge Wörter, die schon halb kennengelernt sind (kennen ab SILBEN_AB):
// Wörter ohne Sätze bekommen Silben statt Wählen (zählt fürs Kennenlernen),
// Wörter mit Sätzen zusätzlich (zählt nicht – sie steigen nur über die Satz-Treppe).
const SILBEN_AB = 3;
function silbenDran(id) {
  const k = Speicher.daten.karten[id];
  return Boolean(k && Vokabeln.istJung(k) && k.kennen >= SILBEN_AB && Silben.geeignet(Vokabeln.wort(id)));
}
function waehlenOderSilben(id, modus) {
  return silbenDran(id) ? { art: 'silben', id } : { art: 'waehlen', id, modus };
}
function silbenFuerSatzWoerter(ids) {
  return ids.filter((id) => Saetze.hat(id) && silbenDran(id)).map((id) => ({ art: 'silben', id }));
}

const abfrage = {
  schritte: [],
  pos: 0,
  geprueft: false,      // wurde die aktuelle Antwort schon geprüft?
  gewertet: new Set(),  // diese Wörter haben schon ihr Ergebnis für den Karteikasten
  aufAnhieb: 0,
  kennen: new Set(),    // diese Wörter hast du heute kennengelernt
  zweiterVersuch: new Set(),
  gewaehlt: null,
  paarFehler: new Set(),
};

// Neue Runde: Schritte setzen und alle Zähler auf Anfang
function abfrageBeginnen(schritte, ohneWertung) {
  abfrage.schritte = schritte;
  abfrage.ohneWertung = ohneWertung;
  abfrage.pos = 0;
  abfrage.gewertet = new Set();
  abfrage.aufAnhieb = 0;
  abfrage.kennen = new Set();
  abfrage.zweiterVersuch = new Set();
}

// Wählen-Aufgabe für junge Wörter: pro Runde kommen meist 2 Punkte dazu →
// abwechselnd erst lesen ('de'), nächstes Mal hören ('hoeren')
function waehlenModus(id) {
  const k = Speicher.daten.karten[id];
  const n = (k && k.kennen) || 0;
  return Lesen.kannSprechen && Math.floor(n / 2) % 2 === 1 ? 'hoeren' : 'de';
}

const el = (id) => document.getElementById(id);

// Runde für einen Schritt des Wegs:
//   woerter → neue Wörter zeigen, Wortpaare, wählen (Kennenlernen)
//   ueben   → junge Wörter wählen (+ Wortpaare), gelernte Italienisch → Deutsch (ohne Karteikasten-Wertung)
function wegRundenSchritte(s) {
  const karten = Speicher.daten.karten;
  const ids = s.ids.filter((id) => Vokabeln.wort(id));
  const jung = (id) => !karten[id] || Vokabeln.istJung(karten[id]);
  const ohneSatz = (id) => !Saetze.hat(id);
  if (s.art === 'woerter') {
    const neu = ids.filter((id) => !karten[id]);
    const ueben = ids.filter(jung);
    // Wörter mit Sätzen: Satz-Treppe (Stufe 0 vor den Wortpaaren, danach höchstens noch 1 Stufe)
    const satz = Saetze.rundenAufgaben([{ ids: ueben, maxStufen: 2 }]);
    return [
      ...neu.filter(ohneSatz).map((id) => ({ art: 'neu', id })),
      ...satz.vorne,
      ...(ueben.length ? [{ art: 'paare', ids: Vokabeln.paarJunge(ueben) }] : []),
      ...mischen([
        ...ueben.filter(ohneSatz).map((id) => waehlenOderSilben(id, waehlenModus(id))),
        ...silbenFuerSatzWoerter(ueben),
        ...satz.hinten,
      ]),
    ];
  }
  // Üben: neueste Wörter zuerst (stehen hinten im Schritt)
  const neueste = [...ids].reverse().filter((id) => karten[id]);
  const jungeIds = neueste.filter(jung).slice(0, 6);
  // Junge Wörter mit Sätzen: je ihre nächste Stufe (Stufe 0 kommt vor die Wortpaare)
  const satz = Saetze.rundenAufgaben([{ ids: jungeIds, maxStufen: 1 }]);
  const schritte = [
    ...(jungeIds.length ? [{ art: 'paare', ids: Vokabeln.paarJunge(jungeIds) }] : []),
    ...mischen([
      ...jungeIds.filter(ohneSatz).map((id) => waehlenOderSilben(id, waehlenModus(id))),
      ...silbenFuerSatzWoerter(jungeIds),
      ...satz.hinten,
    ]),
  ];
  // Gelernte Wörter der Lektion: mit Sätzen Stufe 1–3 reihum, sonst Italienisch → Deutsch
  let fertigeSaetze = 0;
  for (const id of neueste.filter((x) => !jung(x))) {
    if (satz.vorne.length + schritte.length >= 7) break;
    schritte.push(Saetze.hat(id)
      ? Saetze.aufgabe(id, 1 + (fertigeSaetze++ % 3), { ohneWertung: true })
      : { art: 'deutsch', id, ohneWertung: true });
  }
  // Damit Altes nicht vergessen wird: 3 Wörter aus früheren Lektionen oder „kenne ich“,
  // die schwächsten zuerst (niedriges Fach), mal lesen, mal schreiben – ändert keine Fächer
  for (const id of alteWoerter(ids, 3)) {
    schritte.push({ art: Math.random() < 0.5 ? 'deutsch' : 'frage', id, ohneWertung: true });
  }
  return [...satz.vorne, schritte[0], ...mischen(schritte.slice(1))].filter(Boolean);
}

// anzahl gelernte Wörter außerhalb von ohne: zufällig aus den 12 schwächsten (Fach, dann am längsten nicht dran)
function alteWoerter(ohne, anzahl) {
  const karten = Speicher.daten.karten;
  const nicht = new Set(ohne);
  const kandidaten = Object.entries(karten)
    .filter(([id, k]) => !nicht.has(id) && !Vokabeln.istJung(k) && Vokabeln.wort(id))
    .sort((a, b) => (a[1].fach || 1) - (b[1].fach || 1) || String(a[1].faellig).localeCompare(String(b[1].faellig)))
    .slice(0, 12)
    .map(([id]) => id);
  return mischen(kandidaten).slice(0, anzahl);
}

// optionen.ids: nur diese Wörter üben (z. B. einer erledigten Lektion) – zählt nicht für den Karteikasten
// optionen.weg: Schritt des Wegs (siehe wegRundenSchritte); optionen.nurFaellig: nur fällige Wörter
function starteRunde(optionen = {}) {
  abfrage.weg = Boolean(optionen.weg);
  abfrage.festigen = false;
  abfrage.zurueck = optionen.zurueck || '';     // 'kasten': nach der Runde zurück zum Vokabelkasten
  if (optionen.ids && optionen.wertung) {
    // Vokabelkasten „vorziehen“: wie fällige Wörter, zählt für die Fächer
    abfrageBeginnen(optionen.ids.filter((id) => Vokabeln.wort(id))
      .map((id) => ({ art: Vokabeln.richtungFuer(id) === 'de' ? 'deutsch' : 'frage', id })), false);
    if (!abfrage.schritte.length) return;
    zeige('runde');
    zeigeSchritt();
    return;
  }
  if (optionen.weg) {
    abfrageBeginnen(wegRundenSchritte(optionen.weg), false);
    if (!abfrage.schritte.length) { wegSchrittFertig(); zeigeWegEnde(); return; }
    zeige('runde');
    zeigeSchritt();
    return;
  }
  if (optionen.ids) {
    // Wörter mit Sätzen: ein Satz (Stufe 1–3 zufällig), ohne Wertung
    abfrageBeginnen(mischen(optionen.ids.filter((id) => Vokabeln.wort(id)))
      .map((id) => (Saetze.hat(id)
        ? Saetze.aufgabe(id, 1 + Math.floor(Math.random() * 3), { ohneWertung: true })
        : { art: Math.random() < 0.5 ? 'deutsch' : 'frage', id })), true);
    if (!abfrage.schritte.length) return;
    zeige('runde');
    zeigeSchritt();
    return;
  }
  const r = Vokabeln.rundeZusammenstellen();
  const { wiederholen } = r;
  const jung = optionen.nurFaellig ? [] : r.jung;
  const neu = optionen.nurFaellig ? [] : r.neu;
  const ueben = [...jung, ...neu];
  // Wörter mit Sätzen: Satz-Treppe statt neu/wählen (neue Wörter 2 Stufen, junge 1 Stufe)
  const ohneSatz = (id) => !Saetze.hat(id);
  const satz = Saetze.rundenAufgaben([{ ids: neu, maxStufen: 2 }, { ids: jung, maxStufen: 1 }]);
  abfrageBeginnen([
    ...wiederholen.map((id) => ({ art: Vokabeln.richtungFuer(id) === 'de' ? 'deutsch' : 'frage', id })),
    ...neu.filter(ohneSatz).map((id) => ({ art: 'neu', id })),
    ...satz.vorne,
    ...(ueben.length ? [{ art: 'paare', ids: Vokabeln.paarJunge(ueben) }] : []),
    ...mischen([
      ...ueben.filter(ohneSatz).map((id) => waehlenOderSilben(id, waehlenModus(id))),
      ...silbenFuerSatzWoerter(ueben),
      ...satz.hinten,
    ]),
  ], false);
  if (!abfrage.schritte.length) return beendeRunde();
  zeige('runde');
  zeigeSchritt();
}

// Antwort-Möglichkeiten zum Wählen: das richtige Wort + 3 andere (am liebsten gleiches Thema)
function auswahlFuer(w) {
  const gleich = WORTSCHATZ.filter((x) => x.id !== w.id && x.thema && x.thema === w.thema);
  const andere = WORTSCHATZ.filter((x) => x.id !== w.id);
  const falsche = [];
  for (const x of [...mischen(gleich), ...mischen(andere)]) {
    if (falsche.length === 3) break;
    // nie ein Wort mit gleicher Bedeutung (sonst wären zwei Antworten richtig)
    if (x.it !== w.it && !falsche.some((f) => f.it === x.it) && !Vokabeln.mehrdeutig(x, [w, ...falsche])) falsche.push(x);
  }
  return mischen([w, ...falsche]);
}

// wort: true = einzelnes Wort → Stimme nach Geschlecht (männlich/weiblich, falls eingestellt)
function sprichWort(text, langsam = false, wort = true) {
  if (!Lesen.kannSprechen) return;
  vorlesenStopp();
  Lesen.sprich(text, null, { langsam, wort });
}

function zeigeSchritt() {
  // Satz-Aufgabe: Stufe noch aktuell? Sonst neue Aufgabe; fertige Wörter überspringen
  while (abfrage.pos < abfrage.schritte.length && abfrage.schritte[abfrage.pos].art === 'satz') {
    const neu = Saetze.aktualisieren(abfrage.schritte[abfrage.pos]);
    if (neu) { abfrage.schritte[abfrage.pos] = neu; break; }
    abfrage.pos += 1;
  }
  if (abfrage.pos >= abfrage.schritte.length) { beendeRunde(); return; }
  stelleMerken('runde');
  const schritt = abfrage.schritte[abfrage.pos];
  const zaehlt = (s) => s.art !== 'neu';
  const gesamt = abfrage.schritte.filter(zaehlt).length;
  const erledigt = abfrage.schritte.slice(0, abfrage.pos).filter(zaehlt).length;
  el('abfrage-stand').textContent = zaehlt(schritt) ? `${erledigt + 1} von ${gesamt}` : '';

  abfrage.geprueft = false;
  abfrage.gewaehlt = null;
  el('rueckmeldung').hidden = true;
  el('knopf-pruefen').textContent = 'Prüfen';
  el('knopf-pruefen').hidden = false;
  el('loesung-neu').hidden = true;
  el('abfrage-form').hidden = true;
  el('knopf-weiss-nicht').hidden = true;
  el('runde-auswahl').hidden = true;
  el('runde-paare').hidden = true;
  el('runde-hoer').hidden = true;
  el('runde-kacheln').hidden = true;
  el('frage-wort').hidden = false;
  el('frage-wort').lang = 'de';
  el('frage-wort').classList.remove('frage-satz');
  el('loesung-neu').lang = 'it';
  el('loesung-neu').classList.remove('satz-nachschlag');
  el('runde-ablage').lang = 'de';
  el('runde-vorrat').lang = 'de';
  const eingabe = el('abfrage-eingabe');
  eingabe.value = '';
  eingabe.readOnly = false;

  if (schritt.art === 'satz') {
    zeigeSatz(schritt);
  } else if (schritt.art === 'neu') {
    const w = Vokabeln.wort(schritt.id);
    Vokabeln.aufnehmen(w.id);
    el('frage-art').textContent = 'Neues Wort – erst einmal nur ansehen und anhören';
    el('frage-wort').textContent = w.de;
    el('loesung-neu').textContent = w.it;
    el('loesung-neu').hidden = false;
    el('runde-hoer').hidden = !Lesen.kannSprechen;
    el('knopf-pruefen').textContent = 'Weiter';
    abfrage.geprueft = true;          // „Weiter“ geht direkt weiter
    sprichWort(w.it);
  } else if (schritt.art === 'frage') {
    const w = Vokabeln.wort(schritt.id);
    el('frage-art').textContent = 'Auf Italienisch?';
    el('frage-wort').textContent = w.de;
    el('abfrage-form').hidden = false;
    el('knopf-weiss-nicht').hidden = false;
    eingabe.focus();
  } else if (schritt.art === 'deutsch') {
    const w = Vokabeln.wort(schritt.id);
    el('frage-art').textContent = 'Was heißt das auf Deutsch?';
    el('frage-wort').textContent = w.it;
    el('frage-wort').lang = 'it';
    el('runde-hoer').hidden = !Lesen.kannSprechen;
    Kacheln.fuellen(el('runde-vorrat'), el('runde-ablage'), Vokabeln.deutschKacheln(w).kacheln, () => abfrage.geprueft);
    el('runde-kacheln').hidden = false;
    el('knopf-weiss-nicht').hidden = false;
  } else if (schritt.art === 'silben') {
    const w = Vokabeln.wort(schritt.id);
    el('frage-art').textContent = 'Bau das Wort aus Silben';
    el('frage-wort').textContent = w.de;
    el('runde-ablage').lang = 'it';
    el('runde-vorrat').lang = 'it';
    Kacheln.fuellen(el('runde-vorrat'), el('runde-ablage'), Silben.kacheln(w).kacheln, () => abfrage.geprueft);
    el('runde-kacheln').hidden = false;
    el('knopf-weiss-nicht').hidden = false;
  } else if (schritt.art === 'waehlen') {
    const w = Vokabeln.wort(schritt.id);
    const box = el('runde-auswahl');
    box.innerHTML = '';
    if (schritt.modus === 'hoeren') {
      el('frage-art').textContent = 'Hör zu: Welches Wort ist es?';
      el('frage-wort').hidden = true;
      el('runde-hoer').hidden = false;
      sprichWort(w.it);
    } else {
      el('frage-art').textContent = 'Welches Wort passt?';
      el('frage-wort').textContent = w.de;
    }
    for (const x of auswahlFuer(w)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'antwort';
      b.textContent = x.it;
      b.addEventListener('click', () => waehlen(b, x.id === w.id, w));
      box.appendChild(b);
    }
    box.hidden = false;
    el('knopf-pruefen').hidden = true;      // Antippen genügt
  } else {
    // Wortpaare
    el('frage-art').textContent = 'Finde die Paare: erst links, dann rechts antippen.';
    el('frage-wort').hidden = true;
    abfrage.paarFehler = new Set();
    const woerter = schritt.ids.map((id) => Vokabeln.wort(id)).filter(Boolean);
    // Bis 5 Paare mit Wörtern auffüllen, die du schon gelernt hast – jedes Mal zufällig andere
    for (const x of paarFueller(woerter.map((w) => w.id), 5 - woerter.length)) woerter.push(x);
    const kurz = (de) => de.replace(/\s*\([^)]*\)/g, '').split(';')[0].trim();
    paareFuellen(el('runde-paare-it'), el('runde-paare-de'),
      woerter.map((x) => ({ id: x.id, it: x.it, de: kurz(x.de) })), rundePaarTippen);
    el('runde-paare').hidden = false;
    el('knopf-pruefen').hidden = true;      // fertig, wenn alle Paare gefunden sind
  }
}

// ---------- Satz-Aufgaben (Wörter mit Sätzen, siehe saetze.js) ----------

// Kacheln in den Vorrat legen (lang: Sprache der Kacheln)
function rundeKachelnFuellen(woerter, lang) {
  el('runde-ablage').lang = lang;
  el('runde-vorrat').lang = lang;
  Kacheln.fuellen(el('runde-vorrat'), el('runde-ablage'), woerter, () => abfrage.geprueft);
  el('runde-kacheln').hidden = false;
}

// Italienischer Satz, jedes Wort antippbar (Bedeutung erscheint darunter), das Lernwort hervorgehoben
function satzAnzeigen(a) {
  const ziel = el('frage-wort');
  ziel.innerHTML = '';
  ziel.lang = 'it';
  ziel.classList.add('frage-satz');
  const lern = Saetze.fundstelle(a.satz.it, a.satz.form);
  const w = Vokabeln.wort(a.id);
  let pos = 0;
  for (const st of Lesen.stuecke(a.satz.it)) {
    const start = pos;
    pos += st.text.length;
    if (!st.wort) { ziel.appendChild(document.createTextNode(st.text)); continue; }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'satz-wort';
    b.textContent = st.text;
    const istLern = lern && start >= lern.start && start < lern.ende;
    if (istLern) b.classList.add('lernwort');
    b.addEventListener('click', () => {
      let it = st.text;
      let de = 'nicht gefunden';
      if (istLern && w) { it = w.it; de = w.de; } else {
        const r = Lesen.nachschlagen(st.text);
        if (r) { it = r.grundform; de = r.bedeutung; }
      }
      const box = el('loesung-neu');
      box.lang = 'de';
      box.classList.add('satz-nachschlag');
      box.innerHTML = '';
      const s = document.createElement('span');
      s.lang = 'it';
      s.textContent = it;
      box.append(s, ` = ${de}`);
      box.hidden = false;
      sprichWort(st.text);
    });
    ziel.appendChild(b);
  }
}

function zeigeSatz(a) {
  if (a.modus === 'kennen') Vokabeln.aufnehmen(a.id);
  el('knopf-weiss-nicht').hidden = false;
  if (a.modus === 'kennen' || a.modus === 'de') {
    el('frage-art').textContent = a.modus === 'kennen'
      ? 'Neues Wort im Satz – was heißt der Satz?'
      : 'Was heißt der Satz?';
    satzAnzeigen(a);
    rundeKachelnFuellen(a.kacheln, 'de');
    if (a.modus === 'kennen') {
      el('runde-hoer').hidden = !Lesen.kannSprechen;
      sprichWort(a.satz.it, false, false);
    }
  } else if (a.modus === 'hoeren') {
    el('frage-art').textContent = 'Hör zu und leg den Satz';
    el('frage-wort').hidden = true;
    el('runde-hoer').hidden = false;
    rundeKachelnFuellen(a.kacheln, 'it');
    sprichWort(a.satz.it, false, false);
  } else if (a.modus === 'luecke') {
    // Deutscher Satz dazu: sonst ist z. B. bei Verben ohne Subjekt nicht klar, welche Person gemeint ist
    el('frage-art').textContent = `Was fehlt? Schreib es auf Italienisch. „${a.satz.de}“`;
    el('frage-wort').lang = 'it';
    el('frage-wort').classList.add('frage-satz');
    const hinweis = Saetze.hinweis(a);
    el('frage-wort').textContent = Saetze.lueckenSatz(a) + (hinweis ? ` (${hinweis})` : '');
    el('abfrage-form').hidden = false;
    el('abfrage-eingabe').focus();
  } else {
    el('frage-art').textContent = 'Auf Italienisch?';
    el('frage-wort').classList.add('frage-satz');
    el('frage-wort').textContent = a.satz.de;
    rundeKachelnFuellen(a.kacheln, 'it');
  }
}

function pruefenSatz(weissNicht) {
  const a = abfrage.schritte[abfrage.pos];
  const luecke = a.modus === 'luecke';
  const eingabe = el('abfrage-eingabe');
  const antwort = luecke
    ? eingabe.value.trim()
    : [...el('runde-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
  if (!weissNicht && !antwort.length) { if (luecke) eingabe.focus(); return; }
  const ergebnis = weissNicht ? { stufe: 'falsch', hinweis: '' }
    : luecke ? Saetze.pruefeLuecke(a, antwort)
      : { stufe: Saetze.pruefe(a, antwort) ? 'richtig' : 'falsch', hinweis: '' };
  const gut = ergebnis.stufe !== 'falsch';

  Vokabeln.ergebnisZaehlen(gut);
  Wiederholung.fehlerMerken(a, gut);
  Fehlertagebuch.antwort({ art: 'wort', id: a.id }, gut, {
    getippt: antwort, weissNicht,
    richtig: luecke ? a.satz.form : ['de', 'kennen'].includes(a.modus) ? a.satz.de : a.satz.it,
  });
  // „Wörter üben“ einer erledigten Lektion: zählt für den Abschluss-Text
  if (abfrage.ohneWertung && !abfrage.gewertet.has(a.id)) {
    abfrage.gewertet.add(a.id);
    if (gut) abfrage.aufAnhieb += 1;
  }
  if (Saetze.stufeGeschafft(a, gut, abfrage.ohneWertung)) abfrage.kennen.add(a.id);
  // Nicht gewusst: einmal pro Wort und Stufe später noch einmal, mit einem anderen Satz
  const merker = `satz:${a.id}:${a.stufe}`;
  let nochmal = false;
  if (!gut && !abfrage.zweiterVersuch.has(merker)) {
    abfrage.zweiterVersuch.add(merker);
    const neu = Saetze.aufgabe(a.id, a.stufe, { ohneWertung: a.ohneWertung });
    if (neu) { abfrage.schritte.push(neu); nochmal = true; }
  }

  const box = el('rueckmeldung');
  box.classList.toggle('falsch', !gut);
  el('rueck-titel').textContent = ergebnis.stufe === 'richtig' ? 'Richtig.'
    : ergebnis.stufe === 'fast' ? 'Fast richtig – zählt.'
      : weissNicht ? 'So heißt der Satz:' : 'Noch nicht.';
  // Nichts wiederholen, was schon oben steht: richtig → nur Hinweis (beim Hören die Bedeutung),
  // fast/falsch → nur die richtige Antwort in der gesuchten Sprache.
  const text = el('rueck-text');
  text.innerHTML = '';
  if (ergebnis.hinweis) text.append(ergebnis.hinweis, document.createElement('br'));
  const antwortDeutsch = a.modus === 'kennen' || a.modus === 'de';
  if (ergebnis.stufe !== 'richtig') {
    const antwort = document.createElement('strong');
    antwort.lang = antwortDeutsch ? 'de' : 'it';
    antwort.textContent = antwortDeutsch ? a.satz.de : a.satz.it;
    text.append(antwort);
  } else if (a.modus === 'hoeren') {
    text.append(a.satz.de);                        // gehört, nicht gelesen: die Bedeutung ist neu
  }
  if (nochmal) text.append(document.createElement('br'), 'Kommt gleich noch einmal.');
  text.hidden = !text.textContent.trim();
  box.hidden = false;

  el('runde-ablage').classList.add('fertig');
  eingabe.readOnly = true;
  el('knopf-weiss-nicht').hidden = true;
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').focus();
  abfrage.geprueft = true;
  if (a.modus !== 'hoeren' && a.modus !== 'kennen') sprichWort(a.satz.it, false, false);
  if (gut) autoWeiter(text.hidden ? 2000 : 3000);
}

function pruefenDeutsch(weissNicht) {
  const schritt = abfrage.schritte[abfrage.pos];
  const w = Vokabeln.wort(schritt.id);
  const gelegt = [...el('runde-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
  if (!weissNicht && !gelegt.length) return;
  const gewusst = !weissNicht && Vokabeln.pruefeDeutsch(gelegt, w);
  Fehlertagebuch.antwort({ art: 'wort', id: w.id }, gewusst, { getippt: gelegt, richtig: Vokabeln.deutschZiel(w.de), weissNicht });

  if (!abfrage.gewertet.has(w.id)) {
    abfrage.gewertet.add(w.id);
    if (!abfrage.ohneWertung && !schritt.ohneWertung) Vokabeln.eintragen(w.id, gewusst, 'de');
    Vokabeln.ergebnisZaehlen(gewusst);
    if (gewusst) abfrage.aufAnhieb += 1;
  }
  if (!gewusst) abfrage.schritte.push({ art: 'deutsch', id: w.id, ohneWertung: schritt.ohneWertung });

  const loesung = Vokabeln.deutschZiel(w.de).join(' ');
  el('rueckmeldung').classList.toggle('falsch', !gewusst);
  el('rueck-titel').textContent = gewusst ? 'Richtig.' : weissNicht ? 'Das heißt:' : 'Noch nicht.';
  el('rueck-text').textContent = gewusst
    ? (w.de !== loesung ? w.de : '')
    : `${weissNicht ? '' : 'Richtig ist: '}${loesung}. Kommt gleich noch einmal.`;
  el('rueck-text').hidden = !el('rueck-text').textContent;
  el('rueckmeldung').hidden = false;
  el('runde-ablage').classList.add('fertig');
  el('knopf-weiss-nicht').hidden = true;
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').focus();
  abfrage.geprueft = true;
  if (gewusst) autoWeiter(el('rueck-text').hidden ? 1200 : 2200);
}

// Silben bauen: richtig → zählt fürs Kennenlernen (nur Wörter ohne Sätze), falsch → später noch einmal
function pruefenSilben(weissNicht) {
  const schritt = abfrage.schritte[abfrage.pos];
  const w = Vokabeln.wort(schritt.id);
  const gelegt = [...el('runde-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
  if (!weissNicht && !gelegt.length) return;
  const gewusst = !weissNicht && Silben.pruefe(gelegt, w);

  Vokabeln.ergebnisZaehlen(gewusst);
  if (gewusst && !abfrage.ohneWertung && !schritt.ohneWertung && !Saetze.hat(w.id)) {
    Vokabeln.kennenGelernt(w.id);
    abfrage.kennen.add(w.id);
  }
  const merker = `silben:${w.id}`;
  const nochmal = !gewusst && !abfrage.zweiterVersuch.has(merker);
  if (nochmal) {
    abfrage.zweiterVersuch.add(merker);
    abfrage.schritte.push({ art: 'silben', id: w.id, ohneWertung: schritt.ohneWertung });
  }

  el('rueckmeldung').classList.toggle('falsch', !gewusst);
  el('rueck-titel').textContent = gewusst ? 'Richtig.' : weissNicht ? 'So heißt es:' : 'Noch nicht.';
  const text = el('rueck-text');
  text.innerHTML = '';
  if (!gewusst) {
    const antwort = document.createElement('strong');
    antwort.lang = 'it';
    antwort.textContent = Silben.teilen(w.it).join(' · ');
    text.append(antwort);
    if (nochmal) text.append(document.createElement('br'), 'Kommt gleich noch einmal.');
  }
  text.hidden = !text.textContent;
  el('rueckmeldung').hidden = false;
  el('runde-ablage').classList.add('fertig');
  el('knopf-weiss-nicht').hidden = true;
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').focus();
  abfrage.geprueft = true;
  sprichWort(w.it);
  if (gewusst) autoWeiter(1500);
}

function waehlen(knopf, richtig, w) {
  if (abfrage.geprueft) return;
  abfrage.geprueft = true;
  el('runde-auswahl').querySelectorAll('.antwort').forEach((b) => {
    if (b.textContent === w.it) b.classList.add('richtig');
  });
  if (!richtig) knopf.classList.add('falsch');
  Vokabeln.ergebnisZaehlen(richtig);
  if (richtig) {
    Vokabeln.kennenGelernt(w.id);
    abfrage.kennen.add(w.id);
  } else if (!abfrage.zweiterVersuch.has(w.id)) {
    // Nicht schlimm: später in der Runde noch einmal, ohne Wertung
    abfrage.zweiterVersuch.add(w.id);
    const s = abfrage.schritte[abfrage.pos];
    abfrage.schritte.push({ art: 'waehlen', id: w.id, modus: s.modus });
  }
  const box = el('rueckmeldung');
  box.classList.toggle('falsch', !richtig);
  el('rueck-titel').textContent = richtig ? 'Richtig.' : 'Das war es nicht.';
  el('rueck-text').textContent = `${w.it} = ${w.de}`;
  el('rueck-text').hidden = false;
  box.hidden = false;
  sprichWort(w.it);
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').hidden = false;
  el('knopf-pruefen').focus();
  if (richtig) autoWeiter(1800);
}

// anzahl Wörter zum Auffüllen der Wortpaare: erst gelernte Wörter (Karte, nicht mehr jung),
// dann Wörter aus Lektionen bis zur aktuellen, notfalls A1-Wörter – immer zufällig gemischt.
function paarFueller(schonDa, anzahl) {
  if (anzahl <= 0) return [];
  const karten = Speicher.daten.karten;
  const nicht = new Set(schonDa);
  const schonWoerter = schonDa.map((id) => Vokabeln.wort(id)).filter(Boolean);
  const gelernt = Vokabeln.langeNichtGesehen(Object.keys(karten).filter((id) => !Vokabeln.istJung(karten[id])), anzahl * 2);
  const akt = Lektionen.aktuelle();
  const bisher = Lektionen.alle().filter((l) => !akt || l.nr <= akt.nr).flatMap((l) => l.wortIds);
  const a1 = WORTSCHATZ.filter((w) => w.stufe === 'A1').map((w) => w.id);
  const ergebnis = [];
  for (const id of [...gelernt, ...mischen(bisher), ...mischen(a1)]) {
    if (ergebnis.length >= anzahl) break;
    const w = Vokabeln.wort(id);
    if (!w || nicht.has(id) || ergebnis.some((x) => x.it === w.it)) continue;
    if (Vokabeln.mehrdeutig(w, [...schonWoerter, ...ergebnis])) continue;   // zwei gleiche deutsche Seiten wären verwirrend
    nicht.add(id);
    ergebnis.push(w);
  }
  return ergebnis;
}

function rundePaarTippen(b) {
  const vorher = abfrage.gewaehlt;
  if (!vorher || vorher.dataset.seite === b.dataset.seite) {
    if (vorher) vorher.classList.remove('gewaehlt');
    abfrage.gewaehlt = b;
    b.classList.add('gewaehlt');
    if (b.dataset.seite === 'it') sprichWort(b.textContent);
    return;
  }
  vorher.classList.remove('gewaehlt');
  abfrage.gewaehlt = null;
  if (vorher.dataset.id === b.dataset.id) {
    vorher.classList.add('passt');
    b.classList.add('passt');
    Vokabeln.gesehen(b.dataset.id);          // Vokabelkasten: kam gerade dran
    if (!document.querySelector('#runde-paare .paar:not(.passt)')) rundePaareFertig();
  } else {
    abfrage.paarFehler.add(vorher.dataset.id);
    abfrage.paarFehler.add(b.dataset.id);
    for (const x of [vorher, b]) {
      x.classList.add('daneben');
      setTimeout(() => x.classList.remove('daneben'), 600);
    }
  }
}

function rundePaareFertig() {
  const schritt = abfrage.schritte[abfrage.pos];
  // Wörter, die ohne Fehler zugeordnet wurden, zählen fürs Kennenlernen
  for (const id of schritt.ids) {
    // Wörter mit Sätzen steigen nur über die Satz-Aufgaben (Stufe 0 zählt erst, wenn die Kacheln stimmen)
    if (!abfrage.paarFehler.has(id) && !Saetze.hat(id)) {
      Vokabeln.kennenGelernt(id);
      abfrage.kennen.add(id);
    }
  }
  abfrage.geprueft = true;
  const box = el('rueckmeldung');
  box.classList.remove('falsch');
  el('rueck-titel').textContent = 'Alle Paare gefunden.';
  el('rueck-text').hidden = true;
  box.hidden = false;
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').hidden = false;
}

// Satz-Aufgaben: den ganzen Satz sprechen (ohne Wort-Stimme), sonst das Wort
el('runde-play').addEventListener('click', () => {
  const s = abfrage.schritte[abfrage.pos];
  if (s && s.art === 'satz') sprichWort(s.satz.it, false, false);
  else if (s && s.id) sprichWort(Vokabeln.wort(s.id).it);
});
el('runde-langsam').addEventListener('click', () => {
  const s = abfrage.schritte[abfrage.pos];
  if (s && s.art === 'satz') sprichWort(s.satz.it, true, false);
  else if (s && s.id) sprichWort(Vokabeln.wort(s.id).it, true);
});

// Zwei leicht verwechselte Wörter (unterschiede.js): je eine Zeile „come va? ist allgemeiner …“
function unterschiedHtml(paar) {
  return paar.map((u) => `<strong lang="it">${u.it}</strong> ${u.wann}${/[.!?“)]$/.test(u.wann) ? '' : '.'}<br>`).join('');
}

function pruefen(weissNicht = false) {
  const schritt = abfrage.schritte[abfrage.pos];
  if (schritt.art === 'deutsch') return pruefenDeutsch(weissNicht);
  if (schritt.art === 'silben') return pruefenSilben(weissNicht);
  if (schritt.art === 'satz') return pruefenSatz(weissNicht);
  const w = Vokabeln.wort(schritt.id);
  const eingabe = el('abfrage-eingabe');
  const text = eingabe.value.trim();
  if (!weissNicht && !text) { eingabe.focus(); return; }

  // „Weiß ich nicht“, aber im Feld steht schon die richtige Antwort (z. B. Knopf verfehlt): zählt wie Prüfen
  let ergebnis = { stufe: 'falsch', hinweis: '' };
  if (!weissNicht) ergebnis = Vokabeln.pruefeUebersetzung(text, w);
  else if (text) {
    const r = Vokabeln.pruefeUebersetzung(text, w);
    if (r.stufe !== 'falsch' && r.stufe !== 'andere') { ergebnis = r; weissNicht = false; }
  }
  // Anderes Wort mit gleicher Bedeutung, aber die Frage meint ein bestimmtes: nicht falsch – noch einmal versuchen
  if (ergebnis.stufe === 'andere') {
    const box = el('rueckmeldung');
    box.classList.remove('falsch');
    el('rueck-titel').textContent = 'Gute Idee!';
    el('rueck-text').innerHTML = ergebnis.unterschied
      ? `${unterschiedHtml(ergebnis.unterschied)}Gesucht ist hier „${w.de}“. Versuch es noch einmal.`
      : `<strong lang="it">${ergebnis.wort}</strong> heißt auch so – hier ist ein anderes Wort gemeint`
        + `${ergebnis.tipp ? ` (${ergebnis.tipp})` : ''}. Versuch es noch einmal.`;
    el('rueck-text').hidden = false;
    box.hidden = false;
    eingabe.select();
    return;
  }
  const gewusst = ergebnis.stufe !== 'falsch';
  Fehlertagebuch.antwort({ art: 'wort', id: w.id }, gewusst,
    { getippt: text, richtig: w.it, weissNicht, verwechslung: Boolean(ergebnis.anders) });

  // Nur der erste Versuch zählt für den Karteikasten.
  if (!abfrage.gewertet.has(w.id)) {
    abfrage.gewertet.add(w.id);
    if (!abfrage.ohneWertung && !schritt.ohneWertung) Vokabeln.eintragen(w.id, gewusst, 'it');
    Vokabeln.ergebnisZaehlen(gewusst);
    if (gewusst) abfrage.aufAnhieb += 1;
  }
  // Nicht gewusst: am Ende der Runde noch einmal fragen.
  if (!gewusst) abfrage.schritte.push({ art: 'frage', id: w.id, ohneWertung: schritt.ohneWertung });

  const box = el('rueckmeldung');
  box.classList.toggle('falsch', !gewusst);
  const loesung = `<strong lang="it">${w.it}</strong>`;
  const auch = ergebnis.auch
    ? ` Gesucht war ${loesung} – <span lang="it">${ergebnis.auch}</span> passt auch.`
      + (ergebnis.unterschied ? `<br>${unterschiedHtml(ergebnis.unterschied)}` : '')
    : '';
  if (ergebnis.stufe === 'richtig') {
    el('rueck-titel').textContent = 'Richtig.';
    el('rueck-text').innerHTML = auch.trim();
  } else if (ergebnis.auch) {
    el('rueck-titel').textContent = 'Fast richtig – zählt.';
    el('rueck-text').innerHTML = `${ergebnis.hinweis}${auch}`;
  } else if (ergebnis.stufe === 'fast') {
    el('rueck-titel').textContent = 'Fast richtig – zählt.';
    el('rueck-text').innerHTML = `${ergebnis.hinweis} Genau: ${loesung}`;
  } else if (weissNicht) {
    el('rueck-titel').textContent = 'So heißt es:';
    el('rueck-text').innerHTML = `${loesung}<br>Kommt gleich noch einmal.`;
  } else if (ergebnis.anders) {
    // Das Getippte ist selbst eine Vokabel: sagen, was sie heißt
    el('rueck-titel').textContent = 'Noch nicht.';
    el('rueck-text').innerHTML = `<span lang="it">${ergebnis.anders.it}</span> heißt „${ergebnis.anders.de}“.`
      + `<br>Gesucht war „${w.de}“: ${loesung}<br>Kommt gleich noch einmal.`;
  } else {
    el('rueck-titel').textContent = 'Noch nicht.';
    el('rueck-text').innerHTML = `${ergebnis.hinweis ? ergebnis.hinweis + ' ' : ''}Richtig ist: ${loesung}<br>Kommt gleich noch einmal.`;
  }
  el('rueck-text').hidden = !el('rueck-text').innerHTML;
  box.hidden = false;

  eingabe.readOnly = true;
  el('knopf-weiss-nicht').hidden = true;
  el('knopf-pruefen').textContent = 'Weiter';
  el('knopf-pruefen').focus();
  abfrage.geprueft = true;
  if (ergebnis.stufe === 'richtig') autoWeiter(ergebnis.auch ? 2500 : 1200);
}

// Richtig gelöst: nach kurzer Pause geht es von selbst weiter.
// Bei Fehlern bleibt die Lösung stehen, bis du weitertippst.
function autoWeiter(ms = 1200) {
  const pos = abfrage.pos;
  clearTimeout(abfrage.autoZeit);
  abfrage.autoZeit = setTimeout(() => {
    if (abfrage.pos === pos && abfrage.geprueft && !el('screen-runde').hidden) { tippSperre(); weiter(); }
  }, ms);
}

// Geht die App von selbst weiter, wollte man vielleicht gerade „Weiter“ tippen – dieser Tipp
// würde sonst die nächste Aufgabe treffen (z. B. „Weiß ich nicht“). Kurz alle Tipps ignorieren.
let tippGesperrtBis = 0;
function tippSperre(ms = 700) { tippGesperrtBis = Date.now() + ms; }
for (const id of ['screen-runde', 'screen-aufgaben']) {
  for (const art of ['click', 'submit']) {
    el(id).addEventListener(art, (e) => {
      if (Date.now() < tippGesperrtBis) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }
}

function weiter() {
  clearTimeout(abfrage.autoZeit);
  abfrage.pos += 1;
  if (abfrage.pos >= abfrage.schritte.length) beendeRunde();
  else zeigeSchritt();
}

function beendeRunde() {
  clearTimeout(abfrage.autoZeit);
  const zuEnde = abfrage.pos >= abfrage.schritte.length;
  if (zuEnde) stelleVergessen('runde');   // „Beenden“ mittendrin: Stelle bleibt
  if (abfrage.zurueck === 'tagebuch') { zeigeTagebuch(); return; }
  if (abfrage.zurueck === 'kasten') {
    const n = abfrage.gewertet.size;
    zeigeKasten(n ? `Gerade geübt: ${n} ${n === 1 ? 'Wort' : 'Wörter'}, ${abfrage.aufAnhieb} davon auf Anhieb gewusst.` : '');
    return;
  }
  el('knopf-vorschlag').hidden = true;
  if (abfrage.festigen) {
    if (zuEnde) zeigeFestigenEnde(); else zeigeStart();
    return;
  }
  // Schritt des Wegs: zu Ende gespielt → Schritt gemacht; mittendrin beendet → Startseite (Weitermachen)
  if (abfrage.weg) {
    if (!zuEnde) { zeigeStart(); return; }
    lektionenPruefen();
    wegSchrittFertig();
    zeigeWegEnde(abfrage.kennen.size ? `${abfrage.kennen.size} ${abfrage.kennen.size === 1 ? 'Wort' : 'Wörter'} weiter kennengelernt` : '');
    return;
  }
  // „Wörter üben“ einer erledigten Lektion: kurzer Abschluss, zurück zur Lektion
  if (abfrage.ohneWertung) {
    el('ende-titel').textContent = 'Fertig geübt';
    el('ende-text').textContent = `${abfrage.gewertet.size} ${abfrage.gewertet.size === 1 ? 'Wort' : 'Wörter'} geübt, ${abfrage.aufAnhieb} davon auf Anhieb gewusst. Das zählt nicht für den Karteikasten.`;
    el('ende-sicher').textContent = Vokabeln.anzahlSicher();
    Begleiter.zeigen(el('begleiter-ende'), { stimmung: 'freut', text: 'Schön, dass du wiederholst!' });
    el('ende-naechstes').hidden = true;
    el('knopf-naechstes').hidden = false;
    el('knopf-naechstes').textContent = 'Zurück zur Lektion';
    el('knopf-naechstes').onclick = zurueckZurLektion;
    el('knopf-ende-start').textContent = 'Zur Startseite';
    zeige('ende');
    return;
  }
  const anzahl = abfrage.gewertet.size;
  const kennen = abfrage.kennen.size;
  if (anzahl === 0 && kennen === 0) {
    el('ende-titel').textContent = 'Alles erledigt';
    el('ende-text').textContent = 'Heute ist keine Vokabel fällig. Morgen geht es weiter.';
  } else {
    el('ende-titel').textContent = 'Fertig für heute';
    const teile = [];
    if (anzahl) teile.push(`${anzahl} ${anzahl === 1 ? 'Wort' : 'Wörter'} geschrieben, ${abfrage.aufAnhieb} davon auf Anhieb gewusst`);
    if (kennen) teile.push(`${kennen} ${kennen === 1 ? 'Wort' : 'Wörter'} weiter kennengelernt`);
    el('ende-text').textContent = teile.join('. ') + '.';
  }
  el('ende-sicher').textContent = Vokabeln.anzahlSicher();
  lektionenPruefen();
  const allesGeuebt = anzahl === 0 && kennen === 0;
  if (allesGeuebt) {
    el('ende-titel').textContent = 'Für heute alles geübt';
    el('ende-text').textContent = 'Alle Wörter für heute sind geübt. Morgen geht es weiter.';
  }
  if (!geschafftZeigen(el('begleiter-ende'))) {
    Begleiter.zeigen(el('begleiter-ende'), anzahl
      ? Begleiter.endeNachricht(anzahl, abfrage.aufAnhieb)
      : kennen
        ? { stimmung: 'freut', text: 'Schön! Neue Wörter erst kennenlernen – geschrieben wird später.' }
        : { stimmung: 'ruhig', text: 'Für heute hast du alles geübt. Morgen kommt Neues – bis dahin passt mein Vorschlag.' });
  }

  // Teil 2 der Runde: der nächste Teil der Lektion (oder etwas zum freien Üben)
  const n = naechsterSchritt();
  naechstesAnbieten(n);
  el('knopf-ende-start').textContent = n ? 'Für heute reicht’s' : 'Zur Startseite';
  if (n && anzahl > 0) el('ende-titel').textContent = 'Vokabeln geschafft';
  zeige('ende');
}

el('knopf-pruefen').addEventListener('click', () => (abfrage.geprueft ? weiter() : pruefen()));
el('knopf-weiss-nicht').addEventListener('click', () => pruefen(true));
el('abfrage-form').addEventListener('submit', (e) => {
  e.preventDefault();
  abfrage.geprueft ? weiter() : pruefen();
});
el('knopf-beenden').addEventListener('click', beendeRunde);

// ---------- Lesen ----------

const lesen = { text: null, antworten: [], geprueft: false, gewaehltesWort: null, liestVor: false, zurueckZu: 'liste' };

function zeigeLesenStand() {
  const n = Lesen.anzahlVerstanden();
  el('lesen-stand').textContent = n
    ? `${n} von ${LESETEXTE.length} Texten verstanden`
    : `${LESETEXTE.length} Texte und Rezepte`;
}

function textEintrag(t, unterzeile) {
  const knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.className = 'karte karte-knopf text-eintrag';
  knopf.innerHTML = `
    <span class="karte-titel" lang="it"></span>
    <span class="karte-text"></span>
    <span class="pfeil" aria-hidden="true">›</span>`;
  knopf.querySelector('.karte-titel').textContent = t.titel;
  knopf.querySelector('.karte-text').innerHTML = unterzeile;
  knopf.addEventListener('click', () => oeffneText(t));
  return knopf;
}

function zeigeTextliste() {
  const liste = el('text-liste');
  liste.innerHTML = '';

  // Meine Texte
  const meine = document.createElement('p');
  meine.className = 'stufe-titel';
  meine.textContent = 'Meine Texte';
  liste.appendChild(meine);
  const neu = document.createElement('button');
  neu.type = 'button';
  neu.className = 'knopf-neu';
  neu.textContent = '+ Eigenen Text einfügen';
  neu.addEventListener('click', oeffneTextNeu);
  liste.appendChild(neu);
  for (const t of Lesen.eigeneTexte()) {
    const datum = new Date(t.datum + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long' });
    liste.appendChild(textEintrag(t, `eingefügt am ${datum}`));
  }

  const stufenNamen = { A1: 'Leicht (A1)', A2: 'Etwas schwerer (A2)', B1: 'Mittel (B1)', B2: 'Anspruchsvoll (B2)' };
  for (const stufe of ['A1', 'A2', 'B1', 'B2']) {
    if (!LESETEXTE.some((x) => x.stufe === stufe)) continue;
    const titel = document.createElement('p');
    titel.className = 'stufe-titel';
    titel.textContent = stufenNamen[stufe];
    liste.appendChild(titel);
    for (const t of LESETEXTE.filter((x) => x.stufe === stufe)) {
      const s = Lesen.stand(t.id);
      liste.appendChild(textEintrag(t, t.art
        + (s && s.verstanden ? ' · <span class="haken">✓ verstanden</span>' : '')));
    }
  }
  zeige('texte');
}

// Zeile als HTML: jedes Wort wird antippbar
function zeileAlsHtml(zeile) {
  const frag = document.createDocumentFragment();
  for (const teil of Lesen.stuecke(zeile)) {
    if (teil.wort) {
      const span = document.createElement('span');
      span.className = 'wort';
      span.textContent = teil.text;
      frag.appendChild(span);
    } else {
      frag.appendChild(document.createTextNode(teil.text));
    }
  }
  return frag;
}


// zurueckZu: 'liste' (Textliste) oder 'lektion' (Lektionsseite)
function oeffneText(t, zurueckZu = 'liste') {
  lesen.text = t;
  lesen.zurueckZu = zurueckZu;
  lesen.wegEnde = false;
  stelleMerken('text');
  el('knopf-lesen-zurueck').textContent = zurueckZu === 'lektion' ? 'Zurück zur Lektion' : 'Zurück zu den Texten';
  lesen.geprueft = false;
  lesen.antworten = t.fragen.map(() => null);
  vorlesenStopp();
  schliesseWortBlatt();

  el('lesen-meta').textContent = t.stufe ? `${t.art} · ${t.stufe}` : t.art;

  // Eigene Texte haben keine Fragen, dafür „Text löschen“
  const mitFragen = t.fragen.length > 0;
  el('fragen-titel').hidden = !mitFragen;
  el('lesen-fragen').hidden = !mitFragen;
  el('knopf-fragen-pruefen').hidden = !mitFragen;
  el('knopf-text-loeschen').hidden = !t.eigen;
  el('lesen-titel').textContent = t.titel;
  el('knopf-vorlesen').hidden = !Lesen.kannSprechen;
  el('stimm-einstellung').hidden = !Lesen.kannSprechen;
  el('vorlese-hinweis').hidden = true;
  fuelleStimmWahl();

  // Text aufbauen
  const artikel = el('lesen-text');
  artikel.innerHTML = '';
  let liste = null;
  for (const b of Lesen.bloecke(t.text)) {
    if (b.art === 'li') {
      if (!liste) { liste = document.createElement('ul'); artikel.appendChild(liste); }
      const li = document.createElement('li');
      li.appendChild(zeileAlsHtml(b.zeile));
      liste.appendChild(li);
      continue;
    }
    liste = null;
    const knoten = document.createElement(b.art === 'h' ? 'h3' : 'p');
    knoten.appendChild(zeileAlsHtml(b.zeile));
    artikel.appendChild(knoten);
  }

  // Fragen aufbauen (Antworten gemischt)
  const fragen = el('lesen-fragen');
  fragen.innerHTML = '';
  t.fragen.forEach((f, nr) => {
    const karte = document.createElement('div');
    karte.className = 'karte frage';
    const text = document.createElement('p');
    text.className = 'frage-text';
    text.textContent = f.frage;
    karte.appendChild(text);
    const box = document.createElement('div');
    box.className = 'antworten';
    mischen(f.antworten.map((a, i) => ({ a, i }))).forEach(({ a, i }) => {
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'antwort';
      knopf.textContent = a;
      knopf.dataset.index = i;
      knopf.addEventListener('click', () => waehleAntwort(nr, i, box));
      box.appendChild(knopf);
    });
    karte.appendChild(box);
    fragen.appendChild(karte);
  });
  el('fragen-ergebnis').hidden = true;
  el('knopf-fragen-pruefen').textContent = 'Antworten prüfen';
  zeige('lesen');
}

function waehleAntwort(nr, index, box) {
  if (lesen.geprueft) return;
  lesen.antworten[nr] = index;
  box.querySelectorAll('.antwort').forEach((k) => {
    k.classList.toggle('gewaehlt', Number(k.dataset.index) === index);
  });
}

function fragenPruefen() {
  const t = lesen.text;
  if (lesen.geprueft && lesen.wegEnde) { zeigeWegEnde(); return; }           // Schritt des Wegs: „Weiter“
  if (lesen.geprueft) { oeffneText(t, lesen.zurueckZu); return; }           // „Nochmal versuchen“
  const ergebnis = el('fragen-ergebnis');
  if (lesen.antworten.some((a) => a === null)) {
    ergebnis.textContent = 'Bitte beantworte erst alle Fragen.';
    ergebnis.classList.add('fehler');
    ergebnis.hidden = false;
    return;
  }
  lesen.geprueft = true;
  let richtig = 0;
  el('lesen-fragen').querySelectorAll('.antworten').forEach((box, nr) => {
    box.querySelectorAll('.antwort').forEach((k) => {
      const i = Number(k.dataset.index);
      if (i === 0) k.classList.add('richtig');                    // erste Antwort ist die richtige
      else if (i === lesen.antworten[nr]) k.classList.add('falsch');
    });
    if (lesen.antworten[nr] === 0) { richtig += 1; return; }
    // Falsch: deutlich an der Frage sagen (grün ist nur „die richtige Antwort“, nicht „deine war richtig“)
    box.parentElement.classList.add('daneben');
    const rueck = document.createElement('p');
    rueck.className = 'frage-rueck';
    rueck.textContent = `Noch nicht – richtig ist: „${t.fragen[nr].antworten[0]}“`;
    box.parentElement.appendChild(rueck);
  });
  const von = t.fragen.length;
  Lesen.ergebnisSpeichern(t.id, richtig, von);
  if (richtig === von) stelleVergessen('text');
  lektionenPruefen();
  ergebnis.classList.toggle('fehler', richtig < von);
  ergebnis.textContent = richtig === von
    ? `Alles richtig – Text verstanden. ✓`
    : `${richtig} von ${von} richtig. Lies die Stelle noch einmal nach und versuch es erneut.`;
  ergebnis.hidden = false;
  el('knopf-fragen-pruefen').textContent = richtig === von ? 'Nochmal lesen' : 'Nochmal versuchen';
  // Schritt des Wegs: Antworten geprüft (egal wie viele richtig) → Schritt gemacht
  if (wegPasst((s) => s.art === 'text' && s.text === t.id)) {
    stelleVergessen('text');
    wegSchrittFertig();
    lesen.wegEnde = true;
    el('knopf-fragen-pruefen').textContent = 'Weiter';
  }
}

// --- Eigenen Text einfügen ---

function oeffneTextNeu() {
  el('neu-titel').value = '';
  el('neu-text').value = '';
  el('neu-meldung').hidden = true;
  // „Aus Zwischenablage“ nur zeigen, wenn der Browser das kann
  el('knopf-einfuegen').hidden = !(navigator.clipboard && navigator.clipboard.readText);
  zeige('text-neu');
}

el('knopf-einfuegen').addEventListener('click', async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (text) el('neu-text').value = text;
  } catch {
    el('neu-meldung').textContent = 'Einfügen ging nicht. Tippe lange ins Textfeld und wähle „Einsetzen“.';
    el('neu-meldung').hidden = false;
  }
});

el('knopf-text-speichern').addEventListener('click', () => {
  const text = el('neu-text').value;
  if (!/\p{L}{2,}/u.test(text)) {
    el('neu-meldung').textContent = 'Bitte füge erst einen Text ein.';
    el('neu-meldung').hidden = false;
    return;
  }
  const t = Lesen.textSpeichern(el('neu-titel').value, text);
  oeffneText(t);
});
el('knopf-text-abbrechen').addEventListener('click', zeigeTextliste);

el('knopf-text-loeschen').addEventListener('click', () => {
  const t = lesen.text;
  if (!t || !t.eigen) return;
  if (!confirm(`„${t.titel}“ löschen? Die Wörter in deinen Karteikarten bleiben erhalten.`)) return;
  vorlesenStopp();
  schliesseWortBlatt();
  Lesen.textLoeschen(t.id);
  zeigeTextliste();
});

// Wort antippen
el('lesen-text').addEventListener('click', (e) => {
  const span = e.target.closest('.wort');
  if (!span) return;
  zeigeWortBlatt(span);
});

function zeigeWortBlatt(span) {
  if (lesen.gewaehltesWort) lesen.gewaehltesWort.classList.remove('gewaehlt');
  lesen.gewaehltesWort = span;
  span.classList.add('gewaehlt');

  const treffer = Lesen.nachschlagen(span.textContent, lesen.text);
  lesen.treffer = treffer;
  el('wort-form').textContent = span.textContent.replace(/['’]$/, '');
  if (treffer) {
    const zeigeGrund = treffer.grundform.toLowerCase() !== span.textContent.toLowerCase();
    el('wort-grundform').textContent = treffer.selbst
      ? 'Grundform: ' + treffer.grundform + ' (selbst eingetragen)'
      : zeigeGrund ? 'Grundform: ' + treffer.grundform + (treffer.vermutlich ? ' (vermutlich)' : '') : '';
    el('wort-grundform').hidden = !(zeigeGrund || treffer.selbst);
    el('wort-bedeutung').textContent = treffer.bedeutung;
    el('wort-quelle').hidden = treffer.quelle !== 'WikDict';
  } else {
    el('wort-grundform').hidden = true;
    el('wort-quelle').hidden = true;
    el('wort-bedeutung').textContent = Woerterbuch.bereit()
      ? 'Nicht im Wörterbuch gefunden.'
      : 'Das Wörterbuch lädt noch – gleich noch einmal antippen.';
  }
  aktualisiereMerkenKnopf();

  // Passende Grammatik-Regel? Dazu das Wort davor suchen (wichtig für die Vergangenheit).
  const alle = [...el('lesen-text').querySelectorAll('.wort')];
  const vorher = alle[alle.indexOf(span) - 1];
  const kap = Grammatik.kapitelFuerWort(span.textContent, treffer, vorher && vorher.textContent);
  const regelKnopf = el('wort-regel');
  regelKnopf.hidden = !kap;
  if (kap) {
    regelKnopf.textContent = `Regel: ${kap.titel} ›`;
    regelKnopf.dataset.kapitel = kap.id;
  }

  el('wort-anhoeren').hidden = !Lesen.kannSprechen;
  el('satz-anhoeren').hidden = !Lesen.kannSprechen;

  // Eigene Bedeutung: Formular gleich offen, wenn nichts gefunden wurde
  el('eigen-grundform').value = treffer ? treffer.grundform.replace(/^(il|lo|la|i|gli|le) /, '') : span.textContent.toLowerCase().replace(/['’]$/, '');
  el('eigen-bedeutung').value = '';
  el('wort-eigen').hidden = Boolean(treffer);
  el('wort-eigen-oeffnen').hidden = !treffer;
  el('wort-eigen-oeffnen').textContent = 'Andere Bedeutung eintragen';
  el('wort-blatt').hidden = false;
}

el('wort-eigen-oeffnen').addEventListener('click', () => {
  el('wort-eigen-oeffnen').hidden = true;
  el('wort-eigen').hidden = false;
  el('eigen-bedeutung').focus();
});

el('wort-eigen').addEventListener('submit', (e) => {
  e.preventDefault();
  const grundform = el('eigen-grundform').value.trim();
  const bedeutung = el('eigen-bedeutung').value.trim();
  if (!grundform || !bedeutung) {
    (grundform ? el('eigen-bedeutung') : el('eigen-grundform')).focus();
    return;
  }
  const karte = Lesen.bedeutungSpeichern(lesen.gewaehltesWort.textContent, grundform, bedeutung);
  lesen.treffer = { form: lesen.gewaehltesWort.textContent, grundform, bedeutung, karte };
  el('wort-bedeutung').textContent = bedeutung;
  el('wort-grundform').textContent = 'Grundform: ' + grundform + ' (selbst eingetragen)';
  el('wort-grundform').hidden = false;
  el('wort-quelle').hidden = true;
  el('wort-eigen').hidden = true;
  el('eigen-bedeutung').blur();
  aktualisiereMerkenKnopf();
});

function aktualisiereMerkenKnopf() {
  const knopf = el('wort-merken');
  const karte = lesen.treffer && lesen.treffer.karte;
  knopf.hidden = !karte;
  if (!karte) return;
  const drin = Lesen.istInKarteikarten(karte.id);
  knopf.disabled = drin;
  knopf.textContent = drin ? '✓ In Karteikarten' : 'In Karteikarten';
}

function schliesseWortBlatt() {
  el('wort-blatt').hidden = true;
  if (lesen.gewaehltesWort) lesen.gewaehltesWort.classList.remove('gewaehlt');
  lesen.gewaehltesWort = null;
}

el('wort-schliessen').addEventListener('click', schliesseWortBlatt);
el('wort-anhoeren').addEventListener('click', () => {
  if (lesen.gewaehltesWort) Lesen.sprich(lesen.gewaehltesWort.textContent);
});

// Den ganzen Satz anhören, in dem das Wort steht (gut für die Betonung von Fragen)
el('satz-anhoeren').addEventListener('click', () => {
  const span = lesen.gewaehltesWort;
  if (!span) return;
  const block = span.closest('p, li, h3');
  if (!block) return;
  // Stelle des Wortes im Absatz bestimmen
  let position = 0;
  const lauf = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  while (lauf.nextNode() && !span.contains(lauf.currentNode)) position += lauf.currentNode.length;
  vorlesenStopp();
  Lesen.sprich(Lesen.satzMit(block.textContent, position));
});
el('wort-merken').addEventListener('click', () => {
  if (lesen.treffer && lesen.treffer.karte) {
    Lesen.inKarteikarten(lesen.treffer.karte);
    aktualisiereMerkenKnopf();
  }
});

// Hinweis, wenn nichts zu hören ist (Stumm-Modus, Lautstärke, fehlende Stimme)
function zeigeVorleseHinweis() {
  const h = el('vorlese-hinweis');
  h.textContent = Lesen.hatItalienischeStimme()
    ? 'Nichts zu hören? Schalte den Stumm-Modus aus (Glocke im Kontrollzentrum) und dreh die Lautstärke hoch.'
    : 'Keine italienische Stimme gefunden. In den iPhone-Einstellungen oben „Stimmen“ suchen → Italienisch → eine Stimme laden. Und: Stumm-Modus aus, Lautstärke hoch.';
  h.hidden = false;
}
Lesen.wennStill(zeigeVorleseHinweis);

// Stimme und Tempo auswählen – beim Lesen („Stimme und Tempo“) und unter „Mein Stand“ („Vorlesen“).
// Auswahlfelder: select[data-tempo], select[data-stimme=""|"M"|"W"] (M/W = Stimme für männliche/weibliche Wörter)
const HOERPROBE = { '': 'Ciao! Questa è la mia voce. Ti piace?', M: 'il ragazzo, il libro', W: 'la ragazza, la casa' };

function fuelleStimmWahl() {
  document.querySelectorAll('select[data-tempo]').forEach((t) => { t.value = String(Lesen.tempoStufe()); });
  const stimmen = Lesen.italienischeStimmen();
  document.querySelectorAll('select[data-stimme]').forEach((wahl) => {
    const art = wahl.dataset.stimme;
    wahl.innerHTML = '';
    if (art) {
      const o = document.createElement('option');
      o.value = '';
      o.textContent = 'wie die normale Stimme';
      wahl.appendChild(o);
    }
    for (const s of stimmen) {
      const o = document.createElement('option');
      o.value = s.name;
      o.textContent = s.name;
      wahl.appendChild(o);
    }
    if (!art) {
      const o = document.createElement('option');
      o.value = Lesen.STIMME_GERAET;
      o.textContent = 'Stimme aus den iPhone-Einstellungen';
      wahl.appendChild(o);
    }
    wahl.value = Lesen.stimmeName(art);
  });
  // Stimmen-Auswahl zeigen, sobald es eine italienische Stimme gibt (dazu kommt immer „aus den iPhone-Einstellungen“)
  document.querySelectorAll('[data-stimmen-teil]').forEach((x) => { x.hidden = stimmen.length < 1; });
}
// Aussehen (Hintergrund, Regler)
el('einst-grund').addEventListener('change', (e) => {
  Hintergrund.setzen({ art: e.target.value });
  fuelleAussehen();
});
// beim Ziehen nur anzeigen, beim Loslassen speichern (sonst wird bei jedem Schritt der ganze Lernstand geschrieben)
const reglerWerte = () => ({ [Hintergrund.gezeigteArt()]: { hell: Number(el('einst-hell').value), waerme: Number(el('einst-waerme').value) } });
['einst-hell', 'einst-waerme'].forEach((id) => {
  el(id).addEventListener('input', () => Hintergrund.setzen(reglerWerte(), { speichern: false }));
  el(id).addEventListener('change', () => Hintergrund.setzen(reglerWerte()));
});
el('knopf-grund-zurueck').addEventListener('click', () => {
  Hintergrund.zuruecksetzen();
  fuelleAussehen();
  fuelleKnopfFarbe();
});
// Knopf-Farbe: beim Ziehen nur anzeigen, beim Loslassen speichern
const farbRegler = () => ({ hell: Number(el('einst-farbe-hell').value), saettigung: Number(el('einst-farbe-saett').value) });
['einst-farbe-hell', 'einst-farbe-saett'].forEach((id) => {
  el(id).addEventListener('input', () => Hintergrund.akzentSetzen(farbRegler(), { speichern: false }));
  el(id).addEventListener('change', () => { Hintergrund.akzentSetzen(farbRegler()); fuelleKnopfFarbe(); });
});
el('knopf-farbe-zurueck').addEventListener('click', () => {
  Hintergrund.akzentZuruecksetzen();
  fuelleKnopfFarbe();
});
if (window.matchMedia) {
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const neu = () => { if (!el('screen-einstellungen').hidden) fuelleAussehen(); };
  if (mq.addEventListener) mq.addEventListener('change', neu); else if (mq.addListener) mq.addListener(neu);
}

document.querySelectorAll('select[data-tempo]').forEach((t) => t.addEventListener('change', (e) => {
  Lesen.tempoWaehlen(e.target.value);
  fuelleStimmWahl();
  vorlesenStopp();
  Lesen.sprich('Ciao! Così parlo adesso.');           // kurze Hörprobe
}));
document.querySelectorAll('select[data-stimme]').forEach((wahl) => wahl.addEventListener('change', (e) => {
  const art = e.target.dataset.stimme;
  Lesen.stimmeWaehlen(e.target.value, art);
  fuelleStimmWahl();
  vorlesenStopp();
  Lesen.sprich(HOERPROBE[art], null, { wort: Boolean(art) });
}));
if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', fuelleStimmWahl);

// Ganzen Text vorlesen / anhalten
function vorlesenStopp() {
  Lesen.stopp();
  lesen.liestVor = false;
  el('knopf-vorlesen').textContent = 'Vorlesen';
}
el('knopf-vorlesen').addEventListener('click', () => {
  if (lesen.liestVor) { vorlesenStopp(); return; }
  lesen.liestVor = true;
  el('knopf-vorlesen').textContent = '■ Anhalten';
  if (!Lesen.hatItalienischeStimme()) zeigeVorleseHinweis();
  Lesen.sprich(Lesen.vorleseText(lesen.text.text), () => {
    lesen.liestVor = false;
    el('knopf-vorlesen').textContent = 'Vorlesen';
  });
});

el('knopf-fragen-pruefen').addEventListener('click', fragenPruefen);
el('knopf-lesen-zurueck').addEventListener('click', () => {
  vorlesenStopp();
  schliesseWortBlatt();
  if (lesen.zurueckZu === 'lektion') zurueckZurLektion();
  else zeigeTextliste();
});

// ---------- Grammatik ----------

// zusatz: true = leichtere Zusatzübungen (k.zusatz.uebungen), tipp: gerade wird der Tipp vorab gezeigt
const gram = { kapitel: null, zurueckZu: 'grammatik', liste: [], nr: 0, richtig: 0, geprueft: false, fertig: false, gelegt: [], zusatz: false, tipp: false };

// Übungen, die gerade geübt werden (normale oder Zusatzübungen)
function gramUebungen() {
  return gram.zusatz ? gram.kapitel.zusatz.uebungen : gram.kapitel.uebungen;
}

// ---------- Vokabelkasten ----------

const anzahlText = (n) => `${n} ${n === 1 ? 'Wort' : 'Wörter'}`;

function zeigeKastenStand() {
  const u = Vokabeln.fachUebersicht();
  const alle = u.reduce((s, x) => s + x.anzahl, 0);
  const faellig = u.reduce((s, x) => s + x.faellig, 0);
  el('kasten-stand-ueben').textContent = alle
    ? `${anzahlText(alle)} · ${faellig} fällig`
    : 'Deine Wörter in 5 Fächern';
}

// zuletzt: kurze Zeile nach einer Runde („Gerade geübt: …“)
function zeigeKasten(zuletzt = '') {
  const u = Vokabeln.fachUebersicht();
  const alle = u.reduce((s, x) => s + x.anzahl, 0);
  const faellig = u.reduce((s, x) => s + x.faellig, 0);
  const groesstes = Math.max(1, ...u.map((x) => x.anzahl));
  el('kasten-zusammen').textContent = alle
    ? `${anzahlText(alle)} im Kasten · ${faellig} heute fällig`
    : 'Noch keine Wörter im Kasten. Sie kommen mit den Lektionen dazu.';
  el('kasten-zuletzt').hidden = !zuletzt;
  el('kasten-zuletzt').textContent = zuletzt;

  const box = el('kasten-faecher');
  box.innerHTML = '';
  for (const f of u) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kasten-fach';
    b.disabled = !f.anzahl;
    b.innerHTML = '<span class="kasten-fach-name"></span><span class="kasten-balken"><span></span></span>'
      + '<span class="kasten-fach-zahl"></span><span class="kasten-fach-faellig"></span>';
    b.querySelector('.kasten-fach-name').textContent = `Fach ${f.fach}`;
    b.querySelector('.kasten-balken span').style.width = `${Math.round((f.anzahl / groesstes) * 100)}%`;
    b.querySelector('.kasten-fach-zahl').textContent = f.anzahl;
    b.querySelector('.kasten-fach-faellig').textContent = f.faellig ? `${f.faellig} fällig` : '';
    b.setAttribute('aria-label', `Fach ${f.fach}: ${anzahlText(f.anzahl)}, ${f.faellig} fällig – antippen zum Vorziehen`);
    b.addEventListener('click', () => {
      const ids = Vokabeln.langeNichtGesehen(Vokabeln.fachIds(f.fach), 20);
      if (ids.length) starteRunde({ ids, wertung: true, zurueck: 'kasten' });
    });
    box.appendChild(b);
  }

  const knopf = el('knopf-kasten-faellig');
  const runde = Math.min(faellig, 20);
  knopf.disabled = !faellig;
  knopf.textContent = faellig ? `Fällige üben (${runde})` : 'Heute ist nichts fällig.';
  zeige('kasten');
}

el('knopf-kasten').addEventListener('click', () => zeigeKasten());
el('knopf-kasten-faellig').addEventListener('click', () => starteRunde({ nurFaellig: true, zurueck: 'kasten' }));

function zeigeGrammatikStand() {
  const n = Grammatik.anzahlGeuebt();
  el('grammatik-stand').textContent = n
    ? `${n} von ${KAPITEL.length} Kapiteln geübt`
    : `${KAPITEL.length} Kapitel mit Übungen`;
}

function zeigeKapitelliste() {
  const liste = el('kapitel-liste');
  liste.innerHTML = '';
  const stufenNamen = { A1: 'Grundlagen (A1)', A2: 'Weiter geht’s (A2)', B1: 'Fortgeschritten (B1)', B2: 'Sicher unterwegs (B2)' };
  for (const stufe of ['A1', 'A2', 'B1', 'B2']) {
    if (!KAPITEL.some((x) => x.stufe === stufe)) continue;
    const titel = document.createElement('p');
    titel.className = 'stufe-titel';
    titel.textContent = stufenNamen[stufe];
    liste.appendChild(titel);
    for (const k of KAPITEL.filter((x) => x.stufe === stufe)) {
      const s = Grammatik.stand(k.id);
      const knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'karte karte-knopf text-eintrag';
      knopf.innerHTML = `
        <span class="karte-titel"></span>
        <span class="karte-text"></span>
        <span class="pfeil" aria-hidden="true">›</span>`;
      knopf.querySelector('.karte-titel').textContent = k.titel;
      knopf.querySelector('.karte-text').innerHTML = s
        ? (s.geuebt ? '<span class="haken">✓ geübt</span>' : `zuletzt ${s.richtig} von ${s.von} richtig`)
        : `${k.uebungen.length} Übungen`;
      knopf.addEventListener('click', () => oeffneKapitel(k, 'grammatik'));
      liste.appendChild(knopf);
    }
  }
  zeige('grammatik');
}

// Regel eines Kapitels: jeden Absatz als <p> anhängen
function regelAbsaetze(box, absaetze) {
  for (const absatz of absaetze) {
    const p = document.createElement('p');
    p.textContent = absatz;
    box.appendChild(p);
  }
}

// Grammatik-Tabelle (kopf + zeilen) in ein <table> schreiben
function tabelleFuellen(tabelle, daten) {
  tabelle.innerHTML = '';
  const kopf = tabelle.createTHead().insertRow();
  for (const zelle of daten.kopf) {
    const th = document.createElement('th');
    th.textContent = zelle;
    kopf.appendChild(th);
  }
  const rumpf = tabelle.createTBody();
  for (const zeile of daten.zeilen) {
    const tr = rumpf.insertRow();
    for (const zelle of zeile) tr.insertCell().textContent = zelle;
  }
}

function oeffneKapitel(k, zurueckZu) {
  gram.kapitel = k;
  gram.zurueckZu = zurueckZu;
  el('kapitel-meta').textContent = `Grammatik · ${k.stufe}`;
  el('kapitel-titel').textContent = k.titel;

  const regel = el('kapitel-regel');
  regel.innerHTML = '';
  regelAbsaetze(regel, k.regel);

  tabelleFuellen(el('kapitel-tabelle'), k.tabelle);

  const n = k.uebungen.length;
  const offen = Grammatik.ungeloeste(k.id).length;
  el('kapitel-uebungen-stand').textContent = !offen
    ? 'Alle Übungen gelöst ✓'
    : offen < n ? `${n - offen} von ${n} Übungen gelöst – jetzt kommen die anderen.` : `${n} Übungen`;
  el('knopf-ueben').textContent = offen ? 'Üben' : 'Nochmal alle';
  const zusatz = Grammatik.zusatzAnbieten(k.id);
  el('kapitel-zusatz-hinweis').hidden = !zusatz;
  el('knopf-zusatz').hidden = !zusatz;
  el('knopf-formen-kapitel').hidden = !Formen.hat(k.id);
  el('knopf-kapitel-zurueck').textContent = { lesen: 'Zurück zum Text', lektion: 'Zurück zur Lektion', nachschlagen: 'Zurück zum Nachschlagen', tagebuch: 'Zurück zum Fehlertagebuch' }[zurueckZu] || 'Zurück';
  zeige('kapitel');
}

el('knopf-kapitel-zurueck').addEventListener('click', () => {
  if (gram.zurueckZu === 'lesen') zeige('lesen');
  else if (gram.zurueckZu === 'nachschlagen') oeffneNachschlagen();
  else if (gram.zurueckZu === 'tagebuch') zeigeTagebuch();
  else if (gram.zurueckZu === 'lektion') zurueckZurLektion();
  else zeigeKapitelliste();
});

// --- Übung ---

// Übt nur die noch ungelösten Übungen; alle = true übt das ganze Kapitel noch einmal
function starteUebung(alle = false) {
  const k = gram.kapitel;
  const offen = Grammatik.ungeloeste(k.id);
  gram.liste = alle || !offen.length ? k.uebungen.map((u, i) => i) : offen;
  gram.nr = 0;
  gram.richtig = 0;
  gram.fertig = false;
  gram.zusatz = false;
  gram.tipp = false;
  el('uebung-titel').textContent = 'Übung';
  el('uebung-tipp').hidden = true;
  zeige('uebung');
  zeigeUebung();
}

// Leichtere Zusatzübungen: erst ein Tipp in kleinen Schritten, dann die Übungen der Reihe nach
function starteZusatz(k, zurueckZu) {
  if (!Grammatik.hatZusatz(k.id)) return;
  gram.kapitel = k;
  if (zurueckZu) gram.zurueckZu = zurueckZu;
  gram.zusatz = true;
  gram.liste = k.zusatz.uebungen.map((u, i) => i);
  gram.nr = 0;
  gram.richtig = 0;
  gram.fertig = false;
  gram.geprueft = false;
  el('uebung-titel').textContent = 'Zusatzübungen';
  zeige('uebung');
  if (k.zusatz.tipp && k.zusatz.tipp.length) zeigeZusatzTipp();
  else zeigeUebung();
}

function zeigeZusatzTipp() {
  const k = gram.kapitel;
  gram.tipp = true;
  el('uebung-stand').textContent = '';
  el('uebung-art').textContent = 'Schritt für Schritt';
  el('uebung-de').textContent = k.titel;
  const liste = el('uebung-tipp');
  liste.innerHTML = '';
  for (const schritt of k.zusatz.tipp) {
    const li = document.createElement('li');
    li.textContent = schritt;
    liste.appendChild(li);
  }
  liste.hidden = false;
  el('uebung-luecke').hidden = true;
  el('uebung-kacheln').hidden = true;
  el('uebung-wahl').hidden = true;
  el('uebung-rueck').hidden = true;
  el('knopf-uebung-zusatz').hidden = true;
  el('knopf-uebung').hidden = false;
  el('knopf-uebung').textContent = 'Los geht’s';
}

function zeigeUebung() {
  stelleMerken('uebung');
  const u = gramUebungen()[gram.liste[gram.nr]];
  gram.geprueft = false;
  gram.tipp = false;
  gram.gelegt = [];
  el('uebung-tipp').hidden = true;
  el('knopf-uebung-zusatz').hidden = true;
  el('uebung-stand').textContent = `${gram.nr + 1} von ${gram.liste.length}`;
  el('uebung-de').textContent = u.de;
  el('uebung-rueck').hidden = true;
  el('knopf-uebung').textContent = 'Prüfen';
  el('knopf-uebung').hidden = false;

  // Lücke beim ersten Üben als Kacheln (richtige + ähnliche falsche Formen), ab Fach 2 schreiben
  gram.kachelWahl = null;
  if (u.art === 'luecke' && !Grammatik.lueckeSchreiben(gram.kapitel.id)) {
    const falsch = Grammatik.ablenker(u, gram.kapitel.id);
    if (falsch.length) gram.kachelWahl = [u.loesung, ...falsch];
  }
  const istWahl = u.art === 'wahl' || Boolean(gram.kachelWahl);
  const istLuecke = u.art === 'luecke' && !istWahl;
  el('uebung-luecke').hidden = !istLuecke;
  el('uebung-kacheln').hidden = istLuecke || istWahl;
  el('uebung-wahl').hidden = !istWahl;

  if (istWahl) {
    el('uebung-art').textContent = gram.kachelWahl ? 'Welche Form passt in die Lücke?' : 'Welches Wort passt?';
    wahlZeigen(gram.kachelWahl ? hinweisMitDeutsch(u.satz) : u.satz, gram.kachelWahl || u.optionen);
    el('wahl-antworten').classList.toggle('als-kacheln', Boolean(gram.kachelWahl));
    // Ohne Auswahl gibt es nichts zu prüfen: Knopf erst nach der Antwort zeigen
    el('knopf-uebung').hidden = true;
  } else if (istLuecke) {
    el('uebung-art').textContent = 'Setze das fehlende Wort ein.';
    zeigeLueckenSatz(hinweisMitDeutsch(u.satz), '');
    const feld = el('luecke-eingabe');
    feld.value = '';
    feld.readOnly = false;
    feld.focus();
  } else {
    el('uebung-art').textContent = 'Bau den Satz auf Italienisch.';
    Kacheln.fuellen(el('kachel-vorrat'), el('kachel-ablage'), mischen(Grammatik.kacheln(u)), () => gram.geprueft);
  }
}

// Auswahl-Übung: Satz mit Lücke und die Antworten als Kacheln (gemischt)
function wahlZeigen(satzText, optionen) {
  const satz = el('wahl-satz');
  satz.innerHTML = '';
  const [vorne, hinten] = satzText.split('___');
  const luecke = document.createElement('span');
  luecke.className = 'luecke';
  luecke.textContent = ' ';
  satz.append(vorne, luecke, hinten || '');
  const box = el('wahl-antworten');
  box.innerHTML = '';
  for (const option of mischen(optionen)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'antwort';
    b.lang = 'it';
    b.textContent = option;
    b.addEventListener('click', () => uebungPruefen(b));
    box.appendChild(b);
  }
}

// Satz mit Lücke anzeigen; die Lücke zeigt, was gerade getippt wird
function zeigeLueckenSatz(satz, eingabe) {
  const p = el('luecke-satz');
  p.innerHTML = '';
  const [vorne, hinten] = satz.split('___');
  p.appendChild(document.createTextNode(vorne));
  const luecke = document.createElement('span');
  luecke.className = 'luecke';
  luecke.textContent = eingabe || ' ';
  p.appendChild(luecke);
  p.appendChild(document.createTextNode(hinten || ''));
}

el('luecke-eingabe').addEventListener('input', (e) => {
  const u = gramUebungen()[gram.liste[gram.nr]];
  zeigeLueckenSatz(hinweisMitDeutsch(u.satz), e.target.value);
});

// wahlKnopf: bei Auswahl-Übungen die angetippte Antwort
function uebungPruefen(wahlKnopf) {
  if (gram.geprueft || gram.tipp) return;
  const u = gramUebungen()[gram.liste[gram.nr]];
  let ergebnis;
  let loesungText;
  let getippt;
  if (u.art === 'wahl' || (u.art === 'luecke' && gram.kachelWahl)) {
    if (!wahlKnopf) return;
    getippt = wahlKnopf.textContent;
    const istRichtig = gram.kachelWahl ? u.loesung : u.optionen[0];
    ergebnis = gram.kachelWahl ? Grammatik.pruefeLuecke(getippt, u) : Grammatik.pruefeWahl(getippt, u);
    loesungText = gram.kachelWahl ? u.satz.replace(/\s*\([^)]*\)\s*$/, '').replace('___', u.loesung)
      : u.satz.replace('___', istRichtig);
    el('wahl-antworten').querySelectorAll('.antwort').forEach((b) => {
      if (b.textContent === istRichtig) b.classList.add('richtig');
    });
    if (ergebnis.stufe === 'falsch') wahlKnopf.classList.add('falsch');
    const luecke = el('wahl-satz').querySelector('.luecke');
    if (luecke) luecke.textContent = getippt;
    el('knopf-uebung').hidden = false;
  } else if (u.art === 'luecke') {
    const text = el('luecke-eingabe').value.trim();
    if (!text) { el('luecke-eingabe').focus(); return; }
    getippt = text;
    ergebnis = Grammatik.pruefeLuecke(text, u);
    loesungText = u.satz.replace(/\s*\([^)]*\)\s*$/, '').replace('___', u.loesung);
    el('luecke-eingabe').readOnly = true;
  } else {
    const woerter = [...el('kachel-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
    if (!woerter.length) return;
    getippt = woerter;
    ergebnis = Grammatik.pruefeKacheln(woerter, u);
    loesungText = u.it;
    el('kachel-ablage').classList.add('fertig');
  }
  const gut = ergebnis.stufe !== 'falsch';
  if (gut) {
    gram.richtig += 1;
    // Zusatzübungen haben eigene Nummern – sie zählen nicht als gelöste Kapitel-Übungen
    if (!gram.zusatz) Grammatik.uebungGeloest(gram.kapitel.id, gram.liste[gram.nr]);
  }
  if (!gram.zusatz) Vokabeln.ergebnisZaehlen(gut);
  if (!gram.zusatz) {
    Fehlertagebuch.antwort({ art: 'kapitel', id: gram.kapitel.id }, gut,
      { getippt, richtig: u.art === 'wahl' ? u.optionen[0] : u.art === 'luecke' ? u.loesung : u.it });
  }
  if (!gram.zusatz && u.art !== 'wahl') {
    Wiederholung.fehlerMerken({ art: 'grammatik', kapitel: gram.kapitel.id, nr: gram.liste[gram.nr] }, gut);
  }

  el('uebung-rueck').classList.toggle('falsch', !gut);
  el('uebung-rueck-titel').textContent = ergebnis.stufe === 'richtig' ? 'Richtig.'
    : ergebnis.stufe === 'fast' ? 'Fast richtig – zählt.' : 'Noch nicht.';
  const text = el('uebung-rueck-text');
  text.innerHTML = '';
  if (ergebnis.stufe !== 'richtig') {
    const zeile = document.createElement('span');
    zeile.textContent = (ergebnis.hinweis ? ergebnis.hinweis + ' ' : '') + 'Richtig ist: ';
    const s = document.createElement('strong');
    s.lang = 'it';
    s.textContent = loesungText;
    text.append(zeile, s);
  }
  if (!gut) {
    const regel = document.createElement('span');
    regel.textContent = u.warum ? 'Warum: ' + u.warum : 'Regel: ' + gram.kapitel.kurz;
    text.append(document.createElement('br'), regel);
  }
  text.hidden = !text.childNodes.length;
  el('uebung-rueck').hidden = false;
  gram.geprueft = true;
  el('knopf-uebung').textContent = 'Weiter';
  el('knopf-uebung').focus();
}

function uebungWeiter() {
  gram.nr += 1;
  if (gram.nr < gram.liste.length) { zeigeUebung(); return; }
  // Fertig
  stelleVergessen('uebung');
  const k = gram.kapitel;
  const von = gram.liste.length;
  const gut = gram.richtig / von >= 0.8;
  let zusatzZeigen = false;
  if (gram.zusatz) {
    Grammatik.zusatzSpeichern(k.id, gram.richtig, von);
    el('uebung-rueck-titel').textContent = gut
      ? 'Schön – jetzt klappt es bestimmt auch mit den Übungen des Kapitels.'
      : 'Schon besser. Lies die Regel noch einmal in Ruhe – dann geht es weiter.';
  } else {
    Grammatik.ergebnisSpeichern(k.id, gram.richtig, von);
    lektionenPruefen();
    zusatzZeigen = Grammatik.zusatzAnbieten(k.id, gram.richtig, von);
    el('uebung-rueck-titel').textContent = gut
      ? 'Gut gemacht – Kapitel geübt. ✓'
      : zusatzZeigen
        ? 'Das war noch viel Neues. Leichtere Zusatzübungen helfen, Schritt für Schritt.'
        : 'Lies die Regel noch einmal und übe dann erneut.';
  }
  gram.fertig = true;
  el('uebung-titel').textContent = 'Fertig';
  el('uebung-stand').textContent = '';
  el('uebung-art').textContent = k.titel;
  el('uebung-de').textContent = `${gram.richtig} von ${von} richtig`;
  el('uebung-luecke').hidden = true;
  el('uebung-kacheln').hidden = true;
  el('uebung-wahl').hidden = true;
  el('uebung-rueck').classList.remove('falsch');
  el('uebung-rueck-text').hidden = true;
  el('uebung-rueck').hidden = false;
  el('knopf-uebung').hidden = false;
  // Schritt des Wegs: Kapitel zu Ende geübt → Schritt gemacht (Zusatzübungen bleiben möglich)
  gram.wegEnde = !gram.zusatz && wegPasst((s) => s.art === 'kapitel' && s.kapitel === k.id);
  if (gram.wegEnde) wegSchrittFertig();
  el('knopf-uebung').textContent = gram.wegEnde ? 'Weiter' : 'Zurück zum Kapitel';
  el('knopf-uebung-zusatz').hidden = !zusatzZeigen;
}

el('knopf-uebung').addEventListener('click', () => {
  if (gram.fertig && gram.wegEnde) { gram.wegEnde = false; zeigeWegEnde(`${gram.richtig} von ${gram.liste.length} richtig`); return; }
  if (gram.fertig) { oeffneKapitel(gram.kapitel, gram.zurueckZu); return; }
  if (gram.tipp) { zeigeUebung(); return; }
  gram.geprueft ? uebungWeiter() : uebungPruefen();
});
el('luecke-form').addEventListener('submit', (e) => {
  e.preventDefault();
  gram.geprueft ? uebungWeiter() : uebungPruefen();
});
el('knopf-uebung-zusatz').addEventListener('click', () => starteZusatz(gram.kapitel));
el('knopf-zusatz').addEventListener('click', () => starteZusatz(gram.kapitel));
el('knopf-ueben').addEventListener('click', () => starteUebung(!Grammatik.ungeloeste(gram.kapitel.id).length));
el('knopf-uebung-beenden').addEventListener('click', () => oeffneKapitel(gram.kapitel, gram.zurueckZu));

// ---------- Formen zuordnen (Grammatik-Paare, formen.js) ----------
// Freie Übung ohne Wertung: zählt nicht als gelöste Kapitel-Übung und wird nicht gemerkt.
// zurueck: 'kapitel' (aus dem Kapitel) oder leer (Reiter Üben)
const formen = { runden: [], nr: 0, fehler: 0, aufAnhieb: 0, gewaehlt: null, fertig: false, kapitel: null, zurueck: '' };

function starteFormen(kapitelId, zurueck) {
  const runden = Formen.runde(kapitelId);
  if (!runden.length) return;
  Object.assign(formen, { runden, nr: 0, aufAnhieb: 0, kapitel: kapitelId || null, zurueck: zurueck || '' });
  zeige('formen');
  zeigeFormen();
}

function zeigeFormen() {
  const r = formen.runden[formen.nr];
  Object.assign(formen, { fehler: 0, gewaehlt: null, fertig: false });
  el('formen-stand').textContent = `${formen.nr + 1} von ${formen.runden.length}`;
  el('formen-kapitel').textContent = Grammatik.kapitel(r.kapitel).titel;
  el('formen-rueck').hidden = true;
  el('knopf-formen').hidden = true;
  paareFuellen(el('formen-links'), el('formen-rechts'),
    r.paare.map((p) => ({ id: p.id, it: p.links, de: p.rechts, hilfe: p.hilfe })), formenTippen);
}

// Grammatik-Paare: erst eine Seite wählen, dann das passende auf der anderen.
// zustand: { gewaehlt, fehler }; behaelter: CSS-Wahl der Paare; fertig(): alle Paare gefunden
function paarWahl(zustand, b, behaelter, fertig) {
  if (b.classList.contains('passt') || !document.querySelector(behaelter + ' .paar:not(.passt)')) return;
  const vorher = zustand.gewaehlt;
  if (!vorher || vorher.dataset.seite === b.dataset.seite) {
    if (vorher) vorher.classList.remove('gewaehlt');
    zustand.gewaehlt = b;
    b.classList.add('gewaehlt');
    return;
  }
  vorher.classList.remove('gewaehlt');
  zustand.gewaehlt = null;
  if (vorher.dataset.id === b.dataset.id) {
    vorher.classList.add('passt');
    b.classList.add('passt');
    const form = b.dataset.seite === 'de' ? b : vorher;     // rechts steht die fertige Form
    if (Lesen.kannSprechen) Lesen.sprich(form.textContent, null);
    if (!document.querySelector(behaelter + ' .paar:not(.passt)')) fertig();
  } else {
    zustand.fehler += 1;
    for (const x of [vorher, b]) {
      x.classList.add('daneben');
      setTimeout(() => x.classList.remove('daneben'), 600);
    }
  }
}

function formenTippen(b) {
  paarWahl(formen, b, '#formen-paare', formenFertig);
}

function formenFertig() {
  formen.fertig = true;
  if (formen.fehler === 0) formen.aufAnhieb += 1;
  const letzte = formen.nr === formen.runden.length - 1;
  el('formen-rueck').classList.toggle('falsch', formen.fehler > 0);
  el('formen-rueck-titel').textContent = formen.fehler === 0 ? 'Alle Paare auf Anhieb.' : 'Alle Paare gefunden.';
  const text = [];
  if (formen.fehler) text.push(`${formen.fehler}× daneben getippt – macht nichts.`);
  if (letzte) text.push(`Fertig: ${formen.aufAnhieb} von ${formen.runden.length} Tafeln auf Anhieb.`);
  el('formen-rueck-text').textContent = text.join(' ');
  el('formen-rueck-text').hidden = !text.length;
  el('formen-rueck').hidden = false;
  el('knopf-formen').textContent = letzte ? 'Nochmal' : 'Weiter';
  el('knopf-formen').hidden = false;
  el('knopf-formen').focus();
}

el('knopf-formen').addEventListener('click', () => {
  if (!formen.fertig) return;
  if (formen.nr < formen.runden.length - 1) { formen.nr += 1; zeigeFormen(); return; }
  starteFormen(formen.kapitel, formen.zurueck);
});
el('knopf-formen-beenden').addEventListener('click', () => {
  if (formen.zurueck === 'kapitel' && gram.kapitel) oeffneKapitel(gram.kapitel, gram.zurueckZu);
  else oeffneReiter('ueben');
});
el('knopf-formen-kapitel').addEventListener('click', () => starteFormen(gram.kapitel.id, 'kapitel'));
el('knopf-formen-start').addEventListener('click', () => starteFormen(null, ''));

// ---------- Konjugieren (Verben konjugieren üben, konjugieren.js) ----------
// Ohne Wertung und ohne Karteikasten, nicht gemerkt. Fehler gehen ins Fehlertagebuch (Kapitel der Zeit).
const konj = { verb: null, zeiten: [], nr: 0, aufgabe: null, formen: null, gewaehlt: null, aktiv: 0, geprueft: false };

function konjArt() {
  return (Speicher.daten.einstellungen && Speicher.daten.einstellungen.konjArt) || 'tippen';
}

function starteKonjugieren(verb) {
  konj.gewaehlt = new Set(Konjugieren.bekannteZeiten());
  konjZeitenZeigen();
  konjArtZeigen();
  el('konj-eingabe').value = verb || '';
  el('konj-hinweis').hidden = true;
  el('konj-auswahl').hidden = true;
  el('konj-zeiten').open = false;
  konjLeeren();
  zeige('konjugieren');
  if (verb) konjSuchen(verb);
}

function konjLeeren() {
  Object.assign(konj, { verb: null, aufgabe: null, geprueft: false });
  el('konj-uebung').hidden = true;
  el('konj-vorrat').hidden = true;
  el('konj-rueck').hidden = true;
  el('knopf-konj').hidden = true;
  el('knopf-konj-zufall').hidden = false;
  el('konj-stand').textContent = '';
}

// Zeitformen zum Antippen; die gewählten stehen im aufgeklappten Kasten-Titel
function konjZeitenZeigen() {
  const liste = el('konj-zeiten-liste');
  liste.innerHTML = '';
  for (const z of Konjugation.ZEITEN) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'filter-knopf';
    b.lang = 'it';
    b.textContent = z.name;
    b.title = z.de;
    b.setAttribute('aria-pressed', String(konj.gewaehlt.has(z.id)));
    b.addEventListener('click', () => {
      if (konj.gewaehlt.has(z.id)) { if (konj.gewaehlt.size > 1) konj.gewaehlt.delete(z.id); }
      else konj.gewaehlt.add(z.id);
      konjZeitenZeigen();
      if (konj.verb) konjBeginnen(konj.verb);
    });
    liste.appendChild(b);
  }
  el('konj-zeiten-wahl').textContent = Konjugation.ZEITEN.filter((z) => konj.gewaehlt.has(z.id)).map((z) => z.name).join(', ');
}

function konjArtZeigen() {
  document.querySelectorAll('[data-konj-art]').forEach((k) => {
    k.setAttribute('aria-pressed', String(k.dataset.konjArt === konjArt()));
  });
}

function konjSuchen(eingabe) {
  const r = Konjugieren.finde(eingabe);
  const hinweis = el('konj-hinweis');
  const auswahl = el('konj-auswahl');
  auswahl.innerHTML = '';
  auswahl.hidden = true;
  hinweis.hidden = true;
  konjLeeren();
  if (r.verb) { konjBeginnen(r.verb); return; }
  if (r.auswahl) {
    hinweis.textContent = 'Welches Verb meinst du?';
    hinweis.hidden = false;
    for (const t of r.auswahl) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'knopf-zweit konj-wahl';
      b.innerHTML = '<span lang="it"></span> <span class="konj-wahl-de"></span>';
      b.firstChild.textContent = t.inf;
      b.lastChild.textContent = t.de.split('; ').slice(0, 2).join('; ');
      b.addEventListener('click', () => { el('konj-eingabe').value = t.inf; konjSuchen(t.inf); });
      auswahl.appendChild(b);
    }
    auswahl.hidden = false;
    return;
  }
  hinweis.textContent = {
    leer: 'Schreib ein Verb – auf Italienisch (mangiare, vado) oder Deutsch (essen).',
    keinVerb: `„${eingabe.trim()}“ ist kein Verb. Verben enden auf -are, -ere oder -ire.`,
    unbekannt: `„${eingabe.trim()}“ kenne ich nicht als Verb. Tipp: die Grundform, z. B. mangiare oder essen.`,
  }[r.fehler] || 'Das kenne ich nicht als Verb.';
  hinweis.hidden = false;
}

// Verb gefunden: die gewählten Zeiten nacheinander
function konjBeginnen(k) {
  konj.verb = k;
  konj.formen = Konjugieren.alleFormen(k);
  konj.zeiten = Konjugation.ZEITEN.map((z) => z.id).filter((id) => konj.gewaehlt.has(id) && k.zeiten.some((z) => z.id === id));
  konj.nr = 0;
  if (!konj.zeiten.length) {
    el('konj-hinweis').textContent = `${k.anzeige} hat keine der gewählten Zeitformen – wähl oben eine andere.`;
    el('konj-hinweis').hidden = false;
    return;
  }
  konjZeigen();
}

function konjZeigen() {
  const a = Konjugieren.aufgabe(konj.verb, konj.zeiten[konj.nr]);
  Object.assign(konj, { aufgabe: a, aktiv: 0, geprueft: false });
  const kacheln = konjArt() === 'kacheln';
  el('konj-stand').textContent = konj.zeiten.length > 1 ? `${konj.nr + 1} von ${konj.zeiten.length}` : '';
  el('konj-verb').textContent = a.verb;
  el('konj-bedeutung').textContent = a.bedeutung ? a.bedeutung.split('; ').slice(0, 2).join('; ') : '';
  el('konj-zeit-name').textContent = a.name;
  el('konj-zeit-de').textContent = a.de;
  el('konj-zeit-hinweis').textContent = a.hinweis;
  el('konj-zeit-hinweis').hidden = !a.hinweis;
  const rumpf = el('konj-zeilen');
  rumpf.innerHTML = '';
  a.zeilen.forEach((z, i) => {
    const tr = rumpf.insertRow();
    tr.insertCell().textContent = z.person;
    const td = tr.insertCell();
    const fest = document.createElement('span');
    fest.className = 'konj-fest';
    fest.textContent = [z.vor, z.kern].filter(Boolean).join(' ') + (z.vor && !z.kern ? ' ' : '');
    td.appendChild(fest);
    if (kacheln) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'konj-platz';
      b.dataset.nr = i;
      b.addEventListener('click', () => { if (!konj.geprueft) { konj.aktiv = i; konjPlaetzeZeigen(); } });
      td.appendChild(b);
    } else {
      const f = document.createElement('input');
      f.className = 'eingabe-feld konj-feld' + (z.kern ? '' : ' ganz');
      f.lang = 'it';
      f.dataset.nr = i;
      Object.assign(f, { autocomplete: 'off', autocapitalize: 'none', spellcheck: false });
      f.setAttribute('autocorrect', 'off');
      f.setAttribute('enterkeyhint', i === a.zeilen.length - 1 ? 'done' : 'next');
      f.setAttribute('aria-label', `${z.person}: ${z.kern ? 'Endung nach ' + z.kern : 'ganze Form'}`);
      f.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const weiter = rumpf.querySelector(`input[data-nr="${i + 1}"]`);
        if (weiter) weiter.focus(); else { f.blur(); konjPruefen(); }
      });
      td.appendChild(f);
    }
    const l = document.createElement('span');
    l.className = 'konj-loesung';
    l.hidden = true;
    td.appendChild(l);
  });
  if (kacheln) {
    const vorrat = el('konj-vorrat');
    vorrat.innerHTML = '';
    for (const t of Konjugieren.kacheln(a, konj.verb)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'kachel';
      b.textContent = t;
      b.addEventListener('click', () => konjKachel(t));
      vorrat.appendChild(b);
    }
    konjPlaetzeZeigen();
  }
  el('konj-vorrat').hidden = !kacheln;
  el('konj-uebung').hidden = false;
  el('konj-rueck').hidden = true;
  el('knopf-konj').textContent = 'Prüfen';
  el('knopf-konj').hidden = false;
  el('knopf-konj-zufall').hidden = true;
}

function konjPlaetzeZeigen() {
  document.querySelectorAll('#konj-zeilen .konj-platz').forEach((b) => {
    const nr = Number(b.dataset.nr);
    b.textContent = b.dataset.wert || '…';
    b.classList.toggle('leer', !b.dataset.wert);
    b.classList.toggle('aktiv', !konj.geprueft && nr === konj.aktiv);
  });
}

// Kachel antippen: in den gewählten Platz, dann zum nächsten freien
function konjKachel(t) {
  if (konj.geprueft) return;
  const plaetze = [...document.querySelectorAll('#konj-zeilen .konj-platz')];
  const p = plaetze[konj.aktiv];
  if (!p) return;
  p.dataset.wert = t;
  const frei = plaetze.findIndex((x, i) => i > konj.aktiv && !x.dataset.wert);
  const freiVorn = plaetze.findIndex((x) => !x.dataset.wert);
  konj.aktiv = frei >= 0 ? frei : (freiVorn >= 0 ? freiVorn : konj.aktiv);
  konjPlaetzeZeigen();
}

function konjPruefen() {
  const a = konj.aufgabe;
  if (!a || konj.geprueft) return;
  konj.geprueft = true;
  let gut = 0, ersterFehler = null;
  const hinweise = [];
  a.zeilen.forEach((z, i) => {
    const feld = document.querySelector(`#konj-zeilen [data-nr="${i}"]`);
    const getippt = feld.tagName === 'INPUT' ? feld.value : (feld.dataset.wert || '');
    const r = Konjugieren.pruefe(z, getippt, konj.formen);
    const zelle = feld.parentElement;
    zelle.parentElement.classList.toggle('konj-richtig', r.stufe !== 'falsch');
    zelle.parentElement.classList.toggle('konj-falsch', r.stufe === 'falsch');
    if (feld.tagName === 'INPUT') feld.readOnly = true;
    const l = zelle.querySelector('.konj-loesung');
    if (r.stufe === 'richtig') { gut += 1; return; }
    l.textContent = z.form;
    l.hidden = false;
    if (r.stufe === 'tippfehler') { gut += 1; if (r.hinweis && !hinweise.includes(r.hinweis)) hinweise.push(r.hinweis); return; }
    if (r.hinweis) hinweise.push(r.hinweis);
    if (!ersterFehler) ersterFehler = { getippt: [z.vor, z.kern + getippt.trim()].filter(Boolean).join(' '), richtig: z.form };
  });
  konjPlaetzeZeigen();
  el('konj-vorrat').hidden = true;
  // Fehlertagebuch: eine Antwort pro Zeit, als Kapitel der Zeit
  const kapitel = a.zeit === 'presente' && /(ere|ire|rre)$/.test(a.inf) && KAPITEL.some((x) => x.id === 'verben-ere-ire') ? 'verben-ere-ire' : a.kapitel;
  Fehlertagebuch.antwort({ art: 'kapitel', id: kapitel }, gut === a.zeilen.length, ersterFehler || {});

  const alle = gut === a.zeilen.length;
  el('konj-rueck').classList.toggle('falsch', !alle);
  el('konj-rueck-titel').textContent = alle ? 'Alles richtig.' : `${gut} von ${a.zeilen.length} richtig.`;
  const text = [...hinweise];
  if (!alle) text.push('Darunter steht jeweils die richtige Form.');
  el('konj-rueck-text').textContent = text.join(' ');
  el('konj-rueck-text').hidden = !text.length;
  el('konj-rueck').hidden = false;
  const letzte = konj.nr === konj.zeiten.length - 1;
  el('knopf-konj').textContent = letzte ? 'Nochmal' : `Weiter: ${Konjugation.ZEITEN.find((z) => z.id === konj.zeiten[konj.nr + 1]).name}`;
  el('knopf-konj-zufall').hidden = !letzte;
  el('knopf-konj').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (Lesen.kannSprechen && alle) sprichWort(a.zeilen.map((z) => `${z.person.replace(' / lei', '')} ${z.form.replace(/\/[ae]\b/g, '')}`).join(', '), true, false);
}

el('knopf-konj').addEventListener('click', () => {
  if (!konj.geprueft) { konjPruefen(); return; }
  if (konj.nr < konj.zeiten.length - 1) { konj.nr += 1; konjZeigen(); return; }
  konj.nr = 0;
  konjZeigen();
});
el('konj-form').addEventListener('submit', (e) => {
  e.preventDefault();
  el('konj-eingabe').blur();
  konjSuchen(el('konj-eingabe').value);
});
document.querySelectorAll('[data-konj-art]').forEach((k) => {
  k.addEventListener('click', () => {
    Speicher.daten.einstellungen = Speicher.daten.einstellungen || {};
    Speicher.daten.einstellungen.konjArt = k.dataset.konjArt;
    Speicher.speichern();
    konjArtZeigen();
    if (konj.aufgabe && !konj.geprueft) konjZeigen();
  });
});
// Zufälliges Verb aus den Wörtern, die man schon lernt
el('knopf-konj-zufall').addEventListener('click', () => {
  const karten = Speicher.daten.karten || {};
  const verben = WORTSCHATZ.filter((w) => karten[w.id] && Konjugation.zerlege(w.it) && Konjugation.deutschVerb(w.de));
  const liste = verben.length ? verben : WORTSCHATZ.filter((w) => Konjugation.zerlege(w.it) && Konjugation.deutschVerb(w.de)).slice(0, 30);
  if (!liste.length) return;
  const w = liste[Math.floor(Math.random() * liste.length)];
  el('konj-eingabe').value = w.it;
  konjSuchen(w.it);
});
el('knopf-konj-beenden').addEventListener('click', () => oeffneReiter('ueben'));
el('knopf-konj-start').addEventListener('click', () => starteKonjugieren(''));

// Regel direkt am Text: Knopf im Wort-Blatt
el('wort-regel').addEventListener('click', () => {
  const k = Grammatik.kapitel(el('wort-regel').dataset.kapitel);
  if (!k) return;
  vorlesenStopp();
  schliesseWortBlatt();
  oeffneKapitel(k, 'lesen');
});

// ---------- Wörterbuch ----------

function oeffneWoerterbuch() {
  el('suche-eingabe').value = '';
  el('treffer-liste').innerHTML = '';
  zeigeSuchHinweis();
  zeige('woerterbuch');
  el('suche-eingabe').focus();
}

function zeigeSuchHinweis(text) {
  el('suche-hinweis').hidden = false;
  el('suche-hinweis').textContent = text || (Woerterbuch.bereit()
    ? `${Woerterbuch.anzahl().toLocaleString('de-DE')} Wörter, auch ohne Internet.`
    : 'Wörterbuch lädt …');
}

let sucheZeit = null;
function suchen() {
  const text = el('suche-eingabe').value;
  const liste = el('treffer-liste');
  liste.innerHTML = '';
  if (text.trim().length < 2) { zeigeSuchHinweis(); return; }
  if (!Woerterbuch.bereit()) { zeigeSuchHinweis('Wörterbuch lädt noch – einen Moment.'); return; }
  const treffer = Woerterbuch.finde(text);
  zeigeSuchHinweis('Nichts gefunden.');
  el('suche-hinweis').hidden = treffer.length > 0;
  for (const t of treffer) {
    const zeile = document.createElement('div');
    zeile.className = 'treffer';
    zeile.innerHTML = `
      <div class="treffer-text">
        <p class="treffer-it" lang="it"></p>
        <p class="treffer-de"></p>
      </div>
      <button class="knopf-plus" type="button" aria-label="In Karteikarten">+</button>`;
    zeile.querySelector('.treffer-it').textContent = t.it;
    zeile.querySelector('.treffer-de').textContent = t.de;
    const knopf = zeile.querySelector('.knopf-plus');
    // Grundwortschatz-Karte bevorzugen, sonst eigenes Wort
    const ws = WORTSCHATZ.find((w) => w.it.toLowerCase().replace(/^(il|lo|la|i|gli|le) /, '').replace(/^l'/, '') === t.it);
    const karte = ws
      ? { id: ws.id, it: ws.it, de: ws.de }
      : { id: 'e-' + wortId(t.it), it: t.it, de: t.de.split('; ').slice(0, 2).join('; '), eigen: true };
    const markieren = () => {
      const drin = Lesen.istInKarteikarten(karte.id);
      knopf.disabled = drin;
      knopf.textContent = drin ? '✓' : '+';
      knopf.setAttribute('aria-label', drin ? 'Schon in Karteikarten' : 'In Karteikarten');
    };
    knopf.addEventListener('click', () => { Lesen.inKarteikarten(karte); markieren(); });
    markieren();
    liste.appendChild(zeile);
  }
}

el('suche-eingabe').addEventListener('input', () => {
  clearTimeout(sucheZeit);
  sucheZeit = setTimeout(suchen, 200);      // erst suchen, wenn kurz nicht getippt wird
});
el('suche-form').addEventListener('submit', (e) => {
  e.preventDefault();
  el('suche-eingabe').blur();               // Tastatur schließen
  suchen();
});

// ---------- Nachschlagen: Grammatik-Regeln und Verben ----------

function oeffneNachschlagen(teil) {
  if (teil) nachschlagenTeil(teil);
  if (!el('regel-liste').children.length) zeigeRegelListe();
  zeige('nachschlagen');
}

function nachschlagenTeil(teil) {
  document.querySelectorAll('[data-nachschlagen]').forEach((k) => {
    k.setAttribute('aria-pressed', String(k.dataset.nachschlagen === teil));
  });
  el('nachschlagen-regeln').hidden = teil !== 'regeln';
  el('nachschlagen-verben').hidden = teil !== 'verben';
  el('nachschlagen-wendungen').hidden = teil !== 'wendungen';
  if (teil === 'wendungen' && !el('wendung-liste').children.length) zeigeRedewendungen();
}

// Redewendungen (redewendungen.js): nur zum Lesen und Anhören, nach Themen aufklappbar
function zeigeRedewendungen() {
  const liste = el('wendung-liste');
  liste.innerHTML = '';
  for (const gruppe of REDEWENDUNGEN) {
    const d = document.createElement('details');
    d.className = 'woerter-gruppe wendung-gruppe';
    d.innerHTML = '<summary><span class="gruppe-titel"></span><span class="gruppe-zahl"></span></summary><ul class="woerter-zeilen"></ul>';
    d.querySelector('.gruppe-titel').textContent = gruppe.thema;
    d.querySelector('.gruppe-zahl').textContent = gruppe.eintraege.length;
    const ul = d.querySelector('ul');
    for (const e of gruppe.eintraege) {
      const li = document.createElement('li');
      li.className = 'wendung-zeile';
      li.dataset.text = ohneAkzent([e.it, e.de, e.w || '', e.tipp || ''].join(' '));
      li.innerHTML = '<button class="wort-it" type="button" lang="it"></button><span class="wendung-de"></span>';
      li.querySelector('.wort-it').textContent = e.it;
      li.querySelector('.wort-it').addEventListener('click', () => sprichWort(e.it, false, false));
      li.querySelector('.wendung-de').textContent = e.de;
      for (const [klasse, text] of [['wendung-woertlich', e.w && e.w !== e.de ? `wörtlich: ${e.w}` : ''], ['wendung-tipp', e.tipp || '']]) {
        if (!text) continue;
        const s = document.createElement('span');
        s.className = klasse;
        s.textContent = text;
        li.appendChild(s);
      }
      ul.appendChild(li);
    }
    liste.appendChild(d);
  }
}

function wendungenFiltern() {
  const s = ohneAkzent(el('wendung-suche').value.trim());
  let treffer = 0;
  document.querySelectorAll('.wendung-gruppe').forEach((d) => {
    let inGruppe = 0;
    d.querySelectorAll('.wendung-zeile').forEach((li) => {
      const passt = !s || s.split(/\s+/).every((teil) => li.dataset.text.includes(teil));
      li.hidden = !passt;
      if (passt) inGruppe += 1;
    });
    d.hidden = inGruppe === 0;
    d.open = !!s && inGruppe > 0;
    treffer += inGruppe;
  });
  el('wendung-hinweis').hidden = treffer > 0;
}

function ohneAkzent(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/’/g, "'");
}

// Alle Kapitel als aufklappbare Einträge: Regel und Tabelle, darunter „Üben“
function zeigeRegelListe() {
  const liste = el('regel-liste');
  liste.innerHTML = '';
  const stufenNamen = { A1: 'Grundlagen (A1)', A2: 'Weiter geht’s (A2)', B1: 'Fortgeschritten (B1)', B2: 'Sicher unterwegs (B2)' };
  for (const stufe of ['A1', 'A2', 'B1', 'B2']) {
    const titel = document.createElement('p');
    titel.className = 'stufe-titel';
    titel.dataset.stufe = stufe;
    titel.textContent = stufenNamen[stufe];
    liste.appendChild(titel);
    for (const k of KAPITEL.filter((x) => x.stufe === stufe)) {
      const d = document.createElement('details');
      d.className = 'woerter-gruppe regel-eintrag';
      d.dataset.stufe = stufe;
      d.dataset.text = ohneAkzent([k.titel, ...k.regel, k.kurz || '', ...k.tabelle.kopf, ...k.tabelle.zeilen.flat()].join(' '));
      d.innerHTML = `
        <summary><span class="regel-titel"></span></summary>
        <div class="regel-inhalt">
          <div class="regel"></div>
          <div class="tabelle-rahmen"><div class="tabelle-scroll"><table class="tabelle" lang="it"></table></div></div>
          <button class="knopf-klein" type="button">Kapitel öffnen und üben ›</button>
        </div>`;
      d.querySelector('.regel-titel').textContent = k.titel;
      // Inhalt erst beim Aufklappen füllen (38 Tabellen auf einmal wären unnötig)
      d.addEventListener('toggle', () => {
        const regel = d.querySelector('.regel');
        if (!d.open || regel.children.length) return;
        regelAbsaetze(regel, k.regel);
        tabelleFuellen(d.querySelector('table'), k.tabelle);
      });
      d.querySelector('button').addEventListener('click', () => oeffneKapitel(k, 'nachschlagen'));
      liste.appendChild(d);
    }
  }
}

function regelnFiltern() {
  const s = ohneAkzent(el('regel-suche').value.trim());
  const eintraege = [...document.querySelectorAll('.regel-eintrag')];
  let treffer = 0;
  for (const d of eintraege) {
    const passt = !s || s.split(/\s+/).every((teil) => d.dataset.text.includes(teil));
    d.hidden = !passt;
    if (passt) treffer += 1;
  }
  document.querySelectorAll('#regel-liste .stufe-titel').forEach((t) => {
    t.hidden = !eintraege.some((d) => d.dataset.stufe === t.dataset.stufe && !d.hidden);
  });
  el('regel-hinweis').hidden = treffer > 0;
}

// Verb konjugieren und anzeigen
function zeigeKonjugation() {
  const eingabe = el('verb-eingabe').value;
  const ziel = el('verb-ergebnis');
  const hinweis = el('verb-hinweis');
  ziel.innerHTML = '';
  const k = Konjugation.suche(eingabe);
  if (k.fehler) {
    hinweis.textContent = {
      leer: 'Gib ein Verb ein – die Grundform (mangiare, alzarsi) oder eine Form davon (mangio, ho mangiato).',
      keinVerb: `„${eingabe.trim()}“ ist kein Verb${k.bedeutung ? ` (${k.bedeutung.split('; ').slice(0, 2).join(', ')})` : ''}. Verben enden auf -are, -ere oder -ire.`,
      unbekannt: `„${eingabe.trim()}“ kenne ich nicht als Verb. Tipp: Gib die Grundform ein, z. B. mangiare, prendere, dormire.`,
    }[k.fehler];
    return;
  }
  hinweis.textContent = '';

  // Kopf: Verb, Bedeutung, Hinweise
  const kopf = document.createElement('div');
  kopf.className = 'karte verb-kopf';
  const titel = document.createElement('p');
  titel.className = 'verb-name';
  titel.lang = 'it';
  titel.textContent = k.anzeige;
  kopf.appendChild(titel);
  const zeile = (text, klasse = 'karte-text') => {
    const p = document.createElement('p');
    p.className = klasse;
    p.textContent = text;
    kopf.appendChild(p);
  };
  if (k.bedeutung) zeile(k.bedeutung.split('; ').slice(0, 3).join('; '), 'verb-bedeutung');
  if (k.gefunden) {
    const stellen = k.gefunden.stellen.slice(0, 3)
      .map((s) => (s.person ? `${s.person} · ${s.zeit}` : s.zeit)).join(', ');
    zeile(`„${k.gefunden.form}“ ist eine Form davon: ${stellen}.`);
  }
  const p0 = k.zeiten.find((z) => z.id === 'passato').zeilen[0][1];
  zeile(`Vergangenheit mit ${k.hilfsverb}: ${p0}${k.reflexiv ? ' (Verben mit „sich“ immer mit essere)' : ''}`);
  if (k.beide) zeile('Geht auch mit dem anderen Hilfsverb – je nachdem, ob etwas dazukommt: Ho finito il lavoro. / Il film è finito.');
  zeile(`Gerundio: ${k.gerundio} · Partizip: ${k.partizip}`);
  if (!k.sicher) zeile('Achtung: Dieses Verb kenne ich nicht genau. Die Formen sind nach der Regel gebildet – es kann Ausnahmen geben.', 'verb-achtung');
  else if (k.iscVermutet) zeile('Achtung: Verben auf -ire gehen wie dormo oder wie capisco. Hier ist „capisco“ angenommen – das stimmt meistens, aber nicht immer.', 'verb-achtung');
  if (!k.bekannt) zeile('Dieses Verb steht nicht im Wörterbuch – stimmt die Schreibweise?', 'verb-achtung');
  ziel.appendChild(kopf);

  // Zeiten: die häufigen offen, die anderen eingeklappt
  const markiert = (z, person) => k.gefunden && k.gefunden.stellen.some((s) => s.zeit === z.name && s.person === person);
  const zeitKarte = (z) => {
    const d = document.createElement('details');
    d.className = 'woerter-gruppe verb-zeit';
    d.open = z.oft || k.zeiten.length && k.gefunden && k.gefunden.stellen.some((s) => s.zeit === z.name);
    d.innerHTML = `
      <summary><span><span class="verb-zeit-name" lang="it"></span><span class="verb-zeit-de"></span></span></summary>
      <div class="verb-zeit-inhalt">
        <table class="verb-tabelle" lang="it"><tbody></tbody></table>
        <div class="verb-zeit-knoepfe"></div>
      </div>`;
    d.querySelector('.verb-zeit-name').textContent = z.name;
    d.querySelector('.verb-zeit-de').textContent = z.de;
    const rumpf = d.querySelector('tbody');
    for (const [person, form] of z.zeilen) {
      const tr = rumpf.insertRow();
      tr.insertCell().textContent = person;
      tr.insertCell().textContent = form;
      if (markiert(z, person)) tr.className = 'verb-treffer';
    }
    const knoepfe = d.querySelector('.verb-zeit-knoepfe');
    if (Lesen.kannSprechen) {
      const hoer = document.createElement('button');
      hoer.type = 'button';
      hoer.className = 'knopf-klein';
      hoer.textContent = '▶ Anhören';
      hoer.addEventListener('click', () => sprichWort(z.zeilen.map(([p, f]) => `${p.replace(' / lei', '')} ${f.replace(/\/[ae]\b/g, '')}`).join(', '), true, false));
      knoepfe.appendChild(hoer);
    }
    const kap = KAPITEL.find((x) => x.id === z.kapitel);
    if (kap) {
      const regel = document.createElement('button');
      regel.type = 'button';
      regel.className = 'knopf-klein';
      regel.textContent = 'Regel ›';
      regel.addEventListener('click', () => oeffneKapitel(kap, 'nachschlagen'));
      knoepfe.appendChild(regel);
    }
    return d;
  };
  for (const z of k.zeiten.filter((x) => x.oft)) ziel.appendChild(zeitKarte(z));
  if (k.keinBefehl) {
    const p = document.createElement('p');
    p.className = 'hinweis';
    p.textContent = `Eine Befehlsform gibt es bei ${k.anzeige} nicht.`;
    ziel.appendChild(p);
  }
  const weitere = document.createElement('p');
  weitere.className = 'stufe-titel';
  weitere.textContent = 'Weitere Zeiten (B1/B2)';
  ziel.appendChild(weitere);
  for (const z of k.zeiten.filter((x) => !x.oft)) ziel.appendChild(zeitKarte(z));
  const tipp = document.createElement('p');
  tipp.className = 'hinweis';
  tipp.textContent = 'Verneinen: non vor das Verb (non vado). Befehl verneint bei tu: non + Grundform (non parlare!).';
  ziel.appendChild(tipp);
}

document.querySelectorAll('[data-nachschlagen]').forEach((k) => {
  k.addEventListener('click', () => {
    nachschlagenTeil(k.dataset.nachschlagen);
    if (k.dataset.nachschlagen === 'verben' && !el('verb-ergebnis').children.length) el('verb-eingabe').focus();
  });
});
el('regel-suche').addEventListener('input', regelnFiltern);
el('wendung-suche').addEventListener('input', wendungenFiltern);
el('wendung-form').addEventListener('submit', (e) => {
  e.preventDefault();
  el('wendung-suche').blur();
  wendungenFiltern();
});
el('regel-form').addEventListener('submit', (e) => {
  e.preventDefault();
  el('regel-suche').blur();
  regelnFiltern();
});
el('verb-form').addEventListener('submit', (e) => {
  e.preventDefault();
  el('verb-eingabe').blur();                // Tastatur schließen
  zeigeKonjugation();
});

// ---------- Fortschritt ----------

function balken(liste, name, zahl, max) {
  const zeile = document.createElement('div');
  zeile.className = 'fach';
  zeile.innerHTML = '<span class="fach-name"></span><span class="fach-balken"><span></span></span><span class="fach-zahl"></span>';
  zeile.querySelector('.fach-name').textContent = name;
  zeile.querySelector('.fach-balken span').style.width = (max ? Math.round((zahl / max) * 100) : 0) + '%';
  zeile.querySelector('.fach-zahl').textContent = zahl;
  liste.appendChild(zeile);
}

// ---------- Fehlertagebuch ----------

// Wörter unter den Stolpersteinen, die schon geschrieben werden (nicht mehr beim Kennenlernen)
function tagebuchWoerter() {
  return Fehlertagebuch.stolpersteine()
    .filter((s) => s.art === 'wort' && ['uebt', 'sitzt'].includes(Woerterliste.stand(s.id)))
    .slice(0, 20).map((s) => s.id);
}

// Eine Zeile: Wort (italienisch – deutsch) oder Grammatik-Kapitel
function tagebuchZeile(s, mitStand) {
  const li = document.createElement('li');
  const name = document.createElement('span');
  name.className = 'tb-name';
  if (s.art === 'wort') {
    const w = Vokabeln.wort(s.id);
    const it = document.createElement('strong');
    it.lang = 'it';
    it.textContent = w.it;
    name.append(it, ` – ${w.de}`);
  } else {
    name.textContent = Grammatik.kapitel(s.id).titel;
  }
  li.append(name);
  if (mitStand) {
    const info = document.createElement('span');
    info.className = 'tb-info';
    info.textContent = `an ${s.tage} Tagen falsch`
      + (s.serie ? ` · ${s.serie} von ${Fehlertagebuch.GESCHAFFT_NACH} Tagen richtig` : '');
    li.append(info);
  }
  if (mitStand && s.art === 'kapitel') {
    const k = document.createElement('button');
    k.type = 'button';
    k.className = 'knopf-klein';
    k.textContent = 'Üben';
    k.addEventListener('click', () => oeffneKapitel(Grammatik.kapitel(s.id), 'tagebuch'));
    li.append(k);
  }
  return li;
}

function zeigeTagebuch() {
  const steine = Fehlertagebuch.stolpersteine().slice(0, 10);
  const arten = Fehlertagebuch.arten().slice(0, 4);
  const geschafft = Fehlertagebuch.geschafft();

  el('tb-leer').hidden = Boolean(steine.length || arten.length || geschafft.length);
  el('tb-steine-karte').hidden = !steine.length;
  const liste = el('tb-steine');
  liste.innerHTML = '';
  steine.forEach((s) => liste.append(tagebuchZeile(s, true)));
  const woerter = tagebuchWoerter();
  el('knopf-tb-woerter').hidden = !woerter.length;
  el('knopf-tb-woerter').textContent = woerter.length === 1 ? 'Dieses Wort üben' : `Diese ${woerter.length} Wörter üben`;
  el('tb-junge').hidden = !steine.some((s) => s.art === 'wort' && !woerter.includes(s.id));

  el('tb-arten-karte').hidden = !arten.length;
  const box = el('tb-arten');
  box.innerHTML = '';
  for (const a of arten) {
    const d = document.createElement('div');
    d.className = 'tb-art';
    const kopf = document.createElement('p');
    kopf.className = 'tb-art-name';
    kopf.textContent = `${a.name} · ${a.anzahl}×`;
    const tipp = document.createElement('p');
    tipp.className = 'karte-text klein';
    tipp.textContent = a.tipp;
    d.append(kopf, tipp);
    if (a.beispiele[0]) {
      const b = document.createElement('p');
      b.className = 'karte-text klein tb-beispiel';
      b.innerHTML = 'Zum Beispiel: <s lang="it"></s> → <strong lang="it"></strong>';
      b.querySelector('s').textContent = a.beispiele[0].getippt;
      b.querySelector('strong').textContent = a.beispiele[0].richtig;
      d.append(b);
    }
    if (a.kapitel && Grammatik.kapitel(a.kapitel)) {
      const k = document.createElement('button');
      k.type = 'button';
      k.className = 'knopf-klein';
      k.textContent = 'Regel ansehen';
      k.addEventListener('click', () => oeffneKapitel(Grammatik.kapitel(a.kapitel), 'tagebuch'));
      d.append(k);
    }
    box.append(d);
  }

  el('tb-geschafft-karte').hidden = !geschafft.length;
  const fertig = el('tb-geschafft');
  fertig.innerHTML = '';
  geschafft.forEach((s) => fertig.append(tagebuchZeile(s, false)));
  zeige('tagebuch');
}

function zeigeFortschritt() {
  const stolper = Fehlertagebuch.stolpersteine().length;
  el('fs-tagebuch-text').textContent = stolper
    ? `${stolper} ${stolper === 1 ? 'Stolperstein' : 'Stolpersteine'} – hier siehst du, was immer wieder schiefgeht.`
    : 'Hier siehst du, welche Fehler immer wieder vorkommen.';
  const karten = Object.values(Speicher.daten.karten);
  const sicher = Vokabeln.anzahlSicher();
  el('fs-sicher').textContent = sicher;
  el('fs-sicher-text').textContent = karten.length
    ? `von ${karten.length} Wörtern in deinem Karteikasten`
    : 'Drück auf „Los“, dann kommen die ersten Wörter.';

  const faecher = el('fs-faecher');
  faecher.innerHTML = '';
  // „Neu“ = Wörter, die du gerade kennenlernst (noch nicht geschrieben)
  const jung = karten.filter((k) => Vokabeln.istJung(k)).length;
  const proFach = [1, 2, 3, 4, 5].map((f) => karten.filter((k) => k.fach === f && !Vokabeln.istJung(k)).length);
  const max = Math.max(1, jung, ...proFach);
  balken(faecher, 'Neu', jung, max);
  proFach.forEach((zahl, i) => balken(faecher, `Fach ${i + 1}`, zahl, max));

  // Grammatik-Kapitel im Karteikasten
  Wiederholung.einsortieren();
  const gramFaecher = el('fs-gram-faecher');
  gramFaecher.innerHTML = '';
  const gramVerteilung = Wiederholung.verteilung();
  const gramMax = Math.max(1, ...gramVerteilung);
  gramVerteilung.forEach((zahl, i) => balken(gramFaecher, `Fach ${i + 1}`, zahl, gramMax));
  const gramDa = gramVerteilung.some(Boolean);
  gramFaecher.style.display = gramDa ? '' : 'none';     // .faecher überschreibt sonst „hidden“
  el('fs-gram-text').textContent = gramDa
    ? 'Geübte Kapitel kommen wie Vokabeln immer wieder – mit neuen Aufgaben. Fach 5 = sitzt lange.'
    : 'Sobald du ein Kapitel geübt hast, kommt es hier in den Karteikasten und nach ein paar Tagen wieder – mit neuen Aufgaben.';

  const eingebaute = LESETEXTE.length;
  el('fs-texte').textContent = `${Lesen.anzahlVerstanden()} / ${eingebaute}`;
  el('fs-grammatik').textContent = `${Grammatik.anzahlGeuebt()} / ${KAPITEL.length}`;

  const t = Niveautest.letzter();
  if (t) {
    const datum = new Date(t.datum + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
    el('fs-niveau').textContent = t.niveau || 'unter A1';
    el('fs-niveau-text').textContent = `Letzter Test am ${datum}. Mach ihn ab und zu wieder, z. B. einmal im Monat.`;
    el('knopf-test').textContent = 'Test wiederholen (ca. 10 Min.)';
  } else {
    el('fs-niveau').textContent = '–';
    el('fs-niveau-text').textContent = 'Noch kein Test gemacht. 32 Fragen zeigen dir, ob A1, A2, B1 oder B2 sitzt.';
    el('knopf-test').textContent = 'Niveau-Test machen (ca. 10 Min.)';
  }
  zeige('fortschritt');
}

// ---------- Meine Wörter ----------
//
// Liste aller Wörter mit Stand (woerterliste.js). Nur ansehen und selbst prüfen –
// „Deutsch verdecken“ zählt nicht für den Karteikasten.

const STAND_INFO = {
  sitzt: { name: 'Sitzt', zeichen: '●' },
  uebt: { name: 'Übe ich noch', zeichen: '◐' },
  kennenlernen: { name: 'Lerne ich kennen', zeichen: '◔' },
  nichtDran: { name: 'Noch nicht dran', zeichen: '○' },
};

const woerterAnsicht = { filter: 'alle', verdeckt: false, gruppen: [] };

function zeigeWoerter() {
  woerterAnsicht.gruppen = Woerterliste.gruppen();
  el('woerter-verdecken').checked = woerterAnsicht.verdeckt;
  woerterZeichnen();
  zeige('woerter');
}

function woerterZeichnen() {
  const { gruppen, filter } = woerterAnsicht;
  const zahl = Woerterliste.zaehlen(gruppen);
  const gesamt = Object.values(zahl).reduce((a, b) => a + b, 0);

  const leiste = el('woerter-filter');
  leiste.innerHTML = '';
  const knoepfe = [['alle', 'Alle', gesamt], ...Object.entries(STAND_INFO).map(([k, i]) => [k, i.name, zahl[k]])];
  for (const [key, name, anzahl] of knoepfe) {
    const k = document.createElement('button');
    k.type = 'button';
    k.className = 'filter-knopf';
    k.textContent = `${name} · ${anzahl}`;
    k.setAttribute('aria-pressed', String(filter === key));
    k.addEventListener('click', () => { woerterAnsicht.filter = key; woerterZeichnen(); });
    leiste.appendChild(k);
  }

  const ziel = el('woerter-gruppen');
  ziel.innerHTML = '';
  for (const g of gruppen) {
    const passend = g.woerter.filter((w) => filter === 'alle' || w.stand === filter);
    if (!passend.length) continue;
    const box = document.createElement('details');
    box.className = 'woerter-gruppe';
    box.innerHTML = '<summary><span class="gruppe-titel"></span><span class="gruppe-zahl"></span></summary><ul class="woerter-zeilen"></ul>';
    box.querySelector('.gruppe-titel').textContent = g.titel;
    box.querySelector('.gruppe-zahl').textContent = `${passend.length} ${passend.length === 1 ? 'Wort' : 'Wörter'}`;
    // Zeilen erst beim Aufklappen bauen (über 2.000 Wörter)
    const fuellen = () => {
      const ul = box.querySelector('ul');
      if (ul.children.length) return;
      for (const w of passend) ul.appendChild(wortZeile(w));
    };
    box.addEventListener('toggle', () => { if (box.open) fuellen(); });
    if (g.aktuell) { box.open = true; fuellen(); }
    ziel.appendChild(box);
  }
  if (!ziel.children.length) {
    const p = document.createElement('p');
    p.className = 'karte-text';
    p.textContent = 'Hier ist gerade kein Wort.';
    ziel.appendChild(p);
  }
}

function wortZeile(w) {
  const li = document.createElement('li');
  li.className = 'wort-zeile stand-' + w.stand;
  li.innerHTML = `
    <button class="wort-it" type="button" lang="it"></button>
    <span class="wort-stand"><span aria-hidden="true"></span> </span>
    <span class="wort-de" lang="de"></span>`;
  const it = li.querySelector('.wort-it');
  it.textContent = w.it;
  it.setAttribute('aria-label', `${w.it} anhören`);
  it.addEventListener('click', () => sprichWort(w.it));
  const info = STAND_INFO[w.stand];
  li.querySelector('.wort-stand span').textContent = info.zeichen;
  li.querySelector('.wort-stand').append(info.name);
  const de = li.querySelector('.wort-de');
  if (woerterAnsicht.verdeckt) {
    const zeigen = document.createElement('button');
    zeigen.type = 'button';
    zeigen.className = 'wort-zeigen';
    zeigen.textContent = 'zeigen';
    zeigen.setAttribute('aria-label', `Bedeutung von ${w.it} zeigen`);
    zeigen.addEventListener('click', () => { de.textContent = w.de; });
    de.appendChild(zeigen);
  } else {
    de.textContent = w.de;
  }
  return li;
}

el('woerter-verdecken').addEventListener('change', (e) => {
  woerterAnsicht.verdeckt = e.target.checked;
  // offene Gruppen merken und neu zeichnen
  const offen = [...document.querySelectorAll('#woerter-gruppen details')].map((d) => d.open);
  woerterZeichnen();
  document.querySelectorAll('#woerter-gruppen details').forEach((d, i) => { if (offen[i]) d.open = true; });
});

// ---------- Niveau-Test ----------

const test = { nr: 0, antworten: [], gewaehlt: null, fertig: false, reihenfolge: [] };

function starteTest() {
  test.nr = 0;
  test.antworten = [];
  test.fertig = false;
  el('test-ergebnis').hidden = true;
  el('test-frage-karte').hidden = false;
  el('test-hinweis').hidden = false;
  el('knopf-test-ende').textContent = 'Test abbrechen';
  zeige('test');
  zeigeTestfrage();
}

function zeigeTestfrage() {
  const f = NIVEAUTEST[test.nr];
  test.gewaehlt = null;
  el('test-stand').textContent = `${test.nr + 1} von ${NIVEAUTEST.length}`;
  el('test-frage').textContent = f.frage;
  const box = el('test-antworten');
  box.innerHTML = '';
  const optionen = [...mischen(f.antworten.map((a, i) => ({ a, i }))), { a: 'Weiß ich nicht', i: -1 }];
  for (const { a, i } of optionen) {
    const knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.className = 'antwort' + (i === -1 ? ' antwort-leise' : '');
    knopf.textContent = a;
    knopf.addEventListener('click', () => {
      test.gewaehlt = i;
      box.querySelectorAll('.antwort').forEach((k) => k.classList.toggle('gewaehlt', k === knopf));
      el('knopf-test-weiter').disabled = false;
    });
    box.appendChild(knopf);
  }
  el('knopf-test-weiter').textContent = test.nr === NIVEAUTEST.length - 1 ? 'Auswerten' : 'Weiter';
  el('knopf-test-weiter').disabled = true;
}

function testWeiter() {
  if (test.fertig) { zeigeFortschritt(); return; }
  if (test.gewaehlt === null) return;
  test.antworten.push(test.gewaehlt);
  test.nr += 1;
  if (test.nr < NIVEAUTEST.length) { zeigeTestfrage(); return; }

  // Auswerten
  const ergebnis = Niveautest.auswerten(test.antworten);
  Niveautest.speichern(ergebnis);
  test.fertig = true;
  el('test-stand').textContent = '';
  el('test-frage-karte').hidden = true;
  el('test-hinweis').hidden = true;
  el('test-niveau').textContent = ergebnis.niveau || 'unter A1';
  el('test-erklaerung').textContent = Niveautest.erklaerung(ergebnis.niveau);
  const stufen = el('test-stufen');
  stufen.innerHTML = '';
  for (const [s, w] of Object.entries(ergebnis.proStufe)) balken(stufen, s, w.richtig, w.von);
  el('test-ergebnis').hidden = false;
  el('knopf-test-weiter').disabled = false;
  el('knopf-test-weiter').textContent = 'Zum Fortschritt';
  el('knopf-test-ende').textContent = 'Zur Startseite';
}

el('knopf-test').addEventListener('click', starteTest);
el('knopf-test-weiter').addEventListener('click', testWeiter);
el('knopf-test-ende').addEventListener('click', () => (test.fertig ? zeigeStart() : zeigeFortschritt()));

// ---------- Hören & Üben ----------

const hoer = { aufgaben: [], nr: 0, richtig: 0, geprueft: false, fertig: false, gewaehlt: null, fehler: 0, lektion: null };

// Seit 14.12.2026 steht „Hören & Üben“ als kleine Karte neben „Sprechen“ – ohne Untertitel
function zeigeHoerenStand() {}

// optionen.lektion: Hör-Runde für diese Lektion (Ergebnis zählt für die Lektion)
function starteHoeren(optionen = {}) {
  hoer.lektion = optionen.lektion || null;
  hoer.aufgaben = Uebungen.runde({ lektion: hoer.lektion });
  hoer.nr = 0;
  hoer.richtig = 0;
  hoer.fertig = false;
  el('hoeren-titel').textContent = 'Hören & Üben';
  el('knopf-hoeren-beenden').textContent = 'Übung beenden';
  zeige('hoeren');
  zeigeHoerAufgabe();
}

function hoerVorlesen(langsam = false) {
  const a = hoer.aufgaben[hoer.nr];
  if (!a || !a.satz) return;
  vorlesenStopp();
  Lesen.sprich(a.satz.it, null, { langsam });
}

function zeigeHoerAufgabe() {
  stelleMerken('hoeren');
  const a = hoer.aufgaben[hoer.nr];
  hoer.geprueft = false;
  hoer.gewaehlt = null;
  hoer.fehler = 0;
  el('hoeren-stand').textContent = `${hoer.nr + 1} von ${hoer.aufgaben.length}`;
  el('hoeren-rueck').hidden = true;
  el('hoeren-ergebnis-titel').hidden = true;
  el('knopf-hoeren').textContent = 'Prüfen';
  el('knopf-hoeren').hidden = false;

  el('diktat-form').hidden = a.art !== 'diktat';
  el('hoer-kacheln').hidden = a.art !== 'kacheln';
  el('paare').hidden = a.art !== 'paare';
  el('hoer-knoepfe').hidden = a.art === 'paare' || !Lesen.kannSprechen;
  // Diktat schwer zu verstehen? Mit „Kacheln“ statt tippen legen
  el('knopf-hoeren-kacheln').hidden = a.art !== 'diktat';
  // Leise: statt zu hören den deutschen Satz zeigen
  const alsText = !Lesen.kannSprechen && a.art !== 'paare' && Boolean(a.satz && a.satz.de);
  el('hoeren-deutsch').hidden = !alsText;
  el('hoeren-deutsch').textContent = alsText ? a.satz.de : '';

  if (a.art === 'diktat' && alsText) {
    el('hoeren-art').textContent = 'Schreib den Satz auf Italienisch.';
    const feld = el('diktat-eingabe');
    feld.value = '';
    feld.readOnly = false;
    feld.focus();
  } else if (a.art === 'kacheln' && alsText) {
    el('hoeren-art').textContent = 'Leg den Satz auf Italienisch.';
    Kacheln.fuellen(el('hoer-vorrat'), el('hoer-ablage'), a.kacheln, () => hoer.geprueft);
  } else if (a.art === 'diktat') {
    el('hoeren-art').textContent = 'Hör zu und schreib den Satz auf.';
    const feld = el('diktat-eingabe');
    feld.value = '';
    feld.readOnly = false;
    hoerVorlesen();
    feld.focus();
  } else if (a.art === 'kacheln') {
    el('hoeren-art').textContent = 'Hör zu und leg den Satz mit den Wörtern.';
    Kacheln.fuellen(el('hoer-vorrat'), el('hoer-ablage'), a.kacheln, () => hoer.geprueft);
    hoerVorlesen();
  } else {
    el('hoeren-art').textContent = 'Finde die Paare: erst links, dann rechts antippen.';
    el('knopf-hoeren').hidden = true;      // fertig, sobald alle Paare gefunden sind
    paareFuellen(el('paare-it'), el('paare-de'), a.paare, paarTippen);
  }
}

// Wortpaare (Runde und Hören): links Italienisch, rechts Deutsch, beide Seiten gemischt.
// paare: [{ id, it, de, hilfe? }]; tippen(knopf) wird beim Antippen aufgerufen
// hilfe: kleine deutsche Zeile unter dem linken Kärtchen (Formen zuordnen)
function paareFuellen(links, rechts, paare, tippen) {
  const knopf = (text, id, seite, hilfe) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'paar';
    b.textContent = text;
    if (hilfe) {
      const k = document.createElement('small');
      k.className = 'paar-hilfe';
      k.textContent = hilfe;
      b.appendChild(k);
    }
    b.dataset.id = id;
    b.dataset.seite = seite;
    b.addEventListener('click', () => tippen(b));
    return b;
  };
  links.innerHTML = '';
  rechts.innerHTML = '';
  mischen(paare).forEach((p) => links.appendChild(knopf(p.it, p.id, 'it', p.hilfe)));
  mischen(paare).forEach((p) => rechts.appendChild(knopf(p.de, p.id, 'de')));
}

// Wortpaare: erst ein Wort wählen, dann das passende auf der anderen Seite
function paarTippen(b) {
  const vorher = hoer.gewaehlt;
  if (!vorher || vorher.dataset.seite === b.dataset.seite) {
    if (vorher) vorher.classList.remove('gewaehlt');
    hoer.gewaehlt = b;
    b.classList.add('gewaehlt');
    if (b.dataset.seite === 'it' && Lesen.kannSprechen) Lesen.sprich(b.textContent, null, { wort: true });
    return;
  }
  vorher.classList.remove('gewaehlt');
  hoer.gewaehlt = null;
  if (vorher.dataset.id === b.dataset.id) {
    vorher.classList.add('passt');
    b.classList.add('passt');
    Vokabeln.gesehen(b.dataset.id);          // Vokabelkasten: kam gerade dran
    if (!document.querySelector('#paare .paar:not(.passt)')) paareFertig();
  } else {
    hoer.fehler += 1;
    for (const x of [vorher, b]) {
      x.classList.add('daneben');
      setTimeout(() => x.classList.remove('daneben'), 600);
    }
  }
}

function paareFertig() {
  hoer.geprueft = true;
  if (hoer.fehler === 0) hoer.richtig += 1;
  el('hoeren-rueck').classList.toggle('falsch', hoer.fehler > 0);
  el('hoeren-rueck-titel').textContent = hoer.fehler === 0 ? 'Alle Paare auf Anhieb.' : 'Alle Paare gefunden.';
  el('hoeren-rueck-text').textContent = hoer.fehler ? `${hoer.fehler}× daneben getippt – macht nichts.` : '';
  el('hoeren-rueck-text').hidden = !hoer.fehler;
  el('hoeren-rueck').hidden = false;
  el('knopf-hoeren').textContent = 'Weiter';
  el('knopf-hoeren').hidden = false;
}

function hoerPruefen() {
  const a = hoer.aufgaben[hoer.nr];
  let gut;
  let hinweis = '';
  let falscheStellen = [];
  let getippt;
  if (a.art === 'diktat') {
    const text = el('diktat-eingabe').value.trim();
    if (!text) { el('diktat-eingabe').focus(); return; }
    getippt = text;
    const r = Uebungen.pruefeDiktat(text, a.satz.it);
    gut = r.stufe !== 'falsch';
    hinweis = r.hinweis || '';
    falscheStellen = r.falscheStellen;
    el('diktat-eingabe').readOnly = true;
    el('diktat-eingabe').blur();
  } else {
    const woerter = [...el('hoer-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
    if (!woerter.length) return;
    getippt = woerter;
    gut = Uebungen.pruefeKacheln(woerter, a.satz.it);
    el('hoer-ablage').classList.add('fertig');
  }
  if (gut) {
    hoer.richtig += 1;
    Uebungen.satzGeloest(a.satz);
  }
  Wiederholung.fehlerMerken({ art: 'hoeren', satz: a.satz }, gut);
  Fehlertagebuch.antwort(null, gut, { getippt, richtig: a.satz.it });
  Vokabeln.ergebnisZaehlen(gut);
  hoer.geprueft = true;

  el('hoeren-rueck').classList.toggle('falsch', !gut);
  el('hoeren-rueck-titel').textContent = gut ? (hinweis ? 'Fast richtig – zählt.' : 'Richtig.') : 'Noch nicht ganz.';
  // Richtig: nur die Bedeutung (gehört, nicht gelesen – steht nirgends). Fast/falsch: der richtige Satz,
  // falsche Wörter markiert. Bei „Leise“ steht der deutsche Satz schon oben.
  const text = el('hoeren-rueck-text');
  text.innerHTML = '';
  if (hinweis) text.append(hinweis + ' ');
  const exakt = gut && !hinweis;
  if (!exakt) {
    const satz = document.createElement('strong');
    satz.lang = 'it';
    a.satz.it.split(' ').forEach((w, i) => {
      if (i) satz.append(' ');
      if (falscheStellen.includes(i)) {
        const m = document.createElement('span');
        m.className = 'wort-falsch';
        m.textContent = w;
        satz.append(m);
      } else satz.append(w);
    });
    text.append(satz);
  } else if (Lesen.kannSprechen && a.satz.de) {
    text.append(a.satz.de);
  }
  text.hidden = !text.textContent.trim();
  el('hoeren-rueck').hidden = false;
  el('knopf-hoeren').textContent = 'Weiter';
  el('knopf-hoeren').focus();
}

function hoerWeiter() {
  hoer.nr += 1;
  if (hoer.nr < hoer.aufgaben.length) { zeigeHoerAufgabe(); return; }
  vorlesenStopp();
  stelleVergessen('hoeren');
  Uebungen.ergebnisSpeichern(hoer.richtig, hoer.aufgaben.length);
  if (hoer.lektion) Lektionen.hoerenSpeichern(hoer.lektion.id, hoer.richtig, hoer.aufgaben.length);
  lektionenPruefen();
  // Schritt des Wegs: Hör-Runde zu Ende → Schritt gemacht
  if (hoer.lektion && wegPasst((s, l) => s.art === 'hoeren' && l.id === hoer.lektion.id)) {
    wegSchrittFertig();
    zeigeWegEnde(`${hoer.richtig} von ${hoer.aufgaben.length} gut gelöst`);
    return;
  }
  hoer.fertig = true;
  el('hoeren-titel').textContent = 'Fertig';
  el('hoeren-stand').textContent = '';
  el('hoeren-art').textContent = 'Hören & Üben';
  el('hoer-knoepfe').hidden = true;
  el('diktat-form').hidden = true;
  el('hoer-kacheln').hidden = true;
  el('paare').hidden = true;
  el('hoeren-ergebnis-titel').textContent = `${hoer.richtig} von ${hoer.aufgaben.length} gut gelöst`;
  el('hoeren-ergebnis-titel').hidden = false;
  el('hoeren-rueck').hidden = true;
  el('knopf-hoeren').textContent = 'Noch eine Runde';
  el('knopf-hoeren-beenden').textContent = hoer.lektion ? 'Zur Lektion' : 'Zur Startseite';
}

el('knopf-hoeren').addEventListener('click', () => {
  if (hoer.fertig) { starteHoeren({ lektion: hoer.lektion }); return; }
  hoer.geprueft ? hoerWeiter() : hoerPruefen();
});
el('diktat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  hoer.geprueft ? hoerWeiter() : hoerPruefen();
});
// Diktat → Kacheln: Stimme schwer zu verstehen, dann den Satz aus Wörtern legen (zählt wie Kacheln)
function diktatAlsKacheln() {
  const a = hoer.aufgaben[hoer.nr];
  if (!a || a.art !== 'diktat' || hoer.geprueft) return;
  a.art = 'kacheln';
  a.kacheln = Uebungen.kacheln(a.satz.it);
  stelleMerken('hoeren');
  el('diktat-eingabe').blur();
  el('diktat-form').hidden = true;
  el('hoer-kacheln').hidden = false;
  el('knopf-hoeren-kacheln').hidden = true;
  el('hoeren-art').textContent = el('hoeren-deutsch').hidden
    ? 'Hör zu und leg den Satz mit den Wörtern.'
    : 'Leg den Satz auf Italienisch.';
  Kacheln.fuellen(el('hoer-vorrat'), el('hoer-ablage'), a.kacheln, () => hoer.geprueft);
}

el('knopf-hoeren-play').addEventListener('click', () => hoerVorlesen(false));
el('knopf-hoeren-kacheln').addEventListener('click', diktatAlsKacheln);
el('knopf-hoeren-langsam').addEventListener('click', () => hoerVorlesen(true));
el('knopf-hoeren-beenden').addEventListener('click', () => {
  vorlesenStopp();
  if (hoer.lektion) zurueckZurLektion();
  else oeffneReiter('ueben');
});
el('knopf-hoeren-start').addEventListener('click', () => starteHoeren());

// ---------- Sprechen (nur unter „Üben“, ohne Wertung) ----------
// Safari schreibt über die Spracherkennung mit (it-IT); ohne Erkennung diktiert man über das
// Mikrofon der Tastatur ins Feld. Verglichen wird mit Sprechen.vergleiche (Wort für Wort).

const sprech = { aufgaben: [], nr: 0, gut: 0, geprueft: false, fertig: false, erkennung: null };

function starteSprechen() {
  const aufgaben = Sprechen.runde();
  Object.assign(sprech, { aufgaben, nr: 0, gut: 0, fertig: false });
  zeige('sprechen');
  el('sprechen-titel').textContent = 'Sprechen';
  if (!aufgaben.length) {
    el('sprechen-art').textContent = 'Noch keine Sätze – mach erst eine Lektion.';
    for (const id of ['sprechen-satz', 'sprechen-hoer', 'knopf-mikro', 'sprechen-form', 'knopf-sprechen']) el(id).hidden = true;
    return;
  }
  zeigeSprechAufgabe();
}

function zeigeSprechAufgabe() {
  const a = sprech.aufgaben[sprech.nr];
  sprech.geprueft = false;
  el('sprechen-stand').textContent = `${sprech.nr + 1} von ${sprech.aufgaben.length}`;
  const nach = a.art === 'nach';
  el('sprechen-art').textContent = nach ? 'Hör zu und sprich nach.' : 'Sag es auf Italienisch.';
  el('sprechen-satz').textContent = nach ? a.satz.it : a.satz.de;
  el('sprechen-satz').lang = nach ? 'it' : 'de';
  el('sprechen-satz').hidden = false;
  el('sprechen-hoer').hidden = !nach || !Lesen.kannSprechen;
  el('knopf-mikro').hidden = !Sprechen.erkennungDa();
  el('knopf-mikro').textContent = 'Sprechen';
  el('sprechen-form').hidden = false;
  const feld = el('sprechen-eingabe');
  feld.value = '';
  feld.readOnly = false;
  // Ohne Erkennung: Tipp zum Tastatur-Mikrofon
  el('sprechen-hinweis').textContent = 'Tipp ins Feld und nutze das Mikrofon der Tastatur (italienische Tastatur).';
  el('sprechen-hinweis').hidden = Sprechen.erkennungDa();
  el('sprechen-rueck').hidden = true;
  el('knopf-sprechen').textContent = 'Prüfen';
  el('knopf-sprechen').hidden = false;
  el('knopf-sprechen-nochmal').hidden = true;
  if (nach && Lesen.kannSprechen) sprechVorlesen(false);
}

function sprechVorlesen(langsam) {
  const a = sprech.aufgaben[sprech.nr];
  if (!a) return;
  vorlesenStopp();
  Lesen.sprich(a.satz.it, null, { langsam });
}

function erkennungStopp() {
  if (sprech.erkennung) {
    try { sprech.erkennung.abort(); } catch (e) { /* schon beendet */ }
    sprech.erkennung = null;
  }
  el('knopf-mikro').textContent = 'Sprechen';
  el('knopf-mikro').classList.remove('hoert');
}

// Mikrofon-Knopf: zuhören, Erkanntes ins Feld schreiben; nochmal tippen = fertig
function mikroKlick() {
  if (sprech.erkennung) { sprech.erkennung.stop(); return; }
  if (sprech.geprueft) return;
  vorlesenStopp();
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const r = new SR();
  r.lang = 'it-IT';
  r.interimResults = true;
  r.continuous = false;
  r.onresult = (e) => {
    el('sprechen-eingabe').value = [...e.results].map((x) => x[0].transcript).join(' ').trim();
  };
  r.onerror = (e) => {
    const nicht = e.error === 'not-allowed' || e.error === 'service-not-allowed';
    el('sprechen-hinweis').textContent = nicht
      ? 'Das Mikrofon ist nicht erlaubt. Du kannst stattdessen ins Feld tippen und das Mikrofon der Tastatur nutzen.'
      : e.error === 'no-speech' ? 'Ich habe nichts gehört. Tipp auf „Sprechen“ und versuch es noch einmal.'
        : 'Das hat nicht geklappt. Versuch es noch einmal oder nutze das Mikrofon der Tastatur.';
    el('sprechen-hinweis').hidden = false;
  };
  r.onend = () => {
    sprech.erkennung = null;
    erkennungStopp();
    if (el('sprechen-eingabe').value.trim()) sprechPruefen();
  };
  sprech.erkennung = r;
  el('sprechen-hinweis').hidden = true;
  el('knopf-mikro').textContent = 'Ich höre zu … (fertig)';
  el('knopf-mikro').classList.add('hoert');
  try { r.start(); } catch (e) { erkennungStopp(); }
}

function sprechPruefen() {
  const a = sprech.aufgaben[sprech.nr];
  const gesagt = el('sprechen-eingabe').value.trim();
  if (!gesagt) { if (!Sprechen.erkennungDa()) el('sprechen-eingabe').focus(); return; }
  erkennungStopp();
  const r = Sprechen.vergleiche(gesagt, a.satz.it);
  const gut = r.stufe !== 'falsch';
  sprech.geprueft = true;
  if (gut) sprech.gut += 1;
  el('sprechen-eingabe').readOnly = true;
  el('sprechen-eingabe').blur();
  el('knopf-mikro').hidden = true;
  el('sprechen-rueck').classList.toggle('falsch', !gut);
  el('sprechen-rueck-titel').textContent = r.stufe === 'richtig' ? 'Gut verstanden.'
    : r.stufe === 'fast' ? 'Fast alles verstanden.' : 'Noch nicht ganz.';
  // Satz zeigen, nicht erkannte Wörter markiert (Wellenlinie wie beim Diktat)
  const text = el('sprechen-rueck-text');
  text.innerHTML = '';
  const satz = document.createElement('strong');
  satz.lang = 'it';
  a.satz.it.split(' ').forEach((w, i) => {
    if (i) satz.append(' ');
    if (r.falscheStellen.includes(i)) {
      const m = document.createElement('span');
      m.className = 'wort-falsch';
      m.textContent = w;
      satz.append(m);
    } else satz.append(w);
  });
  text.append(satz);
  if (a.art === 'uebersetzen' || r.stufe !== 'richtig') text.append(document.createElement('br'), a.satz.de || '');
  if (r.falscheStellen.length) text.append(document.createElement('br'), 'Unterstrichen: nicht verstanden – manchmal verhört sich auch das iPhone.');
  text.hidden = false;
  el('sprechen-rueck').hidden = false;
  el('knopf-sprechen').textContent = 'Weiter';
  el('knopf-sprechen-nochmal').hidden = false;
  if (a.art === 'uebersetzen' && Lesen.kannSprechen) sprechVorlesen(false);
}

function sprechWeiter() {
  sprech.nr += 1;
  if (sprech.nr < sprech.aufgaben.length) { zeigeSprechAufgabe(); return; }
  vorlesenStopp();
  sprech.fertig = true;
  el('sprechen-titel').textContent = 'Fertig';
  el('sprechen-stand').textContent = '';
  el('sprechen-art').textContent = `${sprech.gut} von ${sprech.aufgaben.length} gut verstanden`;
  for (const id of ['sprechen-satz', 'sprechen-hoer', 'knopf-mikro', 'sprechen-form', 'sprechen-hinweis', 'sprechen-rueck', 'knopf-sprechen-nochmal']) el(id).hidden = true;
  el('knopf-sprechen').textContent = 'Noch eine Runde';
}

el('knopf-sprechen-start').addEventListener('click', starteSprechen);
el('knopf-mikro').addEventListener('click', mikroKlick);
el('knopf-sprechen-play').addEventListener('click', () => sprechVorlesen(false));
el('knopf-sprechen-langsam').addEventListener('click', () => sprechVorlesen(true));
el('knopf-sprechen').addEventListener('click', () => {
  if (sprech.fertig) { starteSprechen(); return; }
  if (sprech.erkennung) { sprech.erkennung.stop(); return; }
  sprech.geprueft ? sprechWeiter() : sprechPruefen();
});
el('sprechen-form').addEventListener('submit', (e) => {
  e.preventDefault();
  sprech.geprueft ? sprechWeiter() : sprechPruefen();
});
el('knopf-sprechen-nochmal').addEventListener('click', () => {
  sprech.gut -= sprech.geprueft && !el('sprechen-rueck').classList.contains('falsch') ? 1 : 0;
  zeigeSprechAufgabe();
});
el('knopf-sprechen-beenden').addEventListener('click', () => { erkennungStopp(); vorlesenStopp(); });

// ---------- Aufgabenrunde („Kann ich schon“, Wiederholung) ----------
//
// Aufgaben aus Lektionen.aufgabenFuer: deutsch (Kacheln), grammatik (Lücke oder Kacheln), hoeren (Kacheln).
// fertig(richtig, von) gibt { titel, text, weiter } zurück: was nach der letzten Aufgabe passiert.

// fehler: Kapitel-ID → Anzahl falscher Grammatik-Aufgaben (für das Angebot „Zusatzübungen“)
const aufg = { liste: [], nr: 0, richtig: 0, geprueft: false, ende: null, fertig: null, abbruch: null, fehler: {} };

// info: { typ: 'wiederholen' | 'ripasso' | 'kannich' | 'abschluss' | 'sicher', lektion } – zum Weitermachen nach einer Pause
function starteAufgaben(liste, titel, fertig, abbruch, info = {}) {
  Object.assign(aufg, { liste, nr: 0, richtig: 0, geprueft: false, ende: null, fertig, abbruch, fehler: {}, titel, info });
  el('knopf-aufgabe-zusatz').hidden = true;
  el('aufgaben-titel').textContent = titel;
  zeige('aufgaben');
  zeigeAufgabe();
}

function aufgabeSprechen(langsam = false) {
  const a = aufg.liste[aufg.nr];
  if (!a) return;
  const text = a.art === 'hoeren' ? a.satz.it : a.art === 'deutsch' ? Vokabeln.wort(a.id).it : '';
  if (text) sprichWort(text, langsam, a.art === 'deutsch');
}

function aufgabeKacheln(woerter, sprache) {
  el('aufgabe-ablage').lang = sprache;
  el('aufgabe-vorrat').lang = sprache;
  Kacheln.fuellen(el('aufgabe-vorrat'), el('aufgabe-ablage'), woerter, () => aufg.geprueft);
  el('aufgabe-kacheln').hidden = false;
}

function zeigeAufgabe() {
  stelleMerken('aufgaben');
  const a = aufg.liste[aufg.nr];
  aufg.geprueft = false;
  el('aufgaben-stand').textContent = `${aufg.nr + 1} von ${aufg.liste.length}`;
  el('aufgabe-rueck').hidden = true;
  el('aufgabe-luecke').hidden = true;
  el('aufgabe-kacheln').hidden = true;
  el('aufgabe-hoer').hidden = true;
  el('aufgabe-paare').hidden = true;
  el('aufgabe-text').hidden = false;
  el('aufgabe-text').lang = 'de';
  el('knopf-aufgabe').textContent = 'Prüfen';
  el('knopf-aufgabe').hidden = false;
  if (a.art === 'formen') {
    // Paar-Tafel: fertig, sobald alle Paare gefunden sind (kein Prüfen-Knopf)
    el('aufgabe-art').textContent = 'Finde die Paare: erst links, dann rechts.';
    el('aufgabe-text').hidden = true;                    // passt sonst nicht ohne Scrollen
    el('knopf-aufgabe').hidden = true;
    aufg.paar = { gewaehlt: null, fehler: 0 };
    paareFuellen(el('aufgabe-paare-links'), el('aufgabe-paare-rechts'),
      a.paare.map((p) => ({ id: p.id, it: p.links, de: p.rechts, hilfe: p.hilfe })),
      (b) => paarWahl(aufg.paar, b, '#aufgabe-paare', () => {
        Fehlertagebuch.antwort(tagebuchSache(a), aufg.paar.fehler === 0);
        aufgabeErgebnis(a, aufg.paar.fehler === 0, '');
      }));
    el('aufgabe-paare').hidden = false;
  } else if (a.art === 'deutsch') {
    const w = Vokabeln.wort(a.id);
    el('aufgabe-art').textContent = 'Was heißt das auf Deutsch?';
    el('aufgabe-text').textContent = w.it;
    el('aufgabe-text').lang = 'it';
    el('aufgabe-hoer').hidden = !Lesen.kannSprechen;
    aufgabeKacheln(Vokabeln.deutschKacheln(w).kacheln, 'de');
  } else if (a.art === 'grammatik') {
    const u = a.uebung || Grammatik.kapitel(a.kapitel).uebungen[a.nr];
    el('aufgabe-text').textContent = u.de;
    if (u.art === 'luecke') {
      el('aufgabe-luecke-satz').textContent = hinweisMitDeutsch(u.satz);
      el('aufgabe-luecke').hidden = false;
      // Kapitel noch nicht ab Fach 2: Lücke aus Kacheln wählen (wie in der Kapitel-Übung)
      const falsch = Grammatik.lueckeSchreiben(a.kapitel) ? [] : Grammatik.ablenker(u, a.kapitel);
      aufg.kachelWahl = falsch.length ? [u.loesung, ...falsch] : null;
      el('aufgabe-luecke-form').hidden = Boolean(aufg.kachelWahl);
      const box = el('aufgabe-wahl');
      box.innerHTML = '';
      box.hidden = !aufg.kachelWahl;
      if (aufg.kachelWahl) {
        el('aufgabe-art').textContent = 'Welche Form passt in die Lücke?';
        for (const option of mischen(aufg.kachelWahl)) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'antwort';
          b.textContent = option;
          b.addEventListener('click', () => { if (!aufg.geprueft) aufgabePruefen(b); });
          box.appendChild(b);
        }
        el('knopf-aufgabe').hidden = true;     // erst nach der Wahl „Weiter“
      } else {
        el('aufgabe-art').textContent = 'Setze das fehlende Wort ein.';
        const feld = el('aufgabe-eingabe');
        feld.value = '';
        feld.readOnly = false;
        feld.focus();
      }
    } else {
      el('aufgabe-art').textContent = 'Bau den Satz auf Italienisch.';
      aufgabeKacheln(mischen(Grammatik.kacheln(u)), 'it');
    }
  } else if (!Lesen.kannSprechen) {
    // Leise: deutschen Satz zeigen (fehlt er, den italienischen zum Nachlegen)
    el('aufgabe-art').textContent = a.satz.de ? 'Leg den Satz auf Italienisch.' : 'Leg den Satz nach.';
    el('aufgabe-text').textContent = a.satz.de || a.satz.it;
    el('aufgabe-text').lang = a.satz.de ? 'de' : 'it';
    aufgabeKacheln(Uebungen.kacheln(a.satz.it), 'it');
  } else {
    el('aufgabe-art').textContent = 'Hör zu und leg den Satz.';
    el('aufgabe-text').hidden = true;
    el('aufgabe-hoer').hidden = false;
    aufgabeKacheln(Uebungen.kacheln(a.satz.it), 'it');
    aufgabeSprechen();
  }
}

// wahlKnopf: bei einer Lücke mit Kacheln die angetippte Form
function aufgabePruefen(wahlKnopf) {
  const a = aufg.liste[aufg.nr];
  const gelegt = [...el('aufgabe-ablage').querySelectorAll('.kachel')].map((k) => k.textContent);
  let gut;
  let loesung;
  let getippt = gelegt;
  let richtig;
  if (a.art === 'deutsch') {
    if (!gelegt.length) return;
    const w = Vokabeln.wort(a.id);
    gut = Vokabeln.pruefeDeutsch(gelegt, w);
    loesung = Vokabeln.deutschZiel(w.de).join(' ');
    richtig = loesung;
  } else if (a.art === 'grammatik') {
    const u = a.uebung || Grammatik.kapitel(a.kapitel).uebungen[a.nr];
    if (u.art === 'luecke') {
      if (aufg.kachelWahl && !wahlKnopf) return;
      const text = aufg.kachelWahl ? wahlKnopf.textContent : el('aufgabe-eingabe').value.trim();
      if (!text) { el('aufgabe-eingabe').focus(); return; }
      if (aufg.kachelWahl) {
        el('aufgabe-wahl').querySelectorAll('.antwort').forEach((b) => {
          if (b.textContent === u.loesung) b.classList.add('richtig');
        });
        if (Grammatik.pruefeLuecke(text, u).stufe === 'falsch') wahlKnopf.classList.add('falsch');
      }
      gut = Grammatik.pruefeLuecke(text, u).stufe !== 'falsch';
      loesung = u.satz.replace(/\s*\([^)]*\)\s*$/, '').replace('___', u.loesung);
      getippt = text;
      richtig = u.loesung;
      el('aufgabe-eingabe').readOnly = true;
    } else {
      if (!gelegt.length) return;
      gut = Grammatik.pruefeKacheln(gelegt, u).stufe !== 'falsch';
      loesung = u.it;
      richtig = u.it;
    }
  } else {
    if (!gelegt.length) return;
    gut = Uebungen.pruefeKacheln(gelegt, a.satz.it);
    loesung = a.satz.it;                                    // nur die Antwort, die Aufgabe steht oben
    richtig = loesung;
  }
  if (!aufg.geprueft) Fehlertagebuch.antwort(tagebuchSache(a), gut, { getippt, richtig });
  aufgabeErgebnis(a, gut, loesung);
}

// Wozu gehört eine Aufgabe im Fehlertagebuch? Wort, Grammatik-Kapitel oder nichts (Hören)
function tagebuchSache(a) {
  if (a.art === 'deutsch') return { art: 'wort', id: a.id };
  if (a.art === 'grammatik' || a.art === 'formen') return { art: 'kapitel', id: a.kapitel };
  return null;
}

// Ergebnis einer Aufgabe zählen und anzeigen (auch für Paar-Tafeln, art 'formen')
function aufgabeErgebnis(a, gut, loesung) {
  if (aufg.geprueft) return;
  if (gut) aufg.richtig += 1;
  else if (a.art === 'grammatik') aufg.fehler[a.kapitel] = (aufg.fehler[a.kapitel] || 0) + 1;
  a.gut = gut;
  Vokabeln.ergebnisZaehlen(gut);
  Wiederholung.fehlerMerken(a, gut);   // falsch → kommt an einem der nächsten Tage wieder
  aufg.geprueft = true;
  el('aufgabe-ablage').classList.add('fertig');
  el('aufgabe-rueck').classList.toggle('falsch', !gut);
  el('aufgabe-rueck-titel').textContent = a.art === 'formen'
    ? (gut ? 'Alle Paare auf Anhieb.' : 'Alle Paare gefunden.') : gut ? 'Richtig.' : 'Noch nicht.';
  // Richtig: beim Hören nur die Bedeutung (bei „Leise“ steht sie schon oben); falsch: nur die richtige Antwort
  el('aufgabe-rueck-text').textContent = a.art === 'formen'
    ? (gut ? '' : `${aufg.paar.fehler}× daneben getippt – macht nichts.`)
    : gut
      ? (a.art === 'hoeren' && a.satz.de && Lesen.kannSprechen ? a.satz.de : '')
      : 'Richtig ist: ' + loesung;
  el('aufgabe-rueck-text').hidden = !el('aufgabe-rueck-text').textContent;
  el('aufgabe-rueck').hidden = false;
  el('knopf-aufgabe').textContent = 'Weiter';
  el('knopf-aufgabe').hidden = false;
  el('knopf-aufgabe').focus();
  // Richtig und nichts weiter zu lesen: von selbst weiter
  if (gut && el('aufgabe-rueck-text').hidden) {
    const nr = aufg.nr;
    clearTimeout(aufg.autoZeit);
    aufg.autoZeit = setTimeout(() => {
      if (aufg.nr === nr && aufg.geprueft && !aufg.ende && !el('screen-aufgaben').hidden) { tippSperre(); aufgabeWeiter(); }
    }, 1200);
  }
}

function aufgabeWeiter() {
  aufg.nr += 1;
  if (aufg.nr < aufg.liste.length) { zeigeAufgabe(); return; }
  vorlesenStopp();
  stelleVergessen('aufgaben');
  aufg.ende = aufg.fertig(aufg.richtig, aufg.liste.length);
  el('aufgaben-stand').textContent = '';
  el('aufgabe-art').textContent = `${aufg.richtig} von ${aufg.liste.length} richtig`;
  el('aufgabe-text').hidden = true;
  el('aufgabe-hoer').hidden = true;
  el('aufgabe-luecke').hidden = true;
  el('aufgabe-kacheln').hidden = true;
  el('aufgabe-paare').hidden = true;
  el('aufgabe-rueck').classList.toggle('falsch', !aufg.ende.gut);
  el('aufgabe-rueck-titel').textContent = aufg.ende.titel;
  el('aufgabe-rueck-text').textContent = aufg.ende.text;
  el('aufgabe-rueck-text').hidden = !aufg.ende.text;
  el('aufgabe-rueck').hidden = false;
  el('knopf-aufgabe').textContent = 'Weiter';
  // Zu viele Fehler: Zusatzübungen für das Kapitel mit den meisten Fehlern anbieten
  aufg.zusatzKapitel = aufg.ende.gut ? null : zusatzKapitelNachFehlern(aufg.fehler);
  el('knopf-aufgabe-zusatz').hidden = !aufg.zusatzKapitel;
  if (aufg.zusatzKapitel) {
    const k = Grammatik.kapitel(aufg.zusatzKapitel);
    el('knopf-aufgabe-zusatz').textContent = `Zusatzübungen: ${k.titel}`;
  }
}

// Kapitel mit den meisten Fehlern (mindestens 1), das Zusatzübungen hat
function zusatzKapitelNachFehlern(fehler) {
  const kandidaten = Object.entries(fehler)
    .filter(([id, n]) => n > 0 && Grammatik.hatZusatz(id))
    .sort((a, b) => b[1] - a[1]);
  return kandidaten.length ? kandidaten[0][0] : null;
}

el('knopf-aufgabe-zusatz').addEventListener('click', () => {
  const k = Grammatik.kapitel(aufg.zusatzKapitel);
  if (k) starteZusatz(k, lekt.offen ? 'lektion' : 'grammatik');
});

el('knopf-aufgabe').addEventListener('click', () => {
  if (aufg.ende) { aufg.ende.weiter(); return; }
  aufg.geprueft ? aufgabeWeiter() : aufgabePruefen();
});
el('aufgabe-luecke-form').addEventListener('submit', (e) => {
  e.preventDefault();
  aufg.geprueft ? aufgabeWeiter() : aufgabePruefen();
});
el('aufgabe-play').addEventListener('click', () => aufgabeSprechen(false));
el('aufgabe-langsam').addEventListener('click', () => aufgabeSprechen(true));
el('knopf-aufgaben-beenden').addEventListener('click', () => {
  vorlesenStopp();
  if (aufg.abbruch) aufg.abbruch();
  else zeigeStart();
});

// „Kann ich schon“: 8 Aufgaben, ab 7 richtig ist die Lektion erledigt
function starteKannIch(l, liste = null) {
  starteAufgaben(liste || Lektionen.aufgabenFuer(l, 8), 'Kann ich schon?', (richtig, von) => {
    if (Lektionen.ueberspringen(l.id, richtig, von)) {
      lektionenPruefen();
      lekt.geschafft.push(l);
      return { gut: true, titel: 'Lektion übersprungen ✓', text: 'Die Wörter kommen ab morgen ab und zu zum Wiederholen.', weiter: zeigeStart };
    }
    return {
      gut: false,
      titel: 'Ein paar Sachen sind neu',
      text: 'Lass uns die Lektion zusammen anschauen.',
      weiter: () => oeffneLektion(Lektionen.finde(l.id)),
    };
  }, () => oeffneLektion(Lektionen.finde(l.id)), { typ: 'kannich', lektion: l.id });
}

// Wiederholung: 10 gemischte Aufgaben aus den Lektionen davor
function starteRipasso(l, gespeichert = null) {
  lekt.offen = l;
  Lektionen.beginnen(l.id);
  // Übungen, die früher falsch waren, kommen hier mit dran
  const fehler = gespeichert ? [] : Wiederholung.faelligeFehler(3);
  const liste = gespeichert || mischen([...fehler, ...Lektionen.aufgabenFuer(l, 10 - fehler.length)]);
  starteAufgaben(liste, l.titel, (richtig, von) => {
    Lektionen.ripassoSpeichern(l.id, richtig, von);
    lektionenPruefen();
    const gut = richtig / von >= 0.8;
    // Schritt des Wegs: Übungen zu Ende gespielt → Schritt gemacht
    if (wegPasst((s, x) => s.art === 'uebungen' && x.id === l.id)) {
      wegSchrittFertig();
      return { gut, titel: gut ? 'Gut wiederholt ✓' : 'Schon einiges sitzt', text: '', weiter: () => zeigeWegEnde() };
    }
    return {
      gut,
      titel: gut ? 'Gut wiederholt ✓' : 'Schon einiges sitzt',
      text: gut ? '' : 'Ab 8 von 10 sind die Übungen geschafft. Versuch es gern noch einmal.',
      weiter: () => oeffneLektion(Lektionen.finde(l.id)),
    };
  }, () => oeffneLektion(Lektionen.finde(l.id)), { typ: 'ripasso', lektion: l.id });
}

// Grammatik-Wiederholung (Karteikasten für Kapitel, siehe wiederholung.js):
// je fälligem Kapitel 3 Aufgaben, gemischt. Danach geht es mit dem nächsten Schritt weiter.
function starteGrammatikWiederholung(gespeichert = null) {
  const liste = gespeichert || Wiederholung.rundeAufgaben();
  if (!liste.length) { zeigeStart(); return; }
  starteAufgaben(liste, 'Grammatik wiederholen', (richtig, von) => {
    // Fächer nur für die fälligen Kapitel (nicht für die früher falschen Übungen)
    const kapitelAufgaben = liste.filter((a) => a.kapitel && !a.ausFehler);
    for (const id of new Set(kapitelAufgaben.map((a) => a.kapitel))) {
      const eigene = kapitelAufgaben.filter((a) => a.kapitel === id);
      Wiederholung.eintragen(id, eigene.filter((a) => a.gut).length, eigene.length);
    }
    const n = naechsterSchritt();
    const gut = richtig / von >= 0.8;
    return {
      gut,
      titel: gut ? 'Gut wiederholt ✓' : 'Ein paar Sachen brauchen noch Übung',
      text: (gut
        ? 'Die Kapitel kommen erst in ein paar Tagen wieder.'
        : 'Kein Problem – diese Kapitel kommen bald noch einmal.')
        + (n ? ` Als Nächstes: ${n.name}` : ''),
      weiter: n ? () => oeffneNaechstes(n) : zeigeStart,
    };
  }, zeigeStart, { typ: 'wiederholen' });
}

// ---------- Weitermachen, wo du warst ----------
//
// Die App merkt sich die Stelle (Speicher.daten.laufend), damit du nach einer Pause
// genau dort weitermachen kannst. Die Ergebnisse selbst sind schon nach jeder Antwort gespeichert.
// Vokabel-Runden gelten nur am selben Tag (am nächsten Tag sind andere Wörter fällig).

const LAUFEND_TAGE = 14;

function stelleMerken(art) {
  const d = {
    art, datum: Vokabeln.heute(), lektionOffen: lekt.offen ? lekt.offen.id : null,
    weg: wegAktiv && !wegAktiv.fertig ? { lektion: wegAktiv.lektion, nr: wegAktiv.nr } : null,
  };
  if (art === 'runde') {
    Object.assign(d, {
      schritte: abfrage.schritte, pos: abfrage.pos, gewertet: [...abfrage.gewertet], aufAnhieb: abfrage.aufAnhieb,
      kennen: [...abfrage.kennen], zweiterVersuch: [...abfrage.zweiterVersuch], ohneWertung: Boolean(abfrage.ohneWertung),
      rundeWeg: Boolean(abfrage.weg), zurueck: abfrage.zurueck || '', festigen: Boolean(abfrage.festigen),
    });
  } else if (art === 'aufgaben') {
    Object.assign(d, { liste: aufg.liste, nr: aufg.nr, richtig: aufg.richtig, fehler: aufg.fehler, titel: aufg.titel, info: aufg.info });
  } else if (art === 'uebung') {
    Object.assign(d, { kapitel: gram.kapitel.id, liste: gram.liste, nr: gram.nr, richtig: gram.richtig, zusatz: gram.zusatz, zurueckZu: gram.zurueckZu });
  } else if (art === 'hoeren') {
    Object.assign(d, { aufgaben: hoer.aufgaben, nr: hoer.nr, richtig: hoer.richtig, lektion: hoer.lektion ? hoer.lektion.id : null });
  } else if (art === 'text') {
    Object.assign(d, { text: lesen.text.id, zurueckZu: lesen.zurueckZu, scroll: 0 });
  }
  Speicher.daten.laufend = d;
  Speicher.speichern();
}

// Nur vergessen, wenn gerade diese Art gemerkt ist
function stelleVergessen(art) {
  const d = Speicher.daten.laufend;
  if (d && (!art || d.art === art)) {
    Speicher.daten.laufend = null;
    Speicher.speichern();
  }
}

function alleTexte() {
  return [...LESETEXTE, ...(Speicher.daten.eigeneTexte || [])];
}

// Gemerkte Stelle – oder null, wenn sie zu alt ist oder nicht mehr passt
function gemerkteStelle() {
  const d = Speicher.daten.laufend;
  if (!d || !d.art) return null;
  if (d.art === 'runde' && d.datum !== Vokabeln.heute()) return null;
  if (d.datum < Vokabeln.inTagen(-LAUFEND_TAGE)) return null;
  if (d.art === 'uebung' && !Grammatik.kapitel(d.kapitel)) return null;
  if (d.art === 'text' && !alleTexte().find((t) => t.id === d.text)) return null;
  if (d.art === 'aufgaben' && d.info && d.info.lektion && !Lektionen.finde(d.info.lektion)) return null;
  return d;
}

function stelleBeschreibung(d) {
  if (d.art === 'runde') {
    const zaehlt = d.schritte.filter((s) => s.art !== 'neu').length;
    const erledigt = d.schritte.slice(0, d.pos).filter((s) => s.art !== 'neu').length;
    return `${d.festigen ? 'Festigen' : 'Vokabeln'} – ${Math.min(erledigt + 1, zaehlt)} von ${zaehlt}`;
  }
  if (d.art === 'aufgaben') return `${d.titel} – Aufgabe ${d.nr + 1} von ${d.liste.length}`;
  if (d.art === 'uebung') {
    return `${d.zusatz ? 'Zusatzübungen' : 'Grammatik'} „${Grammatik.kapitel(d.kapitel).titel}“ – ${d.nr + 1} von ${d.liste.length}`;
  }
  if (d.art === 'hoeren') return `Hören & Üben – ${d.nr + 1} von ${d.aufgaben.length}`;
  return `Text „${alleTexte().find((t) => t.id === d.text).titel}“`;
}

function weitermachen() {
  const d = gemerkteStelle();
  if (!d) { zeigeStart(); return; }
  lekt.offen = d.lektionOffen ? Lektionen.finde(d.lektionOffen) || null : null;
  // Gehörte die Stelle zu einem Schritt des Wegs? Dann zählt sie danach als dieser Schritt.
  wegAktiv = d.weg && Lektionen.finde(d.weg.lektion) ? { lektion: d.weg.lektion, nr: d.weg.nr } : null;
  if (d.art === 'runde') {
    Object.assign(abfrage, {
      schritte: d.schritte, pos: d.pos, gewertet: new Set(d.gewertet), aufAnhieb: d.aufAnhieb,
      kennen: new Set(d.kennen), zweiterVersuch: new Set(d.zweiterVersuch), ohneWertung: d.ohneWertung,
      geprueft: false, gewaehlt: null, paarFehler: new Set(), weg: Boolean(d.rundeWeg && wegAktiv),
      zurueck: d.zurueck || '', festigen: Boolean(d.festigen),
    });
    zeige('runde');
    zeigeSchritt();
  } else if (d.art === 'aufgaben') {
    const typ = (d.info || {}).typ;
    const l = d.info && d.info.lektion ? Lektionen.finde(d.info.lektion) : null;
    if (typ === 'ripasso' && l) starteRipasso(l, d.liste);
    else if (typ === 'kannich' && l) starteKannIch(l, d.liste);
    else if (typ === 'abschluss' && l) starteAbschluss(l, d.liste);
    else if (typ === 'sicher' && l) starteSicher(l, d.liste);
    else starteGrammatikWiederholung(d.liste);
    Object.assign(aufg, { nr: d.nr, richtig: d.richtig, fehler: d.fehler || {} });
    zeigeAufgabe();
  } else if (d.art === 'uebung') {
    Object.assign(gram, {
      kapitel: Grammatik.kapitel(d.kapitel), zurueckZu: d.zurueckZu, zusatz: d.zusatz, liste: d.liste,
      nr: d.nr, richtig: d.richtig, fertig: false, geprueft: false,
    });
    el('uebung-titel').textContent = d.zusatz ? 'Zusatzübungen' : 'Übung';
    zeige('uebung');
    zeigeUebung();
  } else if (d.art === 'hoeren') {
    Object.assign(hoer, {
      lektion: d.lektion ? Lektionen.finde(d.lektion) : null, aufgaben: d.aufgaben, nr: d.nr, richtig: d.richtig, fertig: false,
    });
    el('hoeren-titel').textContent = 'Hören & Üben';
    el('knopf-hoeren-beenden').textContent = 'Übung beenden';
    zeige('hoeren');
    zeigeHoerAufgabe();
  } else if (d.art === 'text') {
    const scroll = d.scroll || 0;
    oeffneText(alleTexte().find((t) => t.id === d.text), d.zurueckZu);
    setTimeout(() => window.scrollTo(0, scroll), 50);
  }
}

// Beim Lesen: Stelle im Text merken (höchstens alle 2 Sekunden)
let scrollMerkenZeit = null;
window.addEventListener('scroll', () => {
  if (el('screen-lesen').hidden) return;
  clearTimeout(scrollMerkenZeit);
  scrollMerkenZeit = setTimeout(() => {
    const d = Speicher.daten.laufend;
    if (d && d.art === 'text' && lesen.text && d.text === lesen.text.id) {
      d.scroll = Math.round(window.scrollY);
      Speicher.speichern();
    }
  }, 2000);
}, { passive: true });


// ---------- Begleiter ----------

// Antippen: nächster Tipp
el('begleiter-start').addEventListener('click', () => {
  Begleiter.zeigen(el('begleiter-start'), Begleiter.tipp(true));
});

// ---------- Knöpfe ----------

el('knopf-tagebuch').addEventListener('click', () => zeigeTagebuch());
el('knopf-tb-woerter').addEventListener('click', () => {
  const ids = tagebuchWoerter();
  if (ids.length) starteRunde({ ids, wertung: true, zurueck: 'tagebuch' });
});
el('knopf-woerter').addEventListener('click', () => { woerterAnsicht.verdeckt = false; woerterAnsicht.filter = 'alle'; zeigeWoerter(); });
el('leiste').querySelectorAll('[data-reiter]').forEach((knopf) => {
  knopf.addEventListener('click', () => oeffneReiter(knopf.dataset.reiter));
});
el('knopf-woerterbuch').addEventListener('click', oeffneWoerterbuch);
el('knopf-grammatik').addEventListener('click', zeigeKapitelliste);
el('knopf-lesen').addEventListener('click', zeigeTextliste);
document.getElementById('knopf-los').addEventListener('click', losKlick);
document.getElementById('knopf-daten').addEventListener('click', oeffneDaten);
// „Zurück“: data-zurueck="ueben" / "stand" führt zu diesem Reiter, leer = Startseite
document.querySelectorAll('[data-zurueck]').forEach((knopf) => {
  knopf.addEventListener('click', () => oeffneReiter(knopf.dataset.zurueck || 'lektionen'));
});


// „Prüfen“ geht erst, wenn etwas eingetippt oder mindestens eine Kachel gelegt ist.
// „Weiß ich nicht“ bleibt immer möglich. Gilt nur, solange der Knopf „Prüfen“ heißt.
const PRUEFEN_KNOEPFE = ['knopf-pruefen', 'knopf-uebung', 'knopf-aufgabe', 'knopf-hoeren'];
function pruefenSperren() {
  for (const id of PRUEFEN_KNOEPFE) {
    const knopf = el(id);
    const seite = knopf.closest('.screen');
    if (knopf.textContent.trim() !== 'Prüfen') { knopf.disabled = false; continue; }
    // sichtbar innerhalb der Seite (die Seite selbst darf noch versteckt sein)
    const sichtbar = (x) => { const h = x.closest('[hidden]'); return !h || h === seite; };
    const felder = [...seite.querySelectorAll('input.eingabe-feld')].filter(sichtbar);
    const ablagen = [...seite.querySelectorAll('.kachel-ablage')].filter(sichtbar);
    if (!felder.length && !ablagen.length) { knopf.disabled = false; continue; }
    const etwasDa = felder.some((f) => f.value.trim()) || ablagen.some((a) => a.querySelector('.kachel'));
    knopf.disabled = !etwasDa;
  }
}
if (typeof MutationObserver !== 'undefined') {
  const sperrBeobachter = new MutationObserver(pruefenSperren);
  for (const id of PRUEFEN_KNOEPFE) {
    const seite = el(id).closest('.screen');
    sperrBeobachter.observe(seite, { childList: true, characterData: true, attributes: true, subtree: true, attributeFilter: ['hidden'] });
    seite.addEventListener('input', pruefenSperren);
  }
}

Vokabeln.kennenUebergang();        // einmalig: Wörter, die nach alter Regel (4) fertig waren, bleiben fertig
Lektionen.uebergang();
Vokabeln.duolingoUebernehmen();     // einmalig: Duolingo-Wörter als bekannt in den Karteikasten
zeigeStart();
Woerterbuch.laden().then(() => {
  if (!el('screen-woerterbuch').hidden) { zeigeSuchHinweis(); suchen(); }
});
Speicher.dauerhaftAnfragen();

// Service Worker anmelden: damit läuft die App auch ohne Internet.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((fehler) => {
      console.warn('Offline-Modus nicht verfügbar:', fehler);
    });
  });
}
