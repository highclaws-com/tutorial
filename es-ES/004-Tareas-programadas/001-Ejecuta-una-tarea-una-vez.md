# Ejecuta una tarea una vez

Las tareas programadas te permiten pedirle a tu asistente que se encargue de algo más tarde —o según un horario fijo— incluso con el navegador cerrado. De forma predeterminada, las tareas usan la **entrega local**, que guarda la respuesta del asistente en el panel **Tareas programadas** de la consola en lugar de enviarla a una app de mensajería.

## Programa un recordatorio puntual

1. Abre tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview) y envía este prompt:

> En dos minutos, ejecuta una tarea única llamada Evening reminder con tres ideas rápidas para una cena tranquila esta noche. Guarda el resultado en Tareas programadas.

Espera hasta que el asistente responda confirmando que la tarea programada se ha creado; de lo contrario, puede que todavía no aparezca en la lista mientras sigue trabajando en ella.

2. En **Sandbox**, abre **Sandbox → ⋮ → Tareas programadas → Ver y gestionar** (Scheduled Tasks → View & Manage).

![Submenú Tareas programadas (Scheduled Tasks) con Ver y gestionar (View & Manage) resaltado](images/scheduled-tasks-view-and-manage.webp)

3. Haz clic en el botón del avatar del asistente con las dos flechas (⇄) en la parte superior derecha del panel y elige en el menú al asistente al que escribiste, por ejemplo **Asistente_predeterminado** (Default_Assistant).

![Cabecera de Tareas programadas con el botón de cambio de asistente resaltado y su menú mostrando Asistente_predeterminado (Default_Assistant)](images/scheduled-tasks-switch-assistant.webp)

4. Comprueba que **Evening reminder** aparezca con su próxima hora en la columna **Ejecución** (Run); haz clic en **Actualizar** (Refresh) si aún no aparece.

![Lista de tareas programadas con Evening reminder y Actualizar (Refresh) resaltados](images/scheduled-evening-reminder-and-refresh.webp)

## Revisa la ejecución completada

Cuando pasen dos minutos, haz clic en **Actualizar**. Las tareas únicas salen de la lista activa en cuanto terminan, así que activa **Incluir tareas detenidas** (Include Stopped Tasks) para ver las tareas completadas o en pausa.

![Lista de tareas programadas con Incluir tareas detenidas (Include Stopped Tasks) y el estado Completada (Completed) resaltados](images/include-stopped-tasks-and-completed.webp)

Con **Incluir tareas detenidas** activado, **Evening reminder** muestra **se ejecutó 1 vez** (ran 1 time) y **Completada** (Completed). Haz clic en **Evening reminder** para leer las ideas de cena en **Resultado de ejecución**.
