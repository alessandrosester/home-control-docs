---
title: "Android Auto"
description: "Autorizar puertas y puertas basculantes en el coche si la función está activa, duraciones, PIN, revocación y uso seguro al conducir."
sidebar_position: 8
---

# Android Auto

:::info
Android Auto está disponible solo **si está activo para tu casa/dispositivo** y para los dispositivos que hayas autorizado. Si no ves la sección en la app o en el coche, la función no está activa para ti: pregunta al administrador de la casa.
:::

Con Android Auto puedes dar un impulso a las puertas y puertas basculantes autorizadas desde la pantalla del coche, sin coger el teléfono. La autorización se concede desde el teléfono, está limitada a los dispositivos elegidos, tiene una fecha de caducidad y se puede revocar en cualquier momento.

## Autorizar desde el teléfono

La sección **Android Auto · IoT** se encuentra en [Ajustes](./impostazioni.md) › Generales (aparece con el plugin de enchufes activo para la casa). El estado está escrito con claridad: autorización guardada con la duración concedida, no autorizado, o autorización anterior en espera de verificación con la cuenta actual.

| Control | Valores / efecto |
|---|---|
| Menú **Caducidad de la nueva autorización** | **90 días · 180 días · 365 días (1 año) · 730 días (2 años) · Nunca (sin caducidad)**. «Guardar» memoriza solo la elección: para cambiar la caducidad ya activa hay que volver a autorizar con el PIN. Prefiere una duración limitada a «Nunca». |
| Botón **«Autorizar / renovar Android Auto»** | Abre la ventana **«Dispositivos Android Auto»**: casillas de selección múltiple con nombre y grupo (Puertas/Puertas basculantes); **Cancelar**/**Continuar** (se necesita al menos un dispositivo). |
| Ventana **«Autorizar Android Auto»** | Resumen de la duración y campo **PIN de la casa** de 6 dígitos, enmascarado y **no guardado**: se verifica una vez en el teléfono. **Cancelar**/**Autorizar**. |
| Botón **«Revocar Android Auto»** | Revocación inmediata de la autorización. Si la revocación no se confirma, inténtalo de nuevo o usa el lado Web. |

Reglas importantes:

- Una **nueva autorización sustituye a la anterior**: vuelve a comprobar siempre la lista de dispositivos.
- La revocación también es posible desde los ajustes Generales del lado Web.
- El **cierre de sesión de Google revoca** la autorización.
- Realiza la autorización y la revocación **con el vehículo parado**, nunca en marcha.
- Autoriza solo los dispositivos necesarios.

Si tu casa es **compartida/delegada** y la función está activa para ti, la autorización abierta desde el lado Web funciona de forma similar, pero con una duración fija de **90 días** y un PIN de 4 o 6 dígitos, con confirmación explícita.

## En el coche

La pantalla en el coche muestra una cuadrícula sencilla:

| Elemento | Efecto |
|---|---|
| Título **Home Control** y botón **actualizar** | Recarga la lista y los estados. |
| Etiquetas **Puertas** / **Puertas basculantes** | Agrupan los dispositivos autorizados. |
| Recuadro de un dispositivo | Toque = impulso de comando, con respuesta visual de aceptación. Un segundo impulso no se pone en cola: espera el resultado antes de tocar de nuevo. |
| Recuadro **Antirrobo** | Muestra el estado: Activado, Desactivado, Alarma detectada, Estado no actualizado, Estado desconocido. No aparece para los accesos delegados. Es una lectura de estado, no un comando de activación. |
| Botón **«Otros»** con indicador de página | Pasa a la pantalla siguiente cuando los dispositivos no caben en una sola. |
| Botón **«Reintentar»** | Aparece en caso de error de conexión. |

Mensajes posibles: «Ninguna puerta o puerta basculante autorizada. Renueva la autorización desde el teléfono.», «Autoriza Android Auto en el teléfono…», «Conexión no disponible. Comprueba la red y la WEB.».

## Seguridad al conducir

- En marcha usa solo los recuadros esenciales, con toques breves; para todo lo demás, detente.
- «Comando aceptado» significa que el impulso ha salido, no que la puerta esté cerrada: sin un sensor físico no hay confirmación de posición. Compruébalo siempre visualmente.
- Si cambias de teléfono o lo cedes, revoca enseguida la autorización desde el teléfono o desde la Web.
