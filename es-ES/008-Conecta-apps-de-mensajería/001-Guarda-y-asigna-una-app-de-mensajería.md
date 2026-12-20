# Guarda y asigna una app de mensajería

Un conector guarda los datos que HighClaws necesita para comunicarse con tu bot. En **Sandbox** eliges qué asistente atiende ese bot. Asegúrate de tener un sandbox en estado **Listo** (Ready) con un asistente operativo antes de hacer pruebas.

## Elige una app de mensajería

Abre la guía de tu app en una segunda pestaña. Te explica paso a paso cómo obtener los datos necesarios y enviar tu primer mensaje.

- [Conecta Discord](002-Conecta-Discord.md?context=tutorial&mode=preview)
- [Conecta Buzz](003-Conecta-Buzz.md?context=tutorial&mode=preview)
- [Conecta Telegram](004-Conecta-Telegram.md?context=tutorial&mode=preview)
- [Conecta Slack](005-Conecta-Slack.md?context=tutorial&mode=preview)
- [Conecta Lark o Feishu](006-Conecta-Lark-o-Feishu.md?context=tutorial&mode=preview)
- [Conecta Weixin](007-Conecta-Weixin.md?context=tutorial&mode=preview)
- [Conecta LINE](008-Conecta-LINE.md?context=tutorial&mode=preview)
- [Conecta Photon para iMessage](009-Conecta-Photon-para-iMessage.md?context=tutorial&mode=preview)
- O salta directamente a [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview)

## Guarda el conector

1. Abre **Conectar → Apps de mensajería** (Connect → Messaging Apps) y haz clic en **Conectar** (Connect) junto a **Actualizar** (Refresh).
2. Elige **Proveedor** (Provider) y sigue la guía de tu app. Mantén en privado los tokens y secretos: el formulario puede mostrarlos mientras escribes.
3. Cuando esté disponible, despliega **Opciones avanzadas** (Advanced options). **Permitir que cualquiera use este bot** (Let anyone use this bot) viene marcada por defecto. Para un bot privado, desmárcala e introduce tu propio ID en **Usuarios permitidos** (Allowed Users). Separa varios ID con comas y sin espacios. **Canal principal** (Home Channel) define el destino de los mensajes programados; no controla el acceso.
4. Haz clic en **Conectar** (Connect). En Weixin, completa la confirmación en el teléfono. Cuando aparezca la nueva fila, haz clic en su nombre, escribe una etiqueta como `Travel-bot` y pulsa **Intro**.

![Vista Apps de mensajería (Messaging Apps) con Travel-bot, un token oculto y la columna Sandboxes vinculados (Linked Sandboxes) vacía](images/telegram-saved-before-assignment.webp)

## Asigna el conector a un asistente

1. En **Sandbox**, abre **⋮** en la fila del sandbox que quieras y elige **Conectar app de mensajería** (Connect Messaging App).
2. Debajo del nombre de tu asistente, abre **Seleccionar conector** (Select Connector) y marca el nombre guardado. Mantén seleccionadas las demás apps que quieras que siga usando ese asistente. Cierra la lista y haz clic en **Confirmar** (Confirm).

![Cuadro de diálogo Conectar mensajería (Connect Messaging App) con Travel-bot seleccionado bajo Travel assistant y el botón Confirmar (Confirm) debajo](images/assistant-with-telegram-selected.webp)

Vuelve a tu app y envía el mensaje de prueba indicado en su guía para confirmar que el bot responde.

## Mueve o quita un bot

Un sandbox puede usar varios bots entre sus asistentes, pero un mismo bot solo puede pertenecer a un asistente a la vez, incluso entre distintos sandboxes. Para mover un bot, desmárcalo del asistente anterior, selecciónalo en el nuevo y haz clic en **Confirmar**. Para quitarlo, desmárcalo y haz clic en **Confirmar**. Si además quieres borrar el registro guardado, abre **Conectar → Apps de mensajería**, busca su fila y elige **⋮ → Eliminar → Confirmar**. Cambiar el nombre solo modifica la etiqueta; para reemplazar credenciales o ajustes de acceso, elimina el registro anterior y guarda y asigna uno nuevo.
