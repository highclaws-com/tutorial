# Build and preview a website

When you want a standalone web page or site, ask your assistant to build it in a worktree and expose it in the way that fits your needs: a **Cloudflare Quick Tunnel** gives you a temporary public link that anyone can open while the tunnel runs, a subroute under your [Home Page](001-Customize-the-Page-You-Chat-On.md?context=tutorial&mode=preview) gives you a stable private link for your signed-in account without buying a domain, and the next lesson covers publishing permanently on your own domain.

## Build and preview with a temporary link

**Cloudflare Quick Tunnel** creates a temporary public `*.trycloudflare.com` link that anyone with the URL can open—no domain purchase or sandbox sign-in required. Because the link only works while the tunnel runs, it is meant for quick sharing rather than permanent hosting.

1. On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), describe the site you want and include:
   - **Purpose and sections** (such as a welcome banner, recipe cards, or a photo gallery).
   - **A worktree** (such as the `practice` worktree from [Files and Worktrees](../002-Files-and-Worktrees/001-Create-a-Worktree-and-Open-a-File.md?context=tutorial&mode=preview)) so your files stay persistent and backed up.
   - **A temporary public preview link** so you can open and share the site right away.
   - **A database** *(optional)*: create a [sandbox database](002-Use-a-Sandbox-Database.md?context=tutorial&mode=preview) first if your site stores visitor entries.

> Build a clean personal recipe page for Sunny Kitchen with a welcome banner, three favorite recipe cards, and a quick-tips section. Save it in my practice worktree and give me a temporary public preview link.

If the assistant saved the page as `index.html`, open **Files** and look in the website folder in your worktree.

![File browser with index.html outlined in the Name column](images/website-index-html-file.webp)

2. Open the preview link in your regular browser to review the page or share it for quick feedback, and ask for copy, color, or layout tweaks until it looks right.

## Host a private site under your Home Page

Hosting a site as a **subroute** under your sandbox Home Page (for example, `/recipes/` off your Home Page URL) gives you a permanent private address without buying a domain:

- **Stable URL:** The link stays the same over time, unlike a temporary Quick Tunnel URL.
- **No domain or Cloudflare setup:** You do not need to buy a domain name or configure Cloudflare.
- **Signed-in access only:** Access is automatically restricted to your signed-in sandbox account, so it stays private and cannot be opened by outside visitors.

Send this prompt on your Home Page:

> Mount my recipe site as a subroute under my sandbox Home Page at /recipes/ and send me the link.

Open the `/recipes/` link the assistant gives you in your regular browser to view your private site.

## Debug layouts in the shared browser (optional)

While building or adjusting a page, your assistant may run it on an internal port (for example, port `8080` in the screenshot) inside the [shared browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview) mostly to inspect and debug layouts. Users rarely need this view, though you can peek in anytime through **Browser** on your Home Page if you want to check progress.

![Agent Browser toolbar with the local preview address outlined](images/agent-browser-local-address.webp)

If a temporary preview link or a private Home Page subroute is all you need, you can skip ahead to [Connect AI Models](../007-Connect-AI-Models/001-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview). To publish permanently at your own domain name, continue to the next lesson.
