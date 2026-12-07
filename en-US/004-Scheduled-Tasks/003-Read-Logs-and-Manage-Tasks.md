# Read logs and manage tasks

Open **Sandbox → ⋮ → Scheduled Tasks → View & Manage**, select your assistant, and click any task name to inspect what it ran and why.

## Inspect run results and logs

The history drawer opens with the task's **Prompt** or **Script**, followed by recorded executions. Unread activity shows a badge dot on both the task row and the sandbox's ⋮ menu.

- **Run Result** displays the assistant's final output for that run.
- **Detailed run parameters** expands the execution context, and **Thinking process** events let you inspect **Tool usage**, **Metadata**, **AI Reasoning**, or **Raw JSON** when recorded.
- **Silent run** appears when a monitoring task runs on schedule, finds nothing new to report, and intentionally produces no notification.
- **Failed runs** record the timestamp and error. Ask your assistant in chat to adjust the task, then verify the next run.

![Completed Evening reminder run result with Detailed run parameters highlighted](images/run-result.webp)

![Expanded run details showing the silent and success fields](images/run-parameters.webp)

## Pause, watch, or clear tasks

Open a task row's ⋮ menu (or use the read indicator beside the row) to manage it:

![Task row menu with Pause task highlighted](images/task-actions.webp)

| Control | What it does |
|---|---|
| **Pause task** / **Resume task** | Stop or restart future scheduled runs. Turn on **Include Stopped Tasks** to see paused tasks. Completed one-time tasks cannot be resumed; ask your assistant for a new one instead. |
| **Watch task** / **Unwatch task** | Start or stop recording new run events in this panel. Unwatching does **not** stop the schedule from running, and earlier logs remain available. |
| **Mark as read** / **Mark as unread** | Click the circle beside a row to toggle its unread dot without opening the drawer, or click **Mark all as read** at the top to clear all unread badges for that assistant. |
| **Delete task** | Permanently remove the schedule after confirming the task name. |

![Task list with Mark as read and Mark all as read highlighted](images/task-unread.webp)

![Task row menu offering Watch task after unwatching](images/watch-task.webp)

Click **Refresh** whenever you modify tasks from chat so the list reflects the latest state.

Next chapter: [Customize Your Assistants](../005-Customize-Your-Assistants/001-Create-an-Assistant-and-Give-It-a-Role.md?context=tutorial&mode=preview).
