# Conecta Telegram

## Crea tu bot en Telegram

1. Abre [@BotFather](https://t.me/BotFather), pulsa **Iniciar** (Start) y envía `/newbot`.
2. Dale al bot un nombre visible y un nombre de usuario disponible que termine en `bot`. Guarda el enlace de tu nuevo bot y copia el token de la API HTTP en privado.
3. Para un bot personal, escribe a [@userinfobot](https://t.me/userinfobot) y copia tu ID numérico de usuario. Nunca le envíes el token de tu bot.

## Conecta tu cuenta

Abre **Conectar → Apps de mensajería → Conectar → Telegram** (Connect → Messaging Apps → Connect → Telegram). Pega el **Token del bot** (Bot Token) completo, incluidos los dígitos anteriores a los dos puntos. En **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot) e introduce tu ID de usuario en **Usuarios permitidos** (Allowed Users) usando solo dígitos. El número al principio del token identifica al bot.

Si solo hay un usuario permitido, HighClaws usa ese ID como **Canal principal** (Home Channel) si se deja vacío. Si das acceso a varias personas, introduce aquí un ID numérico de usuario para los mensajes programados. **Nombre del canal principal** (Home Channel Name) es una etiqueta opcional.

![Formulario de Telegram con Token del bot (Bot Token), un ID numérico en Usuarios permitidos (Allowed Users) y la opción Permitir que cualquiera use este bot (Let anyone use this bot) desmarcada](images/telegram-private-user.webp)

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview). Abre el enlace del nuevo bot, pulsa **Iniciar** y envía «¿Qué día es hoy?».

## Usa el bot en un grupo

Invita al bot al grupo y responde directamente a uno de sus mensajes. Si no detecta las menciones con `@` habituales, abre **@BotFather**, envía `/mybots`, selecciona tu bot y elige **Bot Settings → Group Privacy → Turn off**. Esto permite que el bot vea todos los mensajes del grupo. Quítalo del grupo y vuelve a añadirlo para que el cambio surta efecto. Menciona al bot desde una cuenta autorizada.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
