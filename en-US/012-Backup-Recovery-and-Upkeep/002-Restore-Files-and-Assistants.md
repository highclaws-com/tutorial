# Restore files and assistants

Restore creates a new sandbox from a retained backup, bringing back the worktrees and snapshots you choose. Use it to recover your workspace after replacing or deleting a sandbox, then reconnect external accounts such as model and messaging apps.

## Create a new sandbox from a retained backup

1. On **Sandbox**, click **Create**, open **Use Backup Storage** (1), and pick your archived sandbox backup (use the clear icon if you decide to start blank instead).

![Create Sandbox dialog with the open Use Backup Storage dropdown (1) listing the retained backup](images/restore-select-backup-storage.webp)

2. Enter a **Name** (1) and choose **Compute units** with enough storage for your archived files plus working room. With your archive selected in **Use Backup Storage**, keep the snapshots you want restored checked under **Backups to restore at startup**. **Initial AI Model** turns off automatically when you restore **AI Assistant** profiles. Then click **Create** (2).

![Create Sandbox dialog with a backup selected and Name (1) and Create (2) highlighted](images/restore-sandbox-name-and-create.webp)

3. While the new sandbox shows **Creating** (1) and then **Installing**, its **File Backup** archive changes to **Claimed** (2) so another sandbox cannot overwrite it. Wait for **Ready**.

![New sandbox with Creating status (1) and the File Backup record with Claimed status (2) highlighted](images/restore-creating-and-claimed-status.webp)

## Verify your restored workspace and reconnect credentials

1. Expand the **Ready** sandbox to confirm your worktrees and databases returned (such as the `practice` worktree (1) and the `reading-list` database (2) with its `books` table).

![Expanded Ready sandbox with the restored practice worktree (1) and reading-list database (2) highlighted](images/restored-worktree-and-database.webp)

2. Reconnect your assistants' models. Restored assistants keep their names, personas, memories, skills, scheduled tasks, and chat history, but external credentials are detached for safety. Open **Sandbox → ⋮ → Configure AI Assistants**, pick an AI model in each assistant's **Select Model** box, and click **Confirm** (your saved connections remain ready in **Connect**).

![Configure AI Assistants with both restored assistants' Select Model boxes highlighted](images/restored-assistants-select-model.webp)

3. Reassign any [messaging apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) and [password vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) you used before.
4. Open your new sandbox's [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) to see your earlier conversations under **Recent** in the sidebar, send a quick test message, and check **Scheduled Tasks → View & Manage** before relying on recurring jobs.

![Home Page sidebar with the restored conversations under Recent highlighted](images/restored-recent-chats-sidebar.webp)

If a new feature seems to be missing, [ask your assistants what is worth updating](003-Upgrade-Your-Sandbox-and-Home-Page.md?context=tutorial&mode=preview).

Once you have verified everything came back cleanly, you can remove any old unused backup archives under **All Records** via their ⋮ → **Delete** menu.

## Reinstall system tools after restoring

Only files stored in worktrees are kept in the backup. System tools and packages installed elsewhere in the sandbox are not restored, so ask your assistant to reinstall anything you need.
