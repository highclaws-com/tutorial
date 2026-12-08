# Schedule recurring work

Once you have tried a [one-time task](001-Run-a-Task-Once.md?context=tutorial&mode=preview), you can set up tasks that repeat on a daily or weekly schedule.

## Set your sandbox timezone first

Open **Sandbox → ⋮ → Scheduled Tasks → Set Timezone**, pick your city or region in **Select your timezone** (1), and click **Confirm** (2). Both scheduled tasks and the shared browser use this clock.

![Set Timezone dialog with the timezone selector (1) and Confirm (2) highlighted](images/timezone.webp)

## Create a repeating schedule

Tell your assistant the task name, how often to run it, and everything it needs to know (such as which folder to read or save to):

> Every Saturday at 9:00 a.m., run a task called Weekend ideas that suggests three weekend activities or recipes. Keep the result in Scheduled Tasks.

Wait until the assistant replies confirming that the task is scheduled, then open **Sandbox → ⋮ → Scheduled Tasks → View & Manage** to verify it. Recurring tasks show the next run time and repeat schedule (1) (such as **At 09:00, only on Saturday**) and stay in the **Scheduled** state (2) between runs.

![Recurring task row showing the next run time and schedule (1) and Scheduled state (2) highlighted](images/recurring-schedule.webp)

## Deliver results automatically with a messaging app

Scheduled tasks cannot push results back to you in the web browser. If you keep results in **View & Manage**, they stay saved there until you open the panel and check them yourself.

To have a scheduled task deliver results back to you automatically, you must first connect and assign at least one [messaging app](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) with a configured destination. Once connected, you can ask the assistant to send results straight to chat:

> Update the Weekend ideas task so each Saturday run sends its result to my Telegram chat.

You can also ask from inside a messaging conversation to send future scheduled results back to that same chat.

If you want to choose freely which channel receives scheduled updates, avoid restricting channels during setup:

- In your messaging app's bot settings, make sure the bot is invited to the channels you plan to use and has permission to view channels and send messages there (for example, **View Channels** and **Send Messages** in Discord).
- Under **Advanced options** in the connector form, leave **Allowed Channels** (Discord) or **Watched Channels** (Buzz) blank so the assistant can respond in any channel it joins. Setting **Home Channel** only picks a default destination and does not lock you to a single channel.
