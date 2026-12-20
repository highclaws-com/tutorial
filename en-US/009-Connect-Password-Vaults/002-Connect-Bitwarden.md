# Connect Bitwarden

Connect a Bitwarden vault so your assistant can fill website sign-ins in the shared browser. Use a dedicated vault or account containing only the logins your assistant needs.

## Copy your Bitwarden API key

Sign in to your Bitwarden web vault, open **Settings → Security → Keys → View API Key**, and enter your master password to view your personal API credentials.

## Save the Bitwarden connection

Open **Connect → Password Vaults → Connect** and choose **Bitwarden**:

| Field | What to enter |
|---|---|
| **Client ID** | Personal API client ID starting with `user.`. |
| **Client Secret** | Matching personal API client secret. |
| **Master Password** | Master password that unlocks this vault (click the eye icon to verify your paste). |
| **Server URL** (under **Advanced options**) | Keep the default value for US Bitwarden cloud, or enter your EU Bitwarden or self-hosted HTTPS vault URL. |

![Bitwarden form filled with sample values and Connect highlighted](images/bitwarden-filled.webp)

Click **Connect** to save the vault, then [grant vault access to your assistant](001-Save-and-Grant-a-Password-Vault.md?context=tutorial&mode=preview) and test a login item that includes a saved website URL. If a Bitwarden session expires later, reopen **Sandbox → ⋮ → Grant Vault Access** and click **Grant** to refresh it.

Done connecting a password vault? Continue to [Connect Your Computer](../010-Connect-Your-Computer/001-Sync-Files-with-Your-Computer.md?context=tutorial&mode=preview).
