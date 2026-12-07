# Restore files and assistants

Whether you need to recover a single accidentally edited note or move your entire workspace into a brand-new sandbox, you can restore from your saved backups in a few clicks.

## Recover a single file

To grab one file without replacing your sandbox, open **View backed-up worktrees** (from **File Backup** or an archived record under **All Records**), download the file from the read-only backup browser, and upload it back into your live worktree.

![Read-only backup file browser with backed-up worktree highlighted](images/backed-up-worktrees.webp)

## Archive a complete backup when deleting a sandbox

1. Open **Sandbox → ⋮ → Back Up and Delete** and leave **Keep backup** checked.
2. On **AI Assistant**, **Browser Logins**, and **Database** (shown only when the sandbox has a database), click **New Backup**, wait for the new snapshot to appear at the top of **Latest Backup Snapshots**, and click **Next**.
3. On **File Backup**, click **New Backup** and wait until the timestamp shows **finished**. (**Confirm** stays disabled until **File Backup** is newer than the snapshots you just took.) Verify your files in **View backed-up worktrees**, then click **Confirm**.

![Final file backup review and deletion confirmation](images/delete-step-confirm.webp)

4. Once deletion finishes, turn on **All Records** at the top of **Sandbox** and expand the deleted entry to see its retained **File Backup** marked **Backed Up**.

![All Records enabled showing the retained Backed Up archive](images/all-records-backup.webp)

## Create a new sandbox from a retained backup

1. On **Sandbox**, click **Create**, open **Use Backup Storage**, and pick your archived sandbox backup (use the clear icon if you decide to start blank instead).

![Use Backup Storage dropdown with retained backup highlighted](images/restore-pick-backup.webp)

2. Enter a **Name** and choose **Compute units** with enough storage for your archived files plus working room. Under **Backups to restore at startup**, keep the snapshots you want restored checked (**Initial AI Model** disables automatically when restoring **AI Assistant** profiles). Click **Create**.

![Use Backup Storage with the archived sandbox selected](images/restore-create-dialog.webp)

3. While the new sandbox shows **Provisioning**, the backup archive changes to **Claimed** so another sandbox cannot overwrite it. Wait for **Ready**.

![Provisioning sandbox row alongside the Claimed backup record](images/restore-provisioning.webp)

## Verify your restored workspace and reconnect credentials

1. Expand the **Ready** sandbox to confirm your worktrees and databases returned (such as `practice` and `reading-list` with its `books` table).

![Practice worktree in the restored sandbox](images/restored-sandbox.webp)

2. Reconnect your assistants' models. Restored assistants keep their names, personas, memories, skills, scheduled tasks, and chat history, but external credentials are detached for safety. Open **Sandbox → ⋮ → Configure AI Assistants**, pick an AI model for each assistant, and click **Confirm** (your saved connections remain ready in **Connect**).
3. Reassign any [messaging apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) and [password vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) you used before.

![Configure AI Assistants showing restored assistants ready for model selection](images/restored-assistants-need-model.webp)

4. Open your new sandbox's [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) to see your earlier conversations in the sidebar, send a quick test message, and check **Scheduled Tasks → View & Manage** before relying on recurring jobs.

![Restored conversation history visible in the Home Page sidebar](images/restored-home-chats.webp)

Once you have verified everything came back cleanly, you can remove any old unused backup archives under **All Records** via their ⋮ → **Delete** menu.
