# Organize, search, and preview files

Once you have files in a [worktree](001-Create-a-Worktree-and-Open-a-File.md?context=tutorial&mode=preview), you can organize them, search by exact words or meaning, add tags, and edit text files directly in the browser.

## Move, rename, and tag files

Select any file row to reveal the item toolbar:

**File actions**: Use **Download**, **Copy** (1), **Cut**, **Rename**, or **Delete** on the selected file. After **Copy** or **Cut**, open the destination folder and click **Paste** (use `..` or **Go up** to leave an empty subfolder).

**Copy path** copies the assistant-readable path (for example `/worktrees/practice/notes.md`) so you can refer to the exact file in chat.

**Path tags** (2) attaches up to three comma-separated tags (each up to 12 lowercase letters, digits, or hyphens, such as `travel`). Because tags follow the file's path, re-apply tags if you later rename or move the file.

![Selected packing list with Copy (1) and Path tags (2) highlighted](images/selected-file-copy-and-path-tags.webp)

In the **Path tags** dialog, enter your tags and click **Save**.

![Path tags dialog with the tag field and Save highlighted](images/path-tags-field-and-save.webp)

## Search by keyword, meaning, or tag

Click **Search local files**, type what you are looking for, and press Enter. Search looks for both exact words and related meaning by default. You can also add shortcuts to narrow the search.

![Search bar with the /semantic and /keywords shortcuts highlighted](images/search-semantic-and-keywords.webp)

In a new sandbox, your first search starts indexing your files. Indexing can take a while. If the first search returns no results, wait for indexing to finish, then run your search again.

| Search syntax | Example | What it finds |
|---|---|---|
| `/semantic` | `/semantic weekend trip essentials` | Related concepts even when exact words differ. |
| `/keywords` | `/keywords rain jacket` | Exact words inside file names or text. |
| `[ext:...]` | `[ext:.md]` | Only files with that extension. |
| `[filename:...]` | `[filename:packing-list.md]` | Files matching that name. |
| `[tag]` | `[travel]` | Paths tagged with `travel`. |

Hover over the book icon beside a file to check its indexing state (**File indexed** when both name and contents are searchable, or **Filename indexed** when only the name is indexed). Click **Clear** (×) in the search box to return to the folder list.

## Preview and edit text files

Double-click a file to open it. Text, code, and Markdown files open in the built-in editor. Click **Save** or press Ctrl+S (Command+S on Mac) before closing, or choose **Discard changes** if prompted about unsaved edits.

When your cursor is outside the editor, the Left and Right arrow keys step between files in the folder and Esc closes the viewer. If a file format has no built-in preview, click **Download file** to open it on your computer.
