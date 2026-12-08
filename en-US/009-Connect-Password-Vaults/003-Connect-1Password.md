# Connect 1Password

Connect a 1Password **Service Account** scoped to a dedicated shared vault so your assistant can access only the website logins placed in that vault.

## Create a 1Password service account

Sign in to [1Password.com](https://my.1password.com/), create a **Service Account** for your assistant, grant it read access only to the vault holding the logins you want to share, and copy the `ops_...` service account token when displayed.

## Save the 1Password connection

Open **Connect → Password Vaults → Connect**, select **1Password**, paste the `ops_...` token into **Service Account Token**, and click **Connect**.

![1Password form filled with sample token and Connect highlighted](images/1password-filled.webp)

Your saved vault (1) appears in **Password Vaults** with only the beginning and end of its token shown.

![Saved 1Password entry (1) highlighted in Password Vaults](images/1password-saved.webp)

## Grant access and test

[Grant the saved vault to your assistant](001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) in **Sandbox → ⋮ → Grant Vault Access** and ask your assistant to sign in to a site saved in that vault. If an item is not found, verify that the service account has read access to that vault and that the login item includes a **Website URL**. When deleting a 1Password connection later, also revoke the service account token in 1Password if you want to retire it completely.

Next chapter: [Connect Your Computer](../010-Connect-Your-Computer/001-Sync-Files-with-Your-Computer.md?context=tutorial&mode=preview).
