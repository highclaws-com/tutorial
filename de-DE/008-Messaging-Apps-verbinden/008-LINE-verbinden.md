# LINE verbinden

LINE sendet eingehende Nachrichten an eine öffentliche HTTPS-Adresse, einen sogenannten Webhook. Richte zuerst das Konto ein und hole dir diese Adresse anschließend aus deiner laufenden Sandbox.

## Den Messaging-API-Kanal erstellen

1. Folge der [LINE-Anleitung zur Kontoeinrichtung](https://developers.line.biz/en/docs/messaging-api/getting-started/), um ein LINE Official Account zu erstellen, oder wähle im [LINE Official Account Manager](https://manager.line.biz/) ein Konto aus, das du verwaltest.
2. Aktiviere unter **Settings → Messaging API** die Messaging API. Wähle den Provider, dem der Kanal gehören soll, sorgfältig aus – diese Zuordnung ist bei LINE dauerhaft.
3. Melde dich mit demselben Konto in der [LINE Developers Console](https://developers.line.biz/console/) an, wähle diesen Provider und öffne den neu erstellten Messaging-API-Kanal.
4. Kopiere unter **Basic settings** die Werte **Channel secret** und **Your user ID**. Klicke unter **Messaging API → Channel access token (long-lived)** auf **Issue** und kopiere das Token.

## Die Zugangsdaten speichern

Öffne **Verbinden → Messenger-Konnektoren → Verbinden → LINE** (Connect → Messaging Apps → Connect → LINE). Füge das Token unter **Kanalzugriffstoken** (Channel Access Token) und das Secret unter **Kanal-Secret** (Channel Secret) ein. Deaktiviere unter **Erweiterte Optionen** (Advanced options) die Option **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) und trage deine `U…`-Benutzer-ID unter **Zugelassene Benutzer** (Allowed Users) ein. Wenn du geplante Nachrichten nutzen möchtest, gib dieselbe ID auch bei **Startkanal** (Home Channel) an.

![LINE-Formular mit „Kanalzugriffstoken“ (Channel Access Token), „Kanal-Secret“ (Channel Secret) und einer Beispiel-LINE-Benutzer-ID unter „Zugelassene Benutzer“ (Allowed Users)](images/line-channel-credentials-and-user.webp)

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).

## LINE die Webhook-Adresse mitteilen

Bitte den zugewiesenen Assistenten in HighClaws, dir bei der öffentlichen Adresse zu helfen – zum Beispiel so:

> Prüfe, ob mein LINE-Webhook auf Port 8646 unter `/line/webhook` lauscht. Bestätige den tatsächlichen Port und Pfad und erstelle dann einen vorübergehenden HTTPS-Tunnel nur zu diesem Listener. Gib mir die vollständige Webhook-URL und lasse den Tunnel für meinen Test laufen.

1. Speichere unter **Messaging API → Webhook settings** die vollständige URL, zum Beispiel `https://line.example.com/line/webhook`. Klicke auf **Verify** und aktiviere **Use webhook**. Schlägt die Prüfung fehl, prüfe, ob der Tunnel läuft und ob die Adresse den Pfad genau einmal enthält.
2. Deaktiviere **Auto-reply messages** und **Greeting messages** in den Einstellungen des Official Accounts. Scanne den Freunde-QR-Code auf dem Tab **Messaging API** mit LINE, füge das Konto hinzu und sende „Hallo“.
3. Eine vorübergehende Adresse funktioniert nicht mehr, sobald ihr Tunnel geschlossen wird. Für den dauerhaften Betrieb [stelle den Webhook unter deiner eigenen Domain bereit](../006-Webseiten-und-Websites-erstellen/004-Unter-deiner-eigenen-Domain-veröffentlichen.md?context=tutorial&mode=preview), aktualisiere die Webhook-URL und prüfe sie erneut.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
