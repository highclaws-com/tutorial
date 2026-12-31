# Sandbox neu starten und prüfen

Nutze diese Steuerelemente, wenn deine Sandbox oder der Browser nicht mehr reagiert. Eine häufige Ursache ist fehlender Arbeitsspeicher; im nächsten Abschnitt siehst du, wie du CPU, Arbeitsspeicher und Speicherplatz prüfst.

## Eine Sandbox oder ihren Browser neu starten

Öffne **Sandbox → ⋮ → Sandbox neustarten** (Restart Sandbox).

![Sandbox-Menü mit hervorgehobenem Eintrag „Sandbox neustarten“ (Restart Sandbox)](images/restart-menu.webp)

- Wenn ein Assistent oder die Startseite hängt, lasse **Neustart erzwingen** (Force restart) deaktiviert. Es werden nur die Assistenten und die Startseite neu gestartet; Browser und Datenbanken laufen weiter.
- Wenn die gesamte Sandbox eingefroren ist, aktiviere **Neustart erzwingen** (Force restart). Dabei wird die gesamte Sandbox einschließlich Browser und Datenbanken neu gestartet. Das dauert etwa 3 bis 5 Minuten, und ungespeicherte Arbeit kann verloren gehen.

Klicke auf **Bestätigen** (Confirm) und warte, bis der Status wieder **Bereit** (Ready) zeigt.

![Dialog „Sandbox neustarten“ (Restart Sandbox) mit aktiviertem „Neustart erzwingen“ (Force restart), der Warnung und hervorgehobenem Button „Bestätigen“ (Confirm)](images/restart-confirm.webp)

Wenn nur der gemeinsame Browser neu gestartet werden muss (oder du Arbeitsspeicher der Sandbox freigeben möchtest), nutze **Sandbox → ⋮ → Browser schließen** (Close Browser) oder **Browser starten** (Start Browser), ohne die gesamte Sandbox neu zu starten. Wenn du eine Sandbox außer Betrieb nimmst, verwende **Sichern und löschen** (Back Up and Delete), um zuerst einen Snapshot der Daten zu erstellen, die du behalten möchtest.

## Live-Auslastung von CPU, Arbeitsspeicher und Speicherplatz prüfen

Öffne **Sandbox → ⋮ → Ressourcenmonitor** (Resource monitor) und wechsle zwischen **10 Min.** (10 min), **1 Std.** (1 hour), **24 Std.** (24 hours) und **3 Tage** (3 days). Fahre mit dem Mauszeiger über das Diagramm, um genaue Zeitstempel abzulesen, klicke auf **Aktualisieren** (Refresh, ↻) für den neuesten Messwert oder klicke auf die Sandbox-ID neben den Zeiträumen, um sie zu kopieren. Die Festplattenbelegung der Worktrees erscheint zudem direkt in jeder aufgeklappten **Worktree**-Zeile.

Bleibt die Auslastung von CPU, Arbeitsspeicher oder Speicherplatz dauerhaft hoch, wähle unter [Konto → Plan ändern](003-Deinen-Plan-ändern-oder-kündigen.md?context=tutorial&mode=preview) mehr **Recheneinheiten** (Compute units), [sichere die aktuelle Sandbox](../012-Sicherung-Wiederherstellung-und-Pflege/001-Sandbox-sichern.md?context=tutorial&mode=preview) und erstelle eine neue Sandbox mit der größeren Kapazität.

![Dialog „Ressourcenmonitor“ (Resource monitor) mit hervorgehobenen Zeitraum-Tabs](images/resource-monitor.webp)
