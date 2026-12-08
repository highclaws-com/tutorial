# Save and assign a messaging app

Connecting a messaging app lets you chat with your assistant from your phone or team workspace. Every messaging integration follows the same two-step pattern: **save** the connector under **Connect**, then **assign** it to an assistant in **Sandbox**.

## Choose a messaging app guide

After reviewing the two-step workflow below, jump straight to the app you want to set up:

- [Connect Telegram](002-Connect-Telegram.md?context=tutorial&mode=preview)
- [Connect Discord](003-Connect-Discord.md?context=tutorial&mode=preview)
- [Connect Weixin](004-Connect-Weixin.md?context=tutorial&mode=preview)
- [Connect Slack](005-Connect-Slack.md?context=tutorial&mode=preview)
- [Connect Lark or Feishu](006-Connect-Lark-or-Feishu.md?context=tutorial&mode=preview)
- [Connect LINE](007-Connect-LINE.md?context=tutorial&mode=preview)
- [Connect Photon for iMessage](008-Connect-Photon-for-iMessage.md?context=tutorial&mode=preview)
- [Connect Buzz](009-Connect-Buzz.md?context=tutorial&mode=preview)
- Or skip ahead to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview)

## Save a messaging connector

Open **Connect → Messaging Apps → Connect**, pick your provider, fill in its credentials, and click **Connect**. Your saved entry appears in **Messaging Apps** with only the start and end of its **Token** visible. Click the connector's name to give it a clear label you will recognize later.

![Messaging Apps tab with Connect highlighted](images/open-messaging-apps.webp)

## Assign the connector to an assistant

1. Open **Sandbox → ⋮ → Connect Messaging App**.

![Sandbox menu with Connect Messaging App highlighted](images/assign-menu.webp)

2. Under the assistant that should receive messages, pick your saved connector in **Select Connector** (1) and click **Confirm** (2).

![Connect Messaging App dialog with the connector selector (1) and Confirm (2) highlighted](images/assign-connector.webp)

One assistant can use multiple messaging apps at once, while each bot credential can belong to one active assistant at a time (to move a bot to another assistant in the same sandbox, remove it from the first and add it to the second before clicking **Confirm**).

Once applied, **Linked Sandboxes** in **Connect → Messaging Apps** shows which sandbox uses that connector.

![Messaging Apps list showing Linked Sandboxes highlighted](images/linked-sandboxes.webp)

## Test, rename, or remove connectors

Send a short hello to your bot in that app and check for a reply:

- If the bot stays silent, verify its platform permissions, channel membership, and any **Allowed Users** / **Allowed Channels** restrictions.
- **Home Channel** sets an optional default destination for outbound messages (such as scheduled task reports); it does not restrict who can message the bot.
- To delete a connector, unassign it in **Sandbox → ⋮ → Connect Messaging App** first, then open its ⋮ menu in **Connect → Messaging Apps** and choose **Delete**.

![Editable connector name in the Messaging Apps list](images/saved-connector.webp)
