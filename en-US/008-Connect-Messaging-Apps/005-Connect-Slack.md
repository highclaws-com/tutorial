# Connect Slack

HighClaws provides a ready-to-paste Slack App Manifest so you can set up a Socket Mode Slack bot without configuring permissions by hand.

## Create the Slack app from the manifest

1. Open **Connect → Messaging Apps → Connect**, select **Slack**, and click the copy icon beside **Slack App Manifest**.
2. Go to [Slack API Apps](https://api.slack.com/apps), click **Create New App → From an app manifest**, pick your Slack workspace, paste the manifest, and install the app to your workspace.

## Copy tokens and save the connector

Fill in the **Slack** connector form in HighClaws (expand **Advanced options** to restrict senders or set a default channel):

| Field | What to enter |
|---|---|
| **Bot Token** | **Bot User OAuth Token** (`xoxb-...`) from **OAuth & Permissions** in Slack. |
| **App Token** | Generate an app-level token (`xapp-...`) with the `connections:write` scope under **Basic Information → App-Level Tokens**. |
| **Let anyone use this bot** / **Allowed Users** | Uncheck to restrict senders, then enter comma-separated Slack member IDs (`U...` or `W...`, copied from a user's Slack profile menu). |
| **Home Channel** / **Home Channel Name** | Optional Slack conversation ID (`C...`, `G...`, or `D...` from channel details) and friendly label for outbound messages. |

![Slack connector form filled with sample values and Connect highlighted](images/slack-filled.webp)

## Test in a Slack channel

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), invite the bot into a Slack channel (`/invite @your-bot`), and `@mention` it with a quick question. If there is no reply, verify Socket Mode is active, the app is installed in the workspace, the bot is in the channel, and your member ID is allowed.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
