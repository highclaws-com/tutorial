# Modell mit OAuth verbinden

Bei einigen Modell-Abos kannst du dich direkt mit deinem bestehenden Anbieterkonto anmelden, statt einen API-Schlüssel zu erstellen. Öffne **Verbinden → KI-Modelle → Verbinden** (Connect → AI Models → Connect) und wähle deinen Anbieter aus.

## OpenAI Codex

1. Wähle **OpenAI Codex (OAuth)**, klicke auf **Anmeldeseite öffnen** (Open the sign-in page) und bestätige den Zugriff in deinem OpenAI-Konto.
2. Nach der Bestätigung leitet dein Browser zu `http://localhost:1455/auth/callback?code=...` weiter und zeigt eine Seite wie **„Diese Website ist nicht erreichbar“** an. **Diese Fehlerseite ist normal und erwartet.** Schließe den Tab nicht: Kopiere die gesamte URL aus der Adressleiste deines Browsers, füge sie in der Konsole unter **Callback-URL** (Callback URL) ein und klicke auf **Weiter** (Continue).

![Anmeldedialog für OpenAI Codex mit hervorgehobenem Feld „Callback-URL“ (Callback URL) oberhalb von „Weiter“ (Continue)](images/codex-callback-url-field.webp)

3. Sobald sie akzeptiert wurde, öffne **Standard-Modell-ID** (Default Model ID) und wähle eines der zurückgegebenen `openai/...`-Modelle aus.

Mit dieser Verbindung kannst du auch [per Sprache mit deinem Assistenten reden](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview).

## xAI Grok

1. Wähle **xAI Grok (OAuth)**, klicke auf **Anmeldeseite öffnen** (Open the sign-in page) und merke dir den darunter angezeigten Einmal-Gerätecode.
2. Melde dich bei deinem xAI-Konto an, bestätige diesen Code, kehre in die Konsole zurück und klicke auf **Weiter** (Continue).

![Formular für xAI Grok mit hervorgehobenem Link „Anmeldeseite öffnen“ (Open the sign-in page) oberhalb eines Beispiel-Gerätecodes](images/grok-open-sign-in-page.webp)

Wenn **Die Anmeldung ist noch nicht bestätigt** (Sign-in is not approved yet) erscheint, schließe die Bestätigung im xAI-Tab ab und klicke erneut auf **Weiter**.

![Dialog für xAI Grok mit hervorgehobener Meldung zur noch ausstehenden Bestätigung oberhalb von „Weiter“ (Continue)](images/grok-approval-pending-message.webp)

3. Wähle unter **Standard-Modell-ID** (Default Model ID) eine `grok-...`-Kennung aus.

## Modell testen und zuweisen

Klicke auf **Verbindung testen** (Test Connection) und nach erfolgreichem Test auf **Verbinden** (Connect). Weise danach [das gespeicherte Modell deinem Assistenten zu](001-Modell-mit-API-Schlüssel-verbinden.md?context=tutorial&mode=preview) und sende auf deiner Startseite eine kurze Testnachricht. Falls du den Zugriff später einmal in deinem Anbieterkonto widerrufst, erstelle einfach eine neue OAuth-Verbindung und weise sie neu zu.

Modell erfolgreich verbunden? Weiter geht es mit [Messaging-Apps verbinden](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).
