# Connect Discord

Connect a Discord bot so you can mention your assistant in a Discord server channel and get replies there. You will need a Discord account, a server where you have permission to add apps, and a **Ready** sandbox.

## Create the Discord application

1. Sign in to the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Enter a name for your bot, accept the terms, and click **Create**.

![Create button in the Discord new application dialog](images/discord-create-app.webp)

## Enable gateway intents and copy your bot token

1. Select **Bot** in the left sidebar (here you can also customize the bot's display name and icon).
2. Scroll to **Privileged Gateway Intents**, turn on both **Server Members Intent** and **Message Content Intent**, and click **Save Changes**.

![The Server Members Intent switch on the Discord Bot page](images/discord-gateway-intents.webp)

3. Scroll to **Token**, click **Reset Token**, and copy the token immediately. Discord displays it only once.

![Reset Token button highlighted on the Discord Bot page](images/discord-reset-token.webp)

## Install the bot into your server

1. Open **Installation** in the left sidebar and enable **Guild Install**. (To use **Discord Provided Link**, make sure **Public Bot** is on and **Requires OAuth2 Code Grant** is off on the **Bot** page; for a private bot, use **OAuth2 → URL Generator** instead.)
2. Under **Default Install Settings → Guild Install**, add the `bot` and `applications.commands` scopes, then grant permissions to **View Channels**, **Send Messages**, and **Read Message History** (plus attachment or thread permissions if needed).
3. Copy the **Install Link**, open it in your browser, pick your Discord server, and authorize the bot.

![Guild Install settings with the bot and applications.commands scopes](images/discord-installation.webp)

## Copy your Discord user and channel IDs

1. In the Discord app, open **User Settings → Advanced** and turn on **Developer Mode**.

![Developer Mode toggle highlighted in Discord settings](images/discord-developer-mode.webp)

2. Right-click your own username and click **Copy User ID** (and right-click any server channel to **Copy Channel ID** if you want to restrict channels or set a default outbound channel).

![Copy User ID highlighted in the Discord profile menu](images/discord-copy-user-id.webp)

## Save, assign, and test in HighClaws

Open **Connect → Messaging Apps → Connect** and choose **Discord** (expand **Advanced options** to restrict senders or channels):

| Field | What to enter |
|---|---|
| **Bot Token** | Token copied from the Discord **Bot** page. |
| **Let anyone use this bot** | Turn off to restrict who can chat with your bot. |
| **Allowed Users** / **Allowed Roles** | Comma-separated numeric Discord user or role IDs. |
| **Allowed Channels** | Optional comma-separated numeric channel IDs where the bot may reply. |
| **Home Channel** / **Home Channel Name** | Optional numeric channel ID (and friendly label) for outbound notifications. |

![Discord form with a masked Bot Token and Connect](images/discord-fields.webp)

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), then `@mention` your bot in an allowed server channel. Test in a server channel rather than a DM: Discord DMs are used for one-time pairing codes. If prompted to pair, follow the code instructions and test again in your server channel.

If the bot appears offline, recheck your **Bot Token** and confirm both **Privileged Gateway Intents** were saved. If it is online but silent, mention it with `@` and check channel permissions and **Allowed Channels**.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
