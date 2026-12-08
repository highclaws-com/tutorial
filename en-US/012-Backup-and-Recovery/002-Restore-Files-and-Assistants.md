# Restore files and assistants

Whether you need to recover a single accidentally edited note or move your entire workspace into a brand-new sandbox, you can restore from your saved backups in a few clicks.

## Recover a single file

To grab one file without replacing your sandbox, open **View backed-up worktrees** (from **File Backup** or an archived record under **All Records**), open the backed-up worktree (1), download the file from the read-only backup browser, and upload it back into your live worktree.

![Read-only backup file browser with the backed-up worktree (1) highlighted](images/backed-up-worktrees.webp)

## Archive a complete backup when deleting a sandbox

1. Open **Sandbox → ⋮ → Back Up and Delete** and leave **Keep backup** checked.
2. On **AI Assistant**, **Browser Logins**, and **Database** (shown only when the sandbox has a database), click **New Backup**, wait for the new snapshot to appear at the top of **Latest Backup Snapshots**, and click **Next**.
3. On **File Backup**, click **New Backup** and wait until the timestamp shows **finished**. (**Confirm** stays disabled until **File Backup** is newer than the snapshots you just took.) Verify your files in **View backed-up worktrees** (1), then click **Confirm** (2).

![File Backup step with View backed-up worktrees (1) and Confirm (2) highlighted](images/delete-step-confirm.webp)

4. Once deletion finishes, turn on **All Records** (1) at the top of **Sandbox** and expand the deleted entry to see its retained **File Backup** (2) marked **Backed Up**.

![All Records (1) enabled showing the retained File Backup (2) marked Backed Up](images/all-records-backup.webp)

## Create a new sandbox from a retained backup

1. On **Sandbox**, click **Create**, open **Use Backup Storage** (1), and pick your archived sandbox backup (use the clear icon if you decide to start blank instead).

![Use Backup Storage dropdown (1) with the retained backup highlighted](images/restore-pick-backup.webp)

2. Enter a **Name** (1) and choose **Compute units** with enough storage for your archived files plus working room. **Initial AI Model** (2) disables automatically when restoring **AI Assistant** profiles. With your archive selected in **Use Backup Storage** (3), keep the snapshots you want restored checked under **Backups to restore at startup** (4), then click **Create** (5).

![Create Sandbox dialog with Name (1), Initial AI Model (2), Use Backup Storage (3), Backups to restore at startup (4), and Create (5) highlighted](images/restore-create-dialog.webp)

3. While the new sandbox (1) shows **Provisioning** (2), its **File Backup** archive (3) changes to **Claimed** (4) so another sandbox cannot overwrite it. Wait for **Ready**.

![New sandbox row (1) with Provisioning status (2) and the File Backup record (3) with Claimed status (4) highlighted](images/restore-provisioning.webp)

## Verify your restored workspace and reconnect credentials

1. Expand the **Ready** sandbox to confirm your worktrees and databases returned (such as the `practice` worktree (1) and `reading-list` with its `books` table).

![Restored sandbox with the practice worktree (1) highlighted](images/restored-sandbox.webp)

2. Reconnect your assistants' models. Restored assistants keep their names, personas, memories, skills, scheduled tasks, and chat history, but external credentials are detached for safety. Open **Sandbox → ⋮ → Configure AI Assistants**, pick an AI model in each assistant's **Select Model** box (1), and click **Confirm** (your saved connections remain ready in **Connect**).
3. Reassign any [messaging apps](../008-Connect-Messaging-Apps/001-Save-and-Assign-a-Messaging-App.md?context=tutorial&mode=preview) and [password vaults](../009-Connect-Password-Vaults/001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) you used before.

![Configure AI Assistants with a restored assistant's Select Model box (1) highlighted](images/restored-assistants-need-model.webp)

4. Open your new sandbox's [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview) to see your earlier conversations under **Recent** (1) in the sidebar, send a quick test message, and check **Scheduled Tasks → View & Manage** before relying on recurring jobs.

![Home Page sidebar with restored conversations under Recent (1) highlighted](images/restored-home-chats.webp)

Once you have verified everything came back cleanly, you can remove any old unused backup archives under **All Records** via their ⋮ → **Delete** menu.
