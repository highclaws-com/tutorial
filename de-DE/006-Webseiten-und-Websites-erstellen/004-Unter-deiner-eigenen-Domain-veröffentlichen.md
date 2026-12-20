# Unter deiner eigenen Domain veröffentlichen

Sobald deine Website in [Website erstellen und Vorschau anzeigen](003-Website-erstellen-und-Vorschau-anzeigen.md?context=tutorial&mode=preview) wie gewünscht aussieht, kannst du sie mit **Cloudflare Tunnel** unter deinem eigenen Domainnamen veröffentlichen. Cloudflare kümmert sich automatisch um HTTPS-Zertifikate und Routing – ganz ohne Firewall-Regeln oder Server-Einrichtung.

## Eine Domain zu Cloudflare bringen

Wenn deine Domain bereits aktiv bei Cloudflare liegt, springe direkt zu **Deine Domain mit Cloudflare Tunnel verbinden**.

**Du brauchst noch eine Domain?** [Cloudflare Registrar](https://dash.cloudflare.com) (**Domain Registration → Register Domains**) verkauft Domains zum Einkaufspreis und bindet sie ohne DNS-Einrichtung direkt in Cloudflare ein. Günstige Registrare wie [Porkbun](https://porkbun.com), [Spaceship](https://www.spaceship.com) und [Namecheap](https://www.namecheap.com) funktionieren ebenfalls gut. Achte neben Rabatten im ersten Jahr immer auf den **Verlängerungspreis**.

**Hast du deine Domain woanders gekauft?** Melde dich bei [Cloudflare](https://dash.cloudflare.com) an, klicke auf **Domain hinzufügen** (Add a domain), füge deine Domain im Tarif **Free** hinzu und kopiere die **zwei angezeigten Cloudflare-Nameserver**. Trage diese beiden Nameserver bei deinem Registrar unter **Benutzerdefinierte Nameserver** (Custom nameservers) ein, speichere und warte, bis Cloudflare die Domain als **Aktiv** (Active) anzeigt.

## Deine Domain mit Cloudflare Tunnel verbinden

1. Öffne in der Seitenleiste des Cloudflare-Dashboards **Zero Trust** (der Tarif Free reicht aus), gehe zu **Networks → Connectors** (oder **Tunnels**) und klicke auf **Create a tunnel**.
2. Wähle **Cloudflared**, gib dem Tunnel einen Namen (zum Beispiel `my-website`) und speichere.
3. Wähle auf der Installationsseite **Linux** / **Debian** und kopiere nur den Tunnel-Token: die lange Zeichenfolge `eyJ...` nach `--token`. Behandle diesen Token wie ein Passwort.
4. Sende diesen Prompt auf deiner [Startseite](../001-Schnellstart/003-Deine-Startseite-öffnen.md?context=tutorial&mode=preview):

> Veröffentliche meine Website in `/worktrees/practice/my-website` mit diesem Cloudflare-Tunnel-Token:
>
> `<deinen Tunnel-Token hier einfügen>`
>
> Halte sowohl den Website-Server als auch den Cloudflare Tunnel über Sandbox-Neustarts hinweg automatisch aktiv und nenne mir den localhost-Port, den ich in Cloudflare eintragen soll.

5. Sobald der Assistent bestätigt, dass der Tunnel läuft, und Cloudflare **Healthy** (oder **Connected**) anzeigt, öffne **Published application routes** (oder **Public Hostname**), klicke auf **Add a published application route** und speichere:

| Feld | Was du eingibst |
|---|---|
| **Subdomain** | Für deine Root-Domain (`example.com`) leer lassen oder `www` / `blog` für eine Subdomain eintragen. |
| **Domain** | Wähle deine aktive Cloudflare-Domain aus. |
| **Diensttyp** (Service Type) | `HTTP` |
| **URL** | `localhost:` plus den Port von deinem Assistenten (zum Beispiel `localhost:8080`). |

Öffne `https://yourdomain.com` in einem beliebigen Browser, um deine veröffentlichte HTTPS-Website anzusehen.

## Deine Website aktualisieren oder einen Tunnel-Token erneuern

Um deine veröffentlichte Website später zu aktualisieren, beschreibe die Änderung auf deiner Startseite und lade die Website unter deiner Domain neu:

> Füge zu `/worktrees/practice/my-website` einen Bereich für Wochenend-Desserts hinzu und lade den Webserver bei Bedarf neu.

Deine Website bleibt online, solange deine Sandbox läuft. Falls ein Tunnel-Token jemals nach außen gelangt, lösche diesen Tunnel in Cloudflare, erstelle einen neuen und sende den neuen Token an deinen Assistenten.

Nächstes Kapitel: [KI-Modelle verbinden](../007-KI-Modelle-verbinden/001-Modell-mit-API-Schlüssel-verbinden.md?context=tutorial&mode=preview).
