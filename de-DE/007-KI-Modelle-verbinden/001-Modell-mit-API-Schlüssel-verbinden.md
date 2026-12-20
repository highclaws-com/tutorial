# Modell mit einem API-Schlüssel verbinden

Wenn du bereits einen API-Schlüssel eines Modellanbieters hast, speichere ihn unter **Verbinden → KI-Modelle** (Connect → AI Models) und weise ihn einem beliebigen Assistenten zu. In deinem Tarif enthaltene Modelle funktionieren sofort ohne API-Schlüssel – wähle einfach eines mit dem Geschenksymbol unter **Sandbox → ⋮ → KI-Assistenten konfigurieren**.

## Verbindungsart für ein Modell wählen

- Modell mit einem API-Schlüssel verbinden (siehe unten)
- [Modell mit OAuth verbinden](002-Modell-mit-OAuth-verbinden.md?context=tutorial&mode=preview)
- [Einen OpenAI-kompatiblen Endpunkt verbinden](003-Einen-OpenAI-kompatiblen-Endpunkt-verbinden.md?context=tutorial&mode=preview)
- Oder direkt weiter zu [Messaging-Apps verbinden](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview)

## Anbieterschlüssel und Modell-ID eingeben

1. Öffne **Verbinden → KI-Modelle → Verbinden** (Connect → AI Models → Connect) und wähle deinen Anbieter aus.

![Anbieterliste mit hervorgehobenem Eintrag OpenRouter ganz oben](images/provider-picker-openrouter.webp)

2. Füge zuerst deinen Anbieterschlüssel unter **API-Token** (API Token) ein und öffne dann **Standard-Modell-ID** (Default Model ID), um eines der für deinen Schlüssel verfügbaren Modelle auszuwählen (oder gib die genaue Modell-ID von Hand ein).

| Anbieter | Wo du Schlüssel und Modell-ID erhältst |
|---|---|
| **OpenRouter** | Erstelle einen Schlüssel unter [OpenRouter Keys](https://openrouter.ai/settings/keys) und kopiere den `organization/model`-Slug (zum Beispiel `openai/gpt-4o-mini`) aus dem [Modellkatalog](https://openrouter.ai/models). |
| **OpenCode Go** | Melde dich in der [OpenCode Console](https://opencode.ai/console/go) an, öffne deinen Go-Workspace, kopiere einen API-Schlüssel und wähle eine ID aus der Tabelle **Models** für Go. ([Dokumentation](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Melde dich bei [OpenCode Zen](https://opencode.ai/zen) an, öffne deinen Zen-Workspace, kopiere den API-Schlüssel und nutze die Spalte **Model ID** im Zen-Katalog. ([Dokumentation](https://opencode.ai/docs/zen/)) |
| **Command Code** | Erstelle mit einem Tarif, der Zugang zur Provider-API enthält, einen Schlüssel in [Studio](https://commandcode.ai/studio/) und wähle eine Chat-Completions-Modell-ID. ([Dokumentation](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Erstelle einen Schlüssel im [Nous Portal](https://portal.nousresearch.com/) und kopiere die vollständige `organization/model`-ID. |
| **Mimo (Token Plan)** | Aktiviere den Token-Plan bei [Xiaomi MiMo](https://platform.xiaomimimo.com/), kopiere den API-Schlüssel und wähle eine abgedeckte Modell-ID. |
| **HighClaws** | Nutze einen HighClaws-Modell-API-Schlüssel und eine Modell-ID, falls dir einer ausgestellt wurde (im Tarif enthaltene Modelle brauchen keinen API-Schlüssel und erscheinen direkt mit einem Geschenksymbol unter **KI-Assistenten konfigurieren**). |

## Verbindung testen und speichern

Klicke auf **Verbindung testen** (Test Connection), um Schlüssel und Modell-ID vor dem Speichern gemeinsam zu prüfen.

![OpenRouter-Formular mit Beispiel-API-Token, Standard-Modell-ID (Default Model ID) und hervorgehobener Schaltfläche „Verbindung testen“ (Test Connection)](images/openrouter-test-connection.webp)

Wenn der Test fehlschlägt, zeigt der Dialog die genaue Fehlermeldung des Anbieters an:

**`HTTP 401` (nicht autorisiert)**: Der API-Schlüssel wurde falsch eingegeben, ist unvollständig oder wurde widerrufen.

**Modell nicht gefunden / Berechtigungsfehler**: Prüfe Präfix sowie Groß- und Kleinschreibung des Modells genau und stelle sicher, dass dein Schlüssel Zugriff auf dieses Modell hat.

![OpenRouter-Formular mit hervorgehobener Fehlermeldung „HTTP 401“ für einen ungültigen API-Schlüssel](images/openrouter-invalid-key-error.webp)

Sobald der Test erfolgreich ist, ändert sich die Schaltfläche zu **Verbinden** (Connect). Klicke auf **Verbinden**, um die Verbindung zu speichern.

## Gespeicherte Verbindung einem Assistenten zuweisen

1. Öffne unter **Sandbox** das Menü **Sandbox → ⋮ → KI-Assistenten konfigurieren** (Configure AI Assistants) – oder klicke im ausgeklappten Zustand direkt auf die Zeile **KI-Assistent**.

![Sandbox-Menü mit hervorgehobenem Eintrag „KI-Assistenten konfigurieren“ (Configure AI Assistants)](images/sandbox-configure-ai-assistants.webp)

2. Öffne die Modellauswahl unterhalb des Assistentennamens und wähle deine gespeicherte Verbindung (nutze das Suchfeld zum Filtern). Das Würfel-Symbol zeigt an, wie viele Sandboxes die jeweilige Verbindung derzeit nutzen, und ein Geschenksymbol kennzeichnet im Tarif enthaltene Modelle.

![Modellauswahl mit hervorgehobenem Eintrag Travel-model und der Anzahl verknüpfter Sandboxes](images/assistant-model-picker-travel.webp)

3. Behalte im Feld für die Modell-ID darunter die Standard-Modell-ID der Verbindung bei oder gib eine andere von dieser Verbindung unterstützte ID ein und klicke auf **Bestätigen** (Confirm). (Wenn **Es wurden noch keine KI-Modelle verbunden** angezeigt wird, klicke auf **Zu den Modelleinstellungen**, um **Verbinden → KI-Modelle** zu öffnen, füge eine Verbindung hinzu und kehre hierher zurück.)

![Dialog „KI-Assistenten konfigurieren“ (Configure AI Assistants) mit ausgewähltem Travel-model und hervorgehobener Schaltfläche „Bestätigen“ (Confirm)](images/assistant-model-confirm-selection.webp)

4. Eine kurze Meldung `KI-Assistenten wurden erfolgreich konfiguriert.` bestätigt die Änderung. Klappe die Sandbox auf: In der Zeile **KI-Assistent** (AI Assistant) erscheint nun das Symbol des gewählten Modells (fahre mit der Maus darüber, um zu prüfen, welcher Assistent welches Modell nutzt). Öffne deine [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview) und sende eine kurze Nachricht, um zu prüfen, ob er antwortet.

![Zeile „KI-Assistent“ (AI Assistant) mit hervorgehobenem OpenRouter-Symbol](images/assistant-openrouter-icon.webp)

## Gespeicherte Modellverbindungen verwalten

Öffne **Verbinden → KI-Modelle** über das Konsolenmenü oben links, um deine gespeicherten Modellverbindungen zu verwalten:

**Umbenennen**: Klicke auf den Namen einer Verbindung, bearbeite ihn und drücke die Eingabetaste.

**Löschen**: Du kannst eine Verbindung auch dann löschen, wenn sie noch genutzt wird – alle unter **Verknüpfte Sandboxes** (Linked Sandboxes) aufgeführten Sandboxes können sie weiterhin verwenden. Wenn sie diese nicht mehr nutzen sollen, notiere dir die betroffenen Sandboxes unter **Verknüpfte Sandboxes** vor dem Löschen. Öffne dann das ⋮-Menü der Verbindung und wähle **Löschen** (Delete); öffne anschließend jeweils **Sandbox → ⋮ → KI-Assistenten konfigurieren**, entferne das Modell über (×) und klicke auf **Bestätigen**.

**Nutzung prüfen**: Öffne **Konto** (Account), um das Modellkontingent deines Tarifs und den Token-Verbrauch anzusehen.

![Liste „KI-Modelle“ mit hervorgehobener Sandbox Travel unter „Verknüpfte Sandboxes“ (Linked Sandboxes) für Travel-model](images/model-linked-sandbox-travel.webp)

## Alle Modelle in einer Sandbox trennen

Wenn sich ein Modell unerwartet verhält, kannst du damit alle Assistenten der Sandbox gleichzeitig von ihren Modellen trennen.

Klappe die Sandbox auf und wähle **KI-Assistent → ⋮ → Alle trennen** (AI Assistant → ⋮ → Disconnect All).

![Menü „KI-Assistent“ mit hervorgehobenem Eintrag „Alle trennen“ (Disconnect All)](images/assistant-disconnect-all-menu.webp)

Klicke auf **Bestätigen** (Confirm), um die Modellzuweisungen aller Assistenten in dieser Sandbox zu entfernen, oder auf **Abbrechen** (Cancel), um sie beizubehalten.

![Dialog „Alle trennen“ (Disconnect All) mit hervorgehobener Schaltfläche „Bestätigen“ (Confirm) neben „Abbrechen“ (Cancel)](images/disconnect-all-confirmation.webp)

Modell erfolgreich verbunden? Weiter geht es mit [Messaging-Apps verbinden](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).
