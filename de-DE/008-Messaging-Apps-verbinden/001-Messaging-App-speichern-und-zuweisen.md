# Messaging-App speichern und zuweisen

Ein Konnektor speichert die Angaben, die HighClaws braucht, um deinen Bot zu erreichen. Welcher Assistent über ihn antwortet, wählst du unter **Sandbox** aus. Vor dem Test brauchst du eine Sandbox im Status **Bereit** (Ready) mit einem funktionierenden Assistenten.

## Eine Messaging-App auswählen

Öffne die Anleitung für deine App in einem zweiten Tab. Sie führt dich Schritt für Schritt durch das Abrufen der benötigten Daten und das Senden deiner ersten Nachricht.

- [Discord verbinden](002-Discord-verbinden.md?context=tutorial&mode=preview)
- [Buzz verbinden](003-Buzz-verbinden.md?context=tutorial&mode=preview)
- [Telegram verbinden](004-Telegram-verbinden.md?context=tutorial&mode=preview)
- [Slack verbinden](005-Slack-verbinden.md?context=tutorial&mode=preview)
- [Lark oder Feishu verbinden](006-Lark-oder-Feishu-verbinden.md?context=tutorial&mode=preview)
- [Weixin verbinden](007-Weixin-verbinden.md?context=tutorial&mode=preview)
- [LINE verbinden](008-LINE-verbinden.md?context=tutorial&mode=preview)
- [Photon für iMessage verbinden](009-Photon-für-iMessage-verbinden.md?context=tutorial&mode=preview)
- Oder direkt weiter zu [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview)

## Den Konnektor speichern

1. Öffne **Verbinden → Messenger-Konnektoren** (Connect → Messaging Apps) und klicke neben **Aktualisieren** (Refresh) auf **Verbinden** (Connect).
2. Wähle **Anbieter** (Provider) und folge der Anleitung deiner App. Halte Tokens und Secrets vertraulich – das Formular kann sie während der Eingabe anzeigen.
3. Klappe, sofern verfügbar, **Erweiterte Optionen** (Advanced options) auf. **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) ist standardmäßig aktiviert. Für einen privaten Bot deaktiviere diese Option und gib deine eigene ID unter **Zugelassene Benutzer** (Allowed Users) ein. Trenne mehrere IDs durch Kommas ohne Leerzeichen. **Startkanal** (Home Channel) legt ein Ziel für geplante Nachrichten fest und steuert nicht den Zugriff.
4. Klicke auf **Verbinden** (Connect). Bei Weixin schließe die Bestätigung auf dem Smartphone ab. Sobald die neue Zeile erscheint, klicke auf ihren Namen, gib eine Bezeichnung wie `Travel-bot` ein und drücke die **Eingabetaste**.

![Ansicht „Messenger-Konnektoren“ (Messaging Apps) mit Travel-bot, unkenntlich gemachtem Token und leerer Spalte „Verknüpfte Sandboxes“ (Linked Sandboxes)](images/telegram-saved-before-assignment.webp)

## Den Konnektor einem Assistenten zuweisen

1. Öffne unter **Sandbox** in der Zeile deiner gewünschten Sandbox das Menü **⋮** und wähle **Mit Messenger verbinden** (Connect Messaging App).
2. Öffne unter dem Namen deines Assistenten **Konnektor auswählen** (Select Connector) und hake den gespeicherten Namen an. Lasse alle weiteren Apps ausgewählt, die dieser Assistent ebenfalls nutzen soll. Schließe die Liste und klicke auf **Bestätigen** (Confirm).

![Dialog „Messenger verbinden“ (Connect Messaging App) mit ausgewähltem Travel-bot unter Travel assistant und der Schaltfläche „Bestätigen“ (Confirm) darunter](images/assistant-with-telegram-selected.webp)

Kehre in deine App zurück und sende die Testnachricht aus ihrer Anleitung, um zu prüfen, ob der Bot antwortet.

## Einen Bot verschieben oder entfernen

Eine Sandbox kann mehrere Bots über ihre Assistenten hinweg nutzen, aber ein einzelner Bot kann immer nur zu einem Assistenten gleichzeitig gehören – selbst über mehrere Sandboxes hinweg. Um einen Bot zu verschieben, entferne das Häkchen beim bisherigen Assistenten, wähle ihn beim neuen aus und klicke auf **Bestätigen**. Um ihn zu entfernen, entferne das Häkchen und klicke auf **Bestätigen**. Wenn du auch den gespeicherten Eintrag löschen möchtest, öffne **Verbinden → Messenger-Konnektoren**, suche die Zeile und wähle **⋮ → Löschen → Bestätigen**. Das Umbenennen ändert nur die Bezeichnung; um Zugangsdaten oder Zugriffseinstellungen zu ersetzen, lösche den alten Eintrag, speichere einen neuen und weise ihn zu.
