# Route browser traffic through your computer

Some websites block cloud data-center IP addresses or show region-specific pages. **Egress Proxy** routes your sandbox's [shared browser](../003-Shared-Web-Browser/001-Work-Together-in-a-Browser-Tab.md?context=tutorial&mode=preview) out through your own computer's internet connection over an encrypted WireGuard tunnel.

## Ask your assistant to set up Egress Proxy

Once Safe Connect is established and the assistant can sign in to your computer, ask your cloud assistant to configure Egress Proxy using your computer's internet connection. The assistant can open the **Egress Proxy** dialog, fill in the connection details, and run the required `hc proxy` command on your computer. If you have a local AI agent on that computer, the cloud assistant can give it the setup instructions and coordinate the connection.

Copy this prompt to your Home Page:

> Set up Egress Proxy through my connected computer so the shared browser uses my computer's internet connection. Open the Egress Proxy dialog, use the `hc proxy` command from the HighClaws CLI instructions, and tell me if you need my local AI agent or any information from me.

When the assistant finishes, open a tab in the shared browser and visit an IP-check page. Turn off **Egress Switch** when you are done.

## Set up Egress Proxy yourself

1. Install the `hc` command-line tool from [HighClaws CLI Releases](https://github.com/highclaws-com/cli/releases/latest) on the computer whose network connection you want to share.
2. In **Sandbox**, expand your sandbox row and open **Browser → ⋮ → Egress Proxy**.

![Browser row menu with Egress Proxy highlighted](images/browser-menu.webp)

3. Run `hc proxy` in a terminal on your computer. When prompted, copy and paste **Server WireGuard Endpoint** and **Server WireGuard Public Key** from the console dialog into your terminal.
4. `hc proxy` prints a **Client WireGuard Public Key**. Paste that key into **Client WireGuard Public Key** in the dialog, turn on **Egress Switch**, and wait for the status badge to show **Connected**.

![Browser Egress Proxy dialog with Egress Switch highlighted](images/egress-proxy.webp)

Open a tab in the shared browser and visit an IP-check page to confirm traffic now exits from your computer's network. When finished, turn off **Egress Switch** and stop `hc proxy` in your terminal.

## Other browser row actions

The same **Browser** row ⋮ menu also provides:

- **Raw Stream**: Opens the live browser video feed directly without the viewer wrapper.
- **Close All Tabs**: Closes every open tab in the shared browser after confirmation (check that your assistant is not mid-task first).

Next chapter: [Manage Your Sandbox and Account](../011-Manage-Your-Sandbox-and-Account/001-Restart-and-Check-Your-Sandbox.md?context=tutorial&mode=preview).
