# Reinicia y comprueba tu sandbox

Usa estos controles cuando tu sandbox o el navegador dejen de responder. Una causa habitual es quedarse sin memoria; la siguiente sección muestra cómo comprobar la CPU, la memoria y el almacenamiento.

## Reinicia un sandbox o su navegador

Abre **Sandbox → ⋮ → Reiniciar sandbox** (Restart Sandbox).

![Menú del sandbox con Reiniciar sandbox (Restart Sandbox) resaltado](images/restart-menu.webp)

- Si un asistente o la página de inicio se quedan bloqueados, deja **Forzar reinicio** (Force restart) desmarcado. Solo se reinician los asistentes y la página de inicio; el navegador y las bases de datos siguen en ejecución.
- Si todo el sandbox está congelado, marca **Forzar reinicio** (Force restart). Esto reinicia el sandbox completo, incluidos el navegador y las bases de datos, tarda entre 3 y 5 minutos y puede hacer que se pierda el trabajo sin guardar.

Haz clic en **Confirmar** (Confirm) y espera a que el estado vuelva a **Listo** (Ready).

![Cuadro de diálogo Reiniciar sandbox (Restart Sandbox) con Forzar reinicio (Force restart) marcado, su aviso y el botón Confirmar (Confirm) resaltado](images/restart-confirm.webp)

Si solo necesitas reiniciar el navegador compartido (o quieres liberar memoria del sandbox), usa **Sandbox → ⋮ → Cerrar navegador** (Close Browser) o **Iniciar navegador** (Start Browser) sin reiniciar todo el sandbox. Cuando vayas a dar de baja un sandbox, usa **Crear copia de seguridad y eliminar** (Back Up and Delete) para guardar primero una instantánea de lo que quieras conservar.

## Comprueba en vivo la CPU, la memoria y el almacenamiento

Abre **Sandbox → ⋮ → Monitor de recursos** (Resource monitor) y cambia entre **10 min**, **1 hora** (1 hour), **24 horas** (24 hours) y **3 días** (3 days). Pasa el cursor por encima de la gráfica para ver marcas de tiempo exactas, haz clic en **Actualizar** (Refresh, ↻) para obtener la lectura más reciente o haz clic en el ID del sandbox junto a los intervalos de tiempo para copiarlo. El uso de disco de cada worktree también aparece directamente en cada fila **Worktree** desplegada.

Si la carga de CPU, memoria o almacenamiento sigue siendo alta, elige más **Unidades de cómputo** (Compute units) en [Cuenta → Cambiar plan](003-Cambia-o-cancela-tu-plan.md?context=tutorial&mode=preview), [haz una copia de seguridad del sandbox actual](../012-Copias-de-seguridad-recuperación-y-mantenimiento/001-Haz-una-copia-de-seguridad-de-un-sandbox.md?context=tutorial&mode=preview) y crea un nuevo sandbox con mayor capacidad.

![Cuadro de diálogo Monitor de recursos (Resource monitor) con las pestañas de intervalo de tiempo resaltadas](images/resource-monitor.webp)
