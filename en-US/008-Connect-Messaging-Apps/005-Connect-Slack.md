# Connect Slack

You need permission to install apps in your Slack workspace. Keep Slack and HighClaws open in separate tabs. You’ll copy two different tokens from the same app.

## Create a Slack app for channel messages

The **Slack App Manifest** shown in HighClaws uses Slack’s older Assistant view. For a new app, use Slack’s **From scratch** option and choose **Agent** if Slack asks for a messaging experience.

1. Open [Your Apps](https://api.slack.com/apps) and choose **Create New App → From scratch**. Name the bot, choose the workspace and click **Create App**.
2. Go to **OAuth & Permissions → Scopes → Bot Token Scopes**. Add `chat:write` to reply, `app_mentions:read` for mentions, `channels:read`, `channels:history` and `users:read` for public channels and members. Add `groups:history` for private channels. For files, add `files:read` and `files:write`.
3. Under **Socket Mode**, turn on **Enable Socket Mode**. Name the app-level token `bot-socket`, add `connections:write` and click **Generate**. Copy the `xapp-` token. If there’s no prompt, use **Basic Information → App-Level Tokens**.
4. Under **Event Subscriptions**, turn on **Enable Events**. Under **Subscribe to bot events**, add `app_mention` and `message.channels`. Add `message.groups` for private channels. Click **Save Changes**.
5. Open **Install App → Install to Workspace** and click **Allow**. Copy the **Bot User OAuth Token** starting with `xoxb-` from **OAuth & Permissions**. If Slack requests admin approval, wait for approval before continuing.

## Match the tokens in HighClaws

Open **Connect → Messaging Apps → Connect → Slack**. Paste `xoxb-…` into **Bot Token** and `xapp-…` into **App Token**.

In Slack, open your profile and choose **⋮ → Copy member ID**. Under **Advanced options**, clear **Let anyone use this bot** and paste that `U…` or `W…` ID into **Allowed Users**. For scheduled posts, click the Slack channel name and copy its channel ID into **Home Channel**.

![Slack connector with xoxb in Bot Token, xapp in App Token and a member ID in Allowed Users](images/slack-bot-app-tokens-and-member.webp)

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview). In Slack, invite the bot with `/invite @your-bot`, choosing its actual name. Mention it and ask “What is two plus two?” If it stays silent, check channel membership, Socket Mode and the channel event. Reinstall the Slack app after changing permissions or events.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
