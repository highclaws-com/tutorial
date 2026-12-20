# Enruta el tráfico del navegador por tu ordenador

Algunos sitios web bloquean las direcciones IP de centros de datos en la nube o muestran páginas específicas de una región. **Proxy de salida** (Egress Proxy) enruta el [navegador compartido](../003-Navegador-web-compartido/001-Trabaja-en-equipo-en-una-pestaña-del-navegador.md?context=tutorial&mode=preview) de tu sandbox a través de la conexión a Internet de tu propio ordenador mediante un túnel WireGuard cifrado.

Elige uno de los dos métodos de configuración siguientes: pídeselo a tu asistente o configúralo tú mismo.

## Pide a tu asistente que configure el Proxy de salida

Primero, [conecta tu ordenador con Conexión segura](002-Conéctate-con-Conexión-segura.md?context=tutorial&mode=preview) y comprueba que tu asistente puede iniciar sesión en él. Después envía este prompt en tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview):

> Configura el proxy de salida para que el navegador compartido use la conexión a Internet de mi ordenador conectado. Dime si necesitas algo por mi parte y comprueba después que los sitios web ven la dirección IP de mi ordenador.

Tu asistente inicia el proxy en tu ordenador y cambia el navegador compartido para que lo utilice. Es posible que primero pregunte si ese ordenador tiene su propio agente de IA o que te pida algún dato de conexión de la consola. El navegador compartido se reinicia durante el cambio, así que termina antes cualquier tarea que tengas abierta en él.

Mantén tu ordenador encendido y conectado a Internet mientras uses el proxy de salida; de lo contrario, el navegador compartido no podrá cargar páginas. Cuando termines, abre **Navegador → ⋮ → Proxy de salida** (Browser → ⋮ → Egress Proxy) y desactiva **Interruptor del proxy de salida** (Egress Switch). Después detén el proxy en tu ordenador: pide a tu asistente que lo detenga o detén `hc proxy` tú mismo si lo iniciaste desde un terminal.

## Configura el Proxy de salida por tu cuenta

1. Instala la herramienta de línea de comandos `hc` desde las [versiones de la CLI de HighClaws](https://github.com/highclaws-com/cli/releases/latest) en el ordenador cuya conexión de red quieras compartir.
2. En **Sandbox**, despliega la fila de tu sandbox y abre **Navegador → ⋮ → Proxy de salida** (Browser → ⋮ → Egress Proxy).

![Menú de la fila de Navegador (Browser) con Proxy de salida (Egress Proxy) resaltado](images/browser-menu.webp)

3. Ejecuta `hc proxy` en un terminal de tu ordenador. Cuando te lo pida, copia y pega **Extremo WireGuard del servidor** (Server WireGuard Endpoint) y **Clave pública WireGuard del servidor** (Server WireGuard Public Key) desde el cuadro de diálogo de la consola en tu terminal. Si también solicita una **Clave precompartida de WireGuard** (WireGuard Preshared Key), pulsa Intro para omitir esta clave opcional.
4. `hc proxy` muestra una clave **Client WireGuard Public Key**. Pégala en **Clave pública de WireGuard del cliente** (Client WireGuard Public Key) en el cuadro de diálogo, activa **Interruptor del proxy de salida** (Egress Switch) y espera a que la insignia de estado muestre **Conectado** (Connected). Puedes dejar la sección **Opciones avanzadas** (Advanced options) cerrada; solo contiene la clave precompartida opcional.

![Cuadro de diálogo Proxy de salida (Egress Proxy) con Interruptor del proxy de salida (Egress Switch) resaltado encima de la sección Opciones avanzadas (Advanced options) contraída](images/egress-proxy.webp)

Abre una pestaña en el navegador compartido y visita una página de comprobación de IP para confirmar que el tráfico sale ahora desde la red de tu ordenador. Cuando acabes, desactiva **Interruptor del proxy de salida** y detén `hc proxy` en tu terminal.

## Otras acciones de la fila Navegador

El mismo menú ⋮ de la fila **Navegador** también ofrece:

- **Transmisión sin procesar** (Raw Stream): abre directamente la señal de vídeo en directo del navegador sin la interfaz del visor.
- **Cerrar todas las pestañas** (Close All Tabs): cierra todas las pestañas abiertas en el navegador compartido tras confirmarlo (comprueba primero que tu asistente no esté en mitad de una tarea).

Siguiente capítulo: [Gestiona tu sandbox y tu cuenta](../011-Gestiona-tu-sandbox-y-tu-cuenta/001-Reinicia-y-comprueba-tu-sandbox.md?context=tutorial&mode=preview).
