# Connect Discord

You need permission to add apps to a Discord server. Start in a channel where you can see and send messages.

## Create the bot

1. In the [Discord Developer Portal](https://discord.com/developers/applications), choose **New Application**, name it, accept the terms and click **Create**.
2. Open **Bot → Privileged Gateway Intents**. Enable **Server Members Intent** and **Message Content Intent**, then **Save Changes**. You can leave **Presence Intent** off.
3. On **Bot**, find **Token**. For a new bot, click **Reset Token** and copy the token immediately. Resetting an existing token invalidates the old one.

## Add the bot to your server

1. Open **Installation**, enable **Guild Install** and choose **Discord Provided Link** under **Install Link**.
2. Under **Default Install Settings → Guild Install**, select `applications.commands` and `bot`. Give the bot **View Channels**, **Send Messages** and **Read Message History**. Add **Send Messages in Threads** if you plan to use threads.

![Discord Default Install Settings showing applications.commands and bot under Guild Install with Send Messages selected](images/discord-guild-install-scopes.webp)

The [Discord example](https://docs.discord.com/developers/quick-start/getting-started) shows where to set the scopes. Add the other permissions above, save your changes, then copy **Install Link**. Open it, choose **Add to Server**, select your server and authorize the bot.

## Choose who can chat

1. In the Discord desktop app, turn on **User Settings → Advanced → Developer Mode**. Right-click your name and choose **Copy User ID**. To limit the bot to one channel, right-click that channel and choose **Copy Channel ID**.
2. Open **Connect → Messaging Apps → Connect → Discord**. Paste the **Bot Token**. Under **Advanced options**, clear **Let anyone use this bot** and paste your numeric ID in **Allowed Users**.
3. Leave **Allowed Roles** blank for personal use. To grant access by role, use numeric role IDs. **Allowed Channels** limits where the bot responds. **Home Channel** is the numeric destination for scheduled posts.

![Discord Advanced options with an allowed user ID and separate Allowed Roles and Allowed Channels fields](images/discord-user-and-channel-access.webp)

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).

In the server channel, type `@`, pick your bot and ask “Can you see this message?” HighClaws reserves Discord direct messages for pairing. Even approved users chat in the server. If the bot is offline, check the token and both intents. If it is online but silent, check the channel’s permissions and your user and channel IDs.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
