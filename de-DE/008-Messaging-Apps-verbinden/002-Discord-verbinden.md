# Discord verbinden

Du brauchst die Berechtigung, Apps zu einem Discord-Server hinzuzufügen. Beginne in einem Kanal, in dem du Nachrichten sehen und senden kannst.

## Den Bot erstellen

1. Wähle im [Discord Developer Portal](https://discord.com/developers/applications) **New Application**, vergib einen Namen, akzeptiere die Nutzungsbedingungen und klicke auf **Create**.
2. Öffne **Bot → Privileged Gateway Intents**. Aktiviere **Server Members Intent** sowie **Message Content Intent** und klicke auf **Save Changes**. **Presence Intent** kannst du deaktiviert lassen.
3. Suche unter **Bot** nach **Token**. Klicke bei einem neuen Bot auf **Reset Token** und kopiere den Token sofort. Das Zurücksetzen eines bestehenden Tokens macht den alten ungültig.

## Den Bot zu deinem Server hinzufügen

1. Öffne **Installation**, aktiviere **Guild Install** und wähle unter **Install Link** die Option **Discord Provided Link**.
2. Wähle unter **Default Install Settings → Guild Install** die Berechtigungsbereiche `applications.commands` und `bot`. Gib dem Bot **View Channels**, **Send Messages** und **Read Message History**. Füge **Send Messages in Threads** hinzu, wenn du Threads nutzen möchtest.

![Discord-Ansicht „Default Install Settings“ mit ausgewählten Einträgen applications.commands und bot unter Guild Install sowie aktivierter Berechtigung Send Messages](images/discord-guild-install-scopes.webp)

Das [Discord-Beispiel](https://docs.discord.com/developers/quick-start/getting-started) zeigt, wo die Scopes festgelegt werden. Füge die übrigen oben genannten Berechtigungen hinzu, speichere deine Änderungen und kopiere anschließend den **Install Link**. Öffne ihn, wähle **Add to Server**, wähle deinen Server aus und autorisiere den Bot.

## Festlegen, wer chatten darf

1. Aktiviere in der Discord-Desktop-App **Benutzereinstellungen → Erweitert → Entwicklermodus** (User Settings → Advanced → Developer Mode). Klicke mit der rechten Maustaste auf deinen Namen und wähle **Benutzer-ID kopieren** (Copy User ID). Um den Bot auf einen einzelnen Kanal zu beschränken, klicke mit der rechten Maustaste auf diesen Kanal und wähle **Kanal-ID kopieren** (Copy Channel ID).
2. Öffne **Verbinden → Messenger-Konnektoren → Verbinden → Discord** (Connect → Messaging Apps → Connect → Discord). Füge den **Bot-Token** (Bot Token) ein. Deaktiviere unter **Erweiterte Optionen** (Advanced options) die Option **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) und füge deine numerische ID in **Zugelassene Benutzer** (Allowed Users) ein.
3. Lasse **Zugelassene Rollen** (Allowed Roles) für die persönliche Nutzung leer. Um Zugriff nach Rollen zu gewähren, gib numerische Rollen-IDs ein. **Zugelassene Kanäle** (Allowed Channels) begrenzt, in welchen Kanälen der Bot antwortet. **Startkanal** (Home Channel) ist die numerische Ziel-ID für geplante Beiträge.

![Discord-Formular „Erweiterte Optionen“ (Advanced options) mit einer zugelassenen Benutzer-ID sowie separaten Feldern für „Zugelassene Rollen“ (Allowed Roles) und „Zugelassene Kanäle“ (Allowed Channels)](images/discord-user-and-channel-access.webp)

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).

Tippe im Serverkanal `@` ein, wähle deinen Bot aus und frage: „Kannst du diese Nachricht sehen?“ HighClaws reserviert Discord-Direktnachrichten für das Pairing; auch zugelassene Benutzer chatten im Serverkanal. Ist der Bot offline, prüfe den Token und beide Intents. Ist er online, antwortet aber nicht, prüfe die Kanalberechtigungen sowie deine Benutzer- und Kanal-IDs.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
