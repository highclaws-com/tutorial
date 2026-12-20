# Revisa los registros y gestiona tus tareas

Abre **Sandbox → ⋮ → Tareas programadas → Ver y gestionar**, selecciona tu asistente y haz clic en el nombre de cualquier tarea para comprobar qué se ejecutó y por qué.

## Inspecciona resultados y registros de ejecución

El panel de historial muestra primero la **Instrucción** (Prompt) o el **Script** de la tarea, seguido de las ejecuciones anteriores. Cuando hay actividad sin leer, aparece un punto indicador tanto en la fila de la tarea como en el menú **⋮** del sandbox.

**Resultado de ejecución** (Run Result) muestra la respuesta del asistente en esa ejecución.

**Parámetros detallados de ejecución** (Detailed run parameters) despliega los detalles técnicos, y **Proceso de razonamiento** te permite consultar **Uso de herramientas**, **Metadatos**, **Razonamiento de IA** o el registro completo de la ejecución cuando está disponible.

**Ejecución silenciosa** aparece cuando una comprobación se ejecuta según lo previsto, no encuentra novedades que comunicar y omite el envío de una notificación.

**Ejecuciones fallidas** registran cuándo ocurrió la ejecución y qué salió mal. Pide a tu asistente en el chat que ajuste la tarea y revisa la siguiente ejecución.

![Resultado completado de Evening reminder con Parámetros detallados de ejecución (Detailed run parameters) resaltado](images/evening-reminder-run-result.webp)

![Detalles de ejecución desplegados con los campos silent y success resaltados](images/run-details-silent-and-success.webp)

## Pausa, vigila o limpia tareas

Abre el menú **⋮** de la fila de una tarea (o usa el indicador de lectura junto a la fila) para gestionarla:

![Menú de la fila de tarea con Pausar tarea (Pause task) resaltado](images/task-menu-pause-task.webp)

| Control | Qué hace |
|---|---|
| **Pausar tarea** (Pause task) / **Reanudar tarea** | Detiene o vuelve a activar las próximas ejecuciones programadas. Activa **Incluir tareas detenidas** (Include Stopped Tasks) para ver las tareas en pausa. Las tareas puntuales completadas no se pueden reanudar; pídele una nueva a tu asistente. |
| **Vigilar tarea** (Watch task) / **Dejar de vigilar** (Unwatch task) | Activa o detiene el registro de nuevas actualizaciones de ejecución en este panel. Dejar de vigilar **no** detiene la programación, y los registros anteriores siguen disponibles. |
| **Marcar como leído** / **Marcar como no leído** | Haz clic en el círculo junto a una fila para cambiar su punto de no leído sin abrir el panel, o haz clic en **Marcar todo como leído** (Mark all as read) arriba para limpiar todos los avisos sin leer de ese asistente. |
| **Eliminar tarea** (Delete task) | Elimina permanentemente la programación tras confirmar el nombre de la tarea. |

![Lista de tareas con el círculo de lectura junto a una fila y el botón Marcar todo como leído (Mark all as read) resaltados](images/task-read-circle-and-mark-all.webp)

![Menú de una tarea no vigilada con Vigilar tarea (Watch task) resaltado](images/task-menu-watch-task.webp)

Haz clic en **Actualizar** (Refresh) siempre que modifiques tareas desde el chat para que la lista muestre el estado más reciente.

Siguiente capítulo: [Personaliza tus asistentes](../005-Personaliza-tus-asistentes/001-Crea-un-asistente-y-asígnale-un-rol.md?context=tutorial&mode=preview).
