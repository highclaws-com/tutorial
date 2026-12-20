# Save and assign a messaging app

A connector saves the details HighClaws needs to reach your bot. You choose which assistant answers it in **Sandbox**. Have a **Ready** sandbox with a working assistant before you test.

## Choose a messaging app

Open the guide for your app in a second tab. It walks you through getting the details you need and sending your first message.

- [Connect Discord](002-Connect-Discord.md?context=tutorial&mode=preview)
- [Connect Buzz](003-Connect-Buzz.md?context=tutorial&mode=preview)
- [Connect Telegram](004-Connect-Telegram.md?context=tutorial&mode=preview)
- [Connect Slack](005-Connect-Slack.md?context=tutorial&mode=preview)
- [Connect Lark or Feishu](006-Connect-Lark-or-Feishu.md?context=tutorial&mode=preview)
- [Connect Weixin](007-Connect-Weixin.md?context=tutorial&mode=preview)
- [Connect LINE](008-Connect-LINE.md?context=tutorial&mode=preview)
- [Connect Photon for iMessage](009-Connect-Photon-for-iMessage.md?context=tutorial&mode=preview)
- Or skip ahead to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview)

## Save the connector

1. Open **Connect → Messaging Apps** and click **Connect** beside **Refresh**.
2. Choose **Provider** and follow your app’s guide. Keep tokens and secrets private. The form can show them as you type.
3. Where available, expand **Advanced options**. **Let anyone use this bot** starts checked. For a private bot, clear it and enter your own ID in **Allowed Users**. Separate multiple IDs with commas and no spaces. **Home Channel** sets a destination for scheduled messages. It does not control access.
4. Click **Connect**. For Weixin, finish the phone confirmation. When the new row appears, click its name, type a label such as `Travel-bot`, and press **Enter**.

![Messaging Apps showing Travel-bot with a redacted token and an empty Linked Sandboxes column](images/telegram-saved-before-assignment.webp)

## Assign the connector to an assistant

1. In **Sandbox**, open **⋮** on the row for the sandbox you want and choose **Connect Messaging App**.
2. Under your assistant’s name, open **Select Connector** and check the saved name. Keep any other apps you want that assistant to use selected. Close the list and click **Confirm**.

![Connect Messaging App with Travel-bot selected under Travel assistant and Confirm below](images/assistant-with-telegram-selected.webp)

Return to your app and send the test message in its guide to confirm the bot replies.

## Move or remove a bot

A sandbox can use multiple bots across its assistants, but one bot can belong to only one assistant at a time, even across sandboxes. To move a bot, uncheck it from the old assistant, select it under the new one, and click **Confirm**. To remove it, uncheck it and click **Confirm**. To erase the saved entry too, open **Connect → Messaging Apps**, find its row, and choose **⋮ → Delete → Confirm**. Renaming changes only the label; to replace credentials or access settings, delete the old entry and save and assign a replacement.
