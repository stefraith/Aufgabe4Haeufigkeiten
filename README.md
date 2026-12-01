# Hilfekarte

Interaktive Hilfekarte zur Differenzierung nach unten.
Fach: Mathematik, Stochastik (FOS Nichttechnik, 11. Klasse)
Thema: Vereinigung von Ereignissen und Siebformel von Poincaré und Sylvester

## Worum geht es?

Stefan will wissen, wie viele Rezensionen mindestens ein negatives Merkmal nennen:
„Verbindungsabbrüche“ (V) oder „Akku schwach“ (S). Gesucht sind die absolute und die
relative Häufigkeit von V ∪ S für zwei Kopfhörermodelle.

Die Hilfekarte führt in drei Schritten zur Lösung:

1. **Frage verstehen:** Auswahl zwischen V ∩ S, V ∪ S und nur V mit Rückmeldung
2. **Mengendiagramm:** Anzahlen sind direkt eingetragen, Modell wechseln, Bereiche markieren, Erklärung zum markierten Bereich
3. **Tabelle ausfüllen:** Siebformel als Erinnerung, Eingabefelder mit sofortiger Prüfung, Hinweisen zu typischen Fehlern und Lösungsweg

## Daten

| Modell | n | H(V) | H(S) | H(V ∩ S) | H(V ∪ S) | h(V ∪ S) |
| --- | --- | --- | --- | --- | --- | --- |
| Studio 700 (Over-Ear) | 180 | 27 | 18 | 10 | 35 | ≈ 0,19 |
| Pulse Buds (In-Ear) | 270 | 81 | 54 | 14 | 121 | ≈ 0,45 |

Die Zahlen passen zu Folie 3 der Präsentation „Kopfhoerer_Rezensionen.pptx“.
Ändern lassen sie sich in `script.js` im Objekt `DATA` sowie in den `data-ans`-Attributen
und im Lösungsweg in `index.html`.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `index.html` | Seitenaufbau und Texte |
| `style.css` | Gestaltung |
| `script.js` | Mengendiagramm, Auswahlfragen und Prüfung der Eingaben |
| `README.md` | Diese Beschreibung |

## Nutzung

- **Lokal:** ZIP entpacken und `index.html` im Browser öffnen. Eine Internetverbindung ist nicht nötig.
- **Lernplattform (z. B. mebis/Moodle):** Den ganzen Ordner als Datei-Ressource hochladen und
  `index.html` als Startdatei festlegen. Alle drei Dateien müssen im selben Ordner liegen.
- **Webserver oder GitHub Pages:** Ordner hochladen, die Startseite ist `index.html`.

## Eingaben

Relative Häufigkeiten werden als Dezimalzahl (0,19), in Prozent (19 %) oder als Bruch (35/180)
akzeptiert. Die Toleranz beträgt ±0,006, damit gerundete Werte als richtig gelten.

Es werden keine Daten gespeichert oder übertragen.
