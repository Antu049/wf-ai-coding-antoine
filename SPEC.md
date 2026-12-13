# Swiss Guessr

## Idee
Ein Spiel: Man sieht einen Ortsnamen und klickt auf der Schweizer Karte, wo der Ort liegt.

## Für wen
Für mich und meine Freunde – zum Spass und um die Schweiz besser kennenzulernen.

## User Stories
- Als Spieler möchte ich einen Ort sehen und auf die Karte klicken, damit ich rate, wo er liegt.
- Als Spieler möchte ich sehen, wie viele Kilometer ich daneben war, damit ich weiss, wie gut ich war.
- Als Spieler möchte ich nach 5 Runden meine Punkte sehen, damit ich mich verbessern kann.
- Als Spieler möchte ich die Karte vergrössern und verschieben, damit ich genauer klicken kann.

## Datenmodell
```
// Objekt: Ort · Zweck: Frage im Spiel
// Koordinaten in LV95 (Schweizer Koordinatensystem, Meter)
{
  name: "Locarno",   // Text
  e: 2704585,        // Zahl (Ost-Koordinate)
  n: 1113724         // Zahl (Nord-Koordinate)
}
[
  { name: "Basel", e: 2611500, n: 1267300 },
  { name: "Zürich", e: 2683000, n: 1248000 },
  { name: "Bern", e: 2600800, n: 1199900 }
]
```
- Alle 30 Orte stehen als Liste (Array) in script.js.
- Der Punkt ist ungefähr das Ortszentrum. Die Koordinaten sind gerundet (etwa auf 1 km genau).
  Sie wurden mit Hilfe von KI erstellt und auf der Karte kontrolliert.

## Karte
- Ausschnitt: die ganze Schweiz (LV95, E 2 480 000 – 2 840 000, N 1 070 000 – 1 300 000).
- Drei Bilder liegen übereinander:
  1. Relief (Berge) von swisstopo
  2. Grosse Seen und Flüsse in Blau (eigene Datei gewaesser.svg)
  3. Kantons- und Landesgrenzen von swisstopo, in Rot
- Keine Ortsnamen auf der Karte – sonst könnte man die Antwort einfach ablesen.
- Quellen: © swisstopo · Seen: Bundesamt für Statistik (BFS), GEOSTAT · Flüsse: Natural Earth

## Datenkarte
| Frage | Meine App |
| --- | --- |
| Welche Daten gibt es? | Eine Liste mit 30 Schweizer Ortschaften (Name, LV95-Koordinaten) |
| Welche Eingaben braucht es? | Klick auf die Karte, Knöpfe «Raten» und «Nächste Runde», Zoom-Knöpfe + und −, Karte mit der Maus ziehen |
| Welche Entscheidungen werden getroffen? | Wie viele Punkte gibt es? (Je näher, desto mehr Punkte) |
| Was wird wiederholt? | 5 Runden pro Spiel |
| Was ist der Zustand? | Aktuelle Runde und Punktestand |
| Welche Ausgabe entsteht? | Richtiger Ort auf der Karte, Distanz in km, Punkte, Endstand |

## Offene Fragen
### Meine Fragen
- Wie viele Punkte gibt es für wie viele Kilometer?
  → Max. 5000 Punkte pro Runde.
  → Bis 5 km Distanz gibt es die vollen 5000 Punkte (eine Stadt ist ja kein Punkt).
  → Danach gibt es pro Kilometer 25 Punkte weniger, aber nie weniger als 0.
  → Ein eigener Radius pro Ort ist weggelassen, damit der Code einfach bleibt. Für alle Orte gilt 5 km.
- Darf ich die Karten von swisstopo verwenden?
  → Ja, swisstopo-Daten sind frei nutzbar. Ich gebe die Quelle «© swisstopo» an.

### Fragen aus dem KI-Sparring (Copilot, Modus Ask)
1. Welche Orte sollen vorkommen, und wie viele braucht es mindestens?
   → Nur Ortschaften (Städte und Dörfer), keine Berge und Seen. 30 Orte aus allen Sprachregionen.
2. Kann ein Ort in einem Spiel mehrfach vorkommen?
   → Nein. Jede Runde zeigt einen anderen Ort.
3. Was zählt als gültiger Tipp, und was passiert ohne Klick?
   → Man darf überall auf die Karte klicken. Ohne Klick kann man nicht auf «Raten» drücken.
4. Wie wird die Distanz berechnet und angezeigt?
   → Mit LV95-Koordinaten und Pythagoras. Anzeige in km.
5. Wie werden km in Punkte umgerechnet, und wie sieht der Endstand aus?
   → Je näher, desto mehr Punkte (max. 5000). Am Ende: Total von max. 25 000 Punkten.

## Nicht im Umfang
- Kein Login und keine Online-Rangliste
- Kein Spiel gegen andere (kein Multiplayer)
