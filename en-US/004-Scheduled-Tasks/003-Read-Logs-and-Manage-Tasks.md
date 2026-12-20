# Read logs and manage tasks

Open **Sandbox → ⋮ → Scheduled Tasks → View & Manage**, select your assistant, and click any task name to inspect what it ran and why.

## Inspect run results and logs

The history drawer opens with the task's **Prompt** or **Script**, followed by past runs. Unread activity shows a badge dot on both the task row and the sandbox's ⋮ menu.

**Run Result** shows the assistant's reply from that run.

**Detailed run parameters** expands technical run details, and **Thinking process** lets you inspect **Tool usage**, **Metadata**, **AI Reasoning**, or the complete run record when available.

**Silent run** appears when a check runs on schedule, finds nothing new to report, and skips sending a notification.

**Failed runs** record when the run happened and what went wrong. Ask your assistant in chat to adjust the task, then check the next run.

![Completed Evening reminder run result with Detailed run parameters highlighted](images/evening-reminder-run-result.webp)

![Expanded run details with the silent and success fields highlighted](images/run-details-silent-and-success.webp)

## Pause, watch, or clear tasks

Open a task row's ⋮ menu (or use the read indicator beside the row) to manage it:

![Task row menu with Pause task highlighted](images/task-menu-pause-task.webp)

| Control | What it does |
|---|---|
| **Pause task** / **Resume task** | Stop or restart future scheduled runs. Turn on **Include Stopped Tasks** to see paused tasks. Completed one-time tasks cannot be resumed; ask your assistant for a new one instead. |
| **Watch task** / **Unwatch task** | Start or stop recording new run updates in this panel. Unwatching does **not** stop the schedule from running, and earlier logs stay available. |
| **Mark as read** / **Mark as unread** | Click the circle beside a row to toggle its unread dot without opening the drawer, or click **Mark all as read** at the top to clear all unread badges for that assistant. |
| **Delete task** | Permanently remove the schedule after confirming the task name. |

![Task list with the read circle beside a row and Mark all as read highlighted](images/task-read-circle-and-mark-all.webp)

![Task row menu with Watch task highlighted on an unwatched task](images/task-menu-watch-task.webp)

Click **Refresh** whenever you modify tasks from chat so the list reflects the latest state.

Next chapter: [Customize Your Assistants](../005-Customize-Your-Assistants/001-Create-an-Assistant-and-Give-It-a-Role.md?context=tutorial&mode=preview).
