# Usa una base de datos del sandbox

Cuando un widget de la página de inicio o un sitio web necesita almacenamiento estructurado (como una lista de lectura, un libro de visitas o un control de inventario), crea una base de datos PostgreSQL dedicada dentro de tu sandbox.

## Crea una base de datos

Abre **Sandbox → ⋮ → Espacio de datos → Crear base de datos** (Data Space → Create Database), escribe un nombre como `reading-list` y confirma. Elige un nombre claro desde el principio, porque las bases de datos no se pueden renombrar más adelante.

![Submenú Espacio de datos (Data Space) con Crear base de datos (Create Database) rodeado por un contorno](images/data-space-create-database.webp)

## Pasa el prompt de conexión a tu asistente

1. Despliega la fila de tu sandbox y haz clic en **Base de datos** (Database) junto a `reading-list` para abrir **Detalles de la base de datos** (Database Details) (o abre **Base de datos → ⋮ → Prompt**).
2. Elige el idioma que prefieras para el prompt y haz clic en **Copiar** (Copy). Como el texto copiado contiene credenciales reales de la base de datos, pégalo únicamente en el chat de un asistente de este sandbox.

![Detalles de la base de datos (Database Details) de reading-list con la contraseña oculta y el botón Copiar (Copy) rodeado por un contorno](images/reading-list-database-copy.webp)

3. En tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview), escribe una petición breve y pega debajo el prompt de base de datos que has copiado:

> Crea en mi página de inicio un gestor sencillo de lista de lectura conectado a esta base de datos y añade dos libros de ejemplo:
>
> `<pega aquí el prompt de base de datos copiado>`

*(La contraseña en la captura de abajo está oculta; el prompt que pegues incluye la contraseña real.)*

![Cuadro de mensaje de la página de inicio con la petición de la lista de lectura y el prompt de base de datos oculto rodeados por un contorno](images/reading-list-composer-prompt.webp)

## Comprueba tus tablas y gestiona la base de datos

Cuando el asistente termine, haz clic en **Actualizar** (Refresh) en **Sandbox**. La fila de la base de datos se actualiza para mostrar el número y los nombres de las tablas, como **1 tablas** (1 Tables) y **books**. Añade un libro nuevo en tu página de inicio y actualiza la página para comprobar que los registros se mantienen.

![Fila de la base de datos reading-list con 1 tablas (1 Tables) y el nombre de tabla books rodeado por un contorno](images/reading-list-books-table.webp)

Abre el menú ⋮ de la fila de la base de datos en cualquier momento para volver a copiar su **Prompt**, crear una instantánea con **Respaldar bases de datos** o eliminar una base de pruebas con **Eliminar base de datos**.
