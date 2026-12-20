# Conecta 1Password

Conecta una **cuenta de servicio** (Service Account) de 1Password limitada a una bóveda compartida dedicada para que tu asistente solo pueda acceder a las credenciales de sitios web guardadas en esa bóveda.

## Crea una cuenta de servicio de 1Password

Inicia sesión en [1Password.com](https://my.1password.com/), crea una **cuenta de servicio** (Service Account) para tu asistente, concédele acceso de lectura únicamente a la bóveda que contiene los inicios de sesión que quieres compartir y copia el token de cuenta de servicio `ops_...` cuando se muestre.

## Guarda la conexión de 1Password

Abre **Conectar → Bóvedas de contraseñas → Conectar** (Connect → Password Vaults → Connect), selecciona **1Password**, pega el token `ops_...` en **Token de cuenta de servicio** (Service Account Token) y haz clic en **Conectar** (Connect).

![Formulario de 1Password rellenado con un token de ejemplo y el botón Conectar (Connect) resaltado](images/1password-filled.webp)

Tu bóveda guardada (1) aparece en **Bóvedas de contraseñas**, mostrando solo el principio y el final del token.

![Entrada guardada de 1Password (1) resaltada en Bóvedas de contraseñas (Password Vaults)](images/1password-saved.webp)

## Concede acceso y haz una prueba

[Concede a tu asistente acceso a la bóveda guardada](001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview) en **Sandbox → ⋮ → Dar acceso a bóvedas** (Grant Vault Access) y pídele que inicie sesión en un sitio guardado en esa bóveda. Si no se encuentra un elemento, comprueba que la cuenta de servicio tenga acceso de lectura a esa bóveda y que el elemento de inicio de sesión incluya una **URL del sitio web**. Cuando elimines una conexión de 1Password más adelante, revoca también el token de cuenta de servicio en 1Password si quieres desactivarlo por completo.

Siguiente capítulo: [Conecta tu ordenador](../010-Conecta-tu-ordenador/001-Sincroniza-archivos-con-tu-ordenador.md?context=tutorial&mode=preview).
