# Connect an OpenAI-compatible endpoint

If your team or provider hosts an OpenAI-compatible chat completions API, you can connect it directly.

## Enter your endpoint details

Open **Connect → AI Models → Connect** and select **OpenAI-compatible**:

| Field | What to enter |
|---|---|
| **Base URL** | Public HTTPS endpoint address. Include `/v1` when required by your provider (for example `https://models.example.com/v1`). |
| **API Token** | Bearer key issued for that endpoint. |
| **Default Model ID** | Exact model identifier expected in API requests (for example `research-model`). |

If your provider supports it, you can switch to the **Responses API** under **Advanced options → API protocol**.

![OpenAI-compatible endpoint with a sample Base URL and Test Connection outlined](images/compatible-endpoint-test-connection.webp)

## Test and assign the endpoint

Your endpoint must be reachable from the internet over HTTPS (private LAN addresses are rejected during testing) and should support tool calling and sufficient context length for assistant tasks.

Click **Test Connection**, then click **Connect** once the check succeeds. [Assign the saved connection to an assistant](001-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview) and send a test message on your Home Page to confirm it replies.

Next chapter: [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).
