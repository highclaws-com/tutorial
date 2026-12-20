# Conectar un endpoint compatible con OpenAI

Si tu equipo o tu proveedor aloja una API de Chat Completions compatible con OpenAI, puedes conectarla directamente.

## Introduce los datos del endpoint

Abre **Conectar → Modelos de IA → Conectar** (Connect → AI Models → Connect) y selecciona **OpenAI-compatible**:

| Campo | Qué introducir |
|---|---|
| **URL base** (Base URL) | Dirección HTTPS pública del endpoint. Incluye `/v1` cuando lo exija tu proveedor (por ejemplo `https://models.example.com/v1`). |
| **Token de API** (API Token) | Clave Bearer emitida para ese endpoint. |
| **ID del modelo predeterminado** (Default Model ID) | Identificador exacto del modelo esperado en las solicitudes a la API (por ejemplo `research-model`). |

Si tu proveedor la admite, puedes cambiar a la **Responses API** en **Opciones avanzadas → Protocolo de API** (Advanced options → API protocol).

![Formulario OpenAI-compatible con una URL base (Base URL) de ejemplo y Probar conexión (Test Connection) rodeado por un contorno](images/compatible-endpoint-test-connection.webp)

## Prueba y asigna el endpoint

Tu endpoint debe ser accesible desde Internet por HTTPS (las direcciones de red local privadas se rechazan durante la prueba) y debería admitir llamadas a herramientas (tool calling) así como una longitud de contexto suficiente para las tareas del asistente.

Haz clic en **Probar conexión** (Test Connection) y luego en **Conectar** (Connect) cuando la comprobación tenga éxito. [Asigna la conexión guardada a un asistente](001-Conectar-un-modelo-con-clave-API.md?context=tutorial&mode=preview) y envía un mensaje de prueba en tu página de inicio para confirmar que responde.

Siguiente capítulo: [Conecta apps de mensajería](../008-Conecta-apps-de-mensajería/001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).
