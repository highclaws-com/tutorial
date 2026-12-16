# Back up a sandbox

HighClaws backs up your workspace in two layers: **resource snapshots** save your assistants, browser logins, and databases into sandbox backup storage, and **File Backup** archives all worktrees together with those snapshots. You can run both while your sandbox stays online.

## Snapshot assistants, browser logins, and databases

Expand your sandbox row and open each resource's ⋮ menu to capture its state (take fresh snapshots before running a **File Backup** so the archive includes them):

- **AI Assistant → ⋮ → Back Up Assistants**: Saves personas, memories, skills, scheduled tasks, chat history, and assistant settings. Check **Auto backup** for automatic snapshots (every 6 hours by default; change the interval and how many snapshots to keep under **Advanced options**), or click **New Backup** to capture one immediately under **Latest Backup Snapshots**.

![Back Up Assistants dialog with New Backup highlighted](images/backup-assistants.webp)

![Newly created assistant snapshot highlighted under Latest Backup Snapshots](images/backup-assistants-done.webp)

- **Browser → ⋮ → Backup Logins**: Saves signed-in cookies and browser profile data. Because this snapshot briefly restarts the shared browser, make sure no assistant is mid-browse before clicking **New Backup**.

![Backup Logins dialog with New Backup highlighted](images/backup-logins.webp)

- **Database → ⋮ → Back Up Databases**: Saves all tables in your sandbox PostgreSQL databases. Supports **Auto backup** (1) as well as manual **New Backup** (2). Ask your assistant in chat anytime to restore an individual database snapshot in place.

![Back Up Databases dialog with the auto backup switch (1) and New Backup (2) highlighted](images/backup-databases.webp)

## Archive everything with File Backup

On-demand **File Backup** runs inside the **Back Up and Delete** wizard. Closing the dialog before clicking **Confirm** keeps your sandbox running and untouched.

1. Open **Sandbox → ⋮ → Back Up and Delete**.
2. Leave **Keep backup** checked and click **Next** until you reach **File Backup**.

![Back Up and Delete wizard with Next highlighted](images/backup-review.webp)

3. Click **New Backup** and wait until the timestamp shows **finished** (click **Refresh** (↻) to update status). Click **View backed-up worktrees** to browse or download saved files in a read-only viewer, then close the dialog to keep using your sandbox.

![File Backup step with New Backup highlighted](images/file-backup.webp)
