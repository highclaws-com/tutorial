# Restore files and assistants

Whether you need to recover a single accidentally edited note or move your entire workspace into a brand-new sandbox, you can restore from your saved backups in a few clicks.

## Recover a single file

To grab one file without replacing your sandbox, open **View backed-up worktrees** (from **File Backup** or an archived record under **All Records**), open the backed-up worktree, download the file from the read-only backup browser, and upload it back into your live worktree.

![Read-only backup file browser with the backed-up worktree folder highlighted](images/read-only-backup-browser.webp)

## Archive a complete backup when deleting a sandbox

1. Open **Sandbox → ⋮ → Back Up and Delete** and leave **Keep backup** checked.
2. On **AI Assistant**, **Browser Logins**, and **Database** (shown only when the sandbox has a database), click **New Backup**, wait for the new snapshot to appear at the top of **Latest Backup Snapshots**, and click **Next**.
3. On **File Backup**, click **New Backup** and wait until the timestamp shows **finished**. (**Confirm** stays disabled until **File Backup** is newer than the snapshots you just took.) Verify your files in **View backed-up worktrees**, then click **Confirm**.

![Finished File Backup step with View backed-up worktrees and Confirm highlighted](images/file-backup-ready-to-confirm.webp)

4. Once deletion finishes, turn on **All Records** (1) at the top of **Sandbox** and expand the deleted entry to see its retained **File Backup** marked **Backed Up** (2).

![All Records (1) turned on and the retained File Backup marked Backed Up (2)](images/all-records-file-backup-status.webp)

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

Once you have verified everything came back cleanly, you can remove any old unused backup archives under **All Records** via their ⋮ → **Delete** menu.
