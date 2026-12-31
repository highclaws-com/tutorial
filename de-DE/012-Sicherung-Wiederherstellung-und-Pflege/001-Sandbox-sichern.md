# Sandbox sichern

Dein Arbeitsbereich wird auf zwei Ebenen gesichert: Die **Dateisicherung** (File Backup) archiviert alle Worktrees zusammen mit den Snapshots, und **Ressourcen-Snapshots** speichern deine Assistenten und Browser-Logins im Sicherungsspeicher der Sandbox. Beides kannst du ausführen, während deine Sandbox online bleibt.

## Alles mit der Dateisicherung archivieren

Um deine Dateien zu sichern, ohne etwas zu löschen, öffne **Worktree → ⋮ → Dateien sichern** (Back Up Files) und klicke auf **Neue Sicherung** (New Backup). Um die gesamte Sandbox zu archivieren und anschließend zu löschen, nutze den Dialog **Sichern und löschen** (Back Up and Delete). Er führt dich zuerst durch Snapshots deiner Assistenten, deiner Browser-Logins und – falls vorhanden – deiner Datenbanken; anschließend speichert die **Dateisicherung** alle Worktrees zusammen mit diesen Snapshots. Deshalb gibt es mehrere Schritte statt nur einer einzelnen Schaltfläche. Wenn du den Dialog vor dem Klick auf **Bestätigen** (Confirm) schließt, läuft deine Sandbox unverändert weiter.

1. Öffne **Sandbox → ⋮ → Sichern und löschen** (Back Up and Delete) und lasse **Sicherung behalten** (Keep backup) aktiviert.
2. Klicke bei **KI-Assistent** (AI Assistant), **Browser-Logins** (Browser Logins) und **Datenbank** (Database, wird nur angezeigt, wenn die Sandbox eine Datenbank hat) jeweils auf **Neue Sicherung** (New Backup), warte, bis der neue Snapshot ganz oben unter **Neueste Sicherungs-Snapshots** (Latest Backup Snapshots) erscheint, und klicke auf **Weiter** (Next).

![Dialog „Sichern und löschen“ (Back Up and Delete) mit hervorgehobener Schaltfläche „Weiter“ (Next)](images/backup-review.webp)

3. Klicke bei **Dateisicherung** auf **Neue Sicherung** und warte, bis beim Zeitstempel **abgeschlossen** (finished) steht. (**Bestätigen** bleibt deaktiviert, bis die **Dateisicherung** neuer ist als die gerade erstellten Snapshots.) Prüfe über **Gesicherte Worktrees anzeigen** (View backed-up worktrees), ob deine Dateien in der Sicherung enthalten sind, und klicke dann auf **Bestätigen**.

![Schritt „Dateisicherung“ (File Backup) mit hervorgehobener Schaltfläche „Neue Sicherung“ (New Backup)](images/file-backup.webp)

![Abgeschlossener Schritt „Dateisicherung“ (File Backup) mit hervorgehobenem Link „Gesicherte Worktrees anzeigen“ (View backed-up worktrees) und hervorgehobener Schaltfläche „Bestätigen“ (Confirm)](images/file-backup-ready-to-confirm.webp)

![Schreibgeschützter Sicherungs-Dateibrowser mit dem hervorgehobenen gesicherten Worktree-Ordner](images/read-only-backup-browser.webp)

4. Schalte nach Abschluss des Löschvorgangs oben auf der Seite **Sandbox** die Option **Alle Einträge** (All Records, 1) ein und klappe den gelöschten Eintrag auf, um die beibehaltene **Dateisicherung** mit dem Status **Gesichert** (Backed Up, 2) zu sehen.

![Eingeschaltete Option „Alle Einträge“ (All Records, 1) und beibehaltene Dateisicherung mit dem Status „Gesichert“ (Backed Up, 2)](images/all-records-file-backup-status.webp)

## Snapshots von Assistenten und Browser-Logins erstellen (optional)

Du kannst diesen Abschnitt überspringen, wenn du zum vollständigen Archivieren nur **Sichern und löschen** nutzt. Verwende ihn, wenn du einen Snapshot manuell auslösen oder Sicherungsintervalle und Aufbewahrung anpassen möchtest.

Klappe deine Sandbox-Zeile auf und öffne das ⋮-Menü der jeweiligen Ressource, um ihren aktuellen Stand zu sichern:

**KI-Assistent → ⋮ → Assistenten sichern** (Back Up Assistants): Speichert Personas, Erinnerungen, Fähigkeiten, geplante Aufgaben, den Chatverlauf und die Assistenteneinstellungen. Aktiviere **Automatisch sichern** (Auto backup) für automatische Snapshots – standardmäßig alle 6 Stunden; Intervall und Anzahl der aufbewahrten Snapshots lassen sich unter **Erweiterte Optionen** (Advanced options) ändern – oder klicke auf **Neue Sicherung**, um sofort einen Snapshot unter **Neueste Sicherungs-Snapshots** zu erstellen.

![Dialog „Assistenten sichern“ (Back Up Assistants), in dem die aufgeklappten „Erweiterten Optionen“ (Advanced options) und „Neue Sicherung“ (New Backup) hervorgehoben sind](images/backup-assistants.webp)

![Neu erstellter Assistenten-Snapshot, hervorgehoben unter „Neueste Sicherungs-Snapshots“ (Latest Backup Snapshots)](images/backup-assistants-done.webp)

**Browser → ⋮ → Logins sichern** (Backup Logins): Speichert Anmelde-Cookies und Browser-Profildaten. Da dieser Snapshot den gemeinsamen Browser kurz neu startet, stelle vor dem Klick auf **Neue Sicherung** sicher, dass kein Assistent gerade im Browser arbeitet.

![Dialog „Logins sichern“ (Backup Logins) mit hervorgehobener Schaltfläche „Neue Sicherung“ (New Backup)](images/backup-logins.webp)

Wenn deine Sandbox eine Datenbank enthält, kannst du sie genau wie deine Assistenten über **Datenbank → ⋮ → Datenbanken sichern** (Database → ⋮ → Back Up Databases) sichern.
