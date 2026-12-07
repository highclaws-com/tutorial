# Connect LINE

Connect a LINE Official Account using the LINE Messaging API and a public HTTPS webhook pointing to your sandbox.

## Save your LINE channel credentials

Create a LINE Official Account with **Messaging API** enabled in the [LINE Developers Console](https://developers.line.biz/console/), then open **Connect → Messaging Apps → Connect** and choose **LINE** (expand **Advanced options** for allowlists or outbound delivery):

| Field | What to enter |
|---|---|
| **Channel Access Token** | Issue and copy from your channel's **Messaging API** tab. |
| **Channel Secret** | Copy from **Basic settings** for the same channel. |
| **Let anyone use this bot** / **Allowed Users** | Uncheck to restrict senders using comma-separated `U...` user IDs (your own ID appears at the bottom of **Basic settings**). |
| **Home Channel** | Optional `U...` user ID for outbound delivery (that user must have added your Official Account). |

![LINE connector form filled with sample values and Connect highlighted](images/line-filled.webp)

## Publish the HTTPS webhook and test

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) first so your sandbox starts the local LINE webhook listener, then connect LINE to that listener:

1. Ask your assistant on the Home Page to confirm the local port and path for the LINE webhook (by default, port `8646` at `/line/webhook`) and expose it over HTTPS: either with a temporary Cloudflare Quick Tunnel for testing, or a permanent Cloudflare Tunnel on your domain as shown in [Publish on your own domain](../006-Build-Web-Pages-and-Websites/004-Publish-on-Your-Own-Domain.md?context=tutorial&mode=preview).
2. In the LINE Developers Console under **Messaging API → Webhook settings**, enter the full HTTPS webhook URL (for example `https://line.example.com/line/webhook`), turn on **Use webhook**, and click **Verify**.
3. Turn off LINE's built-in auto-reply messages so you do not get duplicate answers, add your Official Account as a friend in LINE, and send a test message. ([LINE Messaging API docs](https://developers.line.biz/en/docs/messaging-api/getting-started/))

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
