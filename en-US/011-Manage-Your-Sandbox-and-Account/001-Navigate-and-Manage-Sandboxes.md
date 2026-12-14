# Navigate and manage sandboxes

Open the console menu (**☰**) in the top-left corner anytime to switch between **Sandbox** (your cloud workspaces), **Connect** (saved AI models, messaging apps, and password vaults), and **Account** (plans, usage, and sign-in settings). The top-right bar switches light/dark themes and interface language.

## Create a new sandbox

1. On **Sandbox**, click **Create** to open **Create Sandbox**.
2. Enter a unique **Name**, pick **Compute units** (which scale CPU, memory, and worktree storage together), optionally pick an **Initial AI Model**, and check **Timezone**.
3. Click **Create** and wait for **Status** to change to **Ready**.

![Create button below the sandbox settings](images/create-sandbox.webp)

## Explore and organize your sandbox list

| Control | What it does |
|---|---|
| **Expand row** (chevron or **Sandbox** label) | Reveals the sandbox's **Browser**, **AI Assistant**, **Worktree**, and **Database** rows. Click any row's icon to open that tool directly. |
| **Inline rename** | Click a dotted sandbox or worktree name, type a new name, and press Enter (or click outside) to save. |
| **Sort and timestamps** | Click **Instance** or **Created** to sort (click again to reverse), or click the clock/calendar icon beside **Created** to toggle relative vs. exact dates. |
| **All Records** / **Refresh** | Reload the list with **Refresh**, or switch on **All Records** to view deleted sandboxes and retained backups. |

## Restart a sandbox or its browser

Open **Sandbox → ⋮ → Restart Sandbox**.

![Sandbox menu with Restart Sandbox highlighted](images/restart-menu.webp)

- If an assistant or the Home Page is stuck, leave **Force restart** unchecked. Only the assistants and Home Page restart; the browser and databases keep running.
- If the whole sandbox is frozen, check **Force restart**. This restarts the entire sandbox, including the browser and databases, takes about 3 to 5 minutes, and may lose unsaved work.

Click **Confirm** and wait for the status to change from **Restarting** to **Ready**.

![Restart Sandbox dialog with Force restart checked, its warning, and Confirm highlighted](images/restart-confirm.webp)

If only the shared browser needs a reset (or you want to free sandbox memory), use **Sandbox → ⋮ → Close Browser** or **Start Browser** without restarting the whole sandbox. When retiring a sandbox, use **Back Up and Delete** to snapshot what you want to keep first.
