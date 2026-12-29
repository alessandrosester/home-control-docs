---
title: "Notificaciones"
description: "Avisos en el teléfono y por correo electrónico, categorías, intervalos y qué hacer si no llegan."
sidebar_position: 6
---

# Notificaciones

Home Control avisa sobre movimientos de las cámaras, resultados de los controles programados, batería baja de la tableta, alarma antirrobo y actualizaciones, según las preferencias de cada persona. Los avisos llegan como notificaciones en el teléfono a través de la aplicación Android y, para los controles programados, también por correo electrónico si está configurado.

Las notificaciones ayudan a saber, pero **no están garantizadas en tiempo real** y no son una alarma: la red, el ahorro de energía y los permisos del teléfono pueden retrasarlas o bloquearlas. Para la seguridad siguen estando la central de alarma antirrobo, las medidas físicas y el acceso manual.

## Categorías y preferencias

En **Generales → Notificaciones**, cada persona elige sus propias categorías:

| Control | Para qué sirve | Notas |
|---|---|---|
| Interruptor Todas | Activa o desactiva todas las categorías a la vez | Muestra el recuento activas/totales |
| Personas / Vehículos / Bicicletas / Animales | Avisos de movimiento por categoría | Solo aparecen las categorías activas para la casa |
| Automatizaciones | Resultados de los controles visuales programados | Véase [Automatizaciones](automazioni.md) |
| Batería | Batería de la tableta por debajo del umbral configurado | Llega a los dispositivos autorizados |
| Actualizaciones | Avisos de actualización, cuando estén previstos | |
| Reintentar | Recarga las preferencias después de un error | |

Las preferencias corresponden a la cuenta y al dispositivo actuales. Comprueba el teléfono y la tableta por separado. Sin plugins autorizados no recibes avisos operativos. Las categorías dependen de los plugins autorizados.

## Notificaciones en este dispositivo

| Control | Para qué sirve | Notas |
|---|---|---|
| Activar notificaciones | Autoriza a este teléfono o tableta a recibir avisos | Android pide el permiso: sin él, ningún aviso visible |
| Propietario ·  Enviar prueba | Envía una notificación de prueba | El resultado indica envíos correctos o dispositivos ya no válidos |
| Desactivar | Apaga las notificaciones en este dispositivo | El historial y la pantalla principal siguen pudiendo consultarse |

En el teléfono, cada tipo de aviso tiene un **canal** separado en los ajustes de Android de la aplicación —automatizaciones, movimiento de cámaras, batería de la tableta— con sonido e importancia regulables uno por uno. Las notificaciones de movimiento pueden incluir una foto de vista previa: valora si mostrarla en la pantalla bloqueada. Tocando la notificación se abre el detalle del evento, tras el desbloqueo con PIN o biometría.

## Horarios e intervalos

Para no verse inundado de avisos, la casa puede limitar los avisos de movimiento:

- **Franja horaria por cámara:** siempre, o solo en una franja —por ejemplo de noche—, con excepción opcional si la alarma antirrobo está armada.
- **Intervalo mínimo por cámara:** tiempo mínimo entre un aviso y el siguiente en el mismo canal.
- **Intervalo global:** después de la primera notificación de movimiento, las siguientes a la misma persona se agrupan o se bloquean durante el intervalo configurado, incluso desde cámaras distintas. Los eventos permanecen de todos modos en el historial; las pruebas, la alarma antirrobo y las automatizaciones no están sujetos a este intervalo.

Estos ajustes los configura el propietario o el instalador. En el historial de movimientos, cada evento declara por qué una notificación partió o no: fuera de franja, intervalo activo, categoría desactivada, ningún destinatario, foto adjunta o ausente. Véase [Cámaras y eventos](telecamere-ed-eventi.md).

## Correo electrónico

Los correos electrónicos se refieren sobre todo a los controles programados: para cada horario se elige si enviar también un resumen por correo electrónico, solo en caso de anomalía o siempre, con los fotogramas analizados. Requieren el correo saliente configurado y verificado por el propietario; las notificaciones en el teléfono funcionan también sin correo electrónico. También puede preverse un informe por correo electrónico en caso de avería de las cámaras, si está activado.

## Si las notificaciones no llegan

Comprueba en este orden:

1. **Permiso de Android:** en los ajustes del teléfono, ¿las notificaciones de la aplicación están permitidas y el canal no está silenciado?
2. Las preferencias corresponden a la cuenta y al dispositivo actuales. Comprueba el teléfono y la tableta por separado. Sin plugins autorizados no recibes avisos operativos. Las categorías dependen de los plugins autorizados.
3. Comprueba que las notificaciones estén activadas en este dispositivo.
4. **Franjas e intervalos:** ¿el evento estaba fuera de la franja horaria o dentro del intervalo mínimo? El historial lo declara.
5. **Red y batería:** teléfono con Internet, aplicación no bloqueada por el ahorro de energía; tableta de casa encendida y en la red doméstica para eventos y controles programados.
6. **Sesión y rol:** acceso de Google válido y permisos todavía activos para esa casa.

Si la prueba llega pero los eventos no, el problema está casi siempre en categorías, franjas horarias o análisis de los eventos: compara el resultado registrado en el historial antes de cambiar ajustes al azar.
