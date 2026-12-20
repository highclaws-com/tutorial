# Conecta LINE

LINE envía los mensajes entrantes a una dirección HTTPS pública llamada webhook. Primero configurarás la cuenta y después obtendrás esa dirección desde tu sandbox en ejecución.

## Crea el canal de Messaging API

1. Sigue la [guía de configuración de cuentas de LINE](https://developers.line.biz/en/docs/messaging-api/getting-started/) para crear una cuenta oficial de LINE (LINE Official Account) o selecciona una que gestiones en [LINE Official Account Manager](https://manager.line.biz/).
2. En **Settings → Messaging API**, activa la Messaging API. Elige con cuidado el proveedor (provider) propietario del canal, ya que LINE hace que esa elección sea permanente.
3. Inicia sesión en la [LINE Developers Console](https://developers.line.biz/console/) con la misma cuenta, selecciona ese proveedor y abre el canal de Messaging API recién creado.
4. En **Basic settings**, copia **Channel secret** y **Your user ID**. En **Messaging API → Channel access token (long-lived)**, haz clic en **Issue** y copia el token.

## Guarda las credenciales

Abre **Conectar → Apps de mensajería → Conectar → LINE** (Connect → Messaging Apps → Connect → LINE). Pega el token en **Token de acceso del canal** (Channel Access Token) y el secreto en **Secreto del canal** (Channel Secret). En **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot) e introduce tu ID de usuario `U…` en **Usuarios permitidos** (Allowed Users). Usa el mismo ID en **Canal principal** (Home Channel) si quieres recibir mensajes programados.

![Formulario de LINE con Token de acceso del canal (Channel Access Token), Secreto del canal (Channel Secret) y un ID de usuario de LINE de ejemplo en Usuarios permitidos (Allowed Users)](images/line-channel-credentials-and-user.webp)

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).

## Proporciona la dirección del webhook a LINE

Pide al asistente asignado en HighClaws que te ayude con la dirección pública. Por ejemplo:

> Comprueba si mi webhook de LINE está escuchando en el puerto 8646 en `/line/webhook`. Confirma el puerto y la ruta reales, y luego crea un túnel HTTPS temporal solo hacia ese punto de escucha. Dame la URL completa del webhook y mantén el túnel en marcha para mi prueba.

1. En **Messaging API → Webhook settings**, guarda la URL completa, por ejemplo `https://line.example.com/line/webhook`. Haz clic en **Verify** y activa **Use webhook**. Si la verificación falla, comprueba que el túnel esté en marcha y que la dirección incluya la ruta exactamente una vez.
2. Desactiva **Auto-reply messages** y **Greeting messages** en los ajustes de la cuenta oficial. Escanea con LINE el código QR para añadir la cuenta como amiga en la pestaña **Messaging API**, agrégala y envía «Hola».
3. Una dirección temporal deja de funcionar cuando se cierra su túnel. Para un uso habitual, [publica en tu propio dominio](../006-Crea-páginas-y-sitios-web/004-Publica-en-tu-propio-dominio.md?context=tutorial&mode=preview), actualiza la URL del webhook y verifica de nuevo.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
