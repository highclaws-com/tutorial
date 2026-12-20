# Conecta Bitwarden

Conecta una bóveda de Bitwarden para que tu asistente pueda rellenar las credenciales de inicio de sesión en sitios web desde el navegador compartido. Usa una bóveda o una cuenta dedicada que contenga solo los inicios de sesión que necesita tu asistente.

## Copia tu clave de API de Bitwarden

Inicia sesión en tu bóveda web de Bitwarden, abre **Ajustes → Seguridad → Claves → Ver clave de API** (Settings → Security → Keys → View API Key) e introduce tu contraseña maestra para ver tus credenciales personales de API.

## Guarda la conexión de Bitwarden

Abre **Conectar → Bóvedas de contraseñas → Conectar** (Connect → Password Vaults → Connect) y elige **Bitwarden**:

| Campo | Qué introducir |
|---|---|
| **Client ID** | ID de cliente de API personal que empieza por `user.`. |
| **Client Secret** | Secreto de cliente de API personal correspondiente. |
| **Contraseña maestra** (Master Password) | Contraseña maestra que desbloquea esta bóveda (haz clic en el icono del ojo para comprobar lo que has pegado). |
| **URL del servidor** (Server URL), en **Opciones avanzadas** (Advanced options) | Conserva el valor predeterminado para la nube de Bitwarden en EE. UU., o introduce la URL HTTPS de tu bóveda de Bitwarden en la UE o autoalojada. |

![Formulario de Bitwarden rellenado con valores de ejemplo y el botón Conectar (Connect) resaltado](images/bitwarden-filled.webp)

Haz clic en **Conectar** (Connect) para guardar la bóveda, después [concede acceso a la bóveda a tu asistente](001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview) y prueba un elemento de inicio de sesión que incluya una URL del sitio web guardada. Si una sesión de Bitwarden caduca más adelante, vuelve a abrir **Sandbox → ⋮ → Dar acceso a bóvedas** y haz clic en **Conceder** para renovarla.

¿Ya terminaste de conectar una bóveda de contraseñas? Continúa con [Conecta tu ordenador](../010-Conecta-tu-ordenador/001-Sincroniza-archivos-con-tu-ordenador.md?context=tutorial&mode=preview).
