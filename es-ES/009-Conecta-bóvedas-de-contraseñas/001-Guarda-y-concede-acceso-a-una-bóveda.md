# Guarda y concede acceso a una bóveda

Conectar una bóveda de contraseñas permite que un asistente inicie sesión en sitios web dentro del [navegador compartido](../003-Navegador-web-compartido/001-Trabaja-en-equipo-en-una-pestaña-del-navegador.md?context=tutorial&mode=preview) sin mostrar ni exponer nunca tus contraseñas en el chat. La bóveda también mantiene otros datos confidenciales, como claves API, fuera del entorno del asistente, donde podrían filtrarse. Antes de rellenar las credenciales de inicio de sesión, el entorno de ejecución subyacente del agente comprueba que el origen de la pestaña activa del navegador coincida con el origen de la URL del sitio web guardada en ese elemento de la bóveda.

## Elige tu proveedor de bóveda

Cada configuración de bóveda consta de dos pasos: primero **guarda** la conexión de la bóveda en **Conectar → Bóvedas de contraseñas** (Connect → Password Vaults) y después **concede acceso** a los asistentes concretos en **Sandbox**.

- [Conecta Bitwarden](002-Conecta-Bitwarden.md?context=tutorial&mode=preview)
- [Conecta 1Password](003-Conecta-1Password.md?context=tutorial&mode=preview)
- O salta directamente a [Conecta tu ordenador](../010-Conecta-tu-ordenador/001-Sincroniza-archivos-con-tu-ordenador.md?context=tutorial&mode=preview)

## Concede acceso a una bóveda guardada a un asistente

1. Tras guardar una bóveda de Bitwarden o 1Password en **Conectar → Bóvedas de contraseñas**, abre **Sandbox → ⋮ → Dar acceso a bóvedas** (Grant Vault Access). Si todavía no hay bóvedas guardadas, **Ir a la configuración de conectores** (Go to Connectors settings) abre directamente **Bóvedas de contraseñas**.
2. Debajo del asistente que necesita acceso para iniciar sesión, abre **Seleccionar bóvedas** (Select vaults, 1), marca la bóveda y haz clic en **Conceder** (Grant, 2). Varios asistentes pueden compartir una misma bóveda, o puedes restringir bóvedas dedicadas a asistentes concretos.

![Cuadro de diálogo Dar acceso a bóvedas (Grant Vault Access) con el selector de bóvedas (1) y el botón Conceder (Grant, 2) resaltados](images/grant-vault-selected.webp)

## Prueba el inicio de sesión seguro en el navegador y gestiona el acceso

Asegúrate de que el elemento de inicio de sesión en tu bóveda tenga guardada una **URL del sitio web** y pruébalo desde tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview):

> Abre el navegador compartido, ve a mi sitio de prueba e inicia sesión con las credenciales guardadas en mi bóveda.

Observa en el navegador compartido cómo se comprueba el dominio y se introducen las credenciales directamente en la página.

**Revocar el acceso de un asistente**: vuelve a abrir **Sandbox → ⋮ → Dar acceso a bóvedas**, desmarca la bóveda debajo de ese asistente y haz clic en **Conceder**.

**Cambiar el nombre o eliminar una bóveda guardada**: en **Conectar → Bóvedas de contraseñas**, haz clic en el nombre de una conexión para cambiarlo, o abre su menú ⋮ y confirma **Eliminar**.
