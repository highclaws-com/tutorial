# Buzz verbinden

Lade Buzz von der offiziellen Website [buzz.xyz](https://buzz.xyz/) herunter, falls du es noch nicht hast. Buzz ist Open Source und bietet Client-Apps für die meisten Plattformen.

Bitte einen Community-Admin um eine neue Buzz-Einladung für deinen Assistenten sowie Zugriff auf einen Kanal, in dem ihr gemeinsam testen könnt. Beim Speichern der Einladung tritt der Bot der Community bei; durch das Zuweisen des Konnektors wird dein Assistent für das Gespräch aktiv.

## Mit einer eigenen Identität beitreten

1. Öffne **Verbinden → Messenger-Konnektoren → Verbinden → Buzz** (Connect → Messaging Apps → Connect → Buzz). Füge den vollständigen HTTPS-Einladungslink unter **Einladungs-URL** (Invite URL) ein. Er sollte `/invite/` gefolgt vom Einladungscode enthalten.
2. Klappe **Erweiterte Optionen** (Advanced options) auf. Lasse **Nostr-Privatschlüssel** (Nostr Private Key) leer, um eine neue Identität für den Assistenten zu erstellen. Verwende einen vorhandenen `nsec1…`-Schlüssel nur dann, wenn er zu einem dedizierten Bot gehört.
3. Deaktiviere für privaten Zugriff **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot). Füge deinen eigenen öffentlichen Schlüssel (`npub…` oder hexadezimal) unter **Zugelassene Benutzer** (Allowed Users) ein. Frage die Community-Administration nach deinem öffentlichen Schlüssel, falls du ihn nicht findest. Trage niemals private Schlüssel in dieses Feld ein.
4. Lasse **Beobachtete Kanäle** (Watched Channels) leer, damit der Bot in allen Kanälen mitliest, denen er beigetreten ist. Um ihn einzugrenzen, besorge dir die Kanal-IDs (UUIDs) und trenne sie durch Kommas. **Startkanal** (Home Channel) legt das Ziel für geplante Beiträge fest und nutzt standardmäßig den ersten ausdrücklich aufgeführten Kanal.

![Buzz-Feld „Einladungs-URL“ (Invite URL) mit einer Beispiel-Community-Einladung und „Erweiterte Optionen“ (Advanced options) darunter](images/buzz-community-invite.webp)

Prüfe die im Formular verlinkten Nutzungsbedingungen von Block Buzz. Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview).

## Auf eine Antwort prüfen

Tippe in einem Kanal, dem der Bot beigetreten ist, `@` ein, wähle den Bot aus und frage: „Kannst du diesen Kanal sehen?“ Ein zugelassener Absender kann auch eine Direktnachricht ohne Erwähnung senden. Schlägt das Speichern fehl, prüfe die Einladung zusammen mit der Administration. Hat das Speichern geklappt, aber der Bot antwortet nicht, prüfe **Verknüpfte Sandboxes** (Linked Sandboxes), den öffentlichen Schlüssel des Absenders und die beobachteten Kanal-IDs.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
