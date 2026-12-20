# Crea y previsualiza un sitio web

Cuando quieras una página o un sitio web independiente, pídele a tu asistente que lo construya en un worktree y lo exponga de la forma que mejor encaje contigo: un **Cloudflare Quick Tunnel** te da un enlace público temporal que cualquiera puede abrir mientras el túnel esté activo, una subruta bajo tu [página de inicio](001-Personaliza-la-página-donde-chateas.md?context=tutorial&mode=preview) te ofrece un enlace privado estable para tu cuenta con sesión iniciada sin comprar un dominio, y la siguiente lección explica cómo publicar de forma permanente en tu propio dominio.

## Crea y previsualiza con un enlace temporal

**Cloudflare Quick Tunnel** genera un enlace público temporal `*.trycloudflare.com` que puede abrir cualquier persona con la URL, sin comprar un dominio ni iniciar sesión en el sandbox. Como el enlace solo funciona mientras el túnel está en marcha, está pensado para compartir rápido y no para alojamiento permanente.

1. En tu [página de inicio](../001-Inicio-rápido/003-Abre-tu-página-de-inicio.md?context=tutorial&mode=preview), describe el sitio que quieres e incluye:
   - **Propósito y secciones** (como un banner de bienvenida, tarjetas de recetas o una galería de fotos).
   - **Un worktree** (como el worktree `practice` de [Archivos y worktrees](../002-Archivos-y-worktrees/001-Crea-un-worktree-y-abre-un-archivo.md?context=tutorial&mode=preview)) para que tus archivos se conserven y tengan copia de seguridad.
   - **Un enlace público temporal de vista previa** para abrir y compartir el sitio al momento.
   - **Una base de datos** *(opcional)*: crea antes una [base de datos del sandbox](002-Usa-una-base-de-datos-del-sandbox.md?context=tutorial&mode=preview) si tu sitio guarda datos enviados por visitantes.

> Crea una página personal de recetas limpia para Sunny Kitchen con un banner de bienvenida, tres tarjetas con mis recetas favoritas y una sección de consejos rápidos. Guárdala en mi worktree `practice` y dame un enlace público temporal de vista previa.

Cuando el asistente termine, los archivos del sitio aparecerán en tu worktree.

![Explorador de archivos mostrando los archivos del sitio web en tu worktree](images/website-index-html-file.webp)

2. El asistente en la nube te envía un enlace de vista previa. Ábrelo en tu navegador habitual para revisar la página o compartirlo y recibir comentarios rápidos, y pide ajustes de texto, colores o diseño hasta que quede a tu gusto.

## Aloja un sitio privado bajo tu página de inicio

Alojar un sitio como **subruta** bajo la página de inicio de tu sandbox (por ejemplo, `/recipes/` a partir de la URL de tu página de inicio) te da una dirección privada permanente sin comprar un dominio:

**URL estable:** El enlace se mantiene igual con el tiempo, a diferencia de una URL temporal de Quick Tunnel.

**Sin dominio ni configuración de Cloudflare:** No necesitas comprar un nombre de dominio ni configurar Cloudflare.

**Solo acceso con sesión iniciada:** El acceso queda restringido automáticamente a tu cuenta del sandbox con sesión iniciada, de modo que se mantiene privado y los visitantes externos no pueden abrirlo.

Envía este prompt en tu página de inicio:

> Monta mi sitio de recetas como una subruta bajo la página de inicio de mi sandbox en `/recipes/` y envíame el enlace.

Abre el enlace `/recipes/` que te proporcione el asistente en tu navegador habitual para ver tu sitio privado.

## Depura el diseño en el navegador compartido (opcional)

Mientras crea o ajusta una página, tu asistente puede ejecutarla en un puerto interno (por ejemplo, el puerto `8080` en la captura) dentro del [navegador compartido](../003-Navegador-web-compartido/001-Trabaja-en-equipo-en-una-pestaña-del-navegador.md?context=tutorial&mode=preview), principalmente para inspeccionar y depurar el diseño. Rara vez necesitarás esta vista, aunque puedes echar un vistazo en cualquier momento desde **Navegador** en tu página de inicio si quieres seguir el progreso.

![Barra de herramientas del Navegador del agente (Agent Browser) con la dirección de vista previa local rodeada por un contorno](images/agent-browser-local-address.webp)

Si con un enlace temporal de vista previa o una subruta privada bajo la página de inicio te basta, puedes saltar directamente a [Conectar modelos de IA](../007-Conectar-modelos-de-IA/001-Conectar-un-modelo-con-clave-API.md?context=tutorial&mode=preview). Para publicar de forma permanente con tu propio nombre de dominio, continúa con la siguiente lección.
