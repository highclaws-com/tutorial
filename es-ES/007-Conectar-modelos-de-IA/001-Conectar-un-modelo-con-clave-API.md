# Conectar un modelo con una clave API

Si ya tienes una clave API de un proveedor de modelos, guárdala en **Conectar → Modelos de IA** (Connect → AI Models) y asígnala a cualquier asistente. Los modelos incluidos en tu plan funcionan al instante sin necesidad de clave API: solo tienes que elegir uno marcado con un icono de regalo en **Sandbox → ⋮ → Configurar asistentes de IA**.

## Elige cómo conectar un modelo

- Conectar un modelo con una clave API (a continuación)
- [Conectar un modelo con OAuth](002-Conectar-un-modelo-con-OAuth.md?context=tutorial&mode=preview)
- [Conectar un endpoint compatible con OpenAI](003-Conectar-un-endpoint-compatible-con-OpenAI.md?context=tutorial&mode=preview)
- O salta directamente a [Conecta apps de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview)

## Introduce la clave del proveedor y el ID del modelo

1. Abre **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) y elige tu proveedor.

![Menú de proveedores con OpenRouter rodeado por un contorno en la parte superior](images/provider-picker-openrouter.webp)

2. Pega primero tu clave del proveedor en **Token de API** (API Token) y luego abre **ID del modelo predeterminado** (Default Model ID) para elegir entre los modelos disponibles para tu clave (o escribe manualmente el ID exacto del modelo).

| Proveedor | Dónde conseguir la clave y el ID del modelo |
|---|---|
| **OpenRouter** | Crea una clave en [OpenRouter Keys](https://openrouter.ai/settings/keys) y copia el identificador `organization/model` (por ejemplo `openai/gpt-4o-mini`) del [catálogo de modelos](https://openrouter.ai/models). |
| **OpenCode Go** | Inicia sesión en [OpenCode Console](https://opencode.ai/console/go), abre tu espacio de trabajo Go, copia una clave API y elige un ID de la tabla **Models** de Go. ([Documentación](https://opencode.ai/docs/console/go/)) |
| **OpenCode Zen** | Inicia sesión en [OpenCode Zen](https://opencode.ai/zen), abre tu espacio de trabajo Zen, copia su clave API y usa la columna **Model ID** del catálogo Zen. ([Documentación](https://opencode.ai/docs/zen/)) |
| **Command Code** | Con un plan que incluya acceso a la Provider API, crea una clave en [Studio](https://commandcode.ai/studio/) y elige un ID de modelo de Chat Completions. ([Documentación](https://commandcode.ai/docs/provider)) |
| **Nous Research** | Crea una clave en [Nous Portal](https://portal.nousresearch.com/) y copia el ID completo `organization/model`. |
| **Mimo (Token Plan)** | Activa el plan de tokens en [Xiaomi MiMo](https://platform.xiaomimimo.com/), copia su clave API y elige un ID de modelo incluido. |
| **HighClaws** | Usa una clave API de modelo de HighClaws y un ID de modelo si te asignaron uno (los modelos incluidos en el plan no requieren clave API y aparecen directamente en **Configurar asistentes de IA** con un icono de regalo). |

## Prueba y guarda la conexión

Haz clic en **Probar conexión** (Test Connection) para verificar tanto la clave como el ID del modelo antes de guardar.

![Formulario de OpenRouter con un Token de API (API Token) de ejemplo, el ID del modelo predeterminado (Default Model ID) y Probar conexión (Test Connection) rodeado por un contorno](images/openrouter-test-connection.webp)

Si la prueba falla, el cuadro de diálogo muestra el mensaje de error exacto del proveedor:

**`HTTP 401` (no autorizado)**: La clave API está mal escrita, incompleta o revocada.

**Modelo no encontrado / error de permisos**: Comprueba con atención el prefijo y las mayúsculas o minúsculas exactas del modelo, y verifica que tu clave tiene acceso a ese modelo.

![Formulario de OpenRouter con el mensaje de error HTTP 401 de clave API no válida rodeado por un contorno](images/openrouter-invalid-key-error.webp)

Una vez que la prueba tenga éxito, el botón cambia a **Conectar** (Connect). Haz clic en **Conectar** para guardar la conexión.

## Asigna una conexión guardada a un asistente

1. En **Sandbox**, abre **Sandbox → ⋮ → Configurar asistentes de IA** (Configure AI Assistants), o haz clic directamente en la fila **Asistente de IA** cuando esté desplegada.

![Menú del sandbox con Configurar asistentes de IA (Configure AI Assistants) rodeado por un contorno](images/sandbox-configure-ai-assistants.webp)

2. Abre el desplegable de modelos debajo del nombre del asistente y elige tu conexión guardada (usa el cuadro de búsqueda para filtrar). La insignia con forma de caja indica cuántos sandboxes usan actualmente cada conexión, y el icono de regalo identifica los modelos incluidos en el plan.

![Selector de modelos con Travel-model y su contador de sandboxes rodeados por un contorno](images/assistant-model-picker-travel.webp)

3. En el campo de ID del modelo situado debajo, deja el ID predeterminado de la conexión o escribe otro ID compatible con ella y haz clic en **Confirmar** (Confirm). (Si ves **Aún no se ha conectado ningún modelo de IA**, haz clic en **Ir a la configuración de modelos** para abrir **Conectar → Modelos de IA**, añade uno y vuelve aquí.)

![Cuadro de diálogo Configurar asistentes de IA (Configure AI Assistants) con Travel-model seleccionado y Confirmar (Confirm) rodeado por un contorno](images/assistant-model-confirm-selection.webp)

4. Un breve aviso `Los asistentes de IA se configuraron correctamente.` confirma el cambio. Despliega el sandbox: el icono del modelo elegido aparece ahora en la fila **Asistente de IA** (AI Assistant) — pasa el ratón por encima para ver qué asistente usa cada modelo. Abre tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview) y envía un mensaje rápido para comprobar que responde.

![Fila Asistente de IA (AI Assistant) con el icono de OpenRouter rodeado por un contorno](images/assistant-openrouter-icon.webp)

## Gestiona las conexiones de modelos guardadas

Abre **Conectar → Modelos de IA** (desde el menú superior izquierdo de la consola) para gestionar tus conexiones de modelos guardadas:

**Cambiar nombre**: Haz clic en el nombre de una conexión, edítalo y pulsa Intro.

**Eliminar**: Puedes eliminar una conexión aunque esté en uso, y los sandboxes que figuren en **Sandboxes vinculados** (Linked Sandboxes) podrán seguir utilizándola. Si quieres que dejen de usarla, anota los sandboxes afectados en **Sandboxes vinculados** antes de eliminar la conexión. Luego abre el menú ⋮ de la conexión y elige **Eliminar** (Delete); después, abre **Sandbox → ⋮ → Configurar asistentes de IA** en cada sandbox afectado, borra el modelo (×) y haz clic en **Confirmar**.

**Consultar uso**: Abre **Cuenta** (Account) para revisar la cuota de modelos de tu plan y el consumo de tokens.

![Lista de Modelos de IA con Travel rodeado por un contorno en Sandboxes vinculados (Linked Sandboxes) para Travel-model](images/model-linked-sandbox-travel.webp)

## Desconecta todos los modelos de un sandbox

Si un modelo empieza a comportarse de forma inesperada, puedes usar esta opción para desconectar de golpe todos los asistentes del sandbox de sus modelos.

Despliega el sandbox y elige **Asistente de IA → ⋮ → Desconectar todos** (AI Assistant → ⋮ → Disconnect All).

![Menú Asistente de IA con Desconectar todos (Disconnect All) rodeado por un contorno](images/assistant-disconnect-all-menu.webp)

Haz clic en **Confirmar** (Confirm) para quitar las asignaciones de modelos de todos los asistentes de este sandbox, o en **Cancelar** (Cancel) para mantenerlas.

![Cuadro de diálogo Desconectar todos (Disconnect All) con Confirmar (Confirm) rodeado por un contorno junto a Cancelar (Cancel)](images/disconnect-all-confirmation.webp)

¿Ya has conectado tu modelo? Continúa con [Conecta apps de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).
