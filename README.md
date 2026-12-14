# Swiss Guessr

Ein kleines Ratespiel zur Schweiz, gebaut im Wahlfach **«Programmieren lernen mit KI»** (FHNW, HS 2026).

## Was macht die App?

- Das Spiel zeigt den Namen eines Ortes in der Schweiz.
- Ich klicke auf der Karte dorthin, wo ich den Ort vermute.
- Mit **Raten** sehe ich den richtigen Ort und die Distanz in km.
- Je näher, desto mehr Punkte (max. 5000 pro Runde).
- Ein Spiel hat 5 Runden mit 30 möglichen Orten.
- Die Karte kann man zoomen und mit der Maus verschieben.

## Starten

Die App läuft nur lokal (keine GitHub Pages):

1. Repository herunterladen oder klonen.
2. `index.html` im Browser öffnen (oder in VS Code mit *Live Preview*).

Für die Karte braucht es eine Internetverbindung (Bilder von swisstopo).

## Dateien

| Datei | Wozu |
| --- | --- |
| `index.html` | Struktur der Seite |
| `style.css` | Aussehen |
| `script.js` | Spiellogik und die Liste der 30 Orte |
| `gewaesser.svg` | Grosse Seen und Flüsse auf der Karte |
| `SPEC.md` | Projektsteckbrief |
| `AGENTS.md` | Regeln für die KI |
| `PROMPTLOG.md` | KI-Journal |
| `TESTLISTE.md` | Testfälle |

## Quellen

Karte: © swisstopo · Seen: Bundesamt für Statistik (BFS), GEOSTAT · Flüsse: Natural Earth
