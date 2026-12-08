# Connect Discord

Connect a Discord bot so you can mention your assistant in a Discord server channel and get replies there. You will need a Discord account, a server where you have permission to add apps, and a **Ready** sandbox.

## Create the Discord application

1. Sign in to the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Enter a name for your bot (1), accept the terms (2), and click **Create** (3).

![Discord Create a new app dialog with the name field (1), terms checkbox (2), and Create (3) highlighted](images/discord-create-app.webp)

## Enable gateway intents and copy your bot token

1. Select **Bot** in the left sidebar (here you can also customize the bot's display name and icon).
2. Scroll to **Privileged Gateway Intents**, turn on both **Server Members Intent** (1) and **Message Content Intent** (2), and click **Save Changes**.

![Discord Bot page with the Server Members Intent (1) and Message Content Intent (2) switches highlighted](images/discord-gateway-intents.webp)

3. Scroll to **Token**, click **Reset Token** (1), and copy the token immediately. Discord displays it only once.

![Reset Token button (1) highlighted on the Discord Bot page](images/discord-reset-token.webp)

## Install the bot into your server

1. Open **Installation** (1) in the left sidebar, enable **Guild Install** (2), and keep **Discord Provided Link** (3) selected under **Install Link**. (To use **Discord Provided Link**, make sure **Public Bot** is on and **Requires OAuth2 Code Grant** is off on the **Bot** page; for a private bot, use **OAuth2 → URL Generator** instead.)
2. Under **Default Install Settings → Guild Install**, add the `bot` and `applications.commands` scopes (4), then grant permissions (5) to **View Channels**, **Send Messages**, and **Read Message History** (plus attachment or thread permissions if needed).
3. Copy the **Install Link**, open it in your browser, pick your Discord server, and authorize the bot.

![Discord Installation page with Installation (1), Guild Install (2), Discord Provided Link (3), Guild Install scopes (4), and permissions (5) highlighted](images/discord-installation.webp)

## Copy your Discord user and channel IDs

1. In the Discord app, open **User Settings → Advanced** and turn on **Developer Mode** (1).

![Discord Advanced settings with the Developer Mode toggle (1) highlighted](images/discord-developer-mode.webp)

2. Right-click your own username and click **Copy User ID** (1) (and right-click any server channel to **Copy Channel ID** if you want to restrict channels or set a default outbound channel).

![Copy User ID (1) highlighted in the Discord profile menu](images/discord-copy-user-id.webp)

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
