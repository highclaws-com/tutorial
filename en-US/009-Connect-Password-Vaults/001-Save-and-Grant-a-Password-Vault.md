# Save and grant a password vault

Connecting a password vault lets an assistant sign in to websites inside the [shared browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview) without ever printing or exposing your passwords in chat. The vault also keeps other sensitive info, such as API keys, out of the assistant's environment, where it could leak. Before filling a login, the underlying agent harness checks that the live browser tab's origin matches the origin of the website URL saved on that vault item.

## Choose your vault provider

Every vault setup has two steps: **save** the vault connection in **Connect → Password Vaults**, then **grant** it to specific assistants in **Sandbox**.

- [Connect Bitwarden](002-Connect-Bitwarden.md?context=tutorial&mode=preview)
- [Connect 1Password](003-Connect-1Password.md?context=tutorial&mode=preview)
- Or skip ahead to [Connect Your Computer](../010-Connect-Your-Computer/001-Sync-Files-with-Your-Computer.md?context=tutorial&mode=preview)

## Grant a saved vault to an assistant

1. After saving a Bitwarden or 1Password vault under **Connect → Password Vaults**, open **Sandbox → ⋮ → Grant Vault Access**. (If no vaults are saved yet, **Go to Connectors settings** opens **Password Vaults** for you.)
2. Under the assistant that needs sign-in access, open **Select vaults** (1), check the vault, and click **Grant** (2). Several assistants can share a vault, or you can scope dedicated vaults to individual assistants.

![Grant Vault Access dialog with the vault selector (1) and Grant (2) highlighted](images/grant-vault-selected.webp)

## Test safe browser sign-in and manage access

Make sure the login item in your vault has a saved **Website URL**, then test it from your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview):

> Open the shared browser, go to my test site, and sign in using the saved login from my vault.

Watch the shared browser confirm the domain and fill the credentials directly into the page.

**Revoke an assistant's access**: Reopen **Sandbox → ⋮ → Grant Vault Access**, uncheck the vault under that assistant, and click **Grant**.

**Rename or delete a saved vault**: In **Connect → Password Vaults**, click a connection's name to rename it, or open its ⋮ menu and confirm **Delete**.
