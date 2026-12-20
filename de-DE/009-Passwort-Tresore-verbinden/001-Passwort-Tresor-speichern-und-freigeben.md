# Passwort-Tresor speichern und freigeben

Wenn du einen Passwort-Tresor verbindest, kann ein Assistent sich im [gemeinsamen Browser](../003-Gemeinsamer-Webbrowser/001-Gemeinsam-in-einem-Browser-Tab-arbeiten.md?context=tutorial&mode=preview) auf Websites anmelden, ohne deine Passwörter jemals im Chat auszugeben oder offenzulegen. Der Tresor hält außerdem weitere sensible Daten wie API-Schlüssel aus der Umgebung des Assistenten heraus, wo sie sonst preisgegeben werden könnten. Bevor Anmeldedaten ausgefüllt werden, prüft die zugrunde liegende Agent-Laufzeitumgebung, ob die Herkunft (Origin) des geöffneten Browser-Tabs mit der Herkunft der im Tresoreintrag gespeicherten Website-URL übereinstimmt.

## Tresor-Anbieter auswählen

Jede Tresor-Einrichtung besteht aus zwei Schritten: **Speichere** zuerst die Tresor-Verbindung unter **Verbinden → Passwort-Tresore** (Connect → Password Vaults) und **gib** sie anschließend unter **Sandbox** für bestimmte Assistenten frei.

- [Bitwarden verbinden](002-Bitwarden-verbinden.md?context=tutorial&mode=preview)
- [1Password verbinden](003-1Password-verbinden.md?context=tutorial&mode=preview)
- Oder direkt weiter zu [Deinen Computer verbinden](../010-Deinen-Computer-verbinden/001-Dateien-mit-deinem-Computer-synchronisieren.md?context=tutorial&mode=preview)

## Einen gespeicherten Tresor für einen Assistenten freigeben

1. Nachdem du unter **Verbinden → Passwort-Tresore** einen Bitwarden- oder 1Password-Tresor gespeichert hast, öffne **Sandbox → ⋮ → Tresorzugriff gewähren** (Grant Vault Access). Falls noch keine Tresore gespeichert sind, öffnet **Zu den Konnektoreinstellungen** (Go to Connectors settings) direkt **Passwort-Tresore** für dich.
2. Öffne unter dem Assistenten, der sich anmelden soll, **Tresore auswählen** (Select vaults, 1), hake den Tresor an und klicke auf **Gewähren** (Grant, 2). Mehrere Assistenten können sich einen Tresor teilen, oder du weist einzelnen Assistenten jeweils eigene Tresore zu.

![Dialog „Tresorzugriff gewähren“ (Grant Vault Access) mit hervorgehobener Tresor-Auswahl (1) und hervorgehobenem Button „Gewähren“ (Grant, 2)](images/grant-vault-selected.webp)

## Sichere Browser-Anmeldung testen und Zugriff verwalten

Stelle sicher, dass für den Login-Eintrag in deinem Tresor eine **Website-URL** gespeichert ist, und teste ihn dann auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview):

> Öffne den gemeinsamen Browser, rufe meine Testseite auf und melde dich mit den gespeicherten Zugangsdaten aus meinem Tresor an.

Im gemeinsamen Browser kannst du verfolgen, wie die Domain geprüft und die Zugangsdaten direkt in die Seite eingetragen werden.

**Zugriff eines Assistenten entziehen**: Öffne erneut **Sandbox → ⋮ → Tresorzugriff gewähren**, entferne unter dem betreffenden Assistenten das Häkchen beim Tresor und klicke auf **Gewähren**.

**Gespeicherten Tresor umbenennen oder löschen**: Klicke unter **Verbinden → Passwort-Tresore** auf den Namen einer Verbindung, um sie umzubenennen, oder öffne ihr ⋮-Menü und bestätige **Löschen**.
