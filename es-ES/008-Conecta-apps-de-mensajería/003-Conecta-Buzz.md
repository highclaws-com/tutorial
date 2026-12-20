# Conecta Buzz

Descarga Buzz desde su sitio oficial en [buzz.xyz](https://buzz.xyz/) si todavía no lo tienes. Buzz es de código abierto y ofrece aplicaciones cliente para la mayoría de las plataformas.

Pide a un administrador de la comunidad una invitación nueva de Buzz para tu asistente y acceso a un canal donde podáis hacer pruebas juntos. Al guardar la invitación el bot se une a la comunidad, y al asignar el conector comienza a participar el asistente.

## Únete con una identidad dedicada

1. Abre **Conectar → Apps de mensajería → Conectar → Buzz** (Connect → Messaging Apps → Connect → Buzz). Pega la invitación HTTPS completa en **URL de invitación** (Invite URL); debe incluir `/invite/` seguido del código de invitación.
2. Despliega **Opciones avanzadas** (Advanced options). Deja **Clave privada Nostr** (Nostr Private Key) en blanco para crear una identidad nueva para el asistente. Usa una clave `nsec1…` existente solo si pertenece a un bot dedicado.
3. Para acceso privado, desmarca **Permitir que cualquiera use este bot** (Let anyone use this bot). Pega tu propia clave pública (`npub…` o hexadecimal) en **Usuarios permitidos** (Allowed Users). Pide tu clave pública al administrador de la comunidad si no la encuentras. No pongas nunca claves privadas en este campo.
4. Deja **Canales observados** (Watched Channels) vacío para escuchar en todos los canales a los que se haya unido el bot. Para limitarlo, pide los ID de canal (UUID) y sepáralos con comas. **Canal principal** (Home Channel) establece el destino de las publicaciones programadas y usa por defecto el primer canal indicado expresamente.

![Campo URL de invitación (Invite URL) de Buzz con una invitación comunitaria de ejemplo y Opciones avanzadas (Advanced options) debajo](images/buzz-community-invite.webp)

Revisa las condiciones de Block Buzz enlazadas en el formulario. Haz clic en **Conectar** (Connect) y luego [asigna el conector guardado a tu asistente](001-Guarda-y-asigna-una-app-de-mensajería.md?context=tutorial&mode=preview).

## Comprueba que responde

En un canal al que se haya unido el bot, escribe `@`, selecciona el bot y pregúntale «¿Puedes ver este canal?». Un remitente autorizado también puede enviarle un mensaje directo sin mención. Si falla al guardar, revisa la invitación con el administrador. Si se guardó bien pero el bot no responde, comprueba **Sandboxes vinculados** (Linked Sandboxes), la clave pública del remitente y los ID de canales observados.

Continúa con [Conecta bóvedas de contraseñas](../009-Conecta-bóvedas-de-contraseñas/001-Guarda-y-concede-acceso-a-una-bóveda.md?context=tutorial&mode=preview).
