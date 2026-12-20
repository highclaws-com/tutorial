# Connect Buzz

Download Buzz from its official site at [buzz.xyz](https://buzz.xyz/) if you do not have it yet. Buzz is open source and offers client apps for most platforms.

Ask a community administrator for a fresh Buzz invite for your assistant and access to a channel where you can test together. Saving the invite joins the community. Assigning the connector starts the assistant’s side of the conversation.

## Join with a dedicated identity

1. Open **Connect → Messaging Apps → Connect → Buzz**. Paste the full HTTPS invitation into **Invite URL**. It should include `/invite/` followed by the invitation code.
2. Expand **Advanced options**. Leave **Nostr Private Key** blank to create a new identity for the assistant. Only use an existing `nsec1…` key if it belongs to a dedicated bot.
3. For private access, clear **Let anyone use this bot**. Paste your own public key (`npub…` or hexadecimal) into **Allowed Users**. Ask the community administrator for your public key if you cannot find it. Keep private keys out of this field.
4. Leave **Watched Channels** empty to listen in all channels the bot has joined. To limit it, ask for channel IDs (UUIDs) and separate them with commas. **Home Channel** sets the destination for scheduled posts and defaults to the first explicitly listed channel.

![Buzz Invite URL with a sample community invitation and Advanced options below](images/buzz-community-invite.webp)

Review the Block Buzz terms linked in the form. Click **Connect**, then [assign the saved connector to your assistant](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).

## Check for a reply

In a channel the bot has joined, type `@`, select the bot and ask “Can you see this channel?” An allowed sender can also send a direct message without a mention. If saving fails, check the invite with the administrator. If saving worked but the bot is silent, check **Linked Sandboxes**, the sender’s public key and the watched channel IDs.

Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
