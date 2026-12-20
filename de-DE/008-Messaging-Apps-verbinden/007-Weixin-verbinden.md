# Weixin verbinden

Verwende die Weixin-App (WeChat) für Privatnutzer auf deinem Smartphone. WeCom ist ein separater Dienst. Lasse HighClaws auf deinem Computer geöffnet.

## Die Verbindung auf deinem Smartphone bestätigen

1. Öffne **Verbinden → Messenger-Konnektoren → Verbinden** (Connect → Messaging Apps → Connect). Wähle **Weixin (微信)** und klicke auf **Verbinden** (Connect). HighClaws öffnet **Weixin verknüpfen** (Bind Weixin).

![Dialog „Konnektor erstellen“ (Create Connector) mit ausgewähltem Weixin und dem Hinweis, nach dem Klick auf „Verbinden“ (Connect) einen QR-Code zu scannen](images/weixin-qr-login-choice.webp)

2. Tippe in Weixin auf **+ → Scannen** (Scan) und scanne den Code auf deinem Computer. Bestätige anschließend auf deinem Smartphone. Lasse den Dialog geöffnet, bis er sich schließt und **Weixin** unter **Messenger-Konnektoren** (Messaging Apps) erscheint. Läuft der Code ab, schließe den Dialog und beginne von vorn.

Der Scan überträgt die Kontodaten sowie das Ziel für ausgehende Nachrichten. Es muss weder ein Token eingefügt noch eine Absenderliste ausgefüllt werden.

## Das Gespräch testen

[Weise den gespeicherten Weixin-Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview). Öffne auf dem Smartphone, mit dem du den Scan bestätigt hast, das Bot-Gespräch und sende: „Kannst du hier antworten?“ Sende zuerst eine Nachricht, damit der Bot ein Gespräch hat, auf das er antworten kann.

Ist der Konnektor bereits gespeichert, prüfe vor einem erneuten Scan **Verknüpfte Sandboxes** (Linked Sandboxes). Ist die Anmeldung abgelaufen, trenne und lösche den alten Eintrag, wiederhole dann den Scan und weise den neuen Eintrag zu.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
