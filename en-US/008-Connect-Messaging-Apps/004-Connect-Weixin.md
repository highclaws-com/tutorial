# Connect Weixin

Connect Weixin by scanning a QR code from your phone, with no developer portal or token setup required. Have Weixin open on your phone while viewing the console on your computer.

## Generate the QR code

Open **Connect → Messaging Apps → Connect**, choose **Weixin (微信)** in **Provider**, and click **Connect**. Wait a moment for the **Bind Weixin** QR dialog to appear.

![Weixin selected in the connector dialog with Connect highlighted](images/weixin-fields.webp)

## Scan on your phone

In Weixin on your phone, tap **+ → Scan**, point your camera at the QR code (1) on your computer screen, and confirm on your phone. Keep the console dialog open (do not click **Cancel** (2)) until it closes automatically and adds the connection to **Messaging Apps**. If the QR code expires first, click **Connect** again for a fresh code (the sample QR code below is masked).

![Bind Weixin dialog with the masked QR code (1) and Cancel (2) highlighted](images/weixin-qr.webp)

## Assign and test

[Assign the saved Weixin connection to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), open the conversation in Weixin, and send a short hello to confirm it replies. If replies stop working later, check that the connector is still assigned and scan a fresh QR code if the session expired.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
