# Connect Buzz

Connect your assistant to a Buzz community with a single invite link. HighClaws creates a dedicated Nostr identity and joins the community automatically when you save the connector.

## Paste a Buzz invite link and optional settings

Generate an invite link in your Buzz community, then open **Connect → Messaging Apps → Connect** and choose **Buzz** (expand **Advanced options** for custom keys, allowlists, or channel filters):

| Field | What to enter |
|---|---|
| **Invite URL** | Community invite link (looks like `https://example.communities.buzz.xyz/invite/...`). |
| **Nostr Private Key** *(optional)* | Leave blank to generate a fresh Nostr identity automatically, or paste an existing `nsec1...` key dedicated to this assistant. |
| **Let anyone use this bot** / **Allowed Users** | Uncheck to restrict senders using comma-separated `npub...` or hex public keys. |
| **Watched Channels** *(optional)* | Comma-separated channel UUIDs (leave blank to watch every joined channel). |
| **Home Channel** *(optional)* | Default channel UUID for outbound posts (defaults to the first watched channel when blank). |

![Buzz connector form filled with a sample Invite URL and Connect highlighted](images/buzz-filled.webp)

## Assign and test

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), then `@mention` the assistant inside a watched channel from an allowed account. If there is no reply, confirm the invite link has not expired and check any **Allowed Users** or **Watched Channels** filters.

Next chapter: [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
