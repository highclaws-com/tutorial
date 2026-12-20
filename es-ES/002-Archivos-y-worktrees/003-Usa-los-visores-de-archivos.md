# Usa los visores de archivos

Abrir un archivo en un [worktree](001-Crea-un-worktree-y-abre-un-archivo.md?context=tutorial&mode=preview) carga controles específicos para su formato dentro del visor. La barra superior oscura actúa sobre el **archivo**, mientras que los controles dentro del lienzo actúan sobre el propio **documento o contenido multimedia**.

![Barra superior del visor de archivos con las flechas de navegación y las acciones de archivo resaltadas](images/viewer-navigation-and-file-actions.webp)

**Arriba a la izquierda**: **Archivo anterior** y **Archivo siguiente** recorren los archivos de la carpeta actual.

**Arriba a la derecha (de izquierda a derecha)**: **Actualizar** recarga la vista previa del archivo, **Descargar** guarda una copia local en tu dispositivo, **Pantalla completa** amplía el visor para llenar la ventana (y vuelve al modo **En ventana**) y **Cerrar** sale del visor.

## Lee archivos PDF e inspecciona imágenes

Abre un PDF de varias páginas para avanzar o retroceder con **Página anterior** y **Página siguiente**, o alterna entre **Una página** (Single page) y la vista doble **Dos páginas** (Two pages).

![Visor de PDF con los controles de página y el selector Una página (Single page) / Dos páginas (Two pages) resaltados](images/pdf-page-controls-and-two-pages.webp)

Abre una imagen y haz zoom con **−**, **+** o la rueda del ratón. Arrastra para desplazarte por los detalles y haz clic en **Restablecer** (Reset) para volver a ajustarla a la pantalla.

![Visor de imágenes con los controles de zoom y el botón Restablecer (Reset) resaltados](images/image-zoom-controls.webp)

## Reproduce audio y vídeo

En el reproductor de audio, arrastra la línea de tiempo para desplazarte por la pista o usa los controles de reproducción para hacer clic en **Reproducir** / **Pausar** y **Retroceder 15 segundos** o **Avanzar 30 segundos**.

![Reproductor de audio con la línea de tiempo y los controles de reproducción y salto resaltados](images/audio-timeline-and-playback-controls.webp)

En el reproductor de vídeo, haz doble clic (o toca dos veces) en el lado izquierdo o derecho de la imagen para saltar 15 segundos en esa dirección. Los vídeos se repiten automáticamente al llegar al final. En el lado derecho de la barra del reproductor:

**Capturar fotograma** (icono de cámara) guarda el fotograma actual como descarga de imagen.

**Configuración** ajusta **Velocidad de reproducción** (Play Speed) y **Desfase de subtítulos** (Subtitle Offset). Si un archivo `.srt`, `.ass` o `.vtt` comparte el mismo nombre que el vídeo en la misma carpeta (`movie.srt` junto a `movie.mp4`), los subtítulos se cargan automáticamente.

**Imagen en imagen** saca el vídeo a una ventana flotante en una esquina mientras navegas por otros archivos.

**Pantalla completa web** y **Pantalla completa** amplían la reproducción a la pestaña del navegador o a toda tu pantalla (Safari en dispositivos Apple también muestra **AirPlay**).

![Reproductor de vídeo con los botones Capturar fotograma, Configuración y controles de vista resaltados](images/video-player-controls.webp)

![Menú de configuración del vídeo con Play Speed y Subtitle Offset resaltados](images/video-settings-speed-and-subtitle-offset.webp)

## Prueba los visores de archivos

Abre estos archivos en el worktree de este capítulo para probar cada visor. El explorador de archivos puede acceder a los siete tipos y previsualizarlos.

- **Vídeo MP4**: [sample-video.mp4](sample-files/sample-video.mp4?context=tutorial&mode=preview)
- **Documento DOCX**: [sample-document.docx](sample-files/sample-document.docx?context=tutorial&mode=preview)
- **Presentación PPTX**: [sample-presentation.pptx](sample-files/sample-presentation.pptx?context=tutorial&mode=preview)
- **Archivo PDF**: [sample-itinerary.pdf](sample-files/sample-itinerary.pdf?context=tutorial&mode=preview)
- **Audio MP3**: [sample-audio.mp3](sample-files/sample-audio.mp3?context=tutorial&mode=preview)
- **Imagen JPG**: [sample-photo.jpg](sample-files/sample-photo.jpg?context=tutorial&mode=preview)
- **Hoja de cálculo XLSX**: [sample-budget.xlsx](sample-files/sample-budget.xlsx?context=tutorial&mode=preview)

## Previsualiza Markdown y fórmulas matemáticas

Los archivos Markdown (`.md`) se abren en **Vista previa** (Preview). Usa el selector de la esquina superior derecha para cambiar a **Editar** (Edit) y ver el texto fuente, o a **Dividido** (Split) para ver el código fuente y la vista previa en paralelo (haz clic en **Guardar** tras editar).

La vista previa también renderiza matemáticas en LaTeX. Rodea las fórmulas en línea con un signo de dólar (`$...$`) y escribe las ecuaciones en bloque entre dobles signos de dólar (`$$`). Los delimitadores estándar `\(...\)` y `\[...\]` también funcionan. Pega este ejemplo en un archivo `.md` para probarlo:

```markdown
## Road trip fuel

Each leg uses about $L = \frac{d}{e}$ liters,
where $d$ is the distance and $e$ is the fuel economy.

$$
\text{Total cost} = p \sum_{i=1}^{n} \frac{d_i}{e_i}
$$
```

![Visor de Markdown en vista dividida con fórmulas renderizadas y el selector Vista previa (Preview), Editar (Edit) y Dividido (Split) resaltado](images/markdown-view-toggle-and-math.webp)

## Edita documentos y archivos de diseño

**Texto y código** se abren en el editor de texto integrado.

**Documentos de Office** (como `.docx`, `.xlsx` y `.pptx`) se abren en el editor de Office integrado.

**Imágenes con capas** (como `.psd` y `.xcf`) se abren en el editor Photopea integrado.

Siguiente capítulo: [Navegador web compartido](../003-Navegador-web-compartido/001-Trabaja-en-equipo-en-una-pestaña-del-navegador.md?context=tutorial&mode=preview).
