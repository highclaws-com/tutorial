# Create an assistant and give it a role

You can run multiple assistants inside the same sandbox (for example, a general helper plus a travel planner or researcher), each with its own name, model, persona, memory, and connected accounts.

## Add a specialist assistant

1. Open **Sandbox → ⋮ → Configure AI Assistants** and click the **+** card (**Add AI Assistant**).
2. Enter a name using letters, digits, hyphens, or underscores (such as `Travel_Buddy`), pick a model connection (and override its model ID if needed), and click **Confirm**.

![Assistant cards with models selected and Confirm highlighted](images/configure-travel-buddy-and-confirm.webp)

Use the left and right carousel arrows when you have several assistants, or click the remove icon on a custom assistant's card to delete it.

## Set a persona prompt (optional)

A persona prompt is optional. It defines an assistant's role, tone, and default habits across every conversation:

1. Expand your sandbox, open **AI Assistant → ⋮ → Persona Prompt**, and pick your assistant.

![AI Assistant row menu with Persona Prompt highlighted](images/assistant-menu-persona-prompt.webp)

2. Write your instructions in the prompt box (up to 800 words):

> You help me plan trips and everyday outings. Suggest simple, practical options with estimated travel times, and mention anything I should book ahead.

3. Keep **Save as preset** checked to save this prompt, so next time you can pick it from **Persona Presets** and apply it to other assistants. Then click **Confirm**.

![Persona Prompt editor for Travel_Buddy with the instructions box and Confirm highlighted](images/persona-prompt-for-travel-buddy.webp)

## Try your new assistant

Open your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), click the assistant avatar at the bottom-left of the message box (**Talking to**), pick `Travel_Buddy`, and send a quick test message. You can also link a [messaging app](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) or [password vault](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) to the assistant whose role fits it, such as a travel chat for `Travel_Buddy`. Each assistant keeps its own memory and conversations.
