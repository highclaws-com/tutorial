# Restart and check your sandbox

Use these controls when your sandbox or browser stops responding. A common cause is running out of memory; the next section shows how to check CPU, memory, and storage.

## Restart a sandbox or its browser

Open **Sandbox → ⋮ → Restart Sandbox**.

![Sandbox menu with Restart Sandbox highlighted](images/restart-menu.webp)

- If an assistant or the Home Page is stuck, leave **Force restart** unchecked. Only the assistants and Home Page restart; the browser and databases keep running.
- If the whole sandbox is frozen, check **Force restart**. This restarts the entire sandbox, including the browser and databases, takes about 3 to 5 minutes, and may lose unsaved work.

Click **Confirm** and wait for the status to return to **Ready**.

![Restart Sandbox dialog with Force restart checked, its warning, and Confirm highlighted](images/restart-confirm.webp)

If only the shared browser needs a reset (or you want to free sandbox memory), use **Sandbox → ⋮ → Close Browser** or **Start Browser** without restarting the whole sandbox. When retiring a sandbox, use **Back Up and Delete** to snapshot what you want to keep first.

## Check live CPU, memory, and storage

Open **Sandbox → ⋮ → Resource monitor** and switch between **10 min**, **1 hour**, **24 hours**, and **3 days**. Hover over the graph to read exact timestamps, click **Refresh** (↻) for the latest sample, or click the sandbox ID beside the time ranges to copy it. Worktree disk usage also appears directly on each expanded **Worktree** row.

If CPU, memory, or storage pressure stays high, choose more **Compute units** under [Account → Change Plan](003-Change-or-Cancel-Your-Plan.md?context=tutorial&mode=preview), [back up the current sandbox](../012-Backup-Recovery-and-Upkeep/001-Back-Up-a-Sandbox.md?context=tutorial&mode=preview), and create a new sandbox with the larger allocation.

![Resource monitor dialog with time window tabs highlighted](images/resource-monitor.webp)
