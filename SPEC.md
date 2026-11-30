# Swiss Guessr

## Idee
Ein Spiel: Man sieht einen Ortsnamen und klickt auf der Schweizer Karte, wo der Ort liegt.

## Für wen
Für mich und meine Freunde – zum Spass und um die Schweiz besser kennenzulernen.

## User Stories
- Als Spieler möchte ich einen Ort sehen und auf die Karte klicken, damit ich rate, wo er liegt.
- Als Spieler möchte ich sehen, wie viele Kilometer ich daneben war, damit ich weiss, wie gut ich war.
- Als Spieler möchte ich nach 5 Runden meine Punkte sehen, damit ich mich verbessern kann.

## Datenmodell
```
// Objekt: Ort · Zweck: Frage im Spiel
// Koordinaten in LV95 (Schweizer Koordinatensystem, Meter)
{
  name: "Locarno",   // Text
  e: 2704585,        // Zahl (Ost-Koordinate)
  n: 1113724,        // Zahl (Nord-Koordinate)
  radius: 200        // Zahl in Metern, freiwillig: eigener Radius für die vollen Punkte
}
[
  { name: "Basel", e: 2611500, n: 1267300 },
  { name: "Zürich", e: 2683000, n: 1248000 },
  { name: "Bern", e: 2600800, n: 1199900 }
]
```
- Der Punkt ist das Ortszentrum (Quelle: Ortssuche von swisstopo / map.geo.admin.ch).
- `radius` gibt es nur bei einzelnen Orten (z. B. Riibi Chilbi: 200 m). Ohne `radius` gilt der normale Radius.

## Datenkarte
| Frage | Meine App |
| --- | --- |
| Welche Daten gibt es? | Eine Liste mit 30 Schweizer Ortschaften (Name, LV95-Koordinaten, evtl. eigener Radius) |
| Welche Eingaben braucht es? | Klick auf die Karte, Knopf «Raten», Knopf «Nächste Runde» |
| Welche Entscheidungen werden getroffen? | Wie viele Punkte gibt es? (Je näher, desto mehr Punkte) |
| Was wird wiederholt? | 5 Runden pro Spiel |
| Was ist der Zustand? | Aktuelle Runde und Punktestand |
| Welche Ausgabe entsteht? | Richtiger Ort auf der Karte, Distanz in km, Punkte, Endstand |

## Offene Fragen
### Meine Fragen
- Wie viele Punkte gibt es für wie viele Kilometer?
  → Max. 5000 Punkte pro Runde. Je weiter weg, desto weniger Punkte. Die genaue Formel teste ich beim Programmieren.
  → Innerhalb eines Radius um den Ort gibt es die vollen 5000 Punkte (eine Stadt ist ja kein Punkt).
    Normaler Radius: 5 km (Vorschlag, teste ich beim Programmieren). Einzelne Orte haben einen eigenen, kleineren Radius.
- Darf ich die swisstopo-Karte (Orthofoto) verwenden?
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
