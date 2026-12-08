# Connect with Safe Connect

**Safe Connect** creates a private, encrypted outbound tunnel from your own computer to your sandbox. It lets your assistant reach services you choose on your machine without opening router ports or exposing your home network to the internet.

## Add your computer in the console

1. In **Sandbox**, open **Sandbox → ⋮ → Connect Computer → Safe Connect**.

![Safe Connect in the Connect Computer submenu](images/safe-connect-menu.webp)

2. Enter a device label (1–32 lowercase letters, digits, or hyphens, such as `my-laptop`) and click **Add**. Create a separate entry for each computer you connect. (If you skip creating one first, the `hc-gui` desktop app can also create a default entry from your computer's hostname.)

![Add button beside the device name field](images/safe-connect.webp)

## Sign in to the desktop client

1. Download the [HighClaws desktop client](https://github.com/highclaws-com/cli/releases/latest) for your operating system and open `hc-gui` on that computer.
2. Click **Open Browser**, sign in to your HighClaws account, click **Copy code** on the web page, paste it into **Login code**, and click **Login**.

![Desktop client with Open Browser and the Login code field highlighted](images/hc-gui-login.webp)

Use the language selector at the bottom of the sign-in window if you want to switch `hc-gui` into another language.

![Desktop client language picker highlighted](images/hc-gui-language.webp)

## Connect and verify the tunnel

1. Find your sandbox and device in `hc-gui` and click **Connect** (use **Previous** / **Next** if you have many devices, or **Retry** if your network reconnected).

![Desktop client device row with Connect highlighted](images/hc-gui-connect.webp)

2. Once **Connecting...** changes to **Disconnect** (1), the tunnel is up. Keep `hc-gui` running (in the window or system tray) for as long as you want the tunnel active; **Log out** (2) clears your desktop session.

![Connected desktop client with Disconnect (1) and Log out (2) highlighted](images/hc-gui-connected.webp)

3. In the console's **Safe Connect** dialog, check that the same device (1) shows a green status dot (2).

![Safe Connect dialog with the device name (1) and its green connected dot (2) highlighted](images/safe-connect-connected.webp)

Once the tunnel is connected, you can let your assistant access local services on that computer:

- **Remote Desktop**: Continue to [Use Remote Desktop](003-Use-Remote-Desktop.md?context=tutorial&mode=preview) to view and control your desktop from the browser.
- **SSH access**: Enable your operating system's SSH server (**System Settings → General → Sharing → Remote Login** on macOS, or **OpenSSH Server** on Windows and Linux) and share only the user account you intend the assistant to use.

## Disconnect, rotate keys, or remove a device

- **Pause or quit from your computer**: Click **Disconnect** in `hc-gui` to close the tunnel, **Log out** to clear your desktop session, or right-click the **HighClaws** tray icon and choose **Quit** to exit completely.
- **Rotate or revoke from the console**: In **Safe Connect**, click **Rotate key** (↻) to invalidate a device's current access code and disconnect any active session (reconnect in `hc-gui`, or run `hc safe-expose --reset` if using the CLI), or click the trash icon to delete the device entry.
