# Connect a model with OAuth

Some model subscriptions let you sign in with your existing provider account instead of creating an API key. Open **Connect → AI Models → Connect** and choose your provider.

## OpenAI Codex

1. Select **OpenAI Codex (OAuth)**, click **Open the sign-in page** (1), and approve access in your OpenAI account.
2. After you approve, your browser redirects to `http://localhost:1455/auth/callback?code=...` and shows a **"This site can't be reached"** page. **That error page is normal and expected.** Do not close the tab: copy the entire URL from your browser's address bar, paste it into **Callback URL** (2) in the console, and click **Continue** (3).

![Codex OAuth form with Open the sign-in page (1), Callback URL (2), and Continue (3) highlighted](images/codex-callback.webp)

3. Once accepted, open **Default Model ID** and choose one of the returned `openai/...` models.

## xAI Grok

1. Select **xAI Grok (OAuth)**, click **Open the sign-in page** (1), and note the one-time device code shown below it (2) (such as `YN6C-2QS3`).
2. Sign in to your xAI account and approve that code, then return to the console and click **Continue** (3).

![xAI Grok OAuth form with Open the sign-in page (1), one-time code instructions (2), and Continue (3) highlighted](images/grok-device-code.webp)

If you see the pending-approval notice (1), finish confirming in the xAI tab and click **Continue** again.

![Pending sign-in approval notice (1) highlighted](images/grok-pending.webp)

3. Choose a `grok-...` identifier from **Default Model ID**.

## Test and assign the model

Click **Test Connection**, then click **Connect** once it passes. Finally, [assign the saved model to your assistant](001-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview) and send a test message on your Home Page. If you ever revoke access in your provider account later, create a fresh OAuth connection and reassign it.

Done connecting a model? Continue to [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).
