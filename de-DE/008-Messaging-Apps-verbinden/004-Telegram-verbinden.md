# Telegram verbinden

## Deinen Bot in Telegram erstellen

1. Öffne [@BotFather](https://t.me/BotFather), tippe auf **Starten** (Start) und sende `/newbot`.
2. Vergib einen Anzeigenamen und einen freien Benutzernamen, der auf `bot` endet. Behalte den Link zu deinem neuen Bot, kopiere den HTTP-API-Token und bewahre ihn vertraulich auf.
3. Für einen persönlichen Bot schreibe [@userinfobot](https://t.me/userinfobot) und kopiere deine numerische Benutzer-ID. Sende diesem Bot niemals deinen Bot-Token.

## Dein Konto verbinden

Öffne **Verbinden → Messenger-Konnektoren → Verbinden → Telegram** (Connect → Messaging Apps → Connect → Telegram). Füge den vollständigen **Bot-Token** (Bot Token) einschließlich der Ziffern vor dem Doppelpunkt ein. Deaktiviere unter **Erweiterte Optionen** (Advanced options) die Option **Allen die Nutzung dieses Bots erlauben** (Let anyone use this bot) und trage deine Benutzer-ID unter **Zugelassene Benutzer** (Allowed Users) ein – verwende nur Ziffern. Die Zahl am Anfang des Tokens gehört zum Bot, nicht zu dir.

Wenn nur ein Benutzer zugelassen ist und **Startkanal** (Home Channel) leer bleibt, nutzt HighClaws automatisch diese ID als Startkanal. Wenn du mehrere Personen zulässt, gib hier eine numerische Benutzer-ID für geplante Nachrichten an. **Name des Startkanals** (Home Channel Name) ist eine optionale Bezeichnung.

![Telegram-Formular mit Bot-Token (Bot Token), einer numerischen ID unter „Zugelassene Benutzer“ (Allowed Users) und deaktivierter Option „Allen die Nutzung dieses Bots erlauben“ (Let anyone use this bot)](images/telegram-private-user.webp)

Klicke auf **Verbinden** (Connect) und [weise den gespeicherten Konnektor deinem Assistenten zu](001-Messaging-App-speichern-und-zuweisen.md?context=tutorial&mode=preview). Öffne den Link zu deinem neuen Bot, tippe auf **Starten** und sende: „Welcher Tag ist heute?“

## Den Bot in einer Gruppe nutzen

Lade den Bot in die Gruppe ein und antworte direkt auf eine seiner Nachrichten. Falls er normale `@`-Erwähnungen verpasst, öffne **@BotFather**, sende `/mybots`, wähle deinen Bot und tippe auf **Bot Settings → Group Privacy → Turn off**. Dadurch kann der Bot alle Gruppennachrichten sehen. Entferne ihn aus der Gruppe und füge ihn erneut hinzu, damit die Einstellung wirksam wird. Erwähne den Bot anschließend von einem zugelassenen Konto aus.

Weiter mit [Passwort-Tresore verbinden](../009-Passwort-Tresore-verbinden/001-Passwort-Tresor-speichern-und-freigeben.md?context=tutorial&mode=preview).
