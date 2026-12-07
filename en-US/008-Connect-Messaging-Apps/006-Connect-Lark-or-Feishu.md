# Connect Lark or Feishu

Connect an internal Lark or Feishu bot over a persistent WebSocket connection, with no public webhook server required.

## Create and publish the Lark or Feishu app

1. Open the developer console for your workspace: [Lark](https://open.larksuite.com/app) (international) or [Feishu](https://open.feishu.cn/app) (mainland China).
2. Create an internal enterprise app and add the **Bot** capability.
3. In **Permission Management**, enable `im:message` and `im:message:send_as_bot` (plus `im:resource` for file attachments and `im:chat` / `im:chat:readonly` for group metadata).

> **Tip:** Lark and Feishu require an active client connection before letting you save **Persistent connection** event subscriptions. If the portal blocks saving in the next step, complete **Save and assign the connector** below first so your bot connects, then return here to save and publish.

4. In **Events & Callbacks**, select **Persistent connection** and subscribe to `im.message.receive_v1` (add `card.action.trigger` under **Callback Configuration** if you want interactive approval cards).
5. Publish an app version and confirm testers are inside its availability scope.

## Save and assign the connector

Open **Connect → Messaging Apps → Connect** and choose **飞书/Lark** (expand **Advanced options** for sender allowlists or a default chat):

| Field | What to enter |
|---|---|
| **Domain** | Select **Lark** (international) or **飞书** (Feishu). |
| **App ID** / **App Secret** | Copy both from **Credentials & Basic Info** (`App ID` starts with `cli_`). |
| **Let anyone use this bot** / **Allowed Users** | Uncheck to restrict access using comma-separated `ou_...` user open IDs. |
| **Home Channel** | Optional `oc_...` chat ID for outbound scheduled messages. |

![Lark connector form filled with sample values and Connect highlighted](images/lark-filled.webp)

[Save and assign the connector](001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview), then message the bot directly or `@mention` it in an allowed group. Whenever you change permissions or event subscriptions later, remember to publish a new app version in Lark/Feishu.

Done connecting a messaging app? Continue to [Connect Password Vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview).
