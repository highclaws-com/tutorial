# Dateien und Assistenten wiederherstellen

Bei einer Wiederherstellung wird aus einer beibehaltenen Sicherung eine neue Sandbox erstellt, in der die von dir ausgewählten Worktrees und Snapshots zurückkehren. Nutze diese Funktion, um deinen Arbeitsbereich nach dem Ersetzen oder Löschen einer Sandbox wiederherzustellen, und verbinde danach externe Konten wie Modellanbieter und Messaging-Apps erneut.

## Eine neue Sandbox aus einer beibehaltenen Sicherung erstellen

1. Klicke unter **Sandbox** auf **Erstellen** (Create), öffne **Sicherungsspeicher verwenden** (Use Backup Storage, 1) und wähle deine archivierte Sandbox-Sicherung aus (über das Symbol zum Leeren kannst du stattdessen neu anfangen).

![Dialog „Sandbox erstellen“ (Create Sandbox) mit dem geöffneten Auswahlmenü „Sicherungsspeicher verwenden“ (Use Backup Storage, 1), das die beibehaltene Sicherung auflistet](images/restore-select-backup-storage.webp)

2. Gib unter **Name** (1) einen Namen ein und wähle **Recheneinheiten** (Compute units) mit genügend Speicherplatz für deine archivierten Dateien sowie genügend Platz zum Arbeiten. Wenn dein Archiv unter **Sicherungsspeicher verwenden** ausgewählt ist, lasse unter **Backups beim Start wiederherstellen** (Backups to restore at startup) die Snapshots aktiviert, die wiederhergestellt werden sollen. **Anfängliches KI-Modell** (Initial AI Model) wird automatisch deaktiviert, wenn du **KI-Assistent**-Profile (AI Assistant) wiederherstellst. Klicke dann auf **Erstellen** (Create, 2).

![Dialog „Sandbox erstellen“ (Create Sandbox) mit ausgewählter Sicherung sowie hervorgehobenem Feld „Name“ (1) und hervorgehobener Schaltfläche „Erstellen“ (Create, 2)](images/restore-sandbox-name-and-create.webp)

3. Während die neue Sandbox zuerst **Im Aufbau** (Creating, 1) und dann **Wird installiert** (Installing) anzeigt, wechselt das zugehörige Archiv unter **Dateisicherung** (File Backup) zu **In Nutzung** (Claimed, 2), damit keine andere Sandbox es überschreiben kann. Warte auf **Bereit** (Ready).

![Neue Sandbox mit hervorgehobenem Status „Im Aufbau“ (Creating, 1) und der Dateisicherung mit hervorgehobenem Status „In Nutzung“ (Claimed, 2)](images/restore-creating-and-claimed-status.webp)

## Wiederhergestellten Arbeitsbereich prüfen und Zugangsdaten neu verbinden

1. Klappe die Sandbox mit dem Status **Bereit** auf und prüfe, ob deine Worktrees und Datenbanken wieder da sind – etwa der Worktree `practice` (1) und die Datenbank `reading-list` (2) mit ihrer Tabelle `books`.

![Aufgeklappte Sandbox im Status „Bereit“ (Ready) mit dem hervorgehobenen wiederhergestellten Worktree „practice“ (1) und der hervorgehobenen Datenbank „reading-list“ (2)](images/restored-worktree-and-database.webp)

2. Verbinde die Modelle deiner Assistenten neu. Wiederhergestellte Assistenten behalten ihre Namen, Personas, Erinnerungen, Fähigkeiten, geplanten Aufgaben und ihren Chatverlauf, aber externe Zugangsdaten werden aus Sicherheitsgründen getrennt. Öffne **Sandbox → ⋮ → KI-Assistenten konfigurieren** (Configure AI Assistants), wähle im Feld **Modell auswählen** (Select Model) jedes Assistenten ein KI-Modell aus und klicke auf **Bestätigen** (Confirm) – deine gespeicherten Verbindungen bleiben unter **Verbinden** (Connect) einsatzbereit.

![Dialog „KI-Assistenten konfigurieren“ (Configure AI Assistants), in dem die Felder „Modell auswählen“ (Select Model) beider wiederhergestellter Assistenten hervorgehoben sind](images/restored-assistants-select-model.webp)

3. Weise alle zuvor verwendeten [Messaging-Apps](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview) und [Passwort-Tresore](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview) neu zu.
4. Öffne die [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) deiner neuen Sandbox, um deine früheren Gespräche in der Seitenleiste unter **Zuletzt** (Recent) zu sehen, sende eine kurze Testnachricht und prüfe **Geplante Aufgaben → Ansehen & Verwalten** (Scheduled Tasks → View & Manage), bevor du dich auf wiederkehrende Aufgaben verlässt.

![Seitenleiste der Startseite mit hervorgehobenen wiederhergestellten Gesprächen unter „Zuletzt“ (Recent)](images/restored-recent-chats-sidebar.webp)

Falls eine neue Funktion zu fehlen scheint, [frage deine Assistenten, was sich zu aktualisieren lohnt](003-Sandbox-und-Startseite-aktualisieren.md?context=tutorial&mode=preview).

Sobald du geprüft hast, dass alles sauber wiederhergestellt wurde, kannst du alte, nicht mehr benötigte Sicherungsarchive unter **Alle Einträge** (All Records) über deren Menü ⋮ → **Löschen** (Delete) entfernen.

## Systemtools nach der Wiederherstellung neu installieren

Nur Dateien, die in Worktrees gespeichert sind, werden in der Sicherung aufbewahrt. Systemtools und Pakete, die an anderer Stelle in der Sandbox installiert wurden, werden nicht wiederhergestellt – bitte daher deinen Assistenten, alles Benötigte neu zu installieren.
