# Back up a sandbox

Your workspace is backed up in two layers: **File Backup** archives all worktrees together with snapshots, and **resource snapshots** save your assistants and browser logins into sandbox backup storage. You can run both while your sandbox stays online.

## Archive everything with File Backup

To back up your files without deleting anything, open **Worktree → ⋮ → Back Up Files** and click **New Backup**. To archive the whole sandbox and then delete it, use the **Back Up and Delete** wizard. The wizard first moves through snapshots of your assistants, browser logins, and databases (if any), then **File Backup** saves all worktrees together with those snapshots. That is why it has several steps instead of one button. Closing the dialog before clicking **Confirm** keeps your sandbox running and untouched.

1. Open **Sandbox → ⋮ → Back Up and Delete** and leave **Keep backup** checked.
2. On **AI Assistant**, **Browser Logins**, and **Database** (shown only when the sandbox has a database), click **New Backup**, wait for the new snapshot to appear at the top of **Latest Backup Snapshots**, and click **Next**.

![Back Up and Delete wizard with Next highlighted](images/backup-review.webp)

3. On **File Backup**, click **New Backup** and wait until the timestamp shows **finished**. (**Confirm** stays disabled until **File Backup** is newer than the snapshots you just took.) Use **View backed-up worktrees** to confirm your files are in the backup, then click **Confirm**.

![File Backup step with New Backup highlighted](images/file-backup.webp)

![Finished File Backup step with View backed-up worktrees and Confirm highlighted](images/file-backup-ready-to-confirm.webp)

![Read-only backup file browser with the backed-up worktree folder highlighted](images/read-only-backup-browser.webp)

4. Once deletion finishes, turn on **All Records** (1) at the top of **Sandbox** and expand the deleted entry to see its retained **File Backup** marked **Backed Up** (2).

![All Records (1) turned on and the retained File Backup marked Backed Up (2)](images/all-records-file-backup-status.webp)

## Snapshot assistants and browser logins (optional)

You can skip this section if you only use **Back Up and Delete** to archive everything. Use it if you want to manually trigger a snapshot or adjust backup intervals and retention.

Expand your sandbox row and open each resource's ⋮ menu to capture its state:

**AI Assistant → ⋮ → Back Up Assistants**: Saves personas, memories, skills, scheduled tasks, chat history, and assistant settings. Check **Auto backup** for automatic snapshots (every 6 hours by default; change the interval and how many snapshots to keep under **Advanced options**), or click **New Backup** to capture one immediately under **Latest Backup Snapshots**.

![Back Up Assistants dialog with the expanded Advanced options and New Backup highlighted](images/backup-assistants.webp)

![Newly created assistant snapshot highlighted under Latest Backup Snapshots](images/backup-assistants-done.webp)

**Browser → ⋮ → Backup Logins**: Saves signed-in cookies and browser profile data. Because this snapshot briefly restarts the shared browser, make sure no assistant is mid-browse before clicking **New Backup**.

![Backup Logins dialog with New Backup highlighted](images/backup-logins.webp)

If your sandbox has a database, you can back it up the same way as your assistants, from **Database → ⋮ → Back Up Databases**.
