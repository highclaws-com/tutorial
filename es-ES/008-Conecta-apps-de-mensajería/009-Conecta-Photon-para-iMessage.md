# Conecta Photon para iMessage

Necesitas un número de teléfono con iMessage activado y un proyecto de Photon Spectrum. Photon proporciona la línea de iMessage a través de la cual responde tu asistente.

## Encuentra los dos números y las credenciales del proyecto

1. Abre [Photon](https://app.photon.codes/). Crea o selecciona un proyecto con **Spectrum** activado.
2. Registra tu propio número de iMessage como usuario de Spectrum y anota la línea que Photon asigna a ese usuario: tu teléfono envía el mensaje y la línea asignada lo recibe.
3. Busca el **ID de proyecto de Spectrum** (normalmente `sp-…`) y su **secreto de proyecto**. El ID de proyecto del panel es un valor distinto. Si solo ves el ID del panel, pide al propietario del proyecto las credenciales de Spectrum y tu línea asignada.

## Conecta y prueba

Abre **Conectar → Apps de mensajería → Conectar → Photon (iMessage)** (Connect → Messaging Apps → Connect → Photon (iMessage)). Introduce el ID de Spectrum en **ID del proyecto** (Project ID) y su secreto en **Secreto del proyecto** (Project Secret).

En **Opciones avanzadas** (Advanced options), desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot). En **Usuarios permitidos** (Allowed Users), escribe tu número registrado con `+` y prefijo de país, como `+12025550123`, sin espacios, paréntesis ni guiones. Deja **Canal principal** (Home Channel) en blanco para una primera prueba.

![Formulario de Photon con ID del proyecto (Project ID), Secreto del proyecto (Project Secret) y el número internacional del remitente en Usuarios permitidos (Allowed Users)](images/photon-spectrum-and-sender-number.webp)

Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview). En la app **Mensajes**, inicia un nuevo iMessage dirigido a la línea asignada y envía «¿Puedes responder aquí?». Si no responde, comprueba que iMessage envíe desde el número de teléfono registrado en lugar de una dirección de correo electrónico y que el número coincida con **Usuarios permitidos**.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
