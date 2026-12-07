# Use Remote Desktop

Once your computer is linked through [Safe Connect](002-Connect-with-Safe-Connect.md?context=tutorial&mode=preview), you and your assistant can view and control your computer's desktop through your sandbox's built-in **Remote Desktop** gateway.

## Turn on Remote Desktop and pair your computer

1. Open **Sandbox → ⋮ → Connect Computer → Remote Desktop** and turn on **Allow sandbox to proxy remote desktop**.

![Remote Desktop dialog with the proxy toggle highlighted](images/remote-desktop.webp)

2. Wait a few seconds for **Control Panel** to become active, then click the copy button beside the setup prompt and paste that prompt to your assistant on the [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview).

![Copy button beside the Remote Desktop setup prompt](images/remote-desktop-controls.webp)

3. Make sure your computer's own screen-sharing or remote-desktop service is enabled (**Screen Sharing** on macOS, **Remote Desktop** on Windows, or an X11 VNC session on Linux) and follow your assistant's setup steps.
4. Click **Control Panel** in the **Remote Desktop** dialog and select the connection your assistant created to verify you can see and operate your computer's screen in the browser.

## Turn off Remote Desktop when finished

Because Remote Desktop streams your live computer screen and uses extra sandbox memory while running, close your desktop tab, confirm your assistant has finished its task, and switch off **Allow sandbox to proxy remote desktop** whenever you are done. Your saved connection definitions stay ready for next time.
