# Publish on your own domain

Once your site looks right in [Build and preview a website](003-Build-and-Preview-a-Website.md?context=tutorial&mode=preview), you can publish it at your own domain name with **Cloudflare Tunnel**. Cloudflare handles HTTPS certificates and routing automatically, with no firewall rules or server setup required.

## Get a domain into Cloudflare

If your domain is already active in Cloudflare, skip ahead to **Connect your domain with Cloudflare Tunnel**.

- **Need a domain?** [Cloudflare Registrar](https://dash.cloudflare.com) (**Domain Registration → Register Domains**) sells domains at wholesale cost and adds them straight to Cloudflare with zero DNS setup. Budget registrars like [Porkbun](https://porkbun.com), [Spaceship](https://www.spaceship.com), and [Namecheap](https://www.namecheap.com) also work well. Always check the **renewal price** alongside first-year promos.
- **Bought your domain elsewhere?** Sign in to [Cloudflare](https://dash.cloudflare.com), click **Add a domain**, enter your domain on the **Free** plan, and copy the **two Cloudflare nameservers** shown. Paste those two nameservers under **Custom nameservers** at your registrar, save, and wait until Cloudflare marks the domain **Active**.

## Connect your domain with Cloudflare Tunnel

1. In the Cloudflare dashboard sidebar, open **Zero Trust** (the Free plan works), go to **Networks → Connectors** (or **Tunnels**), and click **Create a tunnel**.
2. Choose **Cloudflared**, name the tunnel (such as `my-website`), and save.
3. On the install screen, select **Linux** / **Debian** and copy only the tunnel token: the long `eyJ...` string after `--token`. Treat this token like a password.
4. Send this prompt on your [Home Page](../001-Quick-Start/003-Open-Your-Home-Page.md?context=tutorial&mode=preview):

> Publish my website in `/worktrees/practice/my-website` using this Cloudflare Tunnel token:
>
> `<paste your tunnel token here>`
>
> Keep both the website server and Cloudflare Tunnel running automatically across sandbox restarts, and tell me which localhost port to enter in Cloudflare.

5. Once the assistant confirms the tunnel is live and Cloudflare shows **Healthy** (or **Connected**), open **Published application routes** (or **Public Hostname**), click **Add a published application route**, and save:

| Field | What to enter |
|---|---|
| **Subdomain** | Leave blank for your root domain (`example.com`), or enter `www` / `blog` for a subdomain. |
| **Domain** | Select your active Cloudflare domain. |
| **Service Type** | `HTTP` |
| **URL** | `localhost:` plus the port from your assistant (such as `localhost:8080`). |

Open `https://yourdomain.com` in any browser to see your live HTTPS site.

## Update your site or rotate a tunnel token

To update your published site later, describe the change on your Home Page and refresh your domain:

> Add a weekend dessert section to `/worktrees/practice/my-website` and reload the web server if needed.

Your site stays online whenever your sandbox is running. If a tunnel token is ever exposed, delete that tunnel in Cloudflare, create a fresh one, and send the new token to your assistant.

Next chapter: [Connect AI Models](../007-Connect-AI-Models/001-Connect-a-Model-with-an-API-Key.md?context=tutorial&mode=preview).
