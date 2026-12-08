# Tutorial Repository Guide

This guide covers creating, revising, and verifying tutorial documentation in this repository. Repository layout, locale tags, folder prefixes, and translation workflow live in `README.md` and `translate.json`. General engineering and git safety rules live in the parent repository's `AGENTS.md`.

## Scope and Source-First Editing

- Identify the requested BCP 47 locale(s), chapter(s), and scope before making edits. Do not alter unrelated locales or lessons.
- Always edit files in this source checkout first. Never author or edit documentation directly inside a mounted sandbox worktree.
- Preserve existing work from other contributors. Never run destructive git commands or discard unrelated local changes, and never stage or commit without explicit approval.
- Keep `AGENTS.md` and other repo-only files out of learner-facing preview worktrees.

## Product Accuracy, Links, and Navigation

- Verify every UI label, menu path, dialog control, and behavior against the parent checkout's UI code and a live local test environment.
- Describe visible UI labels rather than hidden tooltips; if a control is icon-only, describe the visible icon or location alongside its tooltip name.
- Use consistent menu path notation (for example, `**Sandbox → ⋮ → Data Space → Create Worktree**`) and natural, realistic example prompts.
- Validate all Markdown references within the edited locale:
  - Relative lesson links must resolve to existing files in the same locale and include `?context=tutorial&mode=preview` (for example, `[Next topic](../002-Chapter/001-Lesson.md?context=tutorial&mode=preview)`).
  - Image links must resolve to existing files under `<chapter>/images/` and include descriptive alt text naming the visible controls or state.
  - Keep chapter navigation intact: the final lesson of each chapter (except the last) links to the first lesson of the next chapter; hub chapters with optional provider guides include a jump list on the intro lesson and a chapter-exit link on each provider leaf lesson.
  - When renaming, reordering, or splitting lessons, update every incoming link across the locale.

## Screenshots and Highlights

- For the initial revision, capture any new screenshots from the live local test UI in the locale under review. Follow the rollout instructions below when adapting approved changes to other locales.
- Before taking new screenshots, rebuild and update the local test environment if UI or sandbox code changed so the running UI is up to date (see **Local Test Sandbox Setup** below).
- Before capturing, disable animations/carets and hide transient UI noise (toasts, expiry banners, and unread badge dots). Never rely on a moving toast to prove a state change; capture a persistent UI state instead.
- Use high-contrast outlines matched to the background (bright light outlines on dark headers, vivid outlines on light surfaces). When highlighting adjacent controls, draw separate non-overlapping outlines so icons and labels stay unobstructed.
- When capturing viewer navigation controls (**Previous file** and **Next file**), open a middle lesson so both controls are active.
- Crop around the relevant area for legibility at normal Markdown preview width, leaving clean margins without slicing nearby text.
- Visually inspect every new or updated screenshot before syncing.

## Rollout to Other Locales

- Single-locale edits and preview reviews stay scoped to the locale under review until the requester either approves and requests a rollout or asks to contribute the changes in an upstream pull request.
- A request to contribute tutorial changes in an upstream pull request triggers this rollout automatically. Before opening the PR, complete the corresponding updates in every supported locale (localized wording, link labels, alt text, related navigation and asset updates, and removal of superseded materials where relevant) so the PR contains the complete cross-locale update for the next upstream tutorial version.
- Copy the approved screenshots and other referenced assets into the corresponding relative locations in each locale. Reuse the same screenshots as-is to avoid the cost of recapturing them in every language.
- Keep each locale self-contained. A sandbox receives a single locale subdirectory, so links to shared asset directories or sibling locales will break. Use locale-local relative links and verify that all changed links and assets resolve in every locale with only that locale directory present.
- Remove superseded lessons and unused materials within the rollout scope after checking that the updated lessons have no remaining references to them.

## Privacy and Secret Hygiene

- Keep private data and secrets out of Markdown, alt text, screenshots, and logs: API keys, OAuth/bot tokens, passwords, webhook URLs, sync commands, QR codes, personal emails, internal hostnames, and live sandbox or node IDs.
- Mask sensitive inputs, tokens, commands, and identifiers in the live DOM (or use clearly synthetic placeholders) before capturing screenshots.
- Audit changed Markdown and images (text search and visual/OCR review) before handing off.

## Local Test Sandbox Setup

All local test environment commands run from the parent checkout using `./scripts/bootstrap.sh` (check `./scripts/bootstrap.sh --help` for current options).

- **Reuse an existing sandbox first**: Check `docker ps --filter name=sandbox_env-1` and confirm `<parent_repo>/mnt/<node_id>/jfs/disks/` is mounted and readable before provisioning a new one.
- **Provision a fresh sandbox**: Run `./scripts/bootstrap.sh --provision-local-sandbox` when no healthy local sandbox is running. Record the printed `node_id=<node_id>`, the hosts-update command (`sudo ./scripts/update_local_hosts.sh ...`), and the test access URLs.
- **Rebuild and update local images**: Before verifying UI changes or taking new screenshots, rebuild and refresh any changed services so the running UI matches the parent checkout:
  - **Central Swarm UI and services** (for example, `ui_console`): Run `./scripts/bootstrap.sh setup --force-update` to rebuild and refresh central services in place.
  - **Sandbox services and frontends**: Run `./scripts/bootstrap.sh --prebuild-local-sandbox` (also required if provisioning fails due to missing sandbox images), then recreate only the updated sandbox service—or run `--reset-local-sandbox` and `--provision-local-sandbox` when a full sandbox refresh is needed. Check before resetting if an active sandbox holds unsynced review work.
- **Safe scope for quota and reset actions**:
  - `--reset-local-sandbox-quota`: Refreshes the local test user's free-trial quota and trial usage without tearing down running sandboxes. Safe when `--provision-local-sandbox` fails with a quota error and no billing-state test is in progress.
  - `--set-local-trial-remaining [SECONDS]`: Sets the local test user's remaining trial time without touching the plan or running sandboxes. Safe when the trial runs out during review.
  - `--reset-local-subscription`: Deletes the local test user's subscription record. Use only when intentionally resetting billing state.
  - `--reset-local-sandbox`: Stops and removes all local sandbox compose stacks under `mnt/*` and resets local provisions and trial usage. Confirm with the requester before running if an existing sandbox holds active review work.
  - `--reset-all`: Destroys all Docker containers, Swarm state, volumes, networks, and `mnt/` on the host. Never run during routine tutorial work without explicit requester instruction.

## Authorized Test Accounts and Credentials

- Use only the authorized local test account configured by `scripts/bootstrap.sh` and approved test resources.
- Never hardcode, store, or print real credentials in this repository or assume credentials exist from prior sessions or undocumented local files.
- If a screenshot or verification step requires an external test credential (model provider key/OAuth, messaging app bot, or password vault) that is not available, ask the requester through a private channel for the minimum necessary test credential.
- Clean up temporary test state (such as toggled services or temporary bindings) after capturing and verifying.

## Syncing to Preview and Verification

Keep tutorial review files in a single worktree named `tutorial` at `<parent_repo>/mnt/<node_id>/jfs/disks/tutorial/` (mapped inside `<node_id>-sandbox_env-1` at `/worktrees/tutorial/`). Do not create duplicate worktrees for the same review.

- **Full locale sync**: Preview the transfer first and check that every deletion corresponds to an intended rename or removal. Run the actual sync only for the requested locale.
  ```bash
  mkdir -p "<parent_repo>/mnt/<node_id>/jfs/disks/tutorial/<locale>"
  rsync -acni --delete "<locale>/" "<parent_repo>/mnt/<node_id>/jfs/disks/tutorial/<locale>/"
  rsync -a --delete "<locale>/" "<parent_repo>/mnt/<node_id>/jfs/disks/tutorial/<locale>/"
  ```
- **Targeted sync** (when updating specific lessons or images): sync only the changed relative paths into `<parent_repo>/mnt/<node_id>/jfs/disks/tutorial/<relative_path>`. If syncing multiple locales from the repository root, exclude `.git` and `AGENTS.md` (`--exclude=.git --exclude=AGENTS.md`).
- **Verify before handoff**:
  - Run `rsync -acni` against the synced target path(s) and confirm zero differences.
  - Verify matching file checksums inside `<node_id>-sandbox_env-1` under `/worktrees/tutorial/` (for example, piping `sha256sum` into `docker exec -i -w /worktrees/tutorial <node_id>-sandbox_env-1 sha256sum --check -`).
  - Open the changed lesson(s) in the live file browser and verify Markdown rendering, links, and that every embedded image loads cleanly (`complete && naturalWidth > 0`).
- **Reviewer handoff**: Share the exact locale preview link (`https://<node_id>.<gateway_domain>/file-browser/tutorial/<locale>/` or the specific lesson URL with `?context=tutorial&mode=preview`), and include the `update_local_hosts.sh` command printed by `bootstrap.sh` if a new sandbox node was provisioned.
