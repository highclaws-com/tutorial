# Conecta Discord

Necesitas permiso para añadir aplicaciones a un servidor de Discord. Empieza en un canal donde puedas ver y enviar mensajes.

## Crea el bot

1. En el [Discord Developer Portal](https://discord.com/developers/applications), elige **New Application**, ponle nombre, acepta los términos y haz clic en **Create**.
2. Abre **Bot → Privileged Gateway Intents**. Activa **Server Members Intent** y **Message Content Intent**, y pulsa **Save Changes**. Puedes dejar desactivado **Presence Intent**.
3. En **Bot**, busca **Token**. Para un bot nuevo, haz clic en **Reset Token** y copia el token de inmediato. Restablecer un token existente invalida el anterior.

## Añade el bot a tu servidor

1. Abre **Installation**, activa **Guild Install** y elige **Discord Provided Link** en **Install Link**.
2. En **Default Install Settings → Guild Install**, selecciona `applications.commands` y `bot`. Concede al bot **View Channels**, **Send Messages** y **Read Message History**. Añade **Send Messages in Threads** si piensas usar hilos.

![Pantalla Default Install Settings de Discord con applications.commands y bot bajo Guild Install y Send Messages seleccionado](images/discord-guild-install-scopes.webp)

El [ejemplo de Discord](https://docs.discord.com/developers/quick-start/getting-started) muestra dónde configurar los ámbitos (scopes). Añade los demás permisos anteriores, guarda los cambios y copia **Install Link**. Ábrelo, elige **Add to Server**, selecciona tu servidor y autoriza el bot.

## Elige quién puede chatear

1. En la aplicación de escritorio de Discord, activa **Ajustes de usuario → Avanzado → Modo desarrollador** (User Settings → Advanced → Developer Mode). Haz clic derecho en tu nombre y elige **Copiar ID de usuario** (Copy User ID). Para limitar el bot a un canal, haz clic derecho en ese canal y elige **Copiar ID del canal** (Copy Channel ID).
2. Abre **Conectar → Apps de mensajería → Conectar → Discord** (Connect → Messaging Apps → Connect → Discord). Pega el **Token del bot** (Bot Token). En **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot) y pega tu ID numérico en **Usuarios permitidos** (Allowed Users).
3. Deja **Roles permitidos** (Allowed Roles) en blanco para uso personal. Para dar acceso por rol, usa los ID numéricos de rol. **Canales permitidos** (Allowed Channels) limita en qué canales responde el bot. **Canal principal** (Home Channel) es el destino numérico para las publicaciones programadas.

![Opciones avanzadas (Advanced options) de Discord con un ID de usuario permitido y campos independientes para Roles permitidos (Allowed Roles) y Canales permitidos (Allowed Channels)](images/discord-user-and-channel-access.webp)

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).

En el canal del servidor, escribe `@`, elige tu bot y pregúntale «¿Puedes ver este mensaje?». HighClaws reserva los mensajes directos de Discord para el emparejamiento; incluso los usuarios aprobados chatean en el servidor. Si el bot aparece desconectado, revisa el token y ambos intents. Si está conectado pero no responde, comprueba los permisos del canal y tus ID de usuario y de canal.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
