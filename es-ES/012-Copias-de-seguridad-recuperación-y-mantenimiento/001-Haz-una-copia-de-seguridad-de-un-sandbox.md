# Haz una copia de seguridad de un sandbox

Tu espacio de trabajo se respalda en dos niveles: **Copia de archivos** (File Backup) archiva todos los worktrees junto con las instantáneas, y las **instantáneas de recursos** guardan tus asistentes y los inicios de sesión del navegador en el almacenamiento de copias de seguridad del sandbox. Puedes ejecutar ambos mientras tu sandbox sigue en línea.

## Archiva todo con Copia de archivos

Para hacer una copia de tus archivos sin eliminar nada, abre **Worktree → ⋮ → Respaldar archivos** (Back Up Files) y haz clic en **Nueva copia de seguridad** (New Backup). Para archivar todo el sandbox y después eliminarlo, usa el cuadro de diálogo **Crear copia de seguridad y eliminar** (Back Up and Delete). Primero recorre las instantáneas de tus asistentes, inicios de sesión del navegador y bases de datos (si las hay); después, **Copia de archivos** guarda todos los worktrees junto con esas instantáneas. Por eso tiene varios pasos en lugar de un solo botón. Si cierras el cuadro de diálogo antes de hacer clic en **Confirmar** (Confirm), tu sandbox seguirá en funcionamiento e intacto.

1. Abre **Sandbox → ⋮ → Crear copia de seguridad y eliminar** (Back Up and Delete) y deja marcada la casilla **Conservar copia de seguridad** (Keep backup).
2. En **Asistente de IA** (AI Assistant), **Inicios de sesión del navegador** (Browser Logins) y **Base de datos** (Database, solo se muestra si el sandbox tiene una base de datos), haz clic en **Nueva copia de seguridad** (New Backup), espera a que la nueva instantánea aparezca en la parte superior de **Últimas instantáneas de copia de seguridad** (Latest Backup Snapshots) y haz clic en **Siguiente** (Next).

![Cuadro de diálogo Crear copia de seguridad y eliminar (Back Up and Delete) con Siguiente (Next) resaltado](images/backup-review.webp)

3. En **Copia de archivos**, haz clic en **Nueva copia de seguridad** y espera hasta que la marca de tiempo indique **finalizada** (finished). (**Confirmar** permanece desactivado hasta que la **Copia de archivos** sea más reciente que las instantáneas que acabas de crear.) Usa **Ver worktrees con copia de seguridad** (View backed-up worktrees) para comprobar que tus archivos están en la copia y, a continuación, haz clic en **Confirmar**.

![Paso Copia de archivos (File Backup) con Nueva copia de seguridad (New Backup) resaltado](images/file-backup.webp)

![Paso Copia de archivos (File Backup) finalizado con Ver worktrees con copia de seguridad (View backed-up worktrees) y Confirmar (Confirm) resaltados](images/file-backup-ready-to-confirm.webp)

![Explorador de archivos de copia de seguridad de solo lectura con la carpeta del worktree respaldado resaltada](images/read-only-backup-browser.webp)

4. Cuando termine la eliminación, activa **Todos los registros** (All Records, 1) en la parte superior de **Sandbox** y despliega la entrada eliminada para ver su **Copia de archivos** conservada con el estado **Con copia de seguridad** (Backed Up, 2).

![Todos los registros (All Records, 1) activado y la Copia de archivos conservada marcada como Con copia de seguridad (Backed Up, 2)](images/all-records-file-backup-status.webp)

## Crea instantáneas de asistentes e inicios de sesión del navegador (opcional)

Puedes omitir esta sección si solo utilizas **Crear copia de seguridad y eliminar** para archivarlo todo. Úsala si quieres generar una instantánea manualmente o ajustar los intervalos de copia de seguridad y la retención.

Despliega la fila de tu sandbox y abre el menú ⋮ de cada recurso para guardar su estado:

**Asistente de IA → ⋮ → Respaldar asistentes** (Back Up Assistants): guarda las personalidades, los recuerdos, las habilidades, las tareas programadas, el historial de chats y la configuración de los asistentes. Marca **Respaldo automático** (Auto backup) para crear instantáneas automáticas —por defecto cada 6 horas; puedes cambiar el intervalo y cuántas instantáneas conservar en **Opciones avanzadas** (Advanced options)— o haz clic en **Nueva copia de seguridad** para capturar una al instante en **Últimas instantáneas de copia de seguridad**.

![Cuadro de diálogo Respaldar asistentes (Back Up Assistants) con Opciones avanzadas (Advanced options) desplegadas y Nueva copia de seguridad (New Backup) resaltadas](images/backup-assistants.webp)

![Instantánea del asistente recién creada resaltada en Últimas instantáneas de copia de seguridad (Latest Backup Snapshots)](images/backup-assistants-done.webp)

**Navegador → ⋮ → Respaldar inicios de sesión** (Browser → ⋮ → Backup Logins): guarda las cookies de sesión iniciada y los datos del perfil del navegador. Como esta instantánea reinicia brevemente el navegador compartido, asegúrate de que ningún asistente esté navegando antes de hacer clic en **Nueva copia de seguridad**.

![Cuadro de diálogo Respaldar inicios de sesión (Backup Logins) con Nueva copia de seguridad (New Backup) resaltado](images/backup-logins.webp)

Si tu sandbox tiene una base de datos, puedes hacer una copia de seguridad de la misma forma que con tus asistentes desde **Base de datos → ⋮ → Respaldar bases de datos** (Database → ⋮ → Back Up Databases).
