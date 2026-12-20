# Wiederkehrende Aufgaben planen

Sobald du eine [einmalige Aufgabe](001-Aufgabe-einmalig-ausführen.md?context=tutorial&mode=preview) ausprobiert hast, kannst du Aufgaben einrichten, die sich täglich oder wöchentlich wiederholen.

## Zuerst die Zeitzone deiner Sandbox festlegen

Öffne **Sandbox → ⋮ → Geplante Aufgaben → Zeitzone festlegen** (Set Timezone), wähle deine Stadt oder Region unter **Zeitzone** (Timezone) aus und klicke auf **Bestätigen** (Confirm). Sowohl geplante Aufgaben als auch der gemeinsame Browser verwenden diese Uhrzeit.

![Dialog „Zeitzone festlegen“ (Set Timezone) mit hervorgehobener Zeitzonenauswahl und der Schaltfläche „Bestätigen“ (Confirm)](images/set-timezone-select-and-confirm.webp)

## Einen wiederkehrenden Zeitplan erstellen

Nenne deinem Assistenten den Aufgabennamen, wie oft die Aufgabe laufen soll und alles, was er wissen muss (etwa aus welchem Ordner er lesen oder wohin er speichern soll):

> Führe jeden Samstag um 9:00 Uhr eine Aufgabe namens Weekend ideas aus, die drei Ideen für Wochenendaktivitäten oder Rezepte vorschlägt. Behalte das Ergebnis unter Geplante Aufgaben.

Warte, bis der Assistent bestätigt, dass die Aufgabe geplant ist, und öffne dann **Sandbox → ⋮ → Geplante Aufgaben → Ansehen & Verwalten**, um sie zu prüfen. Wiederkehrende Aufgaben zeigen die nächste Ausführungszeit und den Wiederholungsplan – zum Beispiel **Um 09:00, nur am Samstag** (At 09:00, only on Saturday) – und bleiben zwischen den Läufen im Status **Geplant** (Scheduled).

![Zeile „Weekend ideas“ mit hervorgehobener nächster Ausführungszeit, Wiederholungsplan und dem Status „Geplant“ (Scheduled)](images/weekend-ideas-next-run-and-state.webp)

## Ergebnisse automatisch über eine Messaging-App zustellen

Geplante Aufgaben können dir Ergebnisse nicht aktiv im Webbrowser zustellen. Wenn du Ergebnisse in **Ansehen & Verwalten** behältst, bleiben sie dort gespeichert, bis du den Bereich selbst öffnest und nachsiehst.

Damit dir eine geplante Aufgabe Ergebnisse automatisch zuschickt, musst du zuerst mindestens eine [Messaging-App](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview) mit einem eingerichteten Ziel verbinden und zuweisen. Sobald sie verbunden ist, kannst du deinen Assistenten bitten, Ergebnisse direkt in den Chat zu senden:

> Aktualisiere die Aufgabe Weekend ideas so, dass jeder Samstagslauf sein Ergebnis an meinen Telegram-Chat sendet.

Du kannst auch direkt aus einem Gespräch in deiner Messaging-App heraus darum bitten, künftige geplante Ergebnisse an genau diesen Chat zurückzusenden.

Wenn du frei wählen möchtest, welcher Kanal geplante Updates erhält, vermeide es, Kanäle bei der Einrichtung einzuschränken:

- Achte in den Bot-Einstellungen deiner Messaging-App darauf, dass der Bot in alle gewünschten Kanäle eingeladen ist und dort Kanäle sehen und Nachrichten senden darf (zum Beispiel **Kanäle ansehen** und **Nachrichten senden** in Discord).
- Lasse unter **Erweiterte Optionen** im Konnektor-Formular **Zugelassene Kanäle** (Discord) bzw. **Beobachtete Kanäle** (Buzz) leer, damit der Assistent in jedem Kanal antworten kann, dem er beitritt. Das Festlegen von **Startkanal** legt nur ein Standardziel fest und beschränkt dich nicht auf einen einzelnen Kanal.
