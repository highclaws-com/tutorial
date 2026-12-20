# Connect Weixin

Use the personal Weixin (WeChat) app on your phone. WeCom is a separate service. Keep HighClaws open on your computer.

## Confirm the connection on your phone

1. Open **Connect → Messaging Apps → Connect**. Choose **Weixin (微信)** and click **Connect**. HighClaws opens **Bind Weixin**.

![Weixin selected in Create Connector with instructions to scan a QR code after clicking Connect](images/weixin-qr-login-choice.webp)

2. In Weixin, tap **+ → Scan** and scan the code on your computer. Confirm on your phone. Keep the dialog open until it closes and **Weixin** appears in **Messaging Apps**. If the code expires, close the dialog and start again.

The scan supplies the account details and the destination for outbound messages. There is no token to paste or sender list to fill in.

## Test the conversation

[Assign the saved Weixin connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview). From the phone that confirmed the scan, open the bot conversation and send “Can you reply here?” Send a message first so the bot has a conversation to reply to.

If the connector is already saved, check **Linked Sandboxes** before scanning again. If the login has expired, disconnect and delete the old entry, then repeat the scan and assign the new entry.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
