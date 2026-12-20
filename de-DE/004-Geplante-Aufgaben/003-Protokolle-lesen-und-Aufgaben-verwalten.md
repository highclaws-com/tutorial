# Protokolle lesen und Aufgaben verwalten

Öffne **Sandbox → ⋮ → Geplante Aufgaben → Ansehen & Verwalten**, wähle deinen Assistenten aus und klicke auf einen beliebigen Aufgabennamen, um zu prüfen, was ausgeführt wurde und warum.

## Ausführungsergebnisse und Protokolle prüfen

Die Verlaufs-Seitenleiste öffnet sich mit der **Eingabeaufforderung** (Prompt) oder dem **Skript** (Script) der Aufgabe, gefolgt von früheren Läufen. Ungelesene Aktivitäten zeigen einen Markierungspunkt sowohl in der Aufgabenzeile als auch am Menü **⋮** der Sandbox.

**Ausführungsergebnis** (Run Result) zeigt die Antwort deines Assistenten aus diesem Lauf.

**Detaillierte Ausführungsparameter** (Detailed run parameters) klappt technische Laufdetails auf, und über **Denkprozess** kannst du – sofern verfügbar – **Werkzeugverwendung**, **Metadaten**, **KI-Begründung** oder den vollständigen Ausführungsdatensatz einsehen.

**Stille Ausführung** erscheint, wenn eine Prüfung planmäßig läuft, nichts Neues zu melden findet und keine Benachrichtigung sendet.

**Fehlgeschlagene Läufe** protokollieren, wann der Lauf stattfand und was schiefgelaufen ist. Bitte deinen Assistenten im Chat, die Aufgabe anzupassen, und prüfe dann den nächsten Lauf.

![Abgeschlossenes Ausführungsergebnis von „Evening reminder“ mit hervorgehobenem Eintrag „Detaillierte Ausführungsparameter“ (Detailed run parameters)](images/evening-reminder-run-result.webp)

![Aufgeklappte Ausführungsdetails mit hervorgehobenen Feldern „silent“ und „success“](images/run-details-silent-and-success.webp)

## Aufgaben anhalten, beobachten oder aufräumen

Öffne das Menü **⋮** einer Aufgabenzeile (oder nutze den Lesestatus-Kreis neben der Zeile), um die Aufgabe zu verwalten:

![Menü einer Aufgabenzeile mit hervorgehobenem Eintrag „Aufgabe anhalten“ (Pause task)](images/task-menu-pause-task.webp)

| Steuerelement | Funktion |
|---|---|
| **Aufgabe anhalten** (Pause task) / **Aufgabe fortsetzen** | Stoppt künftige geplante Läufe oder startet sie wieder. Aktiviere **Angehaltene Aufgaben einbeziehen** (Include Stopped Tasks), um angehaltene Aufgaben zu sehen. Abgeschlossene einmalige Aufgaben lassen sich nicht fortsetzen – bitte deinen Assistenten stattdessen um eine neue Aufgabe. |
| **Aufgabe beobachten** (Watch task) / **Beobachtung beenden** (Unwatch task) | Startet oder beendet das Aufzeichnen neuer Lauf-Updates in diesem Bereich. Das Beenden der Beobachtung stoppt den Zeitplan **nicht**, und frühere Protokolle bleiben erhalten. |
| **Als gelesen markieren** / **Als ungelesen markieren** | Klicke auf den Kreis neben einer Zeile, um ihren Ungelesen-Punkt umzuschalten, ohne die Seitenleiste zu öffnen, oder klicke oben auf **Alle als gelesen markieren** (Mark all as read), um alle Ungelesen-Markierungen für diesen Assistenten zu entfernen. |
| **Aufgabe löschen** (Delete task) | Entfernt den Zeitplan dauerhaft, nachdem du den Aufgabennamen bestätigt hast. |

![Aufgabenliste mit hervorgehobenem Lesestatus-Kreis neben einer Zeile und der Schaltfläche „Alle als gelesen markieren“ (Mark all as read)](images/task-read-circle-and-mark-all.webp)

![Menü einer nicht beobachteten Aufgabe mit hervorgehobenem Eintrag „Aufgabe beobachten“ (Watch task)](images/task-menu-watch-task.webp)

Klicke auf **Aktualisieren** (Refresh), sobald du Aufgaben über den Chat geändert hast, damit die Liste den neuesten Stand anzeigt.

Nächstes Kapitel: [Deine Assistenten anpassen](../005-Deine-Assistenten-anpassen/001-Assistenten-erstellen-und-Rolle-zuweisen.md?context=tutorial&mode=preview).
