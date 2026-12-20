# Sincroniza archivos con tu ordenador

Cuando quieras montar un worktree del sandbox como una unidad local o transferir archivos que superen el límite de carga del navegador, abre **Sincronizar archivos locales** (Sync Local Files) en ese worktree.

## Abre la sincronización de archivos y elige un modo

Despliega tu sandbox y abre **Worktree → ⋮ → Sincronizar archivos locales** (Sync Local Files).

![Menú de la fila de Worktree con Sincronizar archivos locales (Sync Local Files) resaltado](images/worktree-sync-menu.webp)

Elige el modo que mejor se adapte a tus archivos y a tu sistema operativo:

![Cuadro de diálogo Sincronizar archivos (File Sync) mostrando Modo sencillo (Simple Mode), Modo intermedio (Intermediate Mode) y Modo avanzado (Advanced Mode)](images/file-sync.webp)

| Modo | Ideal para | Límite de tamaño de archivo | Cómo conectarte |
|---|---|---|---|
| **Modo sencillo** (Simple Mode) | Carpetas de uso diario en macOS o Windows (WebDAV HTTPS cifrado) | Hasta **50 MiB** por archivo | Copia **Dirección de WebDAV** (WebDAV Address) y **Contraseña** (Password; usa `rsync` si te pide un nombre de usuario). En macOS, abre Finder → **Ir → Conectarse al servidor**. En Windows, abre el Explorador de archivos → haz clic derecho en **Este equipo** → **Conectar a unidad de red** y pega la dirección HTTPS. |
| **Modo intermedio** (Intermediate Mode) | Archivos multimedia más grandes en macOS (WebDAV HTTP directo, sin cifrar) | Hasta **2 GiB** por archivo | Funciona de forma nativa en Finder de macOS (**Ir → Conectarse al servidor**). Windows bloquea por defecto WebDAV sobre HTTP sin cifrar salvo que cambies el registro, así que en Windows conviene usar **Modo sencillo** o **Modo avanzado**. |
| **Modo avanzado** (Advanced Mode) | Carpetas con muchos archivos, bases de código o transferencias reanudables (`rsync`) | Hasta la cuota de almacenamiento de tu sandbox | Copia **Comando de ejemplo** (Example Command) y ejecútalo en un terminal que tenga `rsync` instalado, como una consola de WSL en Windows. |

![Modo intermedio (Intermediate Mode) con Dirección de WebDAV (WebDAV Address) oculta y resaltada](images/file-sync-intermediate.webp)

## Ejecuta una transferencia con rsync o rota las credenciales

Usa siempre los botones de copia situados junto a las direcciones, las contraseñas y **Comando de ejemplo** (Example Command) para que no se corte ningún carácter.

![Botón de copia junto al comando de ejemplo oculto](images/file-sync-advanced.webp)

En **Modo avanzado** (Advanced Mode), copia **Comando de ejemplo** (Example Command), pégalo en tu terminal y pulsa Intro. Esto guarda tu token para esa ventana de terminal y comprueba la conexión mostrando el nombre del worktree.

En la misma ventana, prueba los comandos siguientes. Sustituye `<url>` por la dirección que empieza por `rsync://` en tu **Comando de ejemplo** y mantén cada `/` exactamente como aparece.

**Listar los archivos del worktree**:

```bash
rsync <url>/
```

**Descargar todo el worktree** a una carpeta `practice-copy` en tu ordenador:

```bash
rsync -av <url>/ ./practice-copy/
```

**Subir un archivo** al worktree:

```bash
rsync -av ./practice-copy/notes.md <url>/
```

Copiar sobrescribe los archivos con el mismo nombre, incluso si son más recientes, así que prueba primero con un archivo pequeño. Para ver más comandos, consulta la [documentación oficial de rsync](https://rsync.samba.org/documentation.html).

Haz clic en **Rotar token** (Rotate Token, ↻) en cualquier momento para obtener una nueva contraseña tanto para WebDAV como para `rsync`. La anterior dejará de funcionar, así que actualiza cualquier unidad conectada o script.
