# Connect LINE

LINE sends incoming messages to a public HTTPS address called a webhook. You’ll set up the account first, then get this address from your running sandbox.

## Create the Messaging API channel

1. Follow [LINE’s account setup guide](https://developers.line.biz/en/docs/messaging-api/getting-started/) to create a LINE Official Account or select one you manage in [LINE Official Account Manager](https://manager.line.biz/).
2. In **Settings → Messaging API**, enable the Messaging API. Choose the provider that should own the channel carefully. LINE makes this choice permanent.
3. Sign in to the [LINE Developers Console](https://developers.line.biz/console/) with the same account. Select that provider and open the newly created Messaging API channel.
4. Under **Basic settings**, copy **Channel secret** and **Your user ID**. Under **Messaging API → Channel access token (long-lived)**, click **Issue** and copy the token.

## Save the credentials

Open **Connect → Messaging Apps → Connect → LINE**. Paste the token into **Channel Access Token** and the secret into **Channel Secret**. Under **Advanced options**, clear **Let anyone use this bot** and enter your `U…` user ID in **Allowed Users**. Use the same ID for **Home Channel** if you want scheduled messages.

![LINE Channel Access Token, Channel Secret and Allowed Users with a sample LINE user ID](images/line-channel-credentials-and-user.webp)

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).

## Give LINE the webhook address

Ask the assigned assistant in HighClaws to help with the public address. For example:

> Check whether my LINE webhook is listening on port 8646 at `/line/webhook`. Confirm the actual port and path, then create a temporary HTTPS tunnel to that listener only. Give me the full webhook URL and keep the tunnel running for my test.

1. In **Messaging API → Webhook settings**, save the complete URL, for example `https://line.example.com/line/webhook`. Click **Verify** and turn on **Use webhook**. If verification fails, check the tunnel is running and the address includes the path exactly once.
2. Turn off **Auto-reply messages** and **Greeting messages** in the Official Account settings. Scan the friend QR code on the **Messaging API** tab with LINE, add the account and send “Hello”.
3. A temporary address stops working when its tunnel closes. For regular use, [publish on your own domain](../006-Build-Web-Pages-and-Websites/004-Publish-on-Your-Own-Domain.md?context=tutorial&mode=preview), update the webhook URL and verify again.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
