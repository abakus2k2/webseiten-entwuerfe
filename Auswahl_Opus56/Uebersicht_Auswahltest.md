# Auswahltest: 4 Betriebe, je 3 Entwürfe

Stand: 26. Dezember 2026. Claude (Opus 5.6) hat je Betrieb drei fertige Entwürfe gebaut. In `index.html` wählst du je Betrieb genau einen für den Brief. Im Entwurf selbst gibt es für den Kunden nichts umzuschalten.

## So geht die Auswahl
1. `index.html` in diesem Ordner im Browser öffnen.
2. Je Betrieb einen Entwurf anklicken, bei Bedarf eine Notiz schreiben.
3. „Auswahl kopieren“ drücken und in den Chat einfügen. Alternativ „Als JSON herunterladen“.

Die Auswahl bleibt nur in dem Browser gespeichert, in dem du sie triffst. Über OneDrive wird sie nicht geteilt.

## Die 12 Entwürfe
„Übernommen“ heißt: aus `Gegenentwurf_Opus56` weitergeführt.

| Betrieb           | Ordner       | Titel                         | Motiv und Idee                                                                           | Farben                                       | Schrift             | Herkunft                  |
|-------------------|--------------|-------------------------------|------------------------------------------------------------------------------------------|----------------------------------------------|---------------------|---------------------------|
| Casa Florentina   | v1_pastell   | Fassade mit Zeichnung         | Hauswand mit Bogenfenster, darin Wein und Panino; je offenem Tag ein kleiner Bogen       | Weinrot, Olive, Creme                        | Fraunces            | übernommen                |
| Casa Florentina   | v2_ohne_bild | Marmorhaus                    | Haus mit eingelegtem Steinmuster wie in Florenz, im Tor Lilie und Zeiten                 | Weinrot, helles Olivgrün, Weiß               | Fraunces            | neu                       |
| Casa Florentina   | v3_frei      | Marmorpapier mit Banderole    | Florentiner Kammpapier, darum ein gelbes Band wie um ein Feinkostpaket                   | Flaschengrün, Senfgelb, Koralle, Mint        | Literata            | neu                       |
| Eiscafé Fontana   | v1_pastell   | Markise mit Zeichnung         | Gestreifte Markise, darunter Platz mit Brunnen, Eisbecher und Kaffee                     | Tintenblau, Aprikose                         | Fraunces            | übernommen                |
| Eiscafé Fontana   | v2_ohne_bild | Schalenbrunnen                | Brunnen aus Halbkreisen und Wasserlinien, im untersten Becken die Woche                  | Tintenblau, Aprikose, Hellblau               | Fraunces            | neu                       |
| Eiscafé Fontana   | v3_frei      | Fünf Kugeln                   | Große Eistüte: jeder offene Tag ist eine Kugel, die Ruhetage stehen auf der Waffel       | Himbeerrot, fünf helle Töne, Waffel          | Bricolage Grotesque | neu                       |
| Karim Imbiss      | v1_pastell   | Plakat mit Zeichnung          | Plakat mit großem Namen, auf dem Teller die neue Döner-Zeichnung mit Salat und Tee       | Senfgelb, Ziegelrot, Creme                   | Bricolage Grotesque | übernommen, Zeichnung neu |
| Karim Imbiss      | v2_ohne_bild | Rautenschild                  | Das Rautenmuster vom Fladenbrot als großes Schild, darin „Jeden Tag 11:00 bis 21:30 Uhr“ | Ziegelrot, Senfgelb                          | Bricolage Grotesque | neu                       |
| Karim Imbiss      | v3_frei      | Sieben Mal Döner              | Ein Döner je Wochentag, heute markiert, das achte Feld nennt die Zeiten                  | Salatgrün, Tomate, Orange, Violett, Rosa     | Bricolage Grotesque | neu                       |
| Restaurant Sofram | v1_pastell   | Gedeckter Tisch mit Zeichnung | Name über die ganze Breite, darunter Pizza, Döner und Tee ohne Rahmen                    | Creme, Teerot, Petersiliengrün               | Literata            | neu                       |
| Restaurant Sofram | v2_ohne_bild | Runder Tisch in Gold          | Runder Tisch von oben mit goldenem Sternnetz, in der Mitte die Zeiten                    | dunkles Oliv, Gold                           | Literata            | übernommen                |
| Restaurant Sofram | v3_frei      | Streifentuch                  | Tischtuch aus sieben Bahnen, eine je Tag; am Ruhetag nur Fäden                           | Aubergine, Granatapfel, Orange, Türkis, Rosa | Bricolage Grotesque | neu                       |

## Woher die Angaben kommen
- Alle Angaben stammen aus `betriebe.json` und den vorhandenen Entwürfen. Die Stichworte sind unverändert.
- Für das Eiscafé Fontana gibt es keine Stichworte. Der Bereich fehlt deshalb in allen drei Entwürfen.
- Bei den fünf Kugeln stehen die Farben für Tage. Eissorten werden nicht behauptet.

## Prüfung
Automatisch geprüft in Edge ohne Grafikkarte, die Bildschirmfotos zusätzlich angesehen.

| Prüfung                           | Umfang                                                             | Ergebnis                         |
|-----------------------------------|--------------------------------------------------------------------|----------------------------------|
| Seitliches Scrollen               | 12 Seiten in 7 Breiten von 320 bis 1920 px                         | keines                           |
| Konsolenfehler, Bilder, Schriften | wie oben                                                           | keine Fehler, alles geladen      |
| Fremde Server                     | wie oben                                                           | keine Aufrufe                    |
| Knöpfe und Links                  | wie oben, auch in der Fußzeile                                     | alle mindestens 48 px hoch       |
| Kontrast der Texte                | wie oben, gegen die Grundfarbe gerechnet                           | kleinster Wert 4,58:1 (Karim v3) |
| Pflichttexte                      | Entwurfsband, 99 €, „Passt so“, Löschdatum, Impressum, Datenschutz | auf allen 12 Seiten vorhanden    |
| Statuszeile                       | 48 Proben, auch Feierabend, Ruhetag und die Minute des Schließens  | alle richtig                     |
| Übersicht: Ansicht                | 3 Ansichten in 6 Breiten von 390 bis 1920 px                       | kein Überlauf, Vorschauen passen |
| Übersicht: Bedienung              | Wählen, Speichern, Uhrzeit, Kopieren, JSON, Zurücksetzen           | funktioniert                     |

### sloplint
Alle 12 Ordner: 0 WARN und je 1 FAIL.
- **FAIL 20 (Hallmark-Stempel fehlt):** Absicht. Der Stempel gehört nur auf Seiten, die mit Hallmark entstanden sind.
- **REFLEX 7b (reines Weiß):** 0 bis 13 Hinweise je Ordner. Weiß ist nach WS-35 gewollt.

## Hinweise für WS-45
WS-45 ist noch nicht vergeben, Claude hat in `_MEMORY.md` nichts eingetragen.
- **Gezeichnetes Essen:** WS-31 sieht gezeichnete Muster als Standard vor. Die vier Entwürfe `v1_pastell` zeigen KI-Zeichnungen. Wählst du einen davon, sollte WS-45 das ausdrücklich erlauben.
- **Zeichnung ist nicht das echte Gericht:** Sie soll nicht wie ein Foto des Betriebs wirken. Die Bildbeschreibung beginnt deshalb mit „Zeichnung:“.
- **Farbauswahl:** Der frühere Farbschalter bei Casa Florentina ist entfallen, weil jede Seite genau ein Vorschlag sein soll.
- **Vor dem Versand:** „Impressum“, „Datenschutz“ und `kontakt@example.org` sind noch Platzhalter. Die beiden Links führen auf keine Seite.
- **Abhängige Dateien:** Schriften liegen in `../fonts`. Casa v1 und Fontana v1 nutzen Bilder aus `../Gegenentwurf_Gemini`. Wird dort etwas verschoben, fehlen Bild oder Schrift.

## Dateien
- `index.html`: Auswahl-Werkzeug
- `<betrieb>/<variante>/index.html` und `style.css`: die Entwürfe
- `casa-florentina/v3_frei/marmor.svg`: das berechnete Marmorpapier
- `bilder/`: die zwei neuen Zeichnungen
- `screenshots/`: 9 Computer-Ansichten (1280 × 900) und die Übersicht
