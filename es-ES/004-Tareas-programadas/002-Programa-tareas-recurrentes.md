# Programa tareas recurrentes

Cuando ya hayas probado una [tarea puntual](001-Ejecuta-una-tarea-una-vez.md?context=tutorial&mode=preview), puedes configurar tareas que se repitan con una programación diaria o semanal.

## Configura primero la zona horaria de tu sandbox

Abre **Sandbox → ⋮ → Tareas programadas → Establecer zona horaria** (Set Timezone), elige tu ciudad o región en **Zona horaria** (Timezone) y haz clic en **Confirmar** (Confirm). Tanto las tareas programadas como el navegador compartido usan este reloj.

![Cuadro de diálogo Establecer zona horaria (Set Timezone) con el selector de zona horaria y Confirmar (Confirm) resaltados](images/set-timezone-select-and-confirm.webp)

## Crea una programación repetitiva

Indica a tu asistente el nombre de la tarea, la frecuencia con la que debe ejecutarse y todo lo que necesite saber (por ejemplo, de qué carpeta leer o dónde guardar):

> Cada sábado a las 9:00, ejecuta una tarea llamada Weekend ideas que sugiera tres planes o recetas para el fin de semana. Guarda el resultado en Tareas programadas.

Espera a que el asistente confirme que la tarea ha quedado programada y luego abre **Sandbox → ⋮ → Tareas programadas → Ver y gestionar** para comprobarla. Las tareas recurrentes muestran la próxima ejecución y la regla de repetición —por ejemplo, **A las 09:00, solo el sábado** (At 09:00, only on Saturday)— y permanecen en estado **Programada** (Scheduled) entre ejecuciones.

![Fila Weekend ideas con su próxima ejecución, programación de repetición y estado Programada (Scheduled) resaltados](images/weekend-ideas-next-run-and-state.webp)

## Recibe resultados automáticamente con una app de mensajería

Las tareas programadas no pueden enviarte avisos activos al navegador web. Si guardas los resultados en **Ver y gestionar**, permanecen allí hasta que abras el panel y los revises tú mismo.

Para que una tarea programada te entregue resultados automáticamente, primero debes conectar y asignar al menos una [app de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview) con un destino configurado. Una vez conectada, puedes pedir al asistente que envíe los resultados directamente al chat:

> Actualiza la tarea Weekend ideas para que cada ejecución del sábado envíe su resultado a mi chat de Telegram.

También puedes pedir desde dentro de una conversación de mensajería que envíe los futuros resultados programados a ese mismo chat.

Si quieres elegir libremente qué canal recibe las actualizaciones programadas, evita restringir canales durante la configuración:

- En los ajustes del bot de tu app de mensajería, asegúrate de invitar al bot a los canales que vayas a usar y de que tenga permiso para ver canales y enviar mensajes (por ejemplo, **Ver canales** y **Enviar mensajes** en Discord).
- En **Opciones avanzadas** del formulario del conector, deja en blanco **Canales permitidos** (Discord) o **Canales observados** (Buzz) para que el asistente pueda responder en cualquier canal al que se una. Configurar **Canal principal** solo define un destino predeterminado y no te limita a un único canal.
