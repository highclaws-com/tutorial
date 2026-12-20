# Conecta Lark o Feishu

Usa la consola de desarrolladores correspondiente a tu espacio de trabajo: [Lark](https://open.larksuite.com/app) o [Feishu](https://open.feishu.cn/app). Es posible que necesites la aprobación de un administrador para publicar la aplicación.

## Crea la aplicación y conéctala antes de suscribirte

1. Crea una aplicación interna de empresa, ponle nombre y añade la capacidad **Bot**.
2. En **Permission Management**, solicita `im:message` para recibir mensajes e `im:message:send_as_bot` para responder. Añade `im:resource` para archivos adjuntos, y `im:chat` e `im:chat:readonly` para detalles de grupos.
3. Abre **Credentials & Basic Info**. Copia el **App ID** que empieza por `cli_` y el **App Secret**.
4. En HighClaws, abre **Conectar → Apps de mensajería → Conectar → 飞书/Lark** (Connect → Messaging Apps → Connect → 飞书/Lark). **Dominio** (Domain) aparece inicialmente en **飞书**: para un espacio de trabajo internacional, cambia a **Lark**. Pega ambos valores de la misma aplicación en **ID de la aplicación** (App ID) y **Secreto de la app** (App Secret).

![Dominio internacional Lark seleccionado junto a 飞书 con los campos ID de la aplicación (App ID) y Secreto de la app (App Secret)](images/lark-domain-and-app-credentials.webp)

Para acceso privado, despliega **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot) e introduce tu Open ID `ou_…` en **Usuarios permitidos** (Allowed Users). Pide al administrador de la aplicación el ID correspondiente a esta app concreta. Para uso en grupos, incluye el Open ID de cada remitente autorizado. **Canal principal** (Home Channel) admite un ID de chat `oc_…` para publicaciones programadas.

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview). Mantén el sandbox en marcha: la consola de desarrolladores comprueba si hay una conexión activa al guardar la suscripción.

## Suscríbete a los eventos y publica

1. De vuelta en **Events and Callbacks → Event Configuration**, elige la opción de conexión persistente (**WebSocket**). Suscríbete a `im.message.receive_v1` y guarda.
2. Si utilizas tarjetas interactivas de aprobación, abre **Callback Configuration**, elige el mismo tipo de conexión y añade allí `card.action.trigger`.
3. Crea y publica una versión. Inclúyete a ti y a tus probadores en su alcance de disponibilidad y espera cualquier aprobación necesaria. Vuelve a publicar cada vez que cambies permisos o suscripciones más adelante.

Envía un mensaje directo al bot. Para probar en un grupo, añade el bot al grupo y menciónalo con `@` desde una cuenta autorizada. Si no puedes guardar la conexión, comprueba primero **Dominio** (Domain), las credenciales de la aplicación y **Sandboxes vinculados** (Linked Sandboxes).

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
