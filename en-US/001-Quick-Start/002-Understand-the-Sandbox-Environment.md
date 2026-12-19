# Understand the sandbox environment

Your sandbox is your assistant's private cloud computer. To view it in the console, open the top-left console menu (**☰**), select **Sandbox**, and make sure your sandbox shows **Ready**.

Expand your sandbox row to see the shared workspace inside it:

- **Browser** (1): a live web browser you and your assistant can watch and control together in real time.
- **Worktrees** (2): persistent shared project folders (stored under `/worktrees`) where you and your assistant keep notes, documents, and code.

![Expanded sandbox row with Browser (1) and the Worktree entries (2) highlighted](images/sandbox-browser-and-worktrees.webp)

## Ask your assistant to inspect the sandbox

Click **Send to AI** in the top-right corner of this viewer to ask your assistant to check its workspace and report back with:

- Available disk space in `/worktrees` and available memory (RAM).
- A live test of the shared browser by opening `https://example.com/` and sending you the direct link to that tab.
- A short list of the tools it can use in this sandbox.
- Confirmation that it can create scheduled tasks.

While your assistant runs these checks, the chat drawer shows each tool call alongside the reply. Expand any tool card to inspect what ran, and click the browser tab link in the reply to see the shared browser in action.

## For the assistant

When the user sends this lesson, check your sandbox environment and reply with a concise summary covering:

- Available disk space in `/worktrees` and available memory (RAM), noting whether capacity looks healthy.
- A live test of the shared browser: open `https://example.com/` (Example Domain) and share the direct link to that browser tab.
- A brief list of the tools you can use in this sandbox.
- Confirmation of whether you can set up scheduled tasks.
