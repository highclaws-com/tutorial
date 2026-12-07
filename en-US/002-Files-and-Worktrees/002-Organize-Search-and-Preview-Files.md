# Organize, search, and preview files

Once you have files in a [worktree](001-Create-a-Worktree-and-Open-a-File.md?context=tutorial&mode=preview), you can organize them, search by exact words or meaning, add tags, and edit text files directly in the browser.

## Move, rename, and tag files

Select any file row to reveal the item toolbar:

- **Download**, **Copy**, **Cut**, **Rename**, or **Delete** the selected file. After **Copy** or **Cut**, open the destination folder and click **Paste** (use `..` or **Go up** to leave an empty subfolder).
- **Copy path** copies the assistant-readable path (for example `/worktrees/practice/notes.md`) so you can refer to the exact file in chat.
- **Path tags** attaches up to three comma-separated tags (each up to 12 lowercase letters, digits, or hyphens, such as `travel`). Because tags follow the file's path, re-apply tags if you later rename or move the file.

![Selected packing list with the Copy and Path tags actions](images/file-actions.webp)

![Path tags dialog with a sample tag and Save highlighted](images/path-tags.webp)

## Search by keyword, meaning, or tag

Click **Search local files** to open the search bar and filter chips, then press Enter to run your query.

![Search bar with keyword and semantic search shortcuts highlighted](images/search-modes.webp)

In a new sandbox, your first search starts indexing your files. Indexing can take a while. If the first search returns no results, wait for indexing to finish, then run your search again.

| Search syntax | Example | What it finds |
|---|---|---|
| `/keywords` | `/keywords rain jacket` | Exact words inside file names or text. |
| `/semantic` | `/semantic weekend trip essentials` | Related concepts even when exact words differ. |
| `[ext:...]` | `[ext:.md]` | Only files with that extension. |
| `[filename:...]` | `[filename:packing-list.md]` | Files matching that name. |
| `[tag]` | `[travel]` | Paths tagged with `travel`. |

Hover over the book icon beside a file to check its indexing state (**File indexed** when both name and contents are searchable, or **Filename indexed** when only the name is indexed). Click **Clear** (×) in the search box to return to the folder list.

## Preview and edit text files

Double-click a file to open it. Text, code, and Markdown files open in the built-in editor. Click **Save** or press Ctrl+S (Command+S on Mac) before closing, or choose **Discard changes** if prompted about unsaved edits.

When your cursor is outside the editor, the Left and Right arrow keys step between files in the folder and Esc closes the viewer. If a file format has no built-in preview, click **Download file** to open it on your computer.
