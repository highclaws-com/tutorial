# Create an assistant and give it a role

You can run multiple assistants inside the same sandbox (for example, a general helper plus a travel planner or researcher), each with its own name, model, persona, memory, and connected accounts.

## Add a specialist assistant

1. Open **Sandbox → ⋮ → Configure AI Assistants** and click the **+** card (**Add AI Assistant**).
2. Enter a name using letters, digits, hyphens, or underscores (such as `Travel_Buddy`), pick a model connection (and override its model ID if needed), and click **Confirm** (2).

![Assistant cards with a model selected and Confirm (2) highlighted](images/add-assistant.webp)

Use the left and right carousel arrows when you have several assistants, or click the remove icon on a custom assistant's card to delete it.

## Set a persona prompt

A persona prompt defines an assistant's role, tone, and default habits across every conversation:

1. Expand your sandbox, open **AI Assistant → ⋮ → Persona Prompt**, and pick your assistant.

![AI Assistant row menu with Persona Prompt highlighted](images/persona-menu.webp)

2. Pick a starter from the searchable preset picker or write your own instructions in the prompt box (1) under **Current edit** (up to 800 words):

> You help me plan trips and everyday outings. Suggest simple, practical options with estimated travel times, and mention anything I should book ahead.

3. Check **Save as preset** if you want to reuse this persona later, then click **Confirm** (2).

![Persona Prompt editor with the instructions box (1) and Confirm (2) highlighted](images/persona-editor.webp)

## Scope permissions per assistant

Open your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), click the assistant avatar at the bottom-left of the message box (**Talking to**), pick `Travel_Buddy`, and send a quick test message. You can also assign [messaging apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) and [password vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) per assistant so each credential is granted only to the assistant that needs it.
