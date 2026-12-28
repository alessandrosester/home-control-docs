---
title: "Permisos y diagnóstico"
description: "Permisos de Android solicitados y por qué, consecuencias si se deniegan, centro de desarrollador, estado técnico de la casa y adjuntos para el soporte."
sidebar_position: 9
---

# Permisos y diagnóstico

## Permisos de Android: por qué son necesarios

La app pide pocos permisos, solo cuando una función los requiere. No se requiere ningún permiso de ubicación, contactos, SMS o galería permanente: las fotos, los vídeos, los modelos y los informes pasan por los selectores de archivos de Android, de uno en uno, elegidos por ti.


:::important Al instalar
Para recibir las notificaciones de forma fiable, en cuanto instales la app activa el **permiso de notificaciones**, ajusta la batería a **Sin restricciones** (quita la optimización/limitación de batería para Home Control) y permite el **uso en segundo plano**: Ajustes de Android › Aplicaciones › Home Control › Notificaciones / Batería. Sin estos permisos, Android puede retrasar o suspender los avisos.
:::

| Permiso | Cuándo se pide | Por qué es necesario / si lo deniegas |
|---|---|---|
| **Internet** | Siempre (del sistema) | Panel principal, notificaciones, cámaras a distancia, descarga de modelos. Sin red, la app muestra la pantalla «Red no disponible». |
| **Estado de la red** | Siempre (del sistema) | Detectar la ausencia de red y volver a conectarse automáticamente. |
| **Notificaciones** | En la primera función que las usa (p. ej., optimización de la batería) | Avisos de movimiento, automatizaciones y batería. Sin permiso, ningún aviso visible. Puedes regular el sonido y la importancia por canal en los ajustes de Android. |
| **Micrófono** | En el primer uso del asistente de voz | Reconocimiento de voz en el dispositivo. Sin él, no hay comandos de voz. |
| **Biometría** | Al activar el desbloqueo biométrico | Desbloqueo con huella dactilar o biometría fuerte. La alternativa con PIN siempre está presente. |
| **Servicio en primer plano** (uso especial declarado) | Con el control de la batería de la tablet o el puente de cámaras activos | Control de la carga y envío de los fotogramas solicitados por los navegadores autorizados, con una notificación permanente que declara la función. |
| **Inicio automático al encenderse** | Del sistema | Restablecer el control de la batería y el puente tras el reinicio de la tablet. |
| **Mantenimiento activo breve** (wake lock) | Del sistema | Completar operaciones breves (avisos y servicios) sin interrupciones. |

La conexión con la casa requiere siempre la conexión segura (HTTPS); el tráfico no cifrado solo se permite hacia las cámaras de antigua generación en la red local de la casa. La copia de seguridad automática de Android de los datos de la app está desactivada.

## Roles y visibilidad

Lo que ves depende de tu rol y de los plugins activos en el lado Web:

| Rol | Qué puede hacer en la app |
|---|---|
| **Usuario ordinario / delegado** | Panel principal, notificaciones, Android Auto si está autorizado y activo. Ajustes técnicos limitados u ocultos. |
| **Instalador / administrador de la casa** | Conexión con la casa, hardware, cámaras, batería de la tablet, puente, modelos de IA, estado técnico. |
| **Modo de desarrollador** | Diagnóstico avanzado, registros y pruebas. Actívalo solo a petición del soporte y desactívalo después. |

Plugins apagados en la Web ⇒ secciones correspondientes ausentes en la app. El teléfono y la tablet muestran pestañas distintas. Al cambiar de cuenta o de casa, las autorizaciones y el hardware no se transfieren en silencio: se necesita una reasociación explícita, para proteger la casa anterior.

## Centro de desarrollador (solo a petición del soporte)

A la ventana **«Centro de desarrollador»** se llega desde [Ajustes](./impostazioni.md) › Generales incluso con el modo apagado, si tu rol lo admite. Sirve para recopilar un informe técnico cuando el soporte lo pide.

| Control | Efecto |
|---|---|
| ☑ **Modo de desarrollador** | Desbloquea los controles de diagnóstico en los ajustes. |
| ☑ **Registro detallado (60 minutos)** | Registro detallado por tiempo limitado; activo solo con el modo de desarrollador encendido. |
| Botón **«Aplicar»** | Aplica las dos opciones anteriores. |
| Campo **Buscar** | Busca un texto dentro del informe. |
| Informe (diagnóstico Web + diagnóstico local) | Texto seleccionable con registros de la app y de la batería. |
| **«Reintentar»** | Regenera el informe. |
| **«Copiar»** | Copia el informe para pegarlo donde indique el soporte. |
| **«Descargar»** | Guarda el informe en un archivo elegido por ti («Informe guardado»). |
| **«Compartir»** | Abre el uso compartido de Android. |
| **«Cerrar»** | Cierra la ventana. |

En la pestaña Generales, en modo de desarrollador, también encuentras: casilla ☑ **Habilitar registro completo de la app (inicio, panel principal, errores de red)** (encendida por defecto), campo **Conservar el diagnóstico durante (días, 1–90)** (predeterminado 14), **«Ver registro completo de la app»**, **«Enviar registro completo por correo electrónico»** (con una confirmación que explica el destinatario configurado en la Web y los requisitos: acceso con Google, PIN desbloqueado, correo verificado; con protección contra envíos repetidos muy seguidos) y **«Eliminar registro de diagnóstico»** (con confirmación, borra el historial en el dispositivo).

Los informes exportados están limpios de secretos, pero pueden contener horarios, nombres de los dispositivos e historial de eventos: envíalos **solo al soporte oficial/de confianza**.

## Estado técnico de la casa

Si tu rol lo permite, desde el lado Web se abre la ventana **«Estado técnico de la casa»**: integraciones configuradas, estado técnico, dispositivos asociados (nombre, servicio, grupo), registro de operaciones (fecha, servicio, operación, resultado) y posible aviso de **hardware en cuarentena**, que requiere una reasociación explícita (ocurre, por ejemplo, tras un cambio de casa/servidor). Botón **«Cerrar»** para salir; si la ventana no está disponible para tu rol, aparece un mensaje específico.

## Ayudar al soporte (sin riesgos)

| Qué comunicar | Dónde lo encuentras |
|---|---|
| **ID del proyecto** de la casa | Ajustes › Generales, tras el acceso y el desbloqueo con PIN. |
| **Versión de la app** instalada | Barra superior de los Ajustes. |
| **Foto o vídeo del problema** | Desde el panel principal, adjuntos voluntarios (máximo 3 archivos) mediante el selector de Android. |
| **Registro o informe técnico** | Solo si el soporte lo pide: envío por correo electrónico al destinatario configurado en la Web, o copiar/descargar/compartir desde el centro de desarrollador. |

No envíes nunca a nadie el PIN, las contraseñas de las cámaras ni las credenciales: el soporte oficial no te los pedirá.
