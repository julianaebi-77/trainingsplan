# Trainingsplan

Private iPhone-App (Web-App) für Gym bei update Fitness, den Zürich Marathon 2027 und Garmin-Daten.
Läuft gratis auf GitHub Pages: `https://julianaebi-77.github.io/trainingsplan/`

## Ordner und Dateien

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite der App (Aufbau und Design) |
| `manifest.webmanifest` | Name und Symbol für den iPhone-Homescreen |
| `service-worker.js` | Speichert die App auf dem iPhone, damit sie auch offline startet |
| `app/trainingsplan.js` | Die ganze App-Logik: Plan, Gym, Laufen, Statistik, Garmin |
| `app/muskelkarte.js` | Muskelgrafik (js-rich-body-highlighter, MIT-Lizenz) |
| `bilder/icons/` | App-Symbole |
| `bilder/koerper/` | Körperbilder für die Muskelgrafik |
| `bilder/uebungen/` | Übungsfotos (Free Exercise DB, gemeinfrei) |
| `daten/fitness-bilder.bin` | Fotos der update-Fitness-Geräte, verschlüsselt |
| `garmin/abruf.mjs` | Holt die Garmin-Daten (läuft nur auf GitHub, nicht auf der Webseite) |
| `.github/workflows/garmin.yml` | Zeitplan: alle 10 Minuten Garmin abrufen und Webseite aktualisieren |

Nicht im Repository, sondern nur auf der Webseite: `daten/garmin.bin` und `daten/garmin-details.bin`.
Beide sind mit AES-256-GCM verschlüsselt. Den Schlüssel hat nur deine App.

## Sicherheit

- **GitHub-Konto schützen:** Settings → Password and authentication → Two-factor authentication einschalten.
- Garmin-Schlüssel (`GARMIN_API_KEY`) und Daten-Schlüssel (`TP_DATA_KEY`) liegen nur als GitHub Secrets. Niemals in Dateien oder Chats kopieren.
- Deine Trainingsdaten liegen nur auf dem iPhone. Wer die Webseite öffnet, bekommt eine leere App.
- Eine Sicherheitsregel (Content-Security-Policy) verbietet der App, Daten an andere Server zu senden. Einzige Ausnahme: Kartenbilder von OpenStreetMap, und nur wenn du „Karte einblenden“ einschaltest.

## Garmin einrichten

1. connect.garmin.com → Einstellungen → **Personal API Key** → Create Key.
2. In der App **Einstellungen → Garmin → Automatik einrichten** → Daten-Schlüssel kopieren.
3. Repository → **Settings → Secrets and variables → Actions**: `GARMIN_API_KEY` und `TP_DATA_KEY` anlegen.
4. **Settings → Pages** → Source: **GitHub Actions**.
5. **Actions → Garmin und Webseite → Run workflow**.

Danach holt GitHub alle 10 Minuten (5–23 Uhr) neue Daten, einmal pro Stunde ausführlich, inklusive FIT-Dateien für Karte und Verlauf.

Reihenfolge nach Wichtigkeit (jeder Abruf zuerst):

| Wann | Was |
|---|---|
| jeder Abruf (alle 10 min) | Body Battery, Schritte, Kalorien, Stress, Ruhepuls, neuste Aktivitäten |
| jeder Abruf, bis für heute vorhanden | Schlaf und HRV (danach stündlich zur Kontrolle) |
| stündlich und nach jeder neuen Aktivität | VO₂max |
| stündlich | Gewicht, Vortage, FIT-Dateien für Karten (mit 4-Minuten-Zeitlimit) |
| 1× pro Tag | Jahresverlauf für die Statistik |

Die Trainingsbereitschaft gibt die Personal API nicht heraus. Die App rechnet sie aus Body Battery beim Aufwachen, Schlaf, HRV und Ruhepuls und zieht heute nach jedem Training Trainingslast ÷ 6 ab (höchstens 35).
GitHub kann geplante Läufe verspäten oder auslassen, vor allem zur vollen Stunde.
Den Stand siehst du in der App unter **Einstellungen → Garmin → Datenstand von Garmin**.

## Update einspielen

1. ZIP entpacken.
2. Im Repository **Add file → Upload files**, alle Dateien und Ordner hineinziehen, **Commit changes**.
3. App am iPhone ganz schliessen und neu öffnen (eventuell zweimal).

## Was die App rechnet

- **Marathonplan:** fester Plan 2. Jan – 11. Apr 2027, 43 Läufe plus Marathon.
- **Tempi:** Intervalle 4:15–4:30, Tempo 4:40–4:45, Zone 2 und Long Run 5:45–6:15 /km, MP = Zielzeit ÷ 42,195 km.
- **Marathonprognose:** Garmin-Prognose, falls geliefert; sonst Riegel-Formel aus der besten Leistung der letzten 120 Tage: T = T_x · (42195 ÷ x)^k mit k = 1,06 (HM), 1,07 (10 km), 1,08 (5 km).
- **Trainingsbereitschaft:** R = 0,45·Body Battery + 0,30·Schlaf + 0,25·HRV − Ruhepuls-Abzug.
- **Trainingszustand:** Belastung 7 Tage ÷ Ø Woche der letzten 4 Wochen, dazu der VO₂max-Trend.
- **Muskeln:** Hauptmuskel zählt 1 Satz, Hilfsmuskel 0,5 (letzte 7 Tage).
