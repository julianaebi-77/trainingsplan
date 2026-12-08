# Trainingsplan als App auf dem iPhone – kostenlos, ohne Mac

Du stellst die Dateien einmal gratis auf GitHub Pages ins Netz und legst die Seite dann auf deinen Homescreen. Das dauert etwa 15 Minuten und geht komplett im Browser, auch unter Windows.

## 1. Online stellen (einmalig, am PC)

1. Auf https://github.com ein kostenloses Konto erstellen.
2. Oben rechts **+** → **New repository**. Name: `trainingsplan`, Sichtbarkeit **Public**, dann **Create repository**.
   (GitHub Pages ist im Gratis-Konto nur für öffentliche Repositories verfügbar. Öffentlich ist nur der Programmcode – deine Trainingsdaten bleiben auf deinem iPhone.)
3. Auf der leeren Repository-Seite: **uploading an existing file** anklicken. Den Inhalt des entpackten ZIP hineinziehen: die Dateien (index.html, app.js, manifest.webmanifest, sw.js, die drei PNG-Symbole) **und den Ordner `img`** mit den Übungsfotos. Dann **Commit changes**. (Ordner per Ziehen hochladen klappt in Chrome, Edge und Safari am Computer.)
4. **Settings** → links **Pages** → bei **Branch** `main` und `/ (root)` wählen → **Save**. Danach auf derselben Seite **Enforce HTTPS** angehakt lassen.
5. Nach 1–2 Minuten ist die App erreichbar unter
   `https://DEIN-BENUTZERNAME.github.io/trainingsplan/`

## Sicherheit – bitte unbedingt

- **GitHub-Konto schützen:** Settings → Password and authentication → **Two-factor authentication** einschalten. Wer dein GitHub-Konto übernimmt, könnte sonst den Code der App ändern. Das ist das wichtigste verbleibende Risiko.
- **Keine fremden Projekte** unter derselben Adresse `dein-name.github.io` hosten: alle Seiten dort teilen sich denselben Speicherbereich im Browser und dieselbe Face-ID-Zuordnung.
- Beim ersten Öffnen legst du ein **Passwort** fest. Alle Daten (auch der Garmin-Schlüssel) sind mit einem zufälligen 256-Bit-Schlüssel AES-GCM-verschlüsselt. Dieser Schlüssel liegt nur «eingepackt» im Speicher: mit deinem Passwort (PBKDF2-SHA256, 600'000 Runden) und – wenn eingeschaltet – mit Face ID.
- **Face ID:** Unter **Mehr → Sicherheit → Face ID einschalten**. Die App legt dafür einen Passkey im iCloud-Schlüsselbund an (braucht iOS 18 oder neuer). Face ID liefert über die Passkey-Erweiterung «PRF» ein Geheimnis, aus dem die App den Datenschlüssel auspackt. Das Passwort bleibt als Ersatz. Schaltest du Face ID aus, kannst du den Passkey in den iOS-Einstellungen unter **Passwörter** löschen.
- **Sperre beim Verlassen:** Standard ist «sofort» – jedes Mal, wenn du die App verlässt und zurückkommst, ist sie gesperrt. Im Hintergrund deckt ein Sichtschutz den Inhalt ab (auch in der App-Übersicht). Alternativ 1 oder 10 Minuten.
- Nach 5 falschen Passwörtern gibt es Wartezeiten.
- Eine Sicherheitsregel (Content-Security-Policy) verbietet der App, Daten an andere Server zu senden oder fremden Code zu laden.
- Vergisst du das Passwort und Face ID geht nicht mehr, sind die Daten weg – ausser du hast ein Backup und kennst dessen Passwort.

## 2. Auf den Homescreen (iPhone)

1. Die Adresse oben in **Safari** öffnen.
2. Unten auf **Teilen** (Quadrat mit Pfeil) → **Zum Home-Bildschirm** → **Hinzufügen**.
3. Ab jetzt die App nur noch über das Symbol auf dem Homescreen öffnen.

Wichtig: Die Homescreen-App hat ihren eigenen Speicher, getrennt von Safari. Trag deine Daten deshalb nur in der App vom Homescreen ein, nicht im Safari-Tab.

## Daten und Backup

- Alles bleibt lokal auf dem iPhone. Es gibt keinen Server und kein Konto.
- Unter **Mehr → Daten sichern** ab und zu ein Backup kopieren (z. B. in die Notizen-App) oder als Datei sichern. Das Backup ist mit dem Passwort verschlüsselt (ohne Face ID). Mit **Wiederherstellen** und dem damaligen Passwort holst du es zurück, auch auf einem neuen iPhone.
- Daten aus Entwurf 1 werden beim ersten Entsperren mit deinem bisherigen Passwort automatisch übernommen.

## Updates

Neue Version: im Repository **Add file → Upload files** und die neuen Dateien samt Ordner `img` hochladen – gleichnamige Dateien werden ersetzt. Beim nächsten Öffnen der App ist die neue Version da. Deine Daten bleiben erhalten.

## Was die App rechnet

- **Tempi aus der 10-km-Bestzeit (Daniels-VDOT):** VO₂ = −4,60 + 0,182258·v + 0,000104·v² (v in m/min), %VO₂max = 0,8 + 0,1894393·e^(−0,012778·t) + 0,2989558·e^(−0,1932605·t) (t in min), VDOT = VO₂ ÷ %VO₂max. 45:41 → VDOT 44,5. Tempo = Geschwindigkeit bei 64–72 % (locker), 88 % (Schwelle), 97,5 % (Intervalle) der VDOT. Marathontempo = Zielzeit ÷ 42,195 km.
- **Bereitschaft:** S_Schlaf = clamp((h − 4) ÷ 4, 0, 1) × 100; S_HRV = clamp(50 + 250 × (HRV − Ø7) ÷ Ø7, 0, 100); Abzug = max(0, Ruhepuls − Ø7 − 3) × 4; R = 0,45·BB + 0,30·S_Schlaf + 0,25·S_HRV − Abzug (ohne HRV-Basis: 0,6·BB + 0,4·S_Schlaf − Abzug). Ø7 = Mittel der 7 Tage davor. Rot unter 35 (oder unter 4,5 h Schlaf), Gelb unter 60, Grün unter 80, Top ab 80.
- **Long Run:** linear vom aktuellen Wert bis 32 km drei Wochen vor dem Rennen, jede 4. Woche × 0,75, danach 22 km, 16 km, Rennen.
- **Schienbein:** Intervalle nur jede 3. Woche, sonst Schwellen- oder Marathontempo. Meldest du nach einem Lauf 3/10 oder mehr, werden Intervalle 10 Tage lang durch Tempoläufe ersetzt.
- **Verschieben:** Hyrox oder Gym an einem Lauftag schiebt den Lauf auf den nächsten passenden Tag dieser Woche. Ein Lauf verdrängt nur weniger wichtige (Marathon > Long Run > Intervalle/Tempo > locker > Erholung > optional), der verdrängte rutscht weiter. Keine harte Einheit direkt nach Hyrox oder einem harten Lauf und nicht am Tag vor dem Long Run – sonst kommt sie nur als lockerer Lauf.
- **Gym:** Erst wenn alle Sätze das obere Ende des Wiederholungsbereichs erreichen, steigt das Gewicht um die kleinste Stufe. Ohne Verlauf nimmt das Training die Startgewichte.

- **Übungsbilder:** Fotos aus der Free Exercise DB (gemeinfrei, github.com/yuhonas/free-exercise-db), in die App eingebaut – es wird nichts von fremden Servern geladen. Bayesian Curl und Tibialis Raises sind gezeichnet.
- **Muskeln pro Übung:** Hauptmuskel zählt 1 Satz, Hilfsmuskel 0,5. Der Strich in der Statistik ist die Summe aus Training A + B.
- **Körperkarte:** Muskelformen aus dem Projekt react-body-highlighter (MIT-Lizenz, Copyright (c) 2020 GV79).
