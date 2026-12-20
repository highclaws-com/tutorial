# Conecta Weixin

Usa la aplicación personal de Weixin (WeChat) en tu teléfono; WeCom es un servicio distinto. Mantén HighClaws abierto en tu ordenador.

## Confirma la conexión en tu teléfono

1. Abre **Conectar → Apps de mensajería → Conectar** (Connect → Messaging Apps → Connect). Elige **Weixin (微信)** y haz clic en **Conectar** (Connect). HighClaws abrirá **Vincular Weixin** (Bind Weixin).

![Weixin seleccionado en Crear conector (Create Connector) con instrucciones para escanear un código QR tras hacer clic en Conectar (Connect)](images/weixin-qr-login-choice.webp)

2. En Weixin, toca **+ → Escanear** (Scan), escanea el código que aparece en tu ordenador y confirma en el teléfono. Mantén abierto el cuadro de diálogo hasta que se cierre solo y **Weixin** aparezca en **Apps de mensajería** (Messaging Apps). Si el código caduca, cierra el cuadro de diálogo y vuelve a empezar.

El escaneo aporta los datos de la cuenta y el destino de los mensajes salientes: no hace falta pegar ningún token ni rellenar una lista de remitentes.

## Prueba la conversación

[Asigna el conector de Weixin guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview). Desde el teléfono con el que confirmaste el escaneo, abre la conversación con el bot y envía «¿Puedes responder aquí?». Envía primero un mensaje para que el bot tenga una conversación a la que contestar.

Si el conector ya está guardado, revisa **Sandboxes vinculados** (Linked Sandboxes) antes de escanear de nuevo. Si la sesión ha caducado, desconecta y elimina la entrada anterior, repite el escaneo y asigna la nueva entrada.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
