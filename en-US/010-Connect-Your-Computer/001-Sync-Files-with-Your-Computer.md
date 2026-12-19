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

Always use the copy buttons next to addresses, passwords, and **Example Command** so nothing gets cut off.

![Copy button beside the masked example command](images/file-sync-advanced.webp)

In **Advanced Mode**, copy the **Example Command**, paste it into your terminal, and press Enter. It saves your token for that terminal window and checks the connection by showing the worktree's name.

In the same window, try the commands below. Replace `<url>` with the address starting with `rsync://` in your **Example Command**, and keep each `/` as shown.

**List the files in the worktree:**

```bash
rsync <url>/
```

**Download the whole worktree** into a `practice-copy` folder on your computer:

```bash
rsync -av <url>/ ./practice-copy/
```

**Upload one file** to the worktree:

```bash
rsync -av ./practice-copy/notes.md <url>/
```

Copying replaces files that have the same name, even newer ones, so try one small file first. For more commands, see the [official rsync documentation](https://rsync.samba.org/documentation.html).

Click **Rotate Token** (↻) anytime to get a new password for both WebDAV and `rsync`. The old one stops working, so update any connected drives or scripts.
