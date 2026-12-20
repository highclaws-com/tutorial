# Connect with Safe Connect

**Safe Connect** gives your cloud assistant an encrypted connection to your local computer. It can replace a local AI, keeping your task context in one place in the cloud instead of syncing it across devices. The connection is private and anonymous.

## Add your computer in the console

1. In **Sandbox**, open **Sandbox → ⋮ → Connect Computer → Safe Connect**.

![Connect Computer submenu with Safe Connect highlighted](images/connect-computer-safe-connect-menu.webp)

2. Enter a device label (1–32 lowercase letters, digits, or hyphens, such as `my-laptop`) and click **Add**. Create a separate entry for each computer you connect. (If you skip creating one first, the `hc-gui` desktop app can also create a default entry from your computer's hostname.)

![Add button beside the device name field](images/safe-connect.webp)

## Sign in to the desktop client

1. Download the [HighClaws desktop client](https://github.com/highclaws-com/cli/releases/latest) for your operating system and open `hc-gui` on that computer.
2. Click **Open Browser**, sign in to your HighClaws account, click **Copy code** on the web page, paste it into **Login code**, and click **Login**.

![Desktop client with Open Browser and the Login code field highlighted](images/hc-gui-login.webp)

Use the language selector at the bottom of the sign-in window if you want to switch `hc-gui` into another language.

## Connect and verify the tunnel

1. Find your sandbox and device in `hc-gui` and click **Connect** (use **Previous** / **Next** if you have many devices, or **Retry** if your network reconnected).

![Desktop client device row with Connect highlighted](images/hc-gui-connect.webp)

2. Once **Connecting...** changes to **Disconnect** (1), the tunnel is up. Keep `hc-gui` running (in the window or system tray) for as long as you want the tunnel active; **Log out** (2) clears your desktop session.

![Connected desktop client with Disconnect (1) and Log out (2) highlighted](images/hc-gui-disconnect-and-log-out.webp)

3. In the console's **Safe Connect** dialog, check that the same device shows a green status dot.

![Safe Connect dialog with the connected device and its green status dot highlighted](images/safe-connect-device-connected.webp)

`hc-gui` is only a thin connector: it keeps the tunnel open from its window or the system tray. The green dot means the tunnel is up. It doesn't mean your assistant can sign in to your computer yet, so set that up next.

## Let your assistant sign in with SSH

Your assistant signs in to your computer through **SSH**, a standard way to use a computer remotely. SSH has to be turned on at the computer itself. The easiest way is to ask your cloud assistant.

On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), send:

> My computer is connected through Safe Connect. Help me turn on SSH on it, then check that you can sign in. If my SSH is not ready, please instruct me how to set it up locally.

Your assistant may ask for the user name and password of the account it should use. Until SSH is on, it can only guide you. If you have a local AI agent on that computer, tell your cloud assistant; it can give you a prompt to paste into the local agent.

**Technical setup:** On macOS, turn on **Remote Login** in **System Settings → General → Sharing**. On Debian or Ubuntu, run `sudo apt install openssh-server`. On Windows, follow the [Windows SSH server steps](https://github.com/highclaws-com/cli#windows-ssh-server). If you prefer the CLI, disconnect `hc-gui`, copy the endpoint from **Safe Connect**, run `hc safe-expose`, and paste the endpoint when asked. Keep the terminal open while connected.

Then ask your cloud assistant:

> Check that you can sign in to my computer over SSH.

## See your screen with Remote Desktop (optional)

Once your assistant can sign in, continue to [Use Remote Desktop](003-Use-Remote-Desktop.md?context=tutorial&mode=preview) to view and control your desktop from the browser.

## Manage the connection

| Control | What it does |
|---|---|
| **Disconnect** in `hc-gui` | Closes the tunnel. Click **Connect** to open it again. |
| **Log out** in `hc-gui` | Signs you out of the app. It doesn't close an open tunnel, so click **Disconnect** first. |
| **Quit** in the **HighClaws** tray icon's right-click menu | Closes the tunnel and exits `hc-gui`. |
| **Rotate key** (↻) in **Safe Connect** | Closes the tunnel and stops the old key from working. To reconnect from the command line, click **Copy** again, run `hc safe-expose --reset`, and paste the new value. |
| Trash icon in **Safe Connect** | Closes the tunnel and removes the device. |
