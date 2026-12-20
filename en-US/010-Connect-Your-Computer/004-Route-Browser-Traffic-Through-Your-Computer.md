# Route browser traffic through your computer

Some websites block cloud data-center IP addresses or show region-specific pages. **Egress Proxy** routes your sandbox's [shared browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview) out through your own computer's internet connection over an encrypted WireGuard tunnel.

Choose one of the two setup methods below: ask your assistant, or set it up yourself.

## Ask your assistant to set up Egress Proxy

First, [connect your computer with Safe Connect](002-Connect-with-Safe-Connect.md?context=tutorial&mode=preview) and check that your assistant can sign in to it. Then send this prompt on your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview):

> Set up Egress Proxy so the shared browser uses my connected computer's internet connection. Tell me if you need anything from me, then check that websites see my computer's IP address.

Your assistant starts the proxy on your computer and switches the shared browser over to it. It may first ask whether that computer has its own AI agent, or for a connection detail from the console. The shared browser restarts during the switch, so finish anything you have open there.

Keep your computer on and online while you use Egress Proxy, or the shared browser can't load pages. When you're done, open **Browser → ⋮ → Egress Proxy** and turn off **Egress Switch**. Then stop the proxy on your computer: ask your assistant to stop it, or stop `hc proxy` yourself if you started it from a terminal.

## Set up Egress Proxy yourself

1. Install the `hc` command-line tool from [HighClaws CLI Releases](https://github.com/highclaws-com/cli/releases/latest) on the computer whose network connection you want to share.
2. In **Sandbox**, expand your sandbox row and open **Browser → ⋮ → Egress Proxy**.

![Browser row menu with Egress Proxy highlighted](images/browser-menu.webp)

3. Run `hc proxy` in a terminal on your computer. When prompted, copy and paste **Server WireGuard Endpoint** and **Server WireGuard Public Key** from the console dialog into your terminal. If it also asks for a **WireGuard Preshared Key**, press Enter to skip this optional key.
4. `hc proxy` prints a **Client WireGuard Public Key**. Paste that key into **Client WireGuard Public Key** in the dialog, turn on **Egress Switch**, and wait for the status badge to show **Connected**. You can leave **Advanced options** closed; it only holds the optional preshared key.

![Browser Egress Proxy dialog with Egress Switch highlighted above the collapsed Advanced options](images/egress-proxy.webp)

Open a tab in the shared browser and visit an IP-check page to confirm traffic now exits from your computer's network. When finished, turn off **Egress Switch** and stop `hc proxy` in your terminal.

## Other browser row actions

The same **Browser** row ⋮ menu also provides:

- **Raw Stream**: Opens the live browser video feed directly without the viewer wrapper.
- **Close All Tabs**: Closes every open tab in the shared browser after confirmation (check that your assistant is not mid-task first).

Next chapter: [Manage Your Sandbox and Account](../011-Manage-Your-Sandbox-and-Account/001-Restart-and-Check-Your-Sandbox.md?context=tutorial&mode=preview).
