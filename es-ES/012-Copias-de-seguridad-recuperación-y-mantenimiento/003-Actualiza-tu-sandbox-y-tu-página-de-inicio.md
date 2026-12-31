# Actualiza tu sandbox y tu página de inicio

Un sandbox mantiene la versión con la que fue creado, y reiniciarlo no lo actualiza. Para obtener la versión más reciente, pasa a un nuevo sandbox. Si aun así falta alguna función nueva, tus asistentes pueden ayudarte a añadirla.

## Comprueba qué actualizaciones te faltan

En la fila de tu sandbox en la página **Sandbox** aparece un icono azul ⓘ solo cuando tenemos actualizaciones importantes que pueden afectar a tu uso actual. Haz clic en él para abrir **Actualizaciones** (Upgrade Info). Si ninguna de las actualizaciones listadas te afecta, puedes seguir usando tu sandbox actual.

![Fila del sandbox con el icono azul de Actualizaciones resaltado](images/upgrade-info-icon.webp)

![Cuadro de diálogo Actualizaciones (Upgrade Info) con la lista de novedades recientes](images/upgrade-info-dialog.webp)

## Pasa a un nuevo sandbox

1. [Crea una copia de seguridad y elimina](001-Haz-una-copia-de-seguridad-de-un-sandbox.md?context=tutorial&mode=preview) tu sandbox actual con **Conservar copia de seguridad** (Keep backup) marcado.
2. [Crea un nuevo sandbox a partir de esa copia](002-Restaura-archivos-y-asistentes.md?context=tutorial&mode=preview) y vuelve a conectar tus modelos de IA y apps de mensajería.

## Pregunta a tus asistentes qué merece la pena actualizar

No hace falta hacerlo cada vez que creas un nuevo sandbox. Hazlo solo cuando parezca faltar una función que esperabas, o cuando **Actualizaciones** muestre un cambio que afecte a cómo usas tu sandbox.

Tras el cambio, tus asistentes siguen funcionando como antes, pero algunas herramientas y funciones nuevas permanecen desactivadas hasta que las pidas. Es intencionado. Cada asistente guarda su configuración en un archivo llamado `config.yaml`, donde también están los cambios que tú y tu asistente habéis hecho, como un plugin que activaste. Sustituirlo por un archivo más reciente borraría esos cambios, así que nunca lo hacemos. En su lugar, colocamos al lado la configuración predeterminada más reciente como `config.bundled.yaml`, y tú decides cuándo añadir algo nuevo.

1. Abre tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview) y pide consejo a uno de tus asistentes:

> Compara tu archivo Hermes `config.yaml` con `config.bundled.yaml` en la misma carpeta. Dime brevemente qué ha cambiado en el paquete más reciente y qué merece la pena actualizar. ¿Me sugieres actualizar? No cambies nada todavía.

2. Si nada de la lista te resulta útil, puedes detenerte aquí. Si no, pide al asistente que añada lo que sugirió o indica solo los elementos que quieras:

> Añade lo que sugeriste. Guarda primero una copia de `config.yaml`, conserva mis propios cambios y no toques la configuración del modelo, el proveedor ni la zona horaria. Haz lo mismo para cada uno de los demás asistentes de este sandbox. Luego dime qué cambiaste y pregúntame antes de reiniciar el sandbox.

![Asistente enumerando lo que añadió y lo que conservó, y preguntando antes de reiniciar](images/settings-updated-reply.webp)

3. Dile al asistente que reinicie el sandbox. Esto detiene brevemente todos los asistentes y servicios en ejecución. Tu mensaje puede mostrar ❌ porque el reinicio corta la respuesta; es lo esperado. Espera alrededor de un minuto y prueba la nueva función.

## Actualiza una página de inicio personalizada

Puedes saltarte esto si nunca modificaste tu página de inicio, porque un sandbox nuevo ya incluye la última versión.

Cuando [personalizas tu página de inicio](../006-Crea-páginas-y-sitios-web/001-Personaliza-la-página-donde-chateas.md?context=tutorial&mode=preview), tu asistente edita una copia que te pertenece. Después de pasar a un nuevo sandbox, sigues viendo tu copia y no el último original. Esto también es intencionado. Reemplazar tu copia borraría tu diseño y las secciones que añadiste, así que nunca lo hacemos. En su lugar, colocamos el último original en `/home/agent/home-ui-default/`. Tu versión puede quedarse atrás respecto a él, pero siempre que quieras incorporar funciones nuevas de nuestra página de inicio oficial, solo pídeselo a tu asistente:

> Compara mi página de inicio con el último original en `/home/agent/home-ui-default/`. Dime qué funciones nuevas merece la pena añadir y luego añade las que yo elija. Conserva mi diseño y las secciones que añadí.

Si prefieres dejar tu versión y volver a la página de inicio oficial, envía esto en su lugar. A partir de entonces, cada nuevo sandbox mostrará la última versión oficial:

> Cambia mi página de inicio de vuelta a la oficial en `/home/agent/home-ui-default/`. No borres mi copia personalizada, por si la quiero volver a usar.
