# Connect a model with an API key

If you already have an API key from a model provider, save it in **Connect → AI Models** and assign it to any assistant. Models included with your plan work out of the box with no API key required—just pick one marked with a gift icon in **Sandbox → ⋮ → Configure AI Assistants**.

## Choose how to connect a model

- Connect a model with an API key (below)
- [Connect a model with OAuth](002-Connect-a-Model-with-OAuth.md?context=tutorial&mode=preview)
- [Connect an OpenAI-compatible endpoint](003-Connect-an-OpenAI-Compatible-Endpoint.md?context=tutorial&mode=preview)
- Or skip ahead to [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview)

## Enter your provider key and model ID

1. Open **Connect → AI Models → Connect** and choose your provider.

![Provider menu with OpenRouter outlined at the top](images/provider-picker-openrouter.webp)

2. Paste your provider key into **API Token** first, then open **Default Model ID** to pick from the models available to your key (or type the exact model ID manually).

| Provider | Where to get the key and model ID |
|---|---|
| **OpenRouter** | Create a key in [OpenRouter Keys](https://openrouter.ai/settings/keys) and copy the `organization/model` slug (such as `openai/gpt-4o-mini`) from the [model catalog](https://openrouter.ai/models). |
| **OpenCode Go** | Sign in to [OpenCode Console](https://opencode.ai/console/go), open your Go workspace, copy an API key, and pick an ID from the Go **Models** table. ([Docs](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Sign in to [OpenCode Zen](https://opencode.ai/zen), open your Zen workspace, copy its API key, and use the **Model ID** column in the Zen catalog. ([Docs](https://opencode.ai/docs/zen/)) |
| **Command Code** | With a plan that includes Provider API access, create a key in [Studio](https://commandcode.ai/studio/) and pick a Chat Completions model ID. ([Docs](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Create a key in [Nous Portal](https://portal.nousresearch.com/) and copy the full `organization/model` ID. |
| **Mimo (Token Plan)** | Activate the token plan in [Xiaomi MiMo](https://platform.xiaomimimo.com/), copy its API key, and choose a covered model ID. |
| **HighClaws** | Use a HighClaws model API key and model ID if one was issued to you (plan-included models need no API key and appear directly in **Configure AI Assistants** with a gift icon). |

## Test and save the connection

Click **Test Connection** to verify both the key and the model ID before saving.

![OpenRouter form with a sample API Token, Default Model ID and Test Connection outlined](images/openrouter-test-connection.webp)

If the test fails, the dialog displays the provider's exact error message:

**`HTTP 401` (unauthorized)**: The API key is mistyped, incomplete, or revoked.

**Model not found / permission error**: Double-check the model's exact prefix and casing, and confirm your key has access to that model.

![OpenRouter form with the HTTP 401 invalid API key message outlined](images/openrouter-invalid-key-error.webp)

Once the test succeeds, the button changes to **Connect**. Click **Connect** to save the connection.

## Assign a saved connection to an assistant

1. In **Sandbox**, open **Sandbox → ⋮ → Configure AI Assistants** (or click the **AI Assistant** row directly when expanded).

![Sandbox menu with Configure AI Assistants outlined](images/sandbox-configure-ai-assistants.webp)

2. Open the model dropdown below the assistant's name and pick your saved connection (use the search box to filter). The box badge shows how many sandboxes currently use each connection, and a gift icon marks plan-included models.

![Model picker with Travel-model and its sandbox usage count outlined](images/assistant-model-picker-travel.webp)

3. In the model ID field below it, keep the connection's default model ID or enter another ID that connection supports, then click **Confirm**. (If you see **No AI models connected yet**, click **Go to Model settings** to open **Connect → AI Models**, add one, and return here.)

![Configure AI Assistants dialog with Travel-model selected and Confirm outlined](images/assistant-model-confirm-selection.webp)

4. A short `AI assistants configured successfully` message confirms the change. Expand the sandbox: the chosen model's icon now appears on the **AI Assistant** row (hover over it to check which assistant uses which model). Open your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) and send a quick message to confirm it replies.

![AI Assistant row with the OpenRouter icon outlined](images/assistant-openrouter-icon.webp)

## Manage saved model connections

Open **Connect → AI Models** (via the top-left console menu) to manage your saved model connections:

**Rename**: Click a connection's name, edit it, and press Enter.

**Delete**: You can delete a connection even while it is in use, and any sandboxes listed under **Linked Sandboxes** can still keep using it. If you want them to stop using it, note the affected sandboxes under **Linked Sandboxes** before deleting. Then open the connection's ⋮ menu and choose **Delete**; afterward, open **Sandbox → ⋮ → Configure AI Assistants** for each affected sandbox, clear the model (×), and click **Confirm**.

**Check usage**: Open **Account** to view plan model quota and token usage.

![AI Models list with Travel outlined under Linked Sandboxes for Travel-model](images/model-linked-sandbox-travel.webp)

## Disconnect all models in a sandbox

If a model starts behaving unexpectedly, you can use this to disconnect every assistant in the sandbox from its model at once.

Expand the sandbox and choose **AI Assistant → ⋮ → Disconnect All**.

![AI Assistant menu with Disconnect All outlined](images/assistant-disconnect-all-menu.webp)

Click **Confirm** to remove model assignments from every assistant in this sandbox, or **Cancel** to keep them.

![Disconnect All dialog with Confirm outlined beside Cancel](images/disconnect-all-confirmation.webp)

Done connecting a model? Continue to [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview).
