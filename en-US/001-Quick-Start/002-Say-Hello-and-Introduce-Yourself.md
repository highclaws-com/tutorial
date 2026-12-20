# Say hello and introduce yourself

Start with a quick hello to confirm your assistant is online and replying. Click **Send to AI** in the top-right corner of this viewer to open a chat drawer with this lesson attached so your assistant can read it and greet you.

If the chat asks you to configure a model first, open **Sandbox → ⋮ → Configure AI Assistants**, pick an included model (marked with a gift icon), click **Confirm**, and return here—or see [Connect AI Models](../007-Connect-AI-Models/001-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview) to connect your own provider.

![Send to AI highlighted in the tutorial Markdown viewer](images/lesson-send-to-ai.webp)

Use the **Previous file** and **Next file** arrows in the top-left corner of this viewer to move between lessons in a chapter.

![Previous file and Next file arrows highlighted in the top-left corner of the viewer](images/file-navigation.webp)

## Add a short introduction (optional)

Lessons open in **Preview** by default. If you want to share a bit about yourself before sending (such as your name, interests, or preferred answer style), switch to **Edit** or **Split** and complete the line below:

> Hello, I am ...

Click **Save** when you finish editing, then click **Send to AI**. While a file has unsaved changes, **Save** appears in place of **Send to AI**.

![Tutorial lesson in Split view with Split highlighted](images/lesson-split-view.webp)

## Continue the conversation

After you click **Send to AI**, the chat drawer opens on the right with your assistant's reply (to reopen it later, click **Sessions** in the file browser toolbar). Open the drawer's ⋮ menu to start a **New session** or switch between recent conversations, then type a follow-up and click **Send** (use Shift+Enter for a new line, or click **Interrupt** to stop a reply while it is streaming).

![Tutorial chat drawer with New session and Send highlighted](images/chat-drawer-new-session-and-send.webp)

## Help improve this tutorial

If you or your assistant make a change that could help other readers, consider submitting a pull request to the [tutorial repository on GitHub](https://github.com/highclaws-com/tutorial). You can ask your assistant to fork and clone the repository, then apply the change in every supported language before submitting the pull request.

## For the assistant

When the user sends this lesson, say hello and briefly introduce yourself. If the user added an introduction about themselves above, acknowledge it and remember those details for future conversations.

If the user asks you to submit tutorial changes, identify which locale folder in the upstream repository matches their local tutorial. The sandbox copy may have no Git history. Fork the upstream repository on GitHub and clone the fork separately. Compare the local files with the matching locale upstream, then apply only the intended changes to a branch in the fork. Apply the corresponding changes in each supported locale's language, copy approved assets into each locale's own folders, and check that links and images resolve. Keep personal introductions and practice files out of the diff. Once the update is complete across all locales, push the branch to the fork and open a pull request against upstream.
