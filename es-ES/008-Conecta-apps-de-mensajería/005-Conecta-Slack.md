# Conecta Slack

Necesitas permiso para instalar aplicaciones en tu espacio de trabajo de Slack. Mantén Slack y HighClaws abiertos en pestañas separadas: vas a copiar dos tokens distintos de la misma aplicación.

## Crea una aplicación de Slack para mensajes en canales

El **Manifiesto de la aplicación de Slack** (Slack App Manifest) que se muestra en HighClaws utiliza la vista anterior de Assistant de Slack. Para una aplicación nueva, usa la opción **From scratch** de Slack y elige **Agent** si Slack te pide seleccionar una experiencia de mensajería.

1. Abre [Your Apps](https://api.slack.com/apps) y elige **Create New App → From scratch**. Ponle nombre al bot, selecciona el espacio de trabajo y haz clic en **Create App**.
2. Ve a **OAuth & Permissions → Scopes → Bot Token Scopes**. Añade `chat:write` para responder, `app_mentions:read` para menciones, y `channels:read`, `channels:history` y `users:read` para canales públicos y miembros. Añade `groups:history` para canales privados. Para archivos, añade `files:read` y `files:write`.
3. En **Socket Mode**, activa **Enable Socket Mode**. Pon el nombre `bot-socket` al token de nivel de aplicación, añade `connections:write` y haz clic en **Generate**. Copia el token `xapp-`. Si no aparece el cuadro de creación, usa **Basic Information → App-Level Tokens**.
4. En **Event Subscriptions**, activa **Enable Events**. En **Subscribe to bot events**, añade `app_mention` y `message.channels` (y `message.groups` para canales privados). Haz clic en **Save Changes**.
5. Abre **Install App → Install to Workspace** y haz clic en **Allow**. Copia el **Bot User OAuth Token** que empieza por `xoxb-` en **OAuth & Permissions**. Si Slack solicita aprobación de un administrador, espera a que la apruebe antes de continuar.

## Introduce cada token en su campo en HighClaws

Abre **Conectar → Apps de mensajería → Conectar → Slack** (Connect → Messaging Apps → Connect → Slack). Pega `xoxb-…` en **Token del bot** (Bot Token) y `xapp-…` en **Token de la aplicación** (App Token).

En Slack, abre tu perfil y elige **⋮ → Copiar ID de miembro** (Copy member ID). En **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot) y pega ese ID `U…` o `W…` en **Usuarios permitidos** (Allowed Users). Para publicaciones programadas, haz clic en el nombre del canal de Slack y copia su ID de canal en **Canal principal** (Home Channel).

![Conector de Slack con xoxb en Token del bot (Bot Token), xapp en Token de la aplicación (App Token) y un ID de miembro en Usuarios permitidos (Allowed Users)](images/slack-bot-app-tokens-and-member.webp)

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview). En Slack, invita al bot con `/invite @your-bot`, eligiendo su nombre real. Menciónalo y pregúntale «¿Cuánto es dos más dos?». Si no responde, revisa si está en el canal, Socket Mode y el evento del canal. Vuelve a instalar la aplicación de Slack después de cambiar permisos o eventos.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
