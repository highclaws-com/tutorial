# Monitor usage and set quotas

Use **Resource monitor** to see how busy the sandbox is. Open **Sandbox Usage** to check model spending and set a quota for the current period.

## Check live CPU, memory, and storage

Open **Sandbox → ⋮ → Resource monitor** and switch between **10 min**, **1 hour**, **24 hours**, and **3 days**. Hover over the graph to read exact timestamps, click **Refresh** (↻) for the latest sample, or click the sandbox ID beside the time ranges to copy it. Worktree disk usage also appears directly on each expanded **Worktree** row.

If CPU, memory, or storage pressure stays high, choose more **Compute units** under [Account → Change Plan](003-Change-or-Cancel-Your-Plan.md?context=tutorial&mode=preview), [back up the current sandbox](../012-Backup-and-Recovery/001-Back-Up-a-Sandbox.md?context=tutorial&mode=preview), and create a new sandbox with the larger allocation.

![Resource monitor dialog with time window tabs highlighted](images/resource-monitor.webp)

## Cap AI token spend for a single sandbox

Expand your sandbox and open **AI Assistant → ⋮ → Sandbox Usage**. Here you can inspect current-period token spend and set an optional dollar limit under **Custom sandbox quota**. Enter an amount and click **Set**, or clear the field and click **Set** to remove the cap. Once set, a gauge icon appears beside usage on the row for one-click access.

![Sandbox Usage dialog with Custom sandbox quota and Set highlighted](images/sandbox-model-cap.webp)

## Review account-wide quotas and add model credits

Open **Account** from the top-left console menu (**☰**) to check your overall **Free trial hours** (or billing period), **Compute units**, **Backup usage**, and **Plan model usage quota**.

![Model usage quota and Add Model Credits on the Account page](images/account-plan.webp)

**Inspect token breakdown by model**: Click **Details** on **Plan model usage quota** (once usage is recorded) to see **Input tokens**, **Output tokens**, **Cache read**, and **Cache write** per model. Hover over the book icon for **Max context** or over the price tag for per-million-token rates.
  ![Plan model usage quota and Details showing token breakdown by model](images/model-token-breakdown.webp)
**Top up model quota**: Click **Add Model Credits**, pick an amount, review the quote, and click **Checkout**. Added credits apply to the current billing period. Click **Refresh** on **Account** after checkout to see your updated balance.

![Checkout below the model credit quote](images/model-credits.webp)
