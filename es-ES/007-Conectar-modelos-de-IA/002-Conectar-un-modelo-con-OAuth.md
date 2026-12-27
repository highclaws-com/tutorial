# Conectar un modelo con OAuth

Algunas suscripciones de modelos te permiten iniciar sesión con tu cuenta existente del proveedor en lugar de crear una clave API. Abre **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) y elige tu proveedor.

## OpenAI Codex

1. Selecciona **OpenAI Codex (OAuth)**, haz clic en **Abrir la página de inicio de sesión** (Open the sign-in page) y aprueba el acceso en tu cuenta de OpenAI.
2. Tras aprobarlo, tu navegador redirige a `http://localhost:1455/auth/callback?code=...` y muestra una página de **«No se puede acceder a este sitio web»**. **Esa página de error es normal y esperada.** No cierres la pestaña: copia la URL completa de la barra de direcciones del navegador, pégala en **URL de retorno** (Callback URL) en la consola y haz clic en **Continuar** (Continue).

![Cuadro de diálogo de inicio de sesión de OpenAI Codex con el campo URL de retorno (Callback URL) rodeado por un contorno encima de Continuar (Continue)](images/codex-callback-url-field.webp)

3. Una vez aceptada, abre **ID del modelo predeterminado** (Default Model ID) y elige uno de los modelos `openai/...` devueltos.

Esta conexión también te permite [hablar con tu asistente por voz](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview).

## xAI Grok

1. Selecciona **xAI Grok (OAuth)**, haz clic en **Abrir la página de inicio de sesión** (Open the sign-in page) y anota el código de dispositivo de un solo uso que aparece debajo.
2. Inicia sesión en tu cuenta de xAI y aprueba ese código; luego vuelve a la consola y haz clic en **Continuar** (Continue).

![Formulario de xAI Grok con Abrir la página de inicio de sesión (Open the sign-in page) rodeado por un contorno encima de un código de dispositivo de ejemplo](images/grok-open-sign-in-page.webp)

Si ves **El inicio de sesión aún no está aprobado** (Sign-in is not approved yet), termina de confirmar en la pestaña de xAI y vuelve a hacer clic en **Continuar**.

![Cuadro de diálogo de xAI Grok con el mensaje de aprobación pendiente rodeado por un contorno encima de Continuar (Continue)](images/grok-approval-pending-message.webp)

3. Elige un identificador `grok-...` en **ID del modelo predeterminado** (Default Model ID).

## Prueba y asigna el modelo

Haz clic en **Probar conexión** (Test Connection) y luego en **Conectar** (Connect) cuando pase la prueba. Por último, [asigna el modelo guardado a tu asistente](001-Conectar-un-modelo-con-clave-API.md?context=tutorial&mode=preview) y envía un mensaje de prueba en tu página de inicio. Si alguna vez revocas el acceso en la cuenta del proveedor más adelante, crea una nueva conexión OAuth y vuelve a asignarla.

¿Ya has conectado tu modelo? Continúa con [Conecta apps de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).
