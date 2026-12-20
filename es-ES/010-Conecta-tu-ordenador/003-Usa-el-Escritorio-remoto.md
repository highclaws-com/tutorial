# Usa el Escritorio remoto

Una vez que tu asistente pueda iniciar sesión en tu ordenador por SSH mediante [Conexión segura](002-Conéctate-con-Conexión-segura.md?context=tutorial&mode=preview), tanto tú como tu asistente podréis ver y controlar también el escritorio de ese ordenador a través de la pasarela opcional **Escritorio remoto** (Remote Desktop) de tu sandbox.

## Activa el Escritorio remoto y vincula tu ordenador

1. Abre **Sandbox → ⋮ → Conectar ordenador → Escritorio remoto** (Connect Computer → Remote Desktop) y activa **Permitir que el sandbox actúe como proxy del escritorio remoto** (Allow sandbox to proxy remote desktop).

![Cuadro de diálogo Escritorio remoto (Remote Desktop) con el interruptor del proxy resaltado](images/remote-desktop.webp)

2. Espera unos segundos hasta que **Panel de control** (Control Panel) se active, haz clic en el botón de copia situado junto al prompt de configuración y pega y envía ese prompt a tu asistente en tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview).

![Botón de copia junto al prompt de configuración de Escritorio remoto](images/remote-desktop-controls.webp)

3. Pide a tu asistente que configure el uso compartido de pantalla o la conexión de escritorio remoto en tu ordenador. El asistente dispone de las instrucciones necesarias para tu sistema operativo y puede pedirte el nombre de usuario o la contraseña de tu ordenador antes de continuar.
4. Haz clic en **Panel de control** (Control Panel) en el cuadro de diálogo **Escritorio remoto** y selecciona la conexión que creó tu asistente para comprobar que puedes ver y manejar la pantalla de tu ordenador desde el navegador.

![Página de Escritorio remoto con la lista de conexiones en Conexiones recientes (Recent Connections) y Todas las conexiones (All Connections)](images/remote-desktop-connections.webp)

## Desactiva el Escritorio remoto cuando termines

Dado que Escritorio remoto transmite en directo la pantalla de tu ordenador y consume memoria adicional del sandbox mientras está activo, cierra la pestaña del escritorio, confirma que tu asistente ha terminado su tarea y desactiva **Permitir que el sandbox actúe como proxy del escritorio remoto** siempre que acabes. Tus configuraciones de conexión guardadas se conservan listas para la próxima vez.
