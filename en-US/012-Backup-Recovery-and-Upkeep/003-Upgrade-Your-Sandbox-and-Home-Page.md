# Upgrade your sandbox and Home Page

A sandbox stays on the version it was created with, and restarting does not upgrade it. To get the latest version, move to a new sandbox. If a new feature is still missing there, your assistants can help you add it.

## Check which updates you are missing

A blue ⓘ icon appears in your sandbox's row on the **Sandbox** page only when we have important updates that may affect your existing usage. Click it to open **Upgrade Info**. If none of the listed updates matter to you, you can keep using your current sandbox.

![Sandbox row with the blue Upgrade Info icon highlighted](images/upgrade-info-icon.webp)

![Upgrade Info dialog listing recent updates](images/upgrade-info-dialog.webp)

## Move to a new sandbox

1. [Back up and delete](001-Back-Up-a-Sandbox.md?context=tutorial&mode=preview) your current sandbox with **Keep backup** checked.
2. [Create a new sandbox from that backup](002-Restore-Files-and-Assistants.md?context=tutorial&mode=preview), then reconnect your AI models and messaging apps.

## Ask your assistants what is worth updating

You do not need to do this every time you create a new sandbox. Do it only when a feature you expect seems to be missing, or when **Upgrade Info** listed an update that affects how you use your sandbox.

After the move, your assistants work as they did before, but some new tools and features stay off until you ask for them. This is on purpose. Each assistant keeps its settings in a file named `config.yaml`, which also holds the changes that you and your assistant made, such as a plugin you turned on. Replacing it with a newer file would erase those changes, so we never do that. Instead, we place the latest default settings beside it as `config.bundled.yaml`, and you decide when to add something new.

1. Open your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) and ask one of your assistants for advice:

> Compare your Hermes `config.yaml` with `config.bundled.yaml` in the same folder. Briefly tell me what has changed in the latest bundle and what is worth updating. Do you suggest that I update? Do not change anything yet.

2. If nothing on the list is useful to you, stop here. Otherwise, ask the assistant to add what it suggested, or name only the items you want:

> Add what you suggested. Save a copy of `config.yaml` first, keep my own changes, and do not touch the model, provider, or timezone settings. Do the same for every other assistant in this sandbox. Then tell me what you changed, and ask me before you restart the sandbox.

![Assistant listing what it changed and asking before the restart](images/settings-updated-reply.webp)

3. Tell the assistant to restart the sandbox. This briefly stops all assistants and running services. Your message may show ❌ because the restart cuts off the reply; that is expected. Wait about a minute, then try your new feature.

## Update a customized Home Page

You can skip this if you never changed your Home Page, because a new sandbox comes with the latest one.

When you [customize your Home Page](../006-Build-Web-Pages-and-Websites/001-Customize-the-Page-You-Chat-On.md?context=tutorial&mode=preview), your assistant edits a copy that belongs to you. After you move to a new sandbox, you still see your copy, not the latest original. This is also on purpose. Replacing your copy would erase your design and the sections you added, so we never do that. Instead, we place the latest original in `/home/agent/home-ui-default/`. Your version may not keep up with it, but whenever you want to merge in new features from our official Home Page, just ask your assistant:

> Compare my Home Page with the latest original in `/home/agent/home-ui-default/`. Tell me which new features are worth adding, then add the ones I choose. Keep my design and the sections I added.

If you would rather drop your version and go back to the official Home Page, send this instead. After that, every new sandbox shows the latest official one:

> Switch my Home Page back to the official one in `/home/agent/home-ui-default/`. Do not delete my customized copy, in case I want it again.
