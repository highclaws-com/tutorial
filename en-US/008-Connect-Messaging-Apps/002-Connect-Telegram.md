# Connect Telegram

## Create your bot in Telegram

1. Open [@BotFather](https://t.me/BotFather), tap **Start** and send `/newbot`.
2. Give the bot a display name and an available username ending in `bot`. Keep the link to your new bot and copy the HTTP API token privately.
3. For a personal bot, message [@userinfobot](https://t.me/userinfobot) and copy your numeric user ID. Never send it your bot token.

## Connect your account

Open **Connect → Messaging Apps → Connect → Telegram**. Paste the full **Bot Token**, including the digits before the colon. Under **Advanced options**, clear **Let anyone use this bot** and enter your user ID in **Allowed Users**. Use digits only. The number at the start of the token identifies the bot.

For one allowed user, HighClaws uses that ID as **Home Channel** if left blank. If you allow several people, enter one numeric user ID here for scheduled messages. **Home Channel Name** is an optional label.

![Telegram Bot Token and one numeric Allowed Users ID with Let anyone use this bot cleared](images/telegram-private-user.webp)

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview). Open the new bot’s link, tap **Start** and send “What day is it?”

## Use the bot in a group

Invite the bot and reply directly to one of its messages. If it misses ordinary `@mentions`, open **@BotFather**, send `/mybots`, select your bot and choose **Bot Settings → Group Privacy → Turn off**. This lets the bot see all group messages. Remove it from the group and add it again for the setting to take effect. Mention the bot from an allowed account.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
