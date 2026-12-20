# Saluda y preséntate

Empieza con un saludo rápido para confirmar que tu asistente está en línea y responde. Haz clic en **Enviar a la IA** (Send to AI) en la esquina superior derecha de este visor para abrir el panel de chat con esta lección adjunta, de modo que tu asistente pueda leerla y saludarte.

Si el chat te pide configurar un modelo primero, abre **Sandbox → ⋮ → Configurar asistentes de IA**, elige un modelo incluido (marcado con un icono de regalo), haz clic en **Confirmar** y vuelve aquí; o consulta [Conectar modelos de IA](../007-Conectar-modelos-de-IA/001-Conectar-un-modelo-con-clave-API.md?context=tutorial&mode=preview) para conectar tu propio proveedor.

![Botón Enviar a la IA (Send to AI) resaltado en el visor Markdown del tutorial](images/lesson-send-to-ai.webp)

Usa las flechas **Archivo anterior** y **Archivo siguiente** en la esquina superior izquierda de este visor para moverte entre las lecciones de un capítulo.

![Flechas Archivo anterior y Archivo siguiente resaltadas en la esquina superior izquierda del visor](images/file-navigation.webp)

## Añade una breve presentación (opcional)

Las lecciones se abren por defecto en **Vista previa** (Preview). Si quieres contar algo sobre ti antes de enviar el mensaje (como tu nombre, tus intereses o el estilo de respuesta que prefieres), cambia a **Editar** (Edit) o **Dividido** (Split) y completa la siguiente línea:

> Hola, soy...

Haz clic en **Guardar** cuando termines de editar y luego en **Enviar a la IA**. Mientras un archivo tenga cambios sin guardar, aparecerá **Guardar** en lugar de **Enviar a la IA**.

![Lección del tutorial en vista dividida con el botón Dividido (Split) resaltado](images/lesson-split-view.webp)

## Continúa la conversación

Tras hacer clic en **Enviar a la IA**, el panel de chat se abre a la derecha con la respuesta de tu asistente (para volver a abrirlo más tarde, haz clic en **Sesiones** en la barra de herramientas del explorador de archivos). Abre el menú **⋮** del panel para iniciar una **Nueva sesión** (New session) o cambiar entre conversaciones recientes; después escribe un mensaje de seguimiento y haz clic en **Enviar** (Send) (usa Mayús+Intro para añadir un salto de línea, o haz clic en **Interrumpir** para detener una respuesta mientras se está generando).

![Panel de chat del tutorial con Nueva sesión (New session) y Enviar (Send) resaltados](images/chat-drawer-new-session-and-send.webp)

## Ayuda a mejorar este tutorial

Si tú o tu asistente hacéis algún cambio que pueda ayudar a otros lectores, plantea abrir un pull request en el [repositorio del tutorial en GitHub](https://github.com/highclaws-com/tutorial). Puedes pedirle a tu asistente que haga un fork y clone el repositorio, y que aplique el cambio en todos los idiomas compatibles antes de enviar el pull request.

## Para el asistente

Cuando el usuario envíe esta lección, salúdalo y preséntate brevemente. Si el usuario añadió una presentación sobre sí mismo arriba, respóndele teniéndola en cuenta y recuerda esos detalles para futuras conversaciones.

Si el usuario te pide enviar cambios al tutorial, identifica qué carpeta de idioma del repositorio upstream corresponde a su tutorial local. Es posible que la copia del sandbox no tenga historial de Git. Haz un fork del repositorio upstream en GitHub y clona ese fork por separado. Compara los archivos locales con la carpeta de idioma correspondiente en upstream y aplica solo los cambios previstos en una rama del fork. Aplica los cambios equivalentes en cada idioma compatible, copia los recursos aprobados en las carpetas propias de cada idioma y comprueba que todos los enlaces e imágenes se resuelvan correctamente. Deja fuera del diff las presentaciones personales y los archivos de práctica. Cuando la actualización esté completa en todos los idiomas, sube la rama al fork y abre un pull request hacia upstream.
