---
title: "Uso cotidiano"
description: "Panel a pantalla completa, gesto para los ajustes, salvapantallas con reloj y tiempo, notificaciones y canales de Android."
sidebar_position: 3
---

# Uso cotidiano

## El panel

La pantalla principal es el **panel de la casa a pantalla completa**: los contenidos, las zonas y los comandos son los mismos de la parte Web (puertas/portones, puertas basculantes, cámaras, luces, etc., según los plugins activos para tu casa). La aplicación lo carga desde el sitio de tu instalación.

| Gesto / acción | Efecto |
|---|---|
| **Pulsación prolongada en la página** | Recarga el panel. Útil si una sección parece no estar actualizada. |
| **Pulsación prolongada del botón Volumen +** | Abre los **Ajustes** de la aplicación. Si el salvapantallas protegido está activo, primero inicia el desbloqueo con PIN/biometría. |
| **Toque en una notificación de movimiento** | Abre el detalle del evento, tras el eventual desbloqueo y la recuperación de la red. |

:::tip
No hay un botón fijo para los ajustes de la aplicación: el gesto que hay que recordar es la **pulsación prolongada de Volumen +**. Está pensado así para no ocupar el panel, sobre todo en la tableta de pared.
:::

Desde el panel, cuando están activas para tu casa/dispositivo, también se pueden abrir: ajustes técnicos, estado técnico de la casa, autorización de Android Auto, asociación del puente de cámaras, asistente de voz, grabaciones de las cámaras e historial de movimientos. Para el soporte puedes adjuntar voluntariamente fotos o vídeos (máximo 3 archivos) elegidos con el selector de Android: ningún acceso permanente a la galería.

El brillo y el reposo siguen los [ajustes de pantalla](./impostazioni.md): tras la inactividad configurada, el brillo baja o se inicia el salvapantallas.

## Salvapantallas con reloj y tiempo

Típico de la tableta de pared, si está activo para tu dispositivo. Muestra:

- la hora en grande;
- icono y temperatura meteorológica, condiciones actuales y localidad (si están disponibles; en caso contrario, «Tiempo no disponible»);
- humedad y batería del sensor meteorológico, si están disponibles;
- porcentaje de batería de la tableta, con un color distinto durante la carga;
- el texto **«Toca para desbloquear»**.

El tiempo se actualiza periódicamente. Al tocar:

| Situación | Efecto |
|---|---|
| Autenticación requerida | La sesión se bloquea y aparece la pantalla del PIN (o la biometría). Los mensajes de estado guían las fases («Preparación del desbloqueo con PIN…», «Apertura de la pantalla del PIN…»); en caso de error, la aplicación invita a intentarlo de nuevo. |
| Autenticación no requerida | El toque despierta directamente el panel. |

Las paletas de día/noche y la opacidad se regulan por separado en los ajustes de pantalla; el brillo de reposo es único. El salvapantallas funciona con la aplicación abierta: Android puede suspenderla igualmente según sus reglas de ahorro de energía.

## Notificaciones

La aplicación usa **tres canales de notificación de Android separados**, cada uno con sonido e importancia regulables en los ajustes de Android de la aplicación (Ajustes de Android › Aplicaciones › Home Control › Notificaciones):

| Canal | Contenido |
|---|---|
| **Home Control · Automatizaciones** | Avisos de los controles automáticos de puertas/portones y puertas basculantes. |
| **Home Control · Movimiento** (cámaras) | Avisos por personas y vehículos detectados, con foto cuando esté disponible. |
| **Home Control · Avisos de batería de la tableta** | Batería de la tableta por debajo del umbral y notificaciones de prueba. |

Qué hay que saber:

- El **permiso de notificaciones** de Android se pide cuando hace falta (por ejemplo, al activar la optimización de la batería de la tableta). Sin permiso, los avisos no aparecen.
- Las notificaciones de movimiento pueden incluir una **vista previa fotográfica**: al tocarlas se abre el detalle del evento (véase [Cámaras y movimiento](./telecamere-e-movimento.md)). En el historial ves también si la foto estaba adjunta y, si una notificación no se envió, el motivo (fuera de la franja horaria, intervalo entre avisos activo, categoría desactivada, ningún destinatario).
- El aviso de batería baja de la tableta llega a los dispositivos autorizados para las automatizaciones; en el teléfono puedes activar el flash de notificación en los ajustes de Android.
- Si está activa, llega también una notificación para **nuevos modelos de IA locales** compatibles o actualizaciones (véase [Asistente local](./assistente-locale.md)).
- Los servicios en segundo plano (control de la batería, puente de cámaras) muestran una **notificación permanente discreta** que declara la función activa: es normal y la exige Android.
- Las vistas previas con foto pueden ser visibles también con la pantalla bloqueada, según tus ajustes de Android: valora canal por canal qué mostrar.
