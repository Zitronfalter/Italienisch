# 🇮🇹 Roadmap – Italienisch-App

> **Stand:** 11 von 11 Schritten fertig – jetzt kommen Verbesserungen dazu (zuletzt 23.12.2026)
> `██████████████████████` 100 %
>
> Ein Schritt ist fertig, wenn er im Browser in iPhone-Größe funktioniert.
> Was **du** tun oder entscheiden musst, steht in [TODO.md](TODO.md).

---

## ▶️ Nächster Schritt

**Beispielsätze für B1, beginnend mit Lektion 77** (ID `l19`): 5 Sätze zu jedem neuen Wort, wie in A2 (A2 ist seit 23.12.2026 fertig).
- **Betrifft:** neue Datei `saetze-b1.js` (Muster: `saetze-a2.js`; in `index.html`, `DATEIEN` in `sw.js` und `werkzeuge/test/laden.js` eintragen), `VERSION` in `sw.js`, dazu der Stand hier, in `CLAUDE.md` und in `TODO.md` („Neue Sätze ansehen“).
- **Fertig, wenn:** `node werkzeuge/saetze-pruefen.js` 0 Fehler meldet und alle Tests grün sind.
- **Tipps:** Namen am Satzanfang (Luca, Sara …) meldet die Prüfung als unbekannt – „Mio fratello …“ nehmen oder den Namen in die Mitte setzen. Meldet sie ein unbekanntes Wort, den Satz ändern. Mit `formen` nur echte Formen gelernter Wörter eintragen.

**Danach:** der Rest aus dem Plan „Ziel: wirklich B2“ unten.

**Kleine offene Sache:** Der Test „Wortpaare der Lektion“ (`werkzeuge/test/hoeren.test.js`) schlägt in etwa 1 von 100 Läufen zufällig fehl, weil *prego* und *per favore* in Lektion 1 beide „bitte“ heißen. Dann einfach noch einmal laufen lassen; der Test sollte bei Gelegenheit angepasst werden.

**Offen bei Zitronfalter:** Die Sätze ab Lektion 33 ansehen, ob sie natürlich klingen (siehe [TODO.md](TODO.md)). Die Sätze ab Lektion 46 wurden im Browser nur in Stichproben angesehen.

---

## 🗺️ Bauplan

| Nr. | Schritt | Was du davon hast | Stand |
|:---:|---|---|:---:|
| 1 | **Gerüst** | Startseite mit „Los“, läuft offline, eigenes App-Symbol | ✅ |
| 2 | **Sichern & Laden** | Lernstand als Datei in iCloud Drive ablegen und zurückholen | ✅ |
| 3 | **Vokabeltrainer** | Eintippen, Prüfen, Karteikasten mit 5 Fächern | ✅ |
| 4 | **Grundwortschatz** | 2.360 Wörter von A1 bis B2 in 149 Lektionen (plus 9 Wiederholungen), nach Themen und Lektionen | ✅ |
| 5 | **Lesetexte & Rezepte** | 158 Texte (mit Rezepten und Nachrichten), Fragen, Wort antippen, Vorlesen | ✅ |
| 6 | **Grammatik** | 38 Kapitel (A1–B2), 592 Übungen plus 228 leichtere Zusatzübungen: Lücken, Sätze aus Wortkacheln bauen – und Regel direkt am Text | ✅ |
| 7 | **Wörterbuch** | 55.240 Wörter Italienisch–Deutsch, offline, aus WikDict (CC BY-SA); Suche in beiden Richtungen, erkennt Formen (mangio → mangiare) | ✅ |
| 8 | **Eigene Texte** | Rezept einfügen, Wort antippen, in Karteikarten übernehmen, eigene Bedeutung eintragen | ✅ |
| 9 | **Runde & Fortschritt** | „Los“: Vokabeln, dann Text oder Grammatik; Seite Fortschritt mit Karteikasten; Niveau-Test (32 Fragen) A1/A2/B1/B2 | ✅ |
| 10 | **Design & Begleiter** | Begleiter **Limo**, eine kleine Zitrone mit 10 Stimmungen (Tipps, freut sich über echten Fortschritt, nie traurig, kein Druck). App-Farben an Limo angepasst: Zitronengelb, Blattgrün, Stiftfarbe – ohne Terrakotta. Neues App-Symbol mit Limo. *Seit 18.11. abgelöst vom Look „Reiseskizze“ (Ocker, Tusche-Zitrone, Limo nicht mehr zu sehen)* | ✅ |
| 11 | **Aufs iPhone** | Online über GitHub Pages: https://zitronfalter.github.io/Italienisch/ – läuft auf Zitronfalters iPhone | ✅ |

### Dazugekommen

| Was | Was du davon hast | Stand |
|---|---|:---:|
| **Vorlesen verbessert** | Pausen nach Sätzen und Kommas, Fragen am Stück, Tempo und Stimme wählbar, „▶ Satz“ | ✅ |
| **Hören & Üben** | Wortpaare zuordnen, Hören und eintippen, Hören und Kacheln legen – auch in der 10-Minuten-Runde | ✅ |
| **Neue Wörter erst kennenlernen** | Ansehen und hören, Wortpaare, aus 4 Wörtern wählen (lesen oder hören) – geschrieben wird erst nach 4 gelösten Aufgaben (seit 29.11.: 6), ab dem nächsten Tag | ✅ |
| **Lektionen, Schritt 1** | Lernweg in Lektionen: Wörter, Grammatik, Text und Hören passen zusammen. Startseite mit Lektionen und „Frei üben“, „kenne ich / neu“, erledigte Lektionen eingeklappt. Inhalt: Lektion 1–4 | ✅ |
| **Lektionen, Schritt 2** | Abfrage Italienisch → Deutsch mit Kacheln: fällige Wörter ab Fach 2 abwechselnd in beide Richtungen | ✅ |
| **Lektionen, Schritt 3** | Gelöste Übungen kommen nicht immer wieder, Hören passend zur Lektion, „Kann ich schon“ (überspringen), Wiederholung 1 mit eigenem Text, „Wörter üben“ für erledigte Lektionen; jedes Kapitel hat 8 Übungen | ✅ |
| **Lektionen, Schritt 4** | Inhalt Lektion 5–8 und Wiederholung 2 – A1 fertig. Neu: Kapitel „Ich will, ich kann, ich muss – c’è“, Texte „In albergo“ und „Un fine settimana a Roma“ | ✅ |
| **Lektionen, Schritt 5** | Inhalt Lektion 9–18 mit Wiederholung 3 und 4 – A2 fertig. 7 neue Kapitel (lo/la/ne, mi/ti/gli, imperfetto, Vergleiche, imperfetto oder passato, „si“ = man, che/cui), 8 neue Texte, Tiramisù und Bologna einfacher | ✅ |
| **Lektionen, Schritt 6** | Inhalt B1: Lektion 19–28 mit Wiederholung 5–7 – B1 fertig. 10 neue Kapitel (Zukunft, „würde“, sto facendo, glielo, ci/ne, avevo fatto, congiuntivo, Passiv, Sätze mit se, dimmi/mi dica), 13 neue Texte (Pläne, Telefon, Mail, Ragù der Nonna, Vorstellungsgespräch, Venedig, Zeitung, Bergtour, Reklamation …) | ✅ – wartet auf deinen Blick |
| **Lektionen, Schritt 7** | Inhalt B2: Lektion 29–36 mit Wiederholung 8 und 9 – B2 fertig. 8 neue Kapitel (se fossi, avrei dovuto, sia andato, passato remoto, indirekte Rede, se avessi saputo, benché/affinché, il quale/chi/ciò che), 10 neue Texte (Lotto, Pech beim Reisen, Polizeibericht, Pizza Margherita, Interview, Pesto …). Niveau-Test jetzt mit B2 (32 Fragen) | ✅ – wartet auf deinen Blick |
| **Zusatzübungen** | Wer beim Üben unter 80 % bleibt, bekommt leichtere Zusatzübungen angeboten: erst ein Tipp in kleinen Schritten, dann 6 Übungen (Auswählen, Lücke, Kacheln) mit kurzer Erklärung bei Fehlern. Für alle 38 Kapitel von A1 bis B2 – auch nach „Kann ich schon“ und Wiederholungen | ✅ – wartet auf deinen Blick |
| **Mehr Übung, Schritt 1: Grammatik wiederholen** | Geübte Kapitel kommen wie Vokabeln in einen Karteikasten (5 Fächer: nach 2, 5, 12, 30, 60 Tagen). Fällige Kapitel kommen nach den Vokabeln dran (höchstens 2, je 3 Aufgaben, gemischt). Für 14 Kapitel baut die App die Aufgaben selbst (Verbformen in allen Zeiten, Artikel, del/nel …) – mit Wörtern, die du schon kennst. Fortschritt zeigt die Fächer | ✅ |
| **Mehr Übung, Schritt 2: neue Wörter pro Tag** | Höchstens 1, 2, 3 oder 5 neue Wörter am Tag (einstellbar unter Fortschritt, Standard 3). Keine neuen, solange noch viele Wörter kennengelernt werden, viele fällig sind oder einige noch nicht sitzen – die Startseite sagt, warum | ✅ |
| **Mehr Übung, Schritt 2b: Fehler, Weitermachen, Schwierigkeit** | Falsche Grammatik- und Hör-Übungen kommen ab dem nächsten Tag wieder (bis sie einmal richtig sind). Richtige Antwort → geht von selbst weiter. Nach einer Pause: „Weitermachen“ genau an der Stelle (Vokabeln, Übungen, Hören, Text). Läuft es schwer (unter 70 % in 7 Tagen), kommen weniger neue Wörter | ✅ |
| **Mehr Übung, Schritt 3a: mehr Wörter A1** | 24 kurze Wort-Lektionen (je 3 nach Lektion 1–8) mit je 11–16 Wörtern, kurzem Text, Hören und gemischten Übungen (neue Wörter + Grammatik der Lektion davor). 321 neue Wörter. Lektionen werden jetzt fortlaufend gezählt | ✅ – wartet auf deinen Blick |
| **Mehr Übung, Schritt 3b: mehr Wörter A2** | 30 kurze Wort-Lektionen (je 3 nach Lektion 9–18): Ausflüge, Feste, Gefühle, Urlaub, Strand, Berge, Kochen, Gewürze, Geschäfte, Restaurant, Schule, Wetter, Körper, Krankheit, Hausarbeit, Feiertage, Umwelt, Kultur, Technik … 431 neue Wörter | ✅ – wartet auf deinen Blick |
| **Hören nur mit Bekanntem** | Hören & Üben (auch „Frei üben“) nimmt nur Sätze bis zur aktuellen Lektion – keine Zeitformen oder Wörter, die erst später kommen; auch die falschen Kacheln und die selbst erzeugten Aufgaben bleiben beim Bekannten | ✅ |
| **Mehr Übung, Schritt 3c: mehr Wörter B1** | 30 kurze Wort-Lektionen (je 3 nach Lektion 19–28): Lebenspläne, Studium, Ausland, Traumhaus, höflich bitten, Geld, Telefon, Büro, Mails, Freundschaft, Kochen, Familie, Bewerbung, Firma, Lebenslauf, Venedig, Meinungen, Politik, Kunst, Geschichte, Wandern, Tiere, Reklamation, Online-Shopping, Ämter … 433 neue Wörter | ✅ – wartet auf deinen Blick |
| **Mehr Übung, Schritt 3d: mehr Wörter B2** | 24 kurze Wort-Lektionen (je 3 nach Lektion 29–36): Glück, Charakter, Ehrenamt, Reisepech, Bedauern, Autobahn, Verbrechen, Schmuck, Presse, Könige, Pizzabäcker, Märchen, feine Küche, Berichten, Frauen & Arbeit, Zufall, Bahn, Paare, Homeoffice, Konnektoren, Stadt & Land, Spezialitäten, Menschen beschreiben, Sprache lernen. 325 neue Wörter – jetzt 2.285 Wörter in 144 Lektionen | ✅ – wartet auf deinen Blick |
| **Limo in den Übungen** | Limo sitzt von Anfang an klein in der Aufgaben-Karte (Vokabeln, Grammatik, Aufgaben, Hören): denkt mit, hört bei Hör-Aufgaben zu, freut sich bei „Richtig“, macht Mut bei „Noch nicht“ | ✅ – wartet auf deinen Blick |
| **Einfacheres Menü** | Leiste unten mit 4 Reitern: Heute (Limo, Los, aktuelle Lektion), Lektionen, Üben (Lesen, Grammatik, Hören, Wörterbuch), Mein Stand (Fortschritt, Wörter, Sichern). In Übungen ist die Leiste weg | ✅ – wartet auf deinen Blick |
| **Vorlesen: Tempo und zwei Stimmen** | Tempo in 4 deutlicheren Stufen (sehr langsam … normal), auch unter „Mein Stand“ → „Vorlesen“. Eigene Stimme für männliche Wörter (il, lo, un …) und für weibliche (la, le, una …) bei Vokabeln und Wortpaaren – Texte bleiben bei einer Stimme | ✅ – wartet auf deinen Blick |
| **Menü, Schritt 2** | 5 Reiter: Heute · Üben · Lektionen · Mein Stand · **Einstellungen** (Vorlesen, neue Wörter pro Tag, Sichern). „‹ Zurück“ bzw. „✕ Übung beenden“ immer oben in einer festen Leiste. Heute, Üben und Wörterbuch passen ohne Scrollen auf den Bildschirm | ✅ – wartet auf deinen Blick |
| **Frei üben mit Farbe** | Farbige Symbole wie in den iPhone-Einstellungen (Lesen gelb, Grammatik grün, Hören blau, Wörterbuch dunkel) und Limo mit wechselnden Tipps; Limo in den Übungen größer | ✅ – wartet auf deinen Blick |
| **Nichts doppelt an einem Tag** | Richtig gelöste Aufgaben (Hörsätze, Grammatik, gemischte Aufgaben) kommen am selben Tag nicht noch einmal, falsche dürfen wiederkommen. Ist alles geübt, sagt Limo es ehrlich und bietet „Mehr neue Wörter holen (+3)“ an (nur wenn das Tageslimit die Pause macht). Vorschläge nach der Runde passen zur Stufe; ist nichts mehr da: „Meine Wörter“ zum Selbsttest | ✅ – wartet auf deinen Blick |
| **Lektion als Weg (Etappe 1)** | Jede Lektion wird ein Weg aus kurzen Schritten (3–5 Min); jeder 3. Schritt bringt 4–5 neue Wörter, dazwischen Üben, Grammatik, Text, Hören, am Ende ein Abschluss. „Los“: erst fällige Wörter, dann fällige Grammatik, dann der nächste Schritt. Kein Tageslimit mehr – Tempo über die Schritte. Entwurf: [docs/superpowers/specs/2026-11-15-lektion-als-weg-design.md](docs/superpowers/specs/2026-11-15-lektion-als-weg-design.md), Bauplan: [archiv/plaene/2026-11-15-lektion-als-weg.md](archiv/plaene/2026-11-15-lektion-als-weg.md). Gebaut am 16.11.: Heute zeigt „Schritt 5 von 13“ mit Punkten, die Lektionsseite den ganzen Weg (✓ ● ○), nach jedem Schritt „Weiter: Schritt …“ oder „Für heute reicht’s“, nach jedem 3. Schritt schlägt Limo eine Pause vor. Schon Gekonntes wird übersprungen, alter Lernstand wird übernommen | ✅ – wartet auf deinen Blick |
| **Nach Zitronfalters Test (16.11.)** | Kein versehentliches „Weiß ich nicht“ mehr, wenn die App gerade von selbst weitergeht (kurze Tipp-Sperre). Wortpaare immer mit 5 Paaren, aufgefüllt mit gelernten Wörtern, jedes Mal andere (kein „uno – eins“ mehr). „Wörter üben“ bringt jedes Mal 3 alte Wörter mit (frühere Lektionen und „kenne ich“, die schwächsten zuerst) | ✅ – wartet auf deinen Blick |
| **„Prüfen“ erst mit Antwort** | Der Knopf „Prüfen“ ist blass und lässt sich nicht tippen, solange nichts eingetippt oder keine Kachel gelegt ist (Vokabeln, Grammatik, Aufgaben, Hören). „Weiß ich nicht“ geht weiter immer | ✅ – wartet auf deinen Blick |
| **Grammatik in der Lektion, gleich hohe Wortpaare** | Auf der Lektionsseite steht oben die Grammatik der Lektion („Neue Grammatik“ bzw. „geübt ✓“, Titel, erster Satz der Regel) – antippen öffnet Regel und Tabelle. Wortpaare sind gleich hoch, auch wenn ein Wort zwei Zeilen braucht. Beim Satzbauen hat die Ablage von Anfang an zwei linierte Zeilen – nichts springt mehr | ✅ – wartet auf deinen Blick |
| **Sätze natürlicher (Lektion 4–6)** | Alle Sätze neu: kleine Alltagsszenen (Café, Bahnhof, Telefon, Einkaufen, Familie), wechselnde Personen, Fragen, Antworten und kurze Dialoge. Erlaubt sind jetzt auch die rund 1.000 Wörter, die Zitronfalter schon von Duolingo kennt (`schon-bekannt.js`). Beim „Kennst du die schon?“ stehen diese Wörter schon auf „kenne ich“ | ✅ |
| **Vokabelkasten wie Phase 6** | Unter „Üben“: alle Wörter in 5 Fächern mit Anzahl und fälligen Wörtern, „Fällige üben“ und Fach antippen zum Vorziehen (zählt für die Fächer). Die 588 Duolingo-Wörter, die es auch in der App gibt, sind als bekannt in Fach 3 übernommen – 20 pro Tag werden fällig, frühe Lektionen zuerst. Wortpaare, Grammatik-Aufgaben und Hören nehmen bevorzugt Wörter, die lange nicht dran waren; Hören erlaubt Sätze mit bekannten Duolingo-Wörtern. Entwurf: [docs/superpowers/specs/2026-11-16-vokabelkasten-design.md](docs/superpowers/specs/2026-11-16-vokabelkasten-design.md), Bauplan: [archiv/plaene/2026-11-16-vokabelkasten.md](archiv/plaene/2026-11-16-vokabelkasten.md) | ✅ – wartet auf deinen Blick |
| **Kacheln im Satz verschieben** | Gelegte Kacheln mit dem Finger an eine andere Stelle ziehen, Kacheln aus dem Vorrat direkt an eine Stelle im Satz ziehen; aus dem Satz herausziehen legt sie zurück. Antippen wie bisher. Gilt überall gleich (Vokabeln, Sätze, Grammatik, Hören, gemischte Aufgaben). Entwurf: [docs/superpowers/specs/2026-11-17-kacheln-ziehen-design.md](docs/superpowers/specs/2026-11-17-kacheln-ziehen-design.md), Bauplan: [archiv/plaene/2026-11-17-kacheln-ziehen.md](archiv/plaene/2026-11-17-kacheln-ziehen.md) | ✅ – wartet auf deinen Blick |
| **Lektion als Weg (Etappe 2)** | „Neue Wörter pro Tag“, Tageslimit und „Mehr neue Wörter holen“ sind weg. Läuft es gerade schwer (unter 55 % richtig in 7 Tagen), kommt vor neuen Wörtern einmal eine kurze Festigen-Runde mit den schwersten Wörtern; danach schlägt Limo reihum Grammatik, Hören & Üben oder den Vokabelkasten vor. Entwurf: [docs/superpowers/specs/2026-11-16-lektion-als-weg-etappe2-design.md](docs/superpowers/specs/2026-11-16-lektion-als-weg-etappe2-design.md), Bauplan: [archiv/plaene/2026-11-16-lektion-als-weg-etappe2.md](archiv/plaene/2026-11-16-lektion-als-weg-etappe2.md) | ✅ – wartet auf deinen Blick |
| **Mehrere Übersetzungen** | Beim Italienisch-Schreiben gilt auch ein anderes Wort mit gleicher Bedeutung (z. B. *salve* für „hallo“, Anzeige „Gesucht war *ciao*“). Meint die Frage mit einem Hinweis in Klammern ein bestimmtes Wort (z. B. „die Straße (in der Adresse)“ = *via*), ist *strada* nicht falsch: „Gute Idee! … Versuch es noch einmal.“ Beim Wählen und bei Wortpaaren kommen nie zwei Wörter mit gleicher Bedeutung zusammen | ✅ – wartet auf deinen Blick |
| **Neue Wörter in Sätzen (Lektion 4–20)** | Neue Wörter kommen jetzt zuerst in einem Satz und steigen eine Treppe hoch: Satz kennenlernen → Satz ins Deutsche legen → Satz hören → Lücke mit Hinweis oder Deutsch → Italienisch legen. Jedes Wort hat mindestens 3 eigene Sätze, die Päckchen folgen dem Gebrauch statt dem Thema. Gebaut für Lektion 4–6, seit 17.11. auch Lektion 7–9 (La merenda, Alla cassa, La mia famiglia), seit 19.11. auch Lektion 10–12 (I parenti, Com’è?, Gli animali), seit 29.11. auch Lektion 13–20 (Freizeit, Uhrzeit, Hobbys, Sport, Bahnhof, Verkehrsmittel, Weg fragen, Im Zug). Seit 30.11. haben die Wörter ab Lektion 12 je 5 Sätze (Zitronfalter: 3 waren eher zu wenig). Falsche Wörter kommen später mit einem anderen Satz noch einmal. Entwurf: [docs/superpowers/specs/2026-11-16-saetze-design.md](docs/superpowers/specs/2026-11-16-saetze-design.md), Bauplan: [archiv/plaene/2026-11-16-saetze.md](archiv/plaene/2026-11-16-saetze.md) | ✅ – wartet auf deinen Blick |
| **Wörter für Urlaub und Rezepte** | 5 neue kurze Lektionen mit 75 neuen Wörtern und je einem Text: Strand und Stadt (*il lido, il duomo, la ZTL*), Rezepte lesen – Zubereiten (*soffriggere, sfumare, mantecare*, Risotto), unterwegs und kleine Notfälle (*la guardia medica, convalidare, gli spiccioli*), Zutaten und Mengen (*q.b., il guanciale*, Carbonara), Ofen und Geräte (*preriscaldare, la frusta, al dente*, Apfelkuchen). Es sind die Lektionen 41, 46, 67, 72 und 97 (die Lektionen danach rücken je eine Nummer weiter). Entwurf: [docs/superpowers/specs/2026-11-17-urlaub-rezepte-design.md](docs/superpowers/specs/2026-11-17-urlaub-rezepte-design.md) | ✅ – wartet auf deinen Blick |
| **Apple-Design** | Moderner, wie eine iPhone-App. Liquid Glass ausprobiert (16.11.) – entschieden: ohne Glas, wirkt auf dunklem Hintergrund kaum. Knöpfe jetzt in Pillenform (ganz runde Enden), Karten und Kacheln bleiben leicht rund | ⏸️ – zurückgestellt (17.11.) |
| **Meine Wörter** | Alle Wörter nach Lektion mit Stand (sitzt, übe ich noch, lerne ich kennen, noch nicht dran), Filter, antippen zum Hören, Schalter „Deutsch verdecken“ zum Selbsttest (zählt nicht für den Karteikasten). Unter „Mein Stand“ → „Alle Wörter ansehen“ | ✅ – wartet auf deinen Blick |
| **Neuer Look – Entwürfe** | 10 Entwürfe zum Anschauen (noch nicht in der App): gezeichnete Bilder, Papier und graue Pappe, modern, Architekten-Skizze, Zeichentisch mit Tusche und Copic samt eigener Blockschrift, Limo mit Charakter und drei Weg-Ideen, Reisetagebuch, Reiseskizze zur Lektion statt Limo in warmem Grau, sechs Zeichenstile für die Skizzen im Vergleich. Stand 18.11.: Entwurf 8 gefällt am besten, Limo kommt erstmal raus, viele verschiedene Skizzen (deutlich mehr als 15). A (Tusche + Farbtupfer) und B (Aquarell) gefallen am besten, drei Mischungen M1–M3; Zitronfalter wählt M2. Knöpfe müssen nicht mehr gelb sein: „Heute“ mit M2 in drei Knopffarben (Tusche, Sepia, Ocker). Zitronfalter tendiert zu Ocker und zur Skizze zwischen M1 und M2; dazu wieder die eigene Blockschrift, Kästen und Knöpfe handgezeichnet, große Schrift etwas krakelig (ganz oben in Entwurf 9). Danach Architekten-Zitterstrich auch in der Skizze; Schrift: Caveat (kostenlos, freie Lizenz) statt eigener Blockschrift. Entwurf 10 (18.11.): Skizzen gefallen. 58 Motive für 149 Lektionen (Orte und Dinge, kaum Menschen; Wiederholungen ohne eigene Skizze): jedes höchstens 4-mal, frühestens nach 15 Lektionen wieder, dann abgewandelt (gespiegelt mit anderen Farben, Abendlicht, Regen). Alle 58 Motive gezeichnet. Dateien: Entwurf 10 in [docs/superpowers/entwuerfe/](docs/superpowers/entwuerfe/) (daraus werden die Skizzen gebaut), Entwürfe 1–9 in [archiv/entwuerfe/](archiv/entwuerfe/) | ✅ |
| **Neuer Look – Umbau** | Die App bekommt den Look „Reiseskizze“ in 3 Etappen. **Etappe 1 ✅ (18.11.):** Papier/Pappe statt Dunkelmodus (Einstellungen → Aussehen: Wie iPhone/Papier/Pappe, Regler für Helligkeit und Wärme), Ocker statt Zitronengelb, Papierstruktur, Schrift Caveat für Überschriften und Knöpfe. **Etappe 2 ✅ (18.11.):** gezeichnete Rahmen und Knöpfe (Tusche mit Zitterstrich), Kacheln als Papierschnipsel, Limo raus (Tipps bleiben als Notiz), neues App-Symbol: Zitrone in Tusche. **Etappe 3 ✅ (18.11.):** Reiseskizze der aktuellen Lektion auf „Heute“ und klein neben jeder Lektion in der Liste. Design: [docs/superpowers/specs/2026-11-18-neuer-look-design.md](docs/superpowers/specs/2026-11-18-neuer-look-design.md) | ✅ |
| **Kleinigkeiten 19.11.** | Gewählte Antwort mit Ocker-Fläche, „Prüfen“ und „Weiter“ auf gleicher Höhe, Hör-Knöpfe ohne ▶, Tipp ohne Kasten | ✅ – wartet auf deinen Blick |
| **Leise** | Knopf „Leise“ auf Heute und in den Einstellungen: nichts wird vorgelesen, Hörübungen kommen als Text (deutscher Satz → italienische Kacheln) | ✅ – wartet auf deinen Blick |
| **Knopf-Farbe** | Einstellungen → Knopf-Farbe: 14 Farben statt Ocker, Helligkeit und Sättigung; bei dunkler Farbe helle Schrift, Skizzen bleiben | ✅ – wartet auf deinen Blick |
| **Tippfehler-Nachsicht** | Vokabeln, Diktat und Grammatik-Lücken winken offensichtliche Vertipper durch (Nachbartaste, verdreht, Buchstabe doppelt/vergessen, Akzent). Streng bleibt es bei einem anderen Wort oder einer anderen Form (*grazia*, *mangiano*, *e* statt *è*), anderer Endung, kurzen Wörtern und mehr als einem Fehlerchen; im Diktat höchstens 2 vertippte Wörter. Entwurf: [docs/superpowers/specs/2026-11-19-tippfehler-design.md](docs/superpowers/specs/2026-11-19-tippfehler-design.md) | ✅ – wartet auf deinen Blick |
| **Neue Wörter länger üben (29.11.)** | Ein neues Wort braucht 6 statt 4 gelöste Übungen, bevor es in den Vokabelkasten kommt. Im ersten Fach legst du es mit Kacheln ins Deutsche, schreiben erst ab Fach 2 | ✅ – wartet auf deinen Blick |
| **Wortpaare gemischt (29.11.)** | Höchstens 3 neue Wörter der Lektion, dazu ältere, die lange nicht dran waren; beim Wiederholen andere | ✅ – wartet auf deinen Blick |
| **Wörter aus Silben bauen (29.11.)** | Neue Wörter aus Silben-Kacheln legen (*cioc-co-la-to*), mit 2–3 falschen Silben dazwischen – bevor sie geschrieben werden | ✅ |
| **Sätze: Hilfen und andere Wortfolge (02.12.)** | Bei „Was fehlt?“ steht der deutsche Satz dabei. Beim Satz-Legen zählt auch eine andere richtige deutsche Wortfolge („Ich laufe morgens …“ = „Morgens laufe ich …“) | ✅ – wartet auf deinen Blick |
| **Textfragen und Startseite (02.12.)** | Falsche Antwort bei Textfragen durchgestrichen, richtige darunter. Startseite: doppelter Kasten weg, Lektionskarte kürzer, Skala im Balken | ✅ – wartet auf deinen Blick |
| **Verwechselte Wörter erklären (06.12.)** | Tippst du ein anderes bekanntes Wort, sagt die App, was es heißt. Bei leicht verwechselten Paaren (*come va? / come stai?*, *cioccolato / cioccolata* …) kommt „Gute Idee!“ mit beiden Erklärungen – zählt nicht als falsch | ✅ – wartet auf deinen Blick |
| **„Weiß ich nicht“ mit richtiger Antwort (06.12.)** | Steht schon die richtige Antwort im Feld und du tippst aus Versehen „Weiß ich nicht“, zählt sie als richtig | ✅ |
| **Grammatik am Anfang der Lektion** | Beim ersten Schritt einer Lektion kommt zuerst die Seite „Darum geht es“ mit Regel und Tabelle der Grammatik (bei kurzen Wort-Lektionen die Regel, die dort geübt wird), dann „Los geht’s“. Nur einmal pro Lektion; danach steht die Regel weiter auf der Lektionsseite. Wiederholungen ohne diese Seite | ✅ – wartet auf deinen Blick |
| **Nachschlagen: Grammatik und Verben** | Üben → „Nachschlagen“ (neben dem Wörterbuch): alle 38 Grammatik-Regeln mit Tabelle zum Aufklappen, ohne Übungen, mit Suche („Artikel“, „congiuntivo“ …). Dazu „Verben konjugieren“: Verb eingeben (*andare*, *alzarsi*) – oder eine Form (*vado*, *ho mangiato*) – und alle 13 Zeiten erscheinen, die häufigen offen, Hilfsverb, Gerundio, Partizip, ▶ Anhören und „Regel ›“ zum passenden Kapitel. Kennt rund 70 unregelmäßige Verben samt Vorsilben (*ottenere, tradurre, riprendere*); bei unbekannten Verben ein ehrlicher Hinweis „nach der Regel gebildet“ | ✅ – wartet auf deinen Blick |
| **Redewendungen (17.12.)** | Üben → Nachschlagen → „Redewendungen“: 133 italienische Redewendungen und Sprichwörter (*In bocca al lupo!*, *Che barba!*, *Chi va piano va sano e va lontano*) mit deutscher Bedeutung und wörtlicher Übersetzung, nach Themen, mit Suche und Vorlesen. Nur zum Nachlesen, keine Übung | ✅ |
| **Konjugieren üben (17.12.)** | Üben → „Konjugieren“: Verb auf Italienisch oder Deutsch eingeben (*mangiare*, *vado*, *essen*), Zeitformen wählen – vorgewählt sind die, die du schon kennst. Alle Personen auf einmal: der gleichbleibende Teil steht da (*parl…*), du ergänzt die Endung per Tippen oder Kacheln; unregelmäßige Formen (*vado*) schreibst du ganz. Ohne Wertung, Fehler gehen ins Fehlertagebuch | ✅ – wartet auf deinen Blick |
| **Nachschlagen als eigener Reiter (17.12.)** | Leiste unten jetzt mit 5 Reitern: Lektionen · Üben · **Nachschlagen** · Mein Stand · Einstellungen. Grammatik, Verben und Redewendungen nachschlagen ist damit direkt erreichbar; unter Üben ist dafür Platz für „Konjugieren“ | ✅ – wartet auf deinen Blick |
| **Fehlertagebuch (12.12.)** | Mein Stand → „Fehlertagebuch“: Stolpersteine (Wörter und Grammatik, die an mehreren Tagen falsch waren) mit „Gezielt üben“, und welche Fehler-Arten oft vorkommen (Artikel, Endung, Akzent, doppelte Buchstaben, Verwechslung, Reihenfolge) mit Tipp und Beispiel. Geschafft nach 3 Tagen hintereinander richtig | ✅ – wartet auf deinen Blick |
| **Sicher beherrschen (12.12.)** | Mehr Grammatik-Übungen: -ere/-ire, Präpositionen, Modalverben, reflexive Verben je 20 statt 8, -are und piacere je 16. Neue Aufgaben, die die App selbst baut, für piacere und reflexive Verben. Festigen schon unter 75 % richtig (statt 55 %). Neuer Schritt „Sicher?“ vor dem Abschluss jeder Lektion: das Schwere der Lektion noch einmal. Dazu: 12 ältere Grammatik-Übungen ohne Wörter, die erst später kommen, und Sätze für Lektion 21 (Bruschetta) | ✅ – wartet auf deinen Blick |
| **Sätze bis Lektion 30 (12.12.)** | „Neue Wörter in Sätzen“ jetzt für Lektion 22–30 (Obst und Gemüse, Mengen, Küche, Hotel, Möbel, Wohnung, Hotel-Probleme, Tagesablauf), je 5 Sätze pro Wort. „Formen zuordnen“ zeigt links die deutsche Bedeutung; piacere: ci/vi stehen jetzt in Regel und Tabelle. | ✅ |
| **Nur Bekanntes in Grammatik (12.12.)** | „Formen zuordnen“ nimmt nur Wörter, die du schon kennst (vorher alle aus der Liste – z. B. bei Artikeln Wörter aus viel späteren Lektionen). Erzeugte Aufgaben greifen nicht mehr vor. Prüfprogramm dafür, als Test eingebaut. Lücken zeigen die Bedeutung: „(prendere = nehmen)“. | ✅ |
| **Lücken erst als Kacheln (12.12.)** | Neue Grammatik-Kapitel: Lücken wählt man aus Kacheln (richtige Form + ähnliche falsche, z. B. prendo · prendi · prende). Sitzt das Kapitel (ab Fach 2 im Grammatik-Kasten), wird wieder geschrieben. Gilt in der Kapitel-Übung und in der Aufgabenrunde. | ✅ |
| **Lektionen als Reiseroute (12.12.)** | Der Reiter „Lektionen“ heißt jetzt „Il mio viaggio“: alle Lektionen einer Stufe auf einer gezeichneten Strecke. Gefahren = Tusche mit Stempel „fatto“ und Datum, deine Lektion = Fahrkarte mit Skizze, Schritt und „Weiter“, offen = Bleistift. Große Lektionen mit ihrer Skizze, Wiederholungen als Rast (Bank). Oben A1 · A2 · B1 · B2, beim Öffnen springt die Seite zur Fahrkarte. Antippen öffnet die Lektion. Seit 12.12. auch in jeder Lektion: oben die Skizze, die Schritte als Strecke (gemacht = Haken, antippen = nochmal; jetzt = Fahrkarte mit „Los geht’s“; Ziel = Fahne beim Abschluss). Entwurf: [docs/superpowers/entwuerfe/entwurf11-reiseroute.html](docs/superpowers/entwuerfe/entwurf11-reiseroute.html) | ✅ – wartet auf deinen Blick |
| **Reiseroute als Startseite (13.12.)** | Die Seite „Heute“ ist weg: Die App startet direkt mit „Il mio viaggio“. Leise-Knopf und Tipp oben, unter der Fahrkarte steht, was heute zuerst kommt, Knopf „Los“/„Weitermachen“. Leiste unten mit 4 Reitern. Dazu: Silben-Kacheln richtig getrennt (pull · man), keine englischen Wörter mehr beim Silben-Bauen. Symbole unter „Üben“ als Briefmarken in Ocker (Entwurf 12). Vergangenheit (ho mangiato / sono andata): je 16 statt 8 Übungen | ✅ – wartet auf deinen Blick |
| **Kleinigkeiten (13./14.12.)** | Diktat: Knopf „Kacheln“, wenn die Stimme schwer zu verstehen ist. Wortpaare: gefundene Paare in hellem Ton der Knopf-Farbe. Keine Lücken mit Befehlsform vor Lektion 42. Sätze für Lektion 31 und 32 – ganz A1 hat Beispielsätze | ✅ |
| **Sprechen (14.12.)** | Üben → „Sprechen“ (nur dort, nie in den Lektionen): Sätze nachsprechen oder einen deutschen Satz auf Italienisch sagen. Safari schreibt mit (Spracherkennung, Stimme geht dafür an Apple), die App zeigt, welche Wörter verstanden wurden. Ohne Erkennung: Mikrofon der Tastatur. Ohne Wertung | ✅ – wartet auf deinen Blick |
| **Ähnliche Wörter (23.12.)** | Eigene Übung unter „Üben“: 30 Gruppen leicht verwechselter Wörter (*come va? / come stai?*, *cioccolato / cioccolata*, *andare / venire* …) – welches passt in den Satz? Nach jeder Antwort steht da, wann man welches nimmt. In Lektionen eine Aufgabe bei „Sicher?“ und zwei in Wiederholungen, nur mit Wörtern, die du schon kennst | ✅ – wartet auf deinen Blick |
| **Mehr Wörter für B1/B2** | Ziel ca. 4 000 Wörter: neue kurze Wort-Lektionen und mehr Wörter in den vorhandenen B1/B2-Lektionen. Etappe 1 (14.12.): 81 Wörter in Lektion 77–88, Etappe 2: 70 Wörter in Lektion 89–101, Etappe 3: 78 Wörter in Lektion 102–117 – B1-Lektionen damit alle erweitert; Etappe 4: 84 Wörter in Lektion 118–129 (B2), Etappe 5 (18.12.): 77 Wörter in Lektion 130–141, Etappe 6 (23.12.): 69 Wörter in Lektion 142–149 – jetzt 2 819 Wörter, alle B1/B2-Lektionen erweitert | ⏳ |

Konzept: [docs/superpowers/specs/2026-11-14-lektionen-design.md](docs/superpowers/specs/2026-11-14-lektionen-design.md)

**Zeichen:** ✅ fertig · ⏳ in Arbeit / als Nächstes · ⏸️ pausiert · ⬜ noch offen

---

## 🎯 Ziel: wirklich B2 (Plan vom 14.12.2026)

Zitronfalters Ziel: am Ende echtes B2 können (ohne Zertifikat). Reihenfolge:

| Nr. | Was | Warum | Stand |
|---|---|---|:---:|
| 1 | **Wörter fertig machen:** Etappe 4–6 für die B2-Lektionen (alle fertig, 6 = Lektion 142–149 am 23.12.), jetzt neue kurze Wort-Lektionen mit Texten | B2 braucht ca. 4 000 Wörter (jetzt 2 819; Etappe 6 fertig) | ⏳ |
| 2 | **Beispielsätze für A2–B2** (5 Sätze pro neuem Wort, wie in A1) | Wörter sitzen erst im Satz | ⏳ – A2 fertig: Lektion 33–76 (23.12.), weiter mit B1 ab 77 |
| 3 | **Mehr Grammatik-Übungen** in den späten Kapiteln (Befehlsform, lo/la, congiuntivo …): 8 → 16–20 | Die schweren Kapitel hatten die wenigsten Übungen | ✅ – 23.12.: alle 26 Kapitel ab der Befehlsform haben 16 Übungen |
| 4 | **Längere, echte Lesetexte B2** (Zeitungsartikel, Meinungstexte, Erzählungen) | B2 = auch lange Texte verstehen | ⬜ |
| 5 | **Schreiben üben:** kurze freie Aufgaben (Beschwerde, Meinung …) mit Musterlösung und Checkliste zum Selbstprüfen | B2 = eigene Texte schreiben | ⬜ – erst ab B1 nötig |
| 6 | **Sprechen für B2:** Meinung sagen, Bild beschreiben, erzählen – mit Musterantworten (unter „Üben“) | Nachsprechen reicht nur bis etwa B1 | ⬜ – erst ab B1 nötig |

**Außerhalb der App (kostenlos):** echte Stimmen hören (RaiPlay, Podcasts, Serien mit italienischen Untertiteln) und echte Gespräche (Tandem-Partner, z. B. über Tandem-Apps oder die VHS) – ohne beides kein echtes B2.

**Nach B2:** C1 lernt man vor allem mit echten Büchern, Nachrichten und Gesprächen – da hilft eine App kaum noch.

---

## 🔀 Falls auch andere die App nutzen

Nur ein Merkzettel (Stand 19.12.2026), nichts davon ist beschlossen. Der Lernweg beginnt schon bei null, aber die App setzt die Wörter aus `schon-bekannt.js` voraus: In Lektion 4–22 enthalten 852 von 1.268 Sätzen ein Wort, das Anfänger dort noch nicht kennen.

**Was dafür zu tun wäre**

| Nr. | Was | Aufwand |
|---|---|---|
| 1 | **Leerer Start:** neue Nutzer beginnen mit leerem Vokabelkasten, der bisherige Lernstand bleibt | klein |
| 2 | **Strengere Prüfung:** `saetze-pruefen.js` meldet auch Wörter, die nur aus `schon-bekannt.js` bekannt sind | klein |
| 3 | **Lektion 1–3 ausbauen:** Aussprache (*ci/chi, gn, gli*), kleine Wörter (*con, ma, o*), erste Beispielsätze | mittel |
| 4 | **Sätze in Lektion 4–22 austauschen** | groß |
| 5 | **Sätze in Lektion 23–36 anpassen** | groß |

**Was in welchem Fall sinnvoll ist**

| Fall | Was tun |
|---|---|
| **Nur für mich** | Nichts davon, höchstens die Seite zur Aussprache. Wichtiger ist der B2-Plan oben |
| **Öffentlich auf GitHub, niemand bekommt den Link** | Nichts davon |
| **Freunde bekommen den Link** | Nr. 1, für echte Anfänger auch Nr. 3. Nr. 2, 4 und 5 erst, wenn jemand dabeibleibt |
| **Kostenlos bei Android (Beta)** | Nr. 1–4, Nr. 5 danach. Dazu Google-Konto (25 $), Test mit 12 Leuten über 14 Tage, Datenschutzerklärung |
| **Verkaufen** | Alles oben. Vorher klären: Anthropic-Bedingungen (für Privatkunden nur nicht geschäftlich), Gewerbe und Steuern, Wörterbuch-Lizenz, Prüfung durch Muttersprachler |

---

## 💡 Ideen für später

- 📰 Mehr Zeitungstexte für B2
- 🧩 Zusatzübungen auch beim Hören und bei den Vokabeln
