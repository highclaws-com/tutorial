# Slack verbinden

Du brauchst die Berechtigung, Apps in deinem Slack-Workspace zu installieren. Halte Slack und HighClaws in getrennten Tabs geöffnet, da du zwei verschiedene Tokens aus derselben App kopierst.

## Eine Slack-App für Kanalnachrichten erstellen

Das in HighClaws angezeigte **Slack-App-Manifest** (Slack App Manifest) nutzt die ältere Assistant-Ansicht von Slack. Wähle für eine neue App die Slack-Option **From scratch** und entscheide dich für **Agent**, falls Slack nach einem Nachrichtenerlebnis fragt.

1. Öffne [Your Apps](https://api.slack.com/apps) und wähle **Create New App → From scratch**. Gib dem Bot einen Namen, wähle den Workspace aus und klicke auf **Create App**.
2. Gehe zu **OAuth & Permissions → Scopes → Bot Token Scopes**. Füge `chat:write` zum Antworten, `app_mentions:read` für Erwähnungen sowie `channels:read`, `channels:history` und `users:read` für öffentliche Kanäle und Mitglieder hinzu. Für private Kanäle ergänze `groups:history`, für Dateien `files:read` und `files:write`.
3. Aktiviere unter **Socket Mode** die Option **Enable Socket Mode**. Benenne das App-Level-Token `bot-socket`, füge `connections:write` hinzu und klicke auf **Generate**. Kopiere das `xapp-`-Token. Falls keine Eingabeaufforderung erscheint, öffne **Basic Information → App-Level Tokens**.
4. Aktiviere unter **Event Subscriptions** die Option **Enable Events**. Füge unter **Subscribe to bot events** die Ereignisse `app_mention` und `message.channels` hinzu (und `message.groups` für private Kanäle). Klicke auf **Save Changes**.
5. Öffne **Install App → Install to Workspace** und klicke auf **Allow**. Kopiere das mit `xoxb-` beginnende **Bot User OAuth Token** aus **OAuth & Permissions**. Falls Slack eine Admin-Genehmigung anfordert, warte auf die Freigabe, bevor du weitermachst.

## Die Tokens in HighClaws eintragen

Öffne **Verbinden → Messenger-Konnektoren → Verbinden → Slack** (Connect → Messaging Apps → Connect → Slack). Füge `xoxb-…` unter **Bot-Token** (Bot Token) und `xapp-…` unter **App-Token** (App Token) ein.

Öffne in Slack dein Profil und wähle **⋮ → Mitglieder-ID kopieren** (Copy member ID). Deaktiviere unter **Erweiterte Optionen** (Advanced options) die Option **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) und füge diese `U…`- oder `W…`-ID in **Zugelassene Benutzer** (Allowed Users) ein. Für geplante Beiträge klicke auf den Slack-Kanalnamen und kopiere dessen Kanal-ID in **Startkanal** (Home Channel).

![Slack-Konnektor mit xoxb unter „Bot-Token“ (Bot Token), xapp unter „App-Token“ (App Token) und einer Mitglieder-ID unter „Zugelassene Benutzer“ (Allowed Users)](images/slack-bot-app-tokens-and-member.webp)

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview). Lade den Bot in Slack mit `/invite @your-bot` (mit seinem tatsächlichen Namen) ein. Erwähne ihn und frage: „Was ist zwei plus zwei?“ Bleibt er stumm, prüfe die Kanalmitgliedschaft, Socket Mode und das Kanal-Ereignis. Installiere die Slack-App neu, nachdem du Berechtigungen oder Ereignisse geändert hast.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
