# Connect Lark or Feishu

Use the developer console for your workspace, either [Lark](https://open.larksuite.com/app) or [Feishu](https://open.feishu.cn/app). You may need an administrator to approve publication.

## Create the app and connect it before subscribing

1. Create an internal enterprise app, name it and add the **Bot** capability.
2. In **Permission Management**, request `im:message` to receive messages and `im:message:send_as_bot` to reply. Add `im:resource` for attachments and `im:chat` and `im:chat:readonly` for group details.
3. Open **Credentials & Basic Info**. Copy the **App ID** beginning with `cli_` and the **App Secret**.
4. In HighClaws, open **Connect → Messaging Apps → Connect → 飞书/Lark**. **Domain** starts on **飞书**. For an international workspace, switch to **Lark**. Paste both values from the same app.

![International Lark domain selected beside 飞书 with App ID and App Secret fields](images/lark-domain-and-app-credentials.webp)

For private access, expand **Advanced options**, clear **Let anyone use this bot** and enter your `ou_…` open ID in **Allowed Users**. Ask your app administrator for the ID for this specific app. For group use, include each permitted sender’s open ID. **Home Channel** takes an `oc_…` chat ID for scheduled posts.

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview). Leave the sandbox running. The developer console checks for an active connection when you save the subscription.

## Subscribe and publish

1. Back in **Events and Callbacks → Event Configuration**, choose the long or persistent connection option (**WebSocket**). Subscribe to `im.message.receive_v1` and save.
2. If you use interactive approval cards, open **Callback Configuration**, choose the same connection type and add `card.action.trigger` there.
3. Create and publish a version. Include yourself and your testers in its availability scope. Wait for any required approval. Publish again after later permission or subscription changes.

Send the bot a direct message. For a group test, add the bot to the group and `@mention` it from an allowed account. If you cannot save the connection, check **Domain**, the app credentials and **Linked Sandboxes** first.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
