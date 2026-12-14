# Prompt-Log

> **Ihr KI-Journal.** Halten Sie hier **jeden** KI-Einsatz fest – kurz, aber ehrlich.
> Das Prompt-Log ist Teil der Bewertung. Am wichtigsten ist die letzte Zeile:
> **Was habe ich selbst geprüft, geändert oder verworfen?**
>
> **Modus:** Browser-Chat · Ask · Inline-Chat · Agent · Cloud-Agent
>
> Diese Datei schreiben Sie selbst – nicht die KI.

## Vorlage (kopieren für jeden neuen Eintrag)

```
### #N · Tag X
Ziel:      Was wollte ich erreichen?
Modus:     Welcher KI-Modus / welches Werkzeug?
Prompt:    (kurz, oder die wichtigste Zeile)
Ergebnis:  Was kam heraus – brauchbar?
Korrektur: Was habe ich geprüft, geändert, verworfen?
```

---

## Einträge

### #1 · Tag 1
```
Ziel:      Kritische Fragen zu meiner Projektidee bekommen
Modus:     Ask (Copilot)
Prompt:    Hier ist meine Projektidee aus SPEC.md. Stelle mir 5 kritische Fragen,
           die ich vor dem Programmieren klären sollte. Schlage noch keine Lösung vor.
Ergebnis:  5 Fragen zu Orten, Tipp, Distanz und Punkten – hilfreich.
Korrektur: Alle Fragen übernommen. Antworten mit Hilfe von Claude formuliert (siehe #2),
           selbst geprüft und angepasst.
```

### #2 · Tag 1
```
Ziel:      SPEC.md schreiben
Modus:     Browser-Chat (Claude)
Prompt:    Hilf mir, die SPEC.md für meine Idee zu schreiben.
Ergebnis:  Text für die SPEC.md
Korrektur: Die Idee (Swiss Guessr) war von mir. Fotos verworfen (zu kompliziert).
           Selbst entschieden: LV95-Koordinaten, swisstopo-Orthofoto und 30 Orte.
```
### #3 · Tag 2 ohne KI
```
Ziel:      Eine Funktion ohne KI schreiben
Modus:     ohne KI
Ergebnis:  Funktion zeigeMaxPunkte() zeigt das maximale Total in der Konsole («Max Punkte: 25000»).
Korrektur: Selbst geschrieben und in der Konsole (F12) getestet.
           Danach von Claude nur kontrollieren und ans Ende von script.js einfügen lassen.
```

### #4 · Tag 3
```
Ziel:      Plan prüfen und erst dann umsetzen lassen
Modus:     Agent (Plan → Umsetzen)
Prompt:    Plane die User Story aus SPEC.md, nenne Dateien, Funktionen und Daten,
           frag nach, wenn etwas unklar ist.
Ergebnis:  Plan mit 3 Orten aus SPEC.md und 3 Dateien in app/. Umgesetzt:
           «Wo liegt Basel?» erscheint, Kartenklick setzt Punkt und zeigt LV95-Koordinaten.
Korrektur: Im ersten Plan hat der Agent 30 Orte und einen Radius erfunden – gestrichen.
           Agent fand den Tippfehler «sichtbbar» in script.js und korrigierte ihn.
           Im Browser getestet: Klick setzt Punkt, Ziehen setzt keinen.
```

#### Reflexion Tag 3: Mein Agent heute
- **Geholfen hat er** beim Plan mit Dateien und Funktionen, beim Umsetzen in drei Dateien
  und beim Finden des Tippfehlers «sichtbbar».
- **Eingreifen musste ich** bei ungefragten Extras im Plan. Ich habe sie gestrichen,
  bevor ich den Plan freigegeben habe.
- **Für Tag 4 nehme ich mit:** Den Plan immer zuerst lesen und Extras streichen,
  und lieber einfachen Code, den ich erklären kann.

> Ab #4: Prompts sinngemäss auf Deutsch (im Chat auf Italienisch geschrieben).

### #5 · Tag 3 · Selbststudium
```
Ziel:      Das Spiel fertig machen – so einfach wie möglich, aber funktionierend
Modus:     Browser-Chat (Claude)
Prompt:    Ich will einen ganz einfachen Swiss Guessr mit 30 Orten. Der Code soll so
           einfach wie möglich sein, aber funktionieren.
Ergebnis:  Neue Version in index.html, style.css, script.js: ein festes Luftbild der
           ganzen Schweiz, 30 Orte, 5 Runden, Distanz mit Pythagoras, Punkte, Endstand.
           Zoomen und Ziehen aus der app/-Version weggelassen.
Korrektur: Selbst entschieden: kein Zoom, kein Ziehen – lieber Code, den ich ganz erklären kann.
           Eigener Radius pro Ort (aus SPEC.md) weggelassen, für alle gilt 5 km.
           Die 30 Koordinaten kommen von Claude und sind gerundet → Kontrolle siehe #8.
           Von Claude mit einem automatischen Browser-Test geprüft: Raten ohne Klick geht
           nicht, doppelt auf Raten zählt nur einmal, nach Runde 5 kommt das Total.
           Selbst im Browser geöffnet: Spiel startet («Wo liegt Chur?»).
           Prompt-Log mit Claude formatiert, Inhalt von mir.
```

### #6 · Tag 3 · Selbststudium · ohne KI
```
Ziel:      Eine Schleife ohne KI schreiben
Modus:     ohne KI
Ergebnis:  for-Schleife zählt die 5 Runden in der Konsole («Runde 1» bis «Runde 5»).
Korrektur: Selbst geschrieben und in der Konsole (F12) getestet.
           Danach von Claude nur kontrollieren und ans Ende von script.js einfügen lassen.
```

### #7 · Tag 3 · Selbststudium
```
Ziel:      Einfacher Zoom mit Knöpfen + und −
Modus:     Browser-Chat (Claude)
Prompt:    Füge einen Zoom hinzu, aber ganz einfach.
           Später: Ist das nicht zu kompliziert?
Ergebnis:  Zoom 1×/2×/4× mit Scrollbalken, neue Funktion setzeZoom().
           Kartenbild doppelt so gross (1800 px), damit es gezoomt scharf bleibt.
Korrektur: Die erste Version hielt beim Zoomen die Mitte fest (4 Zeilen mit scrollLeft,
           scrollWidth …) – gestrichen, weil zu kompliziert zum Erklären.
           Getestet (Claude, Browser-Test): + und − funktionieren, jede Runde startet bei 1×.
```

### #8 · Tag 3 · Selbststudium
```
Ziel:      Gezoomte Karte mit der Maus verschieben
Modus:     Browser-Chat (Claude)
Prompt:    Kann ich die Karte nicht mit der Maus verschieben?
Ergebnis:  Ziehen mit mousedown / mousemove / mouseup. Mehr als 5 Pixel bewegt
           = Ziehen, sonst Klick (Tipp setzen).
Korrektur: Getestet (Claude, Browser-Test): Ziehen setzt keinen Tipp, Klick setzt Tipp
           genau an der Maus, auch gezoomt.
```

### #9 · Tag 3 · Selbststudium
```
Ziel:      Eine Karte, auf der man sich besser orientiert als auf dem Orthofoto
Modus:     Browser-Chat (Claude)
Prompt:    Lieber eine normale Karte statt Orthofoto, aber ohne Ortsnamen.
           / Farbig, ohne Schrift, mit allen Flüssen.
           / Wie die Basiskarte von map.geo.admin.ch, aber ohne Namen.
           / Nur die grossen Seen und Flüsse in Blau, Kantonsgrenzen rot.
Ergebnis:  1. Versuch: graues Relief mit Kantonsgrenzen und Seen.
           2. Versuch: farbige Bodenbedeckung + Relief darüber.
           3. Versuch: Vorbild ist die «leichte Basiskarte» von map.geo.admin.ch, aber ohne
           Ortsnamen: Relief (CSS opacity 0.8) + zweites Bild mit Kantons- und Landesgrenzen.
           script.js gleich, weil der Kartenausschnitt gleich bleibt.
Korrektur: Selbst entschieden: keine Karte mit Ortsnamen, sonst könnte man die Antwort ablesen.
           Die leichte Basiskarte selbst geht nicht ohne Namen: sie besteht aus Vektor-Kacheln
           und bräuchte eine Bibliothek (MapLibre) – laut AGENTS.md keine Bibliotheken.
           Im Browser geprüft: Ebene mit allen Bächen (swisstlm3d-gewaessernetz) machte die
           ganze Schweiz blau → gestrichen. Auch die Hauptflüsse (vec200-hydrography) waren
           noch zu viele → gestrichen. Ohne Gewässer fehlten mir aber Seen und grosse Flüsse
           → Hauptflüsse und Seen als eigenes Bild zurück, mit CSS opacity 0.4 (schwächer).
           Danach selbst entschieden: nur die grossen Seen und Flüsse, blau, und
           Kantonsgrenzen rot statt violett (CSS filter: hue-rotate, saturate, brightness).
           Keine swisstopo-Ebene hatte nur die grossen Gewässer → Claude hat eine eigene Datei
           gewaesser.svg gemacht: 22 grosse Seen (BFS, GEOSTAT) und 9 grosse Flüsse
           (Natural Earth), gleicher Kartenausschnitt wie die anderen Bilder.
           Kontrolle: alle 30 Orte auf dieser Karte eingezeichnet → liegen am richtigen Ort.
           Selbst im Browser angeschaut (Screenshots im Chat) und mehrmals angepasst.
```

### #10 · Tag 3 · Selbststudium
```
Ziel:      Code besser verstehen für die Präsentation
Modus:     Browser-Chat (Claude)
Prompt:    Kurze Kommentare auf Italienisch, was jeder Code-Teil macht. Nicht auf Deutsch.
Ergebnis:  script.js: ein kurzer italienischer Kommentar pro Code-Block. Code gleich.
Korrektur: Vorschlag «Deutsch + Italienisch in jeder Zeile» abgebrochen – zu viel.
           Selbst entschieden: nur Italienisch, kurz, pro Block statt pro Zeile.
```

### #11 · Tag 3 · Selbststudium
```
Ziel:      SPEC.md an die fertige App anpassen
Modus:     Browser-Chat (Claude)
Prompt:    Aktualisiere die SPEC, neutral und in einfachem Deutsch.
Ergebnis:  Radius pro Ort gestrichen, Punkte-Formel ergänzt, neuer Teil «Karte»,
           neue User Story für Zoom und Ziehen.
Korrektur: Idee, User Stories und Antworten aus dem KI-Sparring gleich gelassen.
```

### #12 · Tag 3 · Selbststudium
```
Ziel:      Eigene Regeln in AGENTS.md
Modus:     Browser-Chat (Claude)
Prompt:    Regeln, die zum Projekt passen, aber nicht zu kompliziert.
           / Nur das Minimum. / Drei Regeln, aber einfach.
Ergebnis:  Erst 6 Regeln vorgeschlagen.
Korrektur: Selbst gekürzt auf 3 einfache, prüfbare Regeln: Orte nur im Array orte,
           keine Ortsnamen auf der Karte, keine neuen Dateien ohne Rückfrage.
           Dazu Kommentare auf Italienisch (passend zu #9).
```

### #13 · Tag 3 · Selbststudium
```
Ziel:      Issue für Tag 4 vorbereiten (ein Feature zum Delegieren)
Modus:     Browser-Chat (Claude)
Prompt:    Mach das Issue für Tag 4, einfach.
Ergebnis:  Issue «Bester Punktestand speichern» mit Ziel, Akzeptanzkriterien und Grenzen.
Korrektur: Feature passt zu AGENTS.md (localStorage, keine neuen Dateien). Auf GitHub eingetragen.
```

### #14 · Tag 4 · Issue → PR
```
Ziel:      Feature «Bester Punktestand» vom Cloud-Agent bauen lassen
Modus:     Cloud-Agent (GitHub Copilot, Issue #1 → PR #2)
Prompt:    Issue #1 an Copilot zugewiesen.
Ergebnis:  PR #2: Bester Punktestand wird mit localStorage gespeichert und angezeigt.
           Funktioniert, aber ohne Kommentare auf Italienisch (Regel in AGENTS.md).
Korrektur: In der PR geschrieben: «@copilot Bitte kurze Kommentare auf Italienisch
           ergänzen, sonst nichts ändern.» Diff kontrolliert (nur 4 Kommentare neu),
           eine Partie gespielt (Bestwert erscheint) → Merge.
```


