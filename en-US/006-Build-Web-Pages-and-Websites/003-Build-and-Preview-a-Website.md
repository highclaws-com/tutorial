# Build and preview a website

Your [Home Page](001-Customize-the-Page-You-Chat-On.md?context=tutorial&mode=preview) is private to your account. When you want a standalone web page or site, ask your assistant to build and run it inside a worktree so you can preview it live in the shared browser.

## Build and preview the site locally

1. On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), describe the site you want and include:
   - **Purpose and sections** (such as a welcome banner, recipe cards, or a photo gallery).
   - **A worktree folder** (such as `/worktrees/practice/my-website` from [Files and Worktrees](../002-Files-and-Worktrees/001-Create-a-Worktree-and-Open-a-File.md?context=tutorial&mode=preview)) so your files stay persistent and backed up.
   - **A local preview** in the [shared browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview).
   - **A database** *(optional)*: create a [sandbox database](002-Use-a-Sandbox-Database.md?context=tutorial&mode=preview) first if your site stores visitor entries.

> Build a clean personal recipe page for Sunny Kitchen with a welcome banner, three favorite recipe cards, and a quick-tips section. Save the website files in `/worktrees/practice/my-website`, run it locally on port 8080, and open it in the shared browser so I can preview it.

2. Open **Browser** on your Home Page (or the full browser viewer) to inspect the live preview at its internal sandbox address (such as `http://sandbox_env:8080/`). Ask for copy, color, or layout tweaks until it looks right.

![Sample website previewed in the shared browser with local address highlighted](images/website-preview-browser.webp)

You can inspect, edit, or download the site's source files anytime in the worktree file browser.

![Website files in the practice worktree with index.html highlighted](images/website-files.webp)

## Share a temporary link (optional)

If you want to share your site with someone right away without setting up a custom domain, ask your assistant to start a **Cloudflare Quick Tunnel**:

> Start a Cloudflare Quick Tunnel for my site on port 8080 and give me the public preview URL.

Quick Tunnel creates a temporary `*.trycloudflare.com` URL that works while the process runs. If a temporary link is all you need, you can skip ahead to [Connect AI Models](../007-Connect-AI-Models/001-Use-an-Included-Model.md?context=tutorial&mode=preview). To publish permanently at your own domain name, continue to the next lesson.
