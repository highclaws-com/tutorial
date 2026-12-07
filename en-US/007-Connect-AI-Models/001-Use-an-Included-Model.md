# Use an included model

Every assistant needs an AI model before it can reply. Models included with your plan work out of the box with no API key required, or you can connect your own model provider.

## Choose how to connect a model

- Use an included model (below)
- [Connect a model with an API key](002-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview)
- [Connect a model with OAuth](003-Connect-a-Model-with-OAuth.md?context=tutorial&mode=preview)
- [Connect an OpenAI-compatible endpoint](004-Connect-an-OpenAI-Compatible-Endpoint.md?context=tutorial&mode=preview)
- Or skip ahead to [Connect Messaging Apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview)

## Assign a model to an assistant

1. In **Sandbox**, open **Sandbox → ⋮ → Configure AI Assistants** (or click the **AI Assistant** row directly when expanded).

![Configure AI Assistants highlighted in the sandbox menu](images/configure-menu.webp)

2. Open the model dropdown beside the assistant's name and pick a model (use the search box to filter). A gift icon marks models included with your plan, and the box badge shows how many sandboxes currently use each connection.

![Model picker showing saved connections](images/model-options.webp)

3. If you select one of your own saved connections, a third field lets you keep its default model ID or enter another ID that connection supports. Click **Confirm**. (If you see **No AI models connected yet**, click **Go to Model settings** to open **Connect → AI Models**, add one, and return here.)

![Configure AI Assistants dialog with Confirm highlighted](images/model-confirm.webp)

4. A short **AI assistants configured successfully** message confirms the change. Expand the sandbox: the chosen model's icon now appears on the **AI Assistant** row. Hover over it to check which assistant uses which model.

![Model icon on the AI Assistant row after configuring](images/model-applied.webp)

## Verify a reply

Open your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) and send a quick question to confirm the assistant replies:

> Give me a one-sentence fun fact about octopuses.

Each assistant has its own model assignment, so when comparing models you can ask the same question before and after switching.

## Manage saved model connections

Open **Connect → AI Models** (via the top-left console menu) to view your saved model connections:

- **Rename**: Click a connection's name, edit it, and press Enter.
- **Delete**: Check **Linked Sandboxes** first, move any active assistants onto another model, then open the connection's ⋮ menu and choose **Delete**.
- **Check usage**: Open **Account** to view plan model quota and token usage.
- **Disconnect all in a sandbox**: **AI Assistant → ⋮ → Disconnect All** removes model assignments from every assistant in that sandbox. If you added or edited assistants in another tab, click **Refresh** on **Sandbox** before saving **Configure AI Assistants** so an older list does not overwrite your changes.

![Linked Sandboxes shows where the model connection is in use](images/saved-models.webp)
