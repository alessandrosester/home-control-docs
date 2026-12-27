---
title: "Simplya / Combivox"
description: "Estado de la alarma antirrobo Simplya / Combivox en solo lectura, deducido de las notificaciones."
sidebar_position: 5
---

# Simplya / Combivox

## Para qué sirve

El plugin Simplya / Combivox muestra en el panel el estado deducido del sistema de alarma antirrobo —**Armado**, **Desarmado**, **Alarma** o **Desconocido**— con fecha y hora del último evento e historial. El estado se deduce de los textos de las notificaciones de la aplicación del fabricante recibidas en un teléfono o tableta Android de casa.

:::danger
Home Control **no controla la alarma antirrobo** ni verifica su estado directamente desde la central. Para armar y desarmar se usan la aplicación y los dispositivos del sistema. Este plugin no es una alarma certificada ni un servicio de emergencia.
:::

## Quién lo configura

El **propietario**, con el instalador del sistema para la parte de la alarma. El usuario consulta el estado y el historial; ningún rol puede controlar la central desde Home Control.

## Qué hace falta antes

- Sistema Simplya / Combivox funcionando, con la aplicación oficial del fabricante que recibe notificaciones de estado y alarma en un teléfono o tableta Android.
- Ese dispositivo Android siempre encendido, con red, ejecución en segundo plano permitida y sin restricciones de batería que bloqueen el reenvío.
- Guía integrada en la tarjeta del servicio, con los pasos numerados para la configuración en el dispositivo Android.

## Conexión paso a paso

1. Comprueba que la aplicación oficial del fabricante reciba de verdad las notificaciones de armado, desarmado y alarma.
2. Activa el plugin en **Ajustes → Plugins** y abre **Ajustes → Simplya / Combivox**.
3. Marca **Mostrar tarjeta de alarma en el panel**.
4. Da un nombre al dispositivo que reenviará las notificaciones y pulsa **Generar código**.
5. Copia enseguida el código con **Copiar**: se muestra una sola vez. No lo compartas.
6. En el dispositivo Android sigue la guía integrada: instala la aplicación de automatización indicada, concédele el acceso a las notificaciones limitado solo a la aplicación de la alarma, permite la ejecución en segundo plano sin restricciones de batería y crea la regla que reenvía el título y el texto de esas notificaciones a Home Control usando el código generado.
7. Arma o desarma el sistema con sus dispositivos y comprueba que el evento aparezca en el panel.

Hace falta un código por cada teléfono o tableta que reenvíe. Si un código se pierde, revócalo y crea otro.

## Controles

### Configuración

| Control | Efecto |
| --- | --- |
| Casilla **Mostrar tarjeta de alarma en el panel** | Si no está marcada, la tarjeta permanece oculta aunque lleguen eventos. |
| Campo de nombre del nuevo dispositivo (máximo 80 caracteres) | Nombre reconocible del teléfono o la tableta que reenviará las notificaciones. |
| **Generar código** | Crea el código de conexión personal para ese dispositivo, mostrado una sola vez. |
| Campo de código en solo lectura y **Copiar** | Muestra y copia el código recién generado, para introducirlo en la regla del dispositivo Android. |
| Lista de dispositivos autorizados con fecha de activación | Dispositivos que pueden reenviar notificaciones. |
| **Revocar** | Bloquea enseguida los reenvíos desde ese dispositivo. |
| **Actualizar historial** | Vuelve a leer el historial de eventos. |
| **Borrar** historial | Elimina el historial de alarma mostrado. |
| **Probar interpretación**: campo de texto (máximo 240 caracteres), ejemplos **Armado / Desarmado / Alarma**, **Registrar evento** | Prueba cómo se interpretaría un texto de notificación y registra un evento de prueba. No modifica la alarma real. |

### Panel e historial

| Control | Efecto |
| --- | --- |
| Tarjeta **Alarma** | Estado deducido y fecha-hora del último evento, en solo lectura. |
| **Historial** | Abre el historial de la alarma. |
| **Actualizar** y **Cerrar** en el historial | Vuelve a leer los eventos o cierra la ventana. |

El historial conserva eventos hasta **6 meses**; las 3 notificaciones más recientes y el último armado o desarmado permanecen siempre protegidos.

## Verificación del funcionamiento

1. La aplicación oficial recibe la notificación de un armado o desarmado real.
2. En poco tiempo, la tarjeta Alarma muestra el nuevo estado con fecha y hora actualizadas.
3. El historial enumera el evento interpretado correctamente.
4. Repite con el desarmado. No simules estados como prueba: usa eventos reales o **Probar interpretación**, que no toca el sistema.

## Límites y sin conexión

- Si el teléfono está apagado, sin red, con la batería optimizada o con el acceso a las notificaciones revocado, los eventos no llegan y el estado permanece el del último evento conocido.
- Los textos de notificación inusuales pueden clasificarse como simple información, con estado **Desconocido** o sin cambios.
- El estado mostrado no es una garantía de seguridad y no sustituye a la central, el comunicador ni la vigilancia.
- Al revocar el código o apagar el teléfono, el historial y el último estado siguen consultables pero no se actualizan; el sistema sigue funcionando de forma autónoma.

## Seguridad y privacidad

El código de conexión autoriza el reenvío de las notificaciones: trátalo como una llave, no lo compartas y revócalo si el dispositivo se sustituye o se cede. Concede el acceso a las notificaciones solo para la aplicación de la alarma, no para todas las aplicaciones. Los eventos de alarma revelan hábitos de casa: limita quién puede verlos con los permisos de usuario.

## Problemas frecuentes

- **Estado detenido en un evento antiguo:** teléfono apagado, sin red, batería optimizada o acceso a las notificaciones revocado. Comprueba el dispositivo que reenvía.
- **Eventos clasificados como información:** el texto de la notificación es inusual; prueba el texto con **Probar interpretación** y señala el caso a la asistencia sin datos reservados.
- **Tarjeta ausente en el panel:** marca **Mostrar tarjeta de alarma en el panel** y comprueba que el plugin esté activo.
- **Código perdido:** revoca el dispositivo y genera un nuevo código, luego actualiza la regla en el teléfono.
