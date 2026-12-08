# Sync files with your computer

When you want to mount a sandbox worktree like a local drive or transfer files larger than the browser upload limit, open **Sync Local Files** on that worktree.

## Open File Sync and pick a mode

Expand your sandbox and open **Worktree → ⋮ → Sync Local Files**.

![Worktree row menu with Sync Local Files highlighted](images/worktree-sync-menu.webp)

Choose the mode that fits your files and operating system:

![File Sync dialog showing Simple, Intermediate, and Advanced modes](images/file-sync.webp)

| Mode | Best for | File size limit | How to connect |
|---|---|---|---|
| **Simple Mode** | Everyday folders on macOS or Windows (encrypted HTTPS WebDAV) | Up to **50 MiB** per file | Copy **WebDAV Address** and **Password** (use `rsync` if asked for a username). On macOS, open Finder → **Go → Connect to Server**. On Windows, open File Explorer → right-click **This PC** → **Map network drive** and paste the HTTPS address. |
| **Intermediate Mode** | Larger media files on macOS (direct HTTP WebDAV, unencrypted) | Up to **2 GiB** per file | Works natively in macOS Finder (**Go → Connect to Server**). Windows blocks plain HTTP WebDAV by default without registry changes, so prefer **Simple** or **Advanced Mode** on Windows. |
| **Advanced Mode** | Bulk folders, codebases, or resumable transfers (`rsync`) | Up to your sandbox storage quota | Copy the **Example Command** and run it in a terminal with `rsync` installed, such as a WSL shell on Windows. |

![Intermediate Mode with the masked WebDAV Address highlighted](images/file-sync-intermediate.webp)

## Run an rsync transfer or rotate credentials

![Copy button beside the masked example command](images/file-sync-advanced.webp)

Always use the copy buttons next to addresses, passwords, and **Example Command** so no characters are clipped:

- In **Advanced Mode**, the copied example command lists the remote worktree's contents first so you can verify connectivity safely.
- To download that worktree into a local folder, add `-a` and a local destination path (for example `./practice-copy/`). Test with a single small file first and confirm it in the file browser before syncing a large directory.
- Click **Rotate Token** (↻) anytime to issue a fresh password/token across both WebDAV and `rsync`, then update any mounted drives or scripts with the new credential.
