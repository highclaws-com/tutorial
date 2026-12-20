# Lark oder Feishu verbinden

Nutze die Entwicklerkonsole für deinen Workspace – entweder [Lark](https://open.larksuite.com/app) oder [Feishu](https://open.feishu.cn/app). Für die Veröffentlichung ist unter Umständen die Freigabe durch einen Admin nötig.

## App erstellen und vor dem Abonnieren verbinden

1. Erstelle eine interne Unternehmens-App, vergib einen Namen und füge die Fähigkeit **Bot** hinzu.
2. Beantrage unter **Permission Management** die Berechtigungen `im:message` zum Empfangen von Nachrichten und `im:message:send_as_bot` zum Antworten. Für Anhänge ergänze `im:resource`, für Gruppendetails `im:chat` und `im:chat:readonly`.
3. Öffne **Credentials & Basic Info**. Kopiere die **App ID** (beginnt mit `cli_`) und das **App Secret**.
4. Öffne in HighClaws **Verbinden → Messenger-Konnektoren → Verbinden → 飞书/Lark** (Connect → Messaging Apps → Connect → 飞书/Lark). Unter **Domain** ist zunächst **飞书** ausgewählt – wechsle für einen internationalen Workspace auf **Lark**. Füge beide Werte derselben App unter **App-ID** (App ID) und **App-Secret** (App Secret) ein.

![Ausgewählte internationale Domain Lark neben 飞书 mit den Feldern „App-ID“ (App ID) und „App-Secret“ (App Secret)](images/lark-domain-and-app-credentials.webp)

Für privaten Zugriff klappe **Erweiterte Optionen** (Advanced options) auf, deaktiviere **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) und trage deine `ou_…`-Open-ID unter **Zugelassene Benutzer** (Allowed Users) ein. Frage die App-Administration nach deiner ID für genau diese App. Für die Nutzung in Gruppen gib die Open-ID jeder zugelassenen Person an. **Startkanal** (Home Channel) erwartet eine `oc_…`-Chat-ID für geplante Beiträge.

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview). Lasse die Sandbox laufen: Die Entwicklerkonsole prüft auf eine aktive Verbindung, sobald du das Abonnement speicherst.

## Ereignisse abonnieren und veröffentlichen

1. Wähle zurück unter **Events and Callbacks → Event Configuration** die dauerhafte Verbindungsart (**WebSocket**), abonniere `im.message.receive_v1` und speichere.
2. Wenn du interaktive Genehmigungskarten nutzt, öffne **Callback Configuration**, wähle dieselbe Verbindungsart und füge dort `card.action.trigger` hinzu.
3. Erstelle und veröffentliche eine Version. Nimm dich selbst und deine Tester in den Verfügbarkeitsbereich auf und warte eine eventuell nötige Freigabe ab. Veröffentliche nach späteren Änderungen an Berechtigungen oder Abonnements erneut.

Sende dem Bot eine Direktnachricht. Für einen Gruppentest füge den Bot der Gruppe hinzu und erwähne ihn mit `@` von einem zugelassenen Konto aus. Lässt sich die Verbindung nicht speichern, prüfe zuerst **Domain**, die App-Zugangsdaten und **Verknüpfte Sandboxes** (Linked Sandboxes).

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
