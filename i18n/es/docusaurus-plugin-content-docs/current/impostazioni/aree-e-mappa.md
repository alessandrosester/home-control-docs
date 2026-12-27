---
title: "Áreas del panel y mapa 2D"
description: "Personalizar nombres, iconos y colores de las áreas y configurar el mapa de la casa con los marcadores de los dispositivos."
sidebar_position: 3
---

# Áreas del panel y mapa 2D

Home Control organiza la casa por **áreas**, no por habitaciones: Puertas, Puertas basculantes, Termostato, Cámaras, Alarma, Luces, Otros dispositivos y Reloj y tiempo. Cada área es una tarjeta del panel; una tarjeta aparece solo si contiene dispositivos. El **mapa 2D** muestra los mismos dispositivos como marcadores en un plano o en un esquema neutro.

Configuran las áreas y el mapa el **propietario** o el **instalador autorizado**. El usuario invitado ve el mapa solo si se comparte y solo con los dispositivos que se le han concedido; desde el mapa no obtiene comandos nuevos.

## Áreas del panel

En **Ajustes → Áreas del panel** personalizas cada área, incluida Reloj y tiempo.

| Control | Efecto |
| --- | --- |
| **Nombre del área** (máximo 40 caracteres) | Nombre de la tarjeta en el panel y en la leyenda del mapa. |
| Menú **Icono** | Icono del área. Opciones: Puerta, Garaje, Escudo, Termómetro, Cámara, Bombilla, Casa, Enchufe, Reloj, Wi-Fi, Engranaje, Ajustes, Lista, Teléfono, Otro. |
| **Color en el mapa** | Color de los iconos de los dispositivos de esa área en el mapa. |
| **Automático** | Vuelve al color automático para esa área. |
| **Guardar áreas** | Aplica nombres, iconos y colores de todas las áreas. |
| **Restablecer nombres, iconos y colores** | Devuelve las áreas a los valores predeterminados, con confirmación. No afecta a dispositivos ni asociaciones. |

El orden de las tarjetas en el panel se cambia con **Reordenar** en la pantalla principal: asa de arrastre o flechas ‹ › para mover una tarjeta también entre páginas; los cambios se guardan automáticamente y **Fin** cierra el modo. El orden de los dispositivos dentro de un área se cambia, en cambio, en [Asociaciones de dispositivos](./plugin-e-associazioni.md).

## Configuración del mapa 2D

En **Ajustes → Mapa 2D** decides si el mapa está activo, qué fondo usar y dónde están los marcadores.

| Control | Efecto |
| --- | --- |
| Interruptor **Activar mapa** | Muestra u oculta el mapa y su botón de apertura. |
| Interruptor **Compartir fondo con los invitados** | Si está activo, los invitados ven también la imagen de fondo. Si está apagado, ven solo los marcadores. El uso compartido con los usuarios delegados está en despliegue gradual. |
| **Subir imagen** | Sube el plano como fondo (imagen, máximo 8 MB). Sustituir la imagen pone a cero las posiciones de los marcadores, con confirmación. |
| **Restablecer esquema/cuadrícula** | Vuelve al esquema neutro predeterminado, sin plano real. |
| **Colocar puertas sugeridas** | Propone posiciones iniciales para las puertas, que luego se corrigen a mano. |
| **Vista previa** | Muestra cómo se verá el mapa, antes de guardar. |
| Menú **Dispositivo a colocar** | Enumera los dispositivos con su área e indica cuáles ya están colocados. |
| Botón candado | El editor empieza **bloqueado** para evitar desplazamientos accidentales: el candado desbloquea o vuelve a bloquear los cambios. |
| Toque en el mapa (editor desbloqueado) | Coloca o mueve el marcador del dispositivo seleccionado en el punto tocado. |
| **+ Zoom / − Zoom / Centrar** | Amplían, reducen o restablecen el encuadre durante la edición. |
| **Eliminar** | Quita la posición del dispositivo seleccionado. El dispositivo permanece en el panel. |
| Lista de dispositivos con **Eliminar** | Muestra quién está colocado y quién no; **Eliminar** quita la posición individual. |
| Contador de dispositivos colocados | Indica cuántos dispositivos tienen un marcador del total. |
| **Guardar mapa** | Guarda fondo, interruptores y posiciones. |

### Recorrido recomendado

1. Activa **Activar mapa**.
2. Elige el fondo: plano subido o esquema neutro.
3. Si tienes puertas, prueba **Colocar puertas sugeridas** como punto de partida.
4. Desbloquea el editor con el candado.
5. Para cada dispositivo: selecciónalo en el menú y toca el punto correcto en el mapa.
6. Comprueba el contador y usa **Vista previa**.
7. Pulsa **Guardar mapa** y vuelve a bloquear el editor.

## Usar el mapa

El mapa se abre desde el botón de mapa de arriba o de abajo, o tocando el nombre de la casa en el escritorio.

| Control | Efecto |
| --- | --- |
| **+** y **−** | Zoom de acercamiento y alejamiento. También funciona el gesto con dos dedos. |
| **Centrar** | Restablece el encuadre inicial. |
| Arrastre | Mueve la vista en el mapa. |
| **Leyenda** | Abre la lista de las áreas presentes con icono y color; **✕** la cierra. |
| Toque en un marcador | Abre el panel del dispositivo con los mismos controles del panel: impulso de puerta o puerta basculante, luces, termostato, purificador, enchufe de la tableta, sensor de clima en solo lectura, tarjeta de alarma con **Historial**, cámara individual. |
| **✕** del panel | Cierra el panel del dispositivo y vuelve al mapa. |
| **✕** del mapa | Cierra el mapa y vuelve al panel. |

Tras un impulso dado desde el mapa, si al dispositivo hay asociada una cámara, esta se muestra en vista previa temporizada con cuenta atrás y botón **✕ Cerrar**, como en el panel.

## Privacidad y consejos

- Un plano real revela la disposición de la casa: súbelo solo si es necesario y valora el esquema neutro, sobre todo para instalaciones de demostración.
- No compartas el fondo con los invitados sin un motivo: los marcadores bastan para usar los comandos concedidos.
- Los dispositivos de complementos desactivados o no concedidos a un usuario no aparecen en su mapa o no se pueden controlar desde allí.
- Si sustituyes el fondo, prepárate para recolocar todos los marcadores: las posiciones antiguas se ponen a cero.

## Problemas frecuentes

- **No consigo mover un marcador:** el editor está bloqueado; desbloquéalo con el candado.
- **Un dispositivo no está en el menú:** primero debe estar asociado en el panel; comprueba [Complementos y asociaciones](./plugin-e-associazioni.md).
- **El mapa no se abre:** comprueba que **Activar mapa** esté activo y que hayas guardado.
- **Un invitado ve los marcadores pero no el fondo:** es el efecto deseado del interruptor **Compartir fondo con los invitados** apagado.
