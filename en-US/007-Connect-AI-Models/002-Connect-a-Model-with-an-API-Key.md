# Connect a model with an API key

If you already have an API key from a model provider, you can connect it directly and assign it to any assistant.

## Enter your provider key and model ID

1. Open **Connect → AI Models → Connect** and choose your provider.

![OpenRouter highlighted in the model provider list](images/model-provider-list.webp)

2. Paste your provider key into **API Token** first, then open **Default Model ID** to pick from the models available to your key (or type the exact model ID manually).

| Provider | Where to get the key and model ID |
|---|---|
| **OpenRouter** | Create a key in [OpenRouter Keys](https://openrouter.ai/settings/keys) and copy the `organization/model` slug (such as `openai/gpt-4o-mini`) from the [model catalog](https://openrouter.ai/models). |
| **OpenCode Go** | Sign in to [OpenCode Console](https://opencode.ai/console/go), open your Go workspace, copy an API key, and pick an ID from the Go **Models** table. ([Docs](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Sign in to [OpenCode Zen](https://opencode.ai/zen), open your Zen workspace, copy its API key, and use the **Model ID** column in the Zen catalog. ([Docs](https://opencode.ai/docs/zen/)) |
| **Command Code** | With a plan that includes Provider API access, create a key in [Studio](https://commandcode.ai/studio/) and pick a Chat Completions model ID. ([Docs](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Create a key in [Nous Portal](https://portal.nousresearch.com/) and copy the full `organization/model` ID. |
| **Mimo (Token Plan)** | Activate the token plan in [Xiaomi MiMo](https://platform.xiaomimimo.com/), copy its API key, and choose a covered model ID. |
| **HighClaws** | Use a HighClaws model API key and model ID if one was issued to you. For plan-included models, see [Use an included model](001-Use-an-Included-Model.md?context=tutorial&mode=preview). |

## Test and save the connection

Click **Test Connection** to verify both the key and the model ID before saving.

![OpenRouter form filled with sample values and Test Connection highlighted](images/api-token-filled.webp)

If the test fails, the dialog displays the provider's exact error message:

- **`HTTP 401` (unauthorized)**: The API key is mistyped, incomplete, or revoked.
- **Model not found / permission error**: Double-check the model's exact prefix and casing, and confirm your key has access to that model.

![Connection test error message highlighted in the dialog](images/api-token-test-failed.webp)

Once the test succeeds, the button changes to **Connect**. Click **Connect** to save the connection, then [assign it to an assistant](001-Use-an-Included-Model.md?context=tutorial&mode=preview) and send a quick message on your Home Page to confirm it replies.

Done connecting a model? Continue to [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).
