# Connect Telegram

Create a bot in BotFather, then connect it to the assistant you want to message in Telegram.

## Create a bot and get your numeric Telegram ID

1. Open [@BotFather](https://t.me/BotFather) in Telegram, send `/newbot`, choose a display name and a unique username ending in `bot`, and copy the HTTP API token from the confirmation message.
2. To restrict access to yourself, get your **numeric** Telegram user ID (for example by messaging [@userinfobot](https://t.me/userinfobot)). Always use digits: `123456789` works, while `@username` handles are rejected.

## Save and assign the Telegram connector

Open **Connect → Messaging Apps → Connect** and choose **Telegram** (expand **Advanced options** to restrict senders or set a default destination):

| Field | What to enter |
|---|---|
| **Bot Token** | Token from BotFather (looks like `123456789:...`). |
| **Let anyone use this bot** / **Allowed Users** | Uncheck **Let anyone use this bot** and enter comma-separated numeric user IDs to limit who can message the assistant. |
| **Home Channel** | Optional numeric chat/user ID for scheduled messages (in a 1-on-1 chat, your user ID is also the chat ID; set explicitly when multiple users are allowed). |
| **Home Channel Name** | Optional display label for that destination. |

![Telegram connector form filled with sample values and Connect highlighted](images/telegram-filled.webp)

## Test in Telegram

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), open your new bot in Telegram, tap **Start**, and send a short message. To use it in a group, invite the bot and `@mention` it (or reply to one of its messages). If it does not respond in a group, check group membership, BotFather privacy settings, and **Allowed Users**.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
