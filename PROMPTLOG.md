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
Ziel:   Kritische Fragen zu meiner Projektidee bekommen   
Modus:  Ask  
Prompt: Hier ist meine Projektidee aus SPEC.md. Stelle mir 5 kritische Fragen, die ich vor dem Programmieren klären sollte. Schlage noch keine Lösung vor.   
Ergebnis:  5 Fragen zu Orten, Tipp, Distanz und Punkten. Die Fragen waren hilfreich.
Korrektur: Fragen alle übernommen. Antworten mit Hilfe von Claude formuliert (siehe #2), selbst geprüft und angepasst.

### #2 · Tag 1
Ziel:      SPEC.md schreiben
Modus:     Browser-Chat (Claude)
Prompt:    Die SPEC.md zu schreiben.
Ergebnis:  Text für die SPEC.md 
Korrektur: Die Idee (Swiss Guessr) war von mir. Fotos verworfen (zu kompliziert). Selbst entschieden: LV95-Koordinaten, swisstopo-Orthofoto und 30 Orte.

### #3 · Tag 3
Ziel:      Plan prüfen und erst dann umsetzen lassen
Modus:     Agent (Plan → Umsetzen)
Prompt:    Plane die User Story aus SPEC.md, nenne Dateien, Funktionen und Daten, frag nach, wenn etwas unklar ist.
Ergebnis:  Plan mit 3 Orten aus SPEC.md und 3 app-Dateien. Umgesetzt: «Wo liegt Basel?» erscheint, Kartenklick setzt Punkt und zeigt LV95-Koordinaten.
Korrektur: Erster Plan erfand 30 Orte und radius, gestrichen. Agent fand Tippfehler «sichtbbar» in script.js und korrigierte ihn. Im Browser getestet: Klick setzt Punkt, Ziehen setzt keinen.