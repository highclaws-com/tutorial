# Organiza, busca y previsualiza archivos

Una vez que tengas archivos en un [worktree](001-Crea-un-worktree-y-abre-un-archivo.md?context=tutorial&mode=preview), puedes organizarlos, buscar por palabras exactas o por significado, añadir etiquetas y editar archivos de texto directamente en el navegador.

## Mueve, cambia el nombre y etiqueta archivos

Selecciona cualquier fila de archivo para mostrar la barra de herramientas del elemento:

**Acciones de archivo**: usa **Descargar**, **Copiar** (1), **Cortar**, **Cambiar nombre** o **Eliminar** en el archivo seleccionado. Después de **Copiar** o **Cortar**, abre la carpeta de destino y haz clic en **Pegar** (usa `..` o **Subir** para salir de una subcarpeta vacía).

**Copiar ruta** copia la ruta legible por el asistente (por ejemplo, `/worktrees/practice/notes.md`) para que puedas referirte al archivo exacto en el chat.

**Etiquetas de ruta** (2) añade hasta tres etiquetas separadas por comas (cada una de hasta 12 letras minúsculas, dígitos o guiones, como `travel`). Como las etiquetas van ligadas a la ruta del archivo, vuelve a aplicarlas si más adelante lo renombras o lo mueves.

![Lista de equipaje seleccionada con Copiar (1) y Etiquetas de ruta (2) resaltados](images/selected-file-copy-and-path-tags.webp)

En el cuadro de diálogo **Etiquetas de ruta** (Path tags), introduce tus etiquetas y haz clic en **Guardar** (Save).

![Cuadro de diálogo Etiquetas de ruta (Path tags) con el campo de etiquetas y Guardar (Save) resaltados](images/path-tags-field-and-save.webp)

## Busca por palabra clave, significado o etiqueta

Haz clic en **Buscar archivos locales** (Search local files), escribe lo que buscas y pulsa Intro. Por defecto, la búsqueda incluye tanto palabras exactas como significado relacionado. También puedes añadir atajos para afinar los resultados.

![Barra de búsqueda con los atajos /semantic y /keywords resaltados](images/search-semantic-and-keywords.webp)

En un sandbox nuevo, tu primera búsqueda inicia la indexación de los archivos, lo que puede tardar un poco. Si la primera búsqueda no devuelve resultados, espera a que termine la indexación y vuelve a buscar.

| Sintaxis de búsqueda | Ejemplo | Qué encuentra |
|---|---|---|
| `/semantic` | `/semantic weekend trip essentials` | Conceptos relacionados aunque las palabras exactas sean distintas. |
| `/keywords` | `/keywords rain jacket` | Palabras exactas en nombres de archivo o en el texto. |
| `[ext:...]` | `[ext:.md]` | Solo archivos con esa extensión. |
| `[filename:...]` | `[filename:packing-list.md]` | Archivos que coinciden con ese nombre. |
| `[tag]` | `[travel]` | Rutas etiquetadas con `travel`. |

Pasa el cursor sobre el icono del libro junto a un archivo para ver su estado de indexación (**Archivo indexado** cuando tanto el nombre como el contenido son buscables, o **Nombre de archivo indexado** cuando solo está indexado el nombre). Haz clic en **Limpiar** (×) en el cuadro de búsqueda para volver a la lista de carpetas.

## Previsualiza y edita archivos de texto

Haz doble clic en un archivo para abrirlo. Los archivos de texto, código y Markdown se abren en el editor integrado. Haz clic en **Guardar** o pulsa Ctrl+S (Command+S en Mac) antes de cerrar, o elige **Descartar cambios** si aparece un aviso sobre cambios sin guardar.

Cuando el cursor esté fuera del editor, las teclas de flecha izquierda y derecha pasan entre los archivos de la carpeta y Esc cierra el visor. Si un formato de archivo no tiene vista previa integrada, haz clic en **Descargar archivo** para abrirlo en tu ordenador.
