# Connect Photon for iMessage

Connect a Photon Spectrum project so you can text your assistant over iMessage from an approved phone number.

## Enter your Photon project details

In the [Photon dashboard](https://app.photon.codes/), open your project, enable **Spectrum**, register your sender phone number, and note the assigned iMessage address or number. Then open **Connect → Messaging Apps → Connect** and choose **Photon (iMessage)** (expand **Advanced options** for sender allowlists or outbound settings):

| Field | What to enter |
|---|---|
| **Project ID** | Your Photon Spectrum project ID. |
| **Project Secret** | Secret for that same Spectrum project. |
| **Let anyone use this bot** / **Allowed Users** | Uncheck to restrict senders using comma-separated international phone numbers (such as `+12025550123`). |
| **Home Channel** / **Home Channel Name** | Optional recipient number or Photon group ID (and display label) for outbound messages. |

![Photon connector form filled with sample values and Connect highlighted](images/photon-filled.webp)

## Assign and test

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), then send an iMessage from your allowed phone to the project's iMessage line. If it does not reply, double-check the `+countrycode` formatting in **Allowed Users** and confirm the Spectrum project is active.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
