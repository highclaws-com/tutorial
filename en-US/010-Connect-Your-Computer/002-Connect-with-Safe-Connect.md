# Connect with Safe Connect

**Safe Connect** is a private, encrypted connection between your computer and your sandbox. It lets your assistant use apps or sites you choose on your computer without opening ports or exposing your computer to the internet.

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

Your assistant signs in to your computer through **SSH**, a standard way to use a computer remotely. SSH has to be turned on at the computer itself. Pick the way that suits you.

### First time? Ask your cloud assistant

On your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview), send this prompt:

> My computer is connected through Safe Connect. Help me turn on SSH on it, then check that you can sign in. If my SSH is not ready, please instruct me how to set it up locally.

Until SSH is on, your assistant can only guide you; it can't change anything on your computer. It may ask for the user name and password of the account it should use.

### Have an AI agent on that computer?

Tell your cloud assistant. It can write one prompt for you to paste into the local agent, which then turns on SSH for you.

### Set it up yourself (technical)

Turn on SSH for your operating system:

- **macOS**: Open **Apple menu → System Settings → General → Sharing** and turn on **Remote Login**.
- **Debian or Ubuntu**: Run this command in a terminal:

  ```sh
  sudo apt install openssh-server
  ```

- **Windows**: Follow the [Windows SSH server steps](https://github.com/highclaws-com/cli#windows-ssh-server) in the CLI guide.

If `hc-gui` is connected, that's all you need. If you prefer the command line, `hc safe-expose` replaces `hc-gui` and opens the same tunnel:

1. If this device is connected in `hc-gui`, click **Disconnect** there first.
2. In the console's **Safe Connect** dialog, click **Copy** beside your device.
3. On your computer, run this command (`hc` comes in the same download as `hc-gui`):

   ```sh
   hc safe-expose
   ```

4. When it asks for **Endpoint**, paste the copied value and press Enter. Nothing appears as you paste.

Keep the terminal open while you use the connection, and press Ctrl+C to close it.

### Check that your assistant can sign in

Whichever way you chose, finish by asking your cloud assistant:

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
