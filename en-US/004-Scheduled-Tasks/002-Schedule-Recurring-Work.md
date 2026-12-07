# Schedule recurring work

Once you have tried a [one-time task](001-Run-a-Task-Once.md?context=tutorial&mode=preview), you can set up tasks that repeat on a daily or weekly schedule.

## Set your sandbox timezone first

Open **Sandbox → ⋮ → Scheduled Tasks → Set Timezone**, pick your city or region, and click **Confirm**. Both scheduled tasks and the shared browser use this clock.

![Set Timezone dialog with timezone selector and Confirm highlighted](images/timezone.webp)

## Create a repeating schedule

Give the assistant a clear task name, schedule, and self-contained instructions (including any worktree folder paths it should read or update):

> Every Saturday at 9:00 a.m., run a task called Weekend ideas that suggests three weekend activities or recipes. Keep the result in Scheduled Tasks.

Open **Sandbox → ⋮ → Scheduled Tasks → View & Manage** to verify the schedule. Recurring tasks stay in the **Scheduled** state between runs and display both the next run time and the rule underneath (such as **At 09:00, only on Saturday**).

![Recurring task row showing next run time and Scheduled state highlighted](images/recurring-schedule.webp)

## Deliver results to a messaging app (optional)

Keep **local delivery** while testing so you can inspect runs quietly in **View & Manage**. Once an assistant is connected to a [messaging app](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) with a configured destination, you can ask it to deliver results straight to chat:

> Update the Weekend ideas task so each Saturday run sends its result to my Telegram chat.

You can also ask from inside a messaging conversation to send future scheduled results back to that same chat.
