# Conéctate con Conexión segura

**Conexión segura** (Safe Connect) proporciona a tu asistente en la nube una conexión cifrada con tu ordenador local. Puede sustituir a una IA local y mantener el contexto de tus tareas en un solo lugar en la nube, en vez de sincronizarlo entre dispositivos. La conexión es privada y anónima.

## Añade tu ordenador en la consola

1. En **Sandbox**, abre **Sandbox → ⋮ → Conectar ordenador → Conexión segura** (Connect Computer → Safe Connect).

![Submenú Conectar ordenador (Connect Computer) con Conexión segura (Safe Connect) resaltado](images/connect-computer-safe-connect-menu.webp)

2. Introduce una etiqueta de dispositivo (de 1 a 32 letras minúsculas, dígitos o guiones, como `my-laptop`) y haz clic en **Añadir** (Add). Crea una entrada distinta para cada ordenador que conectes. (Si te saltas este paso, la aplicación de escritorio `hc-gui` también puede crear una entrada predeterminada con el nombre de host de tu ordenador.)

![Botón Añadir (Add) junto al campo de nombre del dispositivo](images/safe-connect.webp)

## Inicia sesión en el cliente de escritorio

1. Descarga el [cliente de escritorio de HighClaws](https://github.com/highclaws-com/cli/releases/latest) para tu sistema operativo y abre `hc-gui` en ese ordenador.
2. Haz clic en **Abrir navegador** (Open Browser), inicia sesión en tu cuenta de HighClaws, haz clic en **Copiar código** (Copy code) en la página web, pégalo en **Código de acceso** (Login code) y haz clic en **Iniciar sesión** (Login).

![Cliente de escritorio con Abrir navegador (Open Browser) y el campo Código de acceso (Login code) resaltados](images/hc-gui-login.webp)

Usa el selector de idioma en la parte inferior de la ventana de inicio de sesión si quieres cambiar `hc-gui` a otro idioma.

## Conecta y comprueba el túnel

1. Busca tu sandbox y tu dispositivo en `hc-gui` y haz clic en **Conectar** (Connect) — usa **Anterior** (Previous) / **Siguiente** (Next) si tienes muchos dispositivos, o **Reintentar** (Retry) si se ha vuelto a conectar tu red.

![Fila de dispositivo del cliente de escritorio con Conectar (Connect) resaltado](images/hc-gui-connect.webp)

2. Cuando **Conectando…** (Connecting…) cambie a **Desconectar** (Disconnect, 1), el túnel estará activo. Mantén `hc-gui` en ejecución (en su ventana o en la bandeja del sistema) mientras quieras que el túnel permanezca activo; **Cerrar sesión** (Log out, 2) cierra tu sesión en `hc-gui`.

![Cliente de escritorio conectado con Desconectar (Disconnect, 1) y Cerrar sesión (Log out, 2) resaltados](images/hc-gui-disconnect-and-log-out.webp)

3. En el cuadro de diálogo **Conexión segura** de la consola, comprueba que el mismo dispositivo muestra un punto de estado verde.

![Cuadro de diálogo Conexión segura (Safe Connect) con el dispositivo conectado y su punto de estado verde resaltados](images/safe-connect-device-connected.webp)

`hc-gui` es solo un conector ligero: mantiene el túnel abierto desde su ventana o desde la bandeja del sistema. El punto verde indica que el túnel está activo, pero todavía no significa que tu asistente pueda iniciar sesión en tu ordenador; eso es lo que configurarás a continuación.

## Permite que tu asistente inicie sesión por SSH

Tu asistente inicia sesión en tu ordenador mediante **SSH**, una forma estándar de usar un ordenador de forma remota. SSH debe estar activado en el propio ordenador. La manera más sencilla es pedírselo a tu asistente en la nube.

En tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview), envía:

> Mi ordenador está conectado mediante Conexión segura. Ayúdame a activar SSH en él y comprueba después si puedes iniciar sesión. Si mi SSH no está listo, indícame cómo configurarlo en local.

Es posible que tu asistente te pida el nombre de usuario y la contraseña de la cuenta que debe usar. Hasta que SSH esté activado, solo podrá guiarte. Si tienes un agente de IA local en ese ordenador, díselo a tu asistente en la nube; puede prepararte un prompt para que lo pegues en el agente local.

**Configuración técnica**: en macOS, activa **Sesión remota** en **Ajustes del Sistema → General → Compartir**. En Debian o Ubuntu, ejecuta `sudo apt install openssh-server`. En Windows, sigue los [pasos del servidor SSH de Windows](https://github.com/highclaws-com/cli#windows-ssh-server). Si prefieres la CLI, desconecta `hc-gui`, copia el endpoint desde **Conexión segura**, ejecuta `hc safe-expose` y pega el endpoint cuando te lo pida. Mantén abierto el terminal mientras estés conectado.

Después pregunta a tu asistente en la nube:

> Comprueba si puedes iniciar sesión en mi ordenador por SSH.

## Ve tu pantalla con Escritorio remoto (opcional)

Cuando tu asistente pueda iniciar sesión, continúa con [Usa el Escritorio remoto](003-Usa-el-Escritorio-remoto.md?context=tutorial&mode=preview) para ver y controlar tu escritorio desde el navegador.

## Gestiona la conexión

| Control | Qué hace |
|---|---|
| **Desconectar** (Disconnect) en `hc-gui` | Cierra el túnel. Haz clic en **Conectar** (Connect) para volver a abrirlo. |
| **Cerrar sesión** (Log out) en `hc-gui` | Cierra tu sesión en la aplicación. No cierra un túnel abierto, así que haz clic primero en **Desconectar**. |
| **Salir** (Quit) en el menú contextual del icono de **HighClaws** en la bandeja del sistema | Cierra el túnel y sale de `hc-gui`. |
| **Rotar clave** (Rotate Key, ↻) en **Conexión segura** | Cierra el túnel e invalida la clave anterior. Para reconectar desde la línea de comandos, vuelve a hacer clic en **Copiar** (Copy), ejecuta `hc safe-expose --reset` y pega el nuevo valor. |
| Icono de papelera en **Conexión segura** | Cierra el túnel y elimina el dispositivo. |
