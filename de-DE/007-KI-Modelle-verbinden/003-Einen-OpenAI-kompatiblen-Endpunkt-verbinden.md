# Einen OpenAI-kompatiblen Endpunkt verbinden

Wenn dein Team oder dein Anbieter eine OpenAI-kompatible Chat-Completions-API bereitstellt, kannst du sie direkt verbinden.

## Endpunktdaten eingeben

Öffne **Verbinden → KI-Modelle → Verbinden** (Connect → AI Models → Connect) und wähle **OpenAI-compatible**:

| Feld | Was du eingibst |
|---|---|
| **Basis-URL** (Base URL) | Öffentliche HTTPS-Adresse des Endpunkts. Füge `/v1` hinzu, wenn dein Anbieter das verlangt (zum Beispiel `https://models.example.com/v1`). |
| **API-Token** (API Token) | Für diesen Endpunkt ausgestellter Bearer-Schlüssel. |
| **Standard-Modell-ID** (Default Model ID) | Genaue Modellkennung, die in API-Anfragen erwartet wird (zum Beispiel `research-model`). |

Falls dein Anbieter sie unterstützt, kannst du unter **Erweiterte Optionen → API-Protokoll** (Advanced options → API protocol) zur **Responses API** wechseln.

![OpenAI-compatible-Endpunkt mit Beispiel-Basis-URL (Base URL) und hervorgehobener Schaltfläche „Verbindung testen“ (Test Connection)](images/compatible-endpoint-test-connection.webp)

## Endpunkt testen und zuweisen

Dein Endpunkt muss über das Internet per HTTPS erreichbar sein (private LAN-Adressen werden beim Test abgelehnt) und sollte Tool-Calling sowie eine ausreichende Kontextlänge für Assistentenaufgaben unterstützen.

Klicke auf **Verbindung testen** (Test Connection) und nach bestandener Prüfung auf **Verbinden** (Connect). [Weise die gespeicherte Verbindung einem Assistenten zu](001-Modell-mit-API-Schlüssel-verbinden.md?context=tutorial&mode=preview) und sende auf deiner Startseite eine Testnachricht, um zu prüfen, ob er antwortet.

Nächstes Kapitel: [Messaging-Apps verbinden](../008-Messaging-Apps-verbinden/001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).
