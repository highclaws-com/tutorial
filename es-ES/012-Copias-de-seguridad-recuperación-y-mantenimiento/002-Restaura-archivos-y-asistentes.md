# Restaura archivos y asistentes

La restauración crea un nuevo sandbox a partir de una copia de seguridad conservada y recupera los worktrees y las instantáneas que elijas. Úsala para recuperar tu espacio de trabajo después de sustituir o eliminar un sandbox y, después, vuelve a conectar tus cuentas externas, como los proveedores de modelos y las apps de mensajería.

## Crea un nuevo sandbox a partir de una copia de seguridad conservada

1. En **Sandbox**, haz clic en **Crear** (Create), abre **Usar copia de seguridad** (Use Backup Storage, 1) y elige la copia archivada de tu sandbox (usa el icono de borrar si prefieres empezar desde cero).

![Cuadro de diálogo Crear sandbox (Create Sandbox) con el menú desplegable Usar copia de seguridad (Use Backup Storage, 1) abierto mostrando la copia conservada](images/restore-select-backup-storage.webp)

2. Introduce un **Nombre** (Name, 1) y elige unas **Unidades de cómputo** (Compute units) con espacio suficiente para tus archivos archivados y margen de trabajo. Con tu copia archivada seleccionada en **Usar copia de seguridad**, deja marcadas las instantáneas que quieras restaurar en **Copias para restaurar al iniciar** (Backups to restore at startup). **Modelo de IA inicial** (Initial AI Model) se desactiva automáticamente cuando restauras perfiles de **Asistente de IA** (AI Assistant). Luego haz clic en **Crear** (Create, 2).

![Cuadro de diálogo Crear sandbox (Create Sandbox) con una copia seleccionada y Nombre (Name, 1) y Crear (Create, 2) resaltados](images/restore-sandbox-name-and-create.webp)

3. Mientras el nuevo sandbox muestra **Creando** (Creating, 1) y después **Instalando** (Installing), su archivo de **Copia de archivos** (File Backup) pasa a **Reclamado** (Claimed, 2) para que otro sandbox no pueda sobrescribirlo. Espera hasta que muestre **Listo** (Ready).

![Nuevo sandbox con el estado Creando (Creating, 1) y el registro de Copia de archivos con el estado Reclamado (Claimed, 2) resaltados](images/restore-creating-and-claimed-status.webp)

## Comprueba tu espacio de trabajo restaurado y vuelve a conectar las credenciales

1. Despliega el sandbox en estado **Listo** para confirmar que han vuelto tus worktrees y bases de datos, como el worktree `practice` (1) y la base de datos `reading-list` (2) con su tabla `books`.

![Sandbox Listo (Ready) desplegado con el worktree restaurado practice (1) y la base de datos reading-list (2) resaltados](images/restored-worktree-and-database.webp)

2. Vuelve a conectar los modelos de tus asistentes. Los asistentes restaurados conservan sus nombres, personalidades, recuerdos, habilidades, tareas programadas y el historial de chats, pero las credenciales externas se desconectan por seguridad. Abre **Sandbox → ⋮ → Configurar asistentes de IA** (Configure AI Assistants), elige un modelo de IA en el campo **Seleccionar modelo** (Select Model) de cada asistente y haz clic en **Confirmar** (Confirm); tus conexiones guardadas siguen listas en **Conectar** (Connect).

![Cuadro de diálogo Configurar asistentes de IA (Configure AI Assistants) con los campos Seleccionar modelo (Select Model) de ambos asistentes restaurados resaltados](images/restored-assistants-select-model.webp)

3. Vuelve a asignar las [apps de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview) y las [bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview) que utilizabas antes.
4. Abre la [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview) de tu nuevo sandbox para ver tus conversaciones anteriores en **Recientes** (Recent) en la barra lateral, envía un mensaje rápido de prueba y revisa **Tareas programadas → Ver y gestionar** (Scheduled Tasks → View & Manage) antes de confiar en las tareas recurrentes.

![Barra lateral de la página de inicio con las conversaciones restauradas en Recientes (Recent) resaltadas](images/restored-recent-chats-sidebar.webp)

Si notas que falta alguna función nueva, también puedes [preguntar a tus asistentes qué merece la pena actualizar](003-Actualiza-tu-sandbox-y-tu-página-de-inicio.md?context=tutorial&mode=preview).

Una vez que hayas comprobado que todo ha vuelto sin problemas, puedes eliminar los archivos de copia de seguridad antiguos que ya no uses en **Todos los registros** (All Records) mediante su menú ⋮ → **Eliminar** (Delete).

## Reinstala las herramientas del sistema tras la restauración

En la copia de seguridad solo se conservan los archivos guardados dentro de los worktrees. Las herramientas del sistema y los paquetes instalados en otras ubicaciones del sandbox no se restauran, así que pídele a tu asistente que reinstale lo que necesites.
