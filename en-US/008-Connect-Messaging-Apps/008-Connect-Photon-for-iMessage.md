# Connect Photon for iMessage

You need an iMessage-enabled phone number and a Photon Spectrum project. Photon supplies the iMessage line your assistant answers.

## Find the two numbers and project credentials

1. Open [Photon](https://app.photon.codes/). Create or select a project with **Spectrum** enabled.
2. Register your own iMessage number as a Spectrum user. Record the line Photon assigns to that user. Your phone sends the message and the assigned line receives it.
3. Find the **Spectrum project ID** (typically `sp-…`) and its **project secret**. The dashboard project ID is a separate value. If you only see the dashboard ID, ask the project owner for the Spectrum credentials and your assigned line.

## Connect and test

Open **Connect → Messaging Apps → Connect → Photon (iMessage)**. Enter the Spectrum ID in **Project ID** and its secret in **Project Secret**.

Under **Advanced options**, clear **Let anyone use this bot**. In **Allowed Users**, enter your own registered number with `+` and country code, such as `+12025550123`. Omit spaces, parentheses and dashes. Leave **Home Channel** blank for a first test.

![Photon Project ID and Project Secret with the sender’s international number in Allowed Users](images/photon-spectrum-and-sender-number.webp)

Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview). In Messages, start a new iMessage to the assigned line and send “Can you reply here?” If there is no reply, check that iMessage is sending from the registered phone number instead of an email address and that the number matches **Allowed Users**.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
