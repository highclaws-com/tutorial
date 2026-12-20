# Publica en tu propio dominio

Una vez que tu sitio tenga el aspecto que buscas en [Crea y previsualiza un sitio web](003-Crea-y-previsualiza-un-sitio-web.md?context=tutorial&mode=preview), puedes publicarlo bajo tu propio nombre de dominio con **Cloudflare Tunnel**. Cloudflare se encarga automáticamente de los certificados HTTPS y del enrutamiento, sin reglas de cortafuegos ni configuración de servidor.

## Incorpora tu dominio a Cloudflare

Si tu dominio ya está activo en Cloudflare, pasa directamente a **Conecta tu dominio con Cloudflare Tunnel**.

**¿Necesitas un dominio?** [Cloudflare Registrar](https://dash.cloudflare.com) (**Domain Registration → Register Domains**) vende dominios a precio de coste y los añade directamente a Cloudflare sin tener que configurar DNS. También funcionan muy bien registradores económicos como [Porkbun](https://porkbun.com), [Spaceship](https://www.spaceship.com) y [Namecheap](https://www.namecheap.com). Comprueba siempre el **precio de renovación** además de las ofertas del primer año.

**¿Compraste tu dominio en otro sitio?** Inicia sesión en [Cloudflare](https://dash.cloudflare.com), haz clic en **Añadir un dominio** (Add a domain), introduce tu dominio en el plan **Free** y copia los **dos servidores de nombres de Cloudflare** que aparecen. Pégalos en el apartado **Servidores de nombres personalizados** (Custom nameservers) de tu registrador, guarda los cambios y espera hasta que Cloudflare marque el dominio como **Activo** (Active).

## Conecta tu dominio con Cloudflare Tunnel

1. En la barra lateral del panel de Cloudflare, abre **Zero Trust** (el plan Free sirve), ve a **Networks → Connectors** (o **Tunnels**) y haz clic en **Create a tunnel**.
2. Elige **Cloudflared**, pon un nombre al túnel (por ejemplo `my-website`) y guarda.
3. En la pantalla de instalación, selecciona **Linux** / **Debian** y copia solo el token del túnel: la cadena larga `eyJ...` que va después de `--token`. Trata este token como una contraseña.
4. Envía este prompt en tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview):

> Publica mi sitio web en `/worktrees/practice/my-website` usando este token de Cloudflare Tunnel:
>
> `<pega aquí tu token de túnel>`
>
> Mantén tanto el servidor del sitio web como Cloudflare Tunnel ejecutándose automáticamente tras los reinicios del sandbox, y dime qué puerto localhost debo introducir en Cloudflare.

5. Cuando el asistente confirme que el túnel está en marcha y Cloudflare muestre **Healthy** (o **Connected**), abre **Published application routes** (o **Public Hostname**), haz clic en **Add a published application route** y guarda:

| Campo | Qué introducir |
|---|---|
| **Subdominio** (Subdomain) | Déjalo en blanco para tu dominio raíz (`example.com`), o escribe `www` / `blog` para un subdominio. |
| **Dominio** (Domain) | Selecciona tu dominio activo en Cloudflare. |
| **Tipo de servicio** (Service Type) | `HTTP` |
| **URL** | `localhost:` seguido del puerto que te dé tu asistente (por ejemplo `localhost:8080`). |

Abre `https://yourdomain.com` en cualquier navegador para ver tu sitio HTTPS publicado.

## Actualiza tu sitio o renueva un token de túnel

Para actualizar tu sitio publicado más adelante, describe el cambio en tu página de inicio y recarga la página de tu sitio en el navegador:

> Añade una sección de postres de fin de semana a `/worktrees/practice/my-website` y recarga el servidor web si hace falta.

Tu sitio permanece en línea siempre que tu sandbox esté en marcha. Si un token de túnel queda expuesto alguna vez, elimina ese túnel en Cloudflare, crea uno nuevo y envía el nuevo token a tu asistente.

Siguiente capítulo: [Conectar modelos de IA](../007-Conectar-modelos-de-IA/001-Conectar-un-modelo-con-clave-API.md?context=tutorial&mode=preview).
