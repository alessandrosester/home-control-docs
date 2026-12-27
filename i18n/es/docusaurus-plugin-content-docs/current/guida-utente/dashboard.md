---
title: "Pantalla principal"
description: "Barra superior, áreas, reloj y tiempo, estado de los dispositivos y comportamiento sin red."
sidebar_position: 1
---

# Pantalla principal

La pantalla principal —el «panel»— es la casa de un vistazo: tarjetas por área, distribuidas en varias páginas, con los mismos controles en ordenador, smartphone y tableta. Una tarjeta aparece solo si contiene dispositivos conectados y activos; la alarma antirrobo aparece solo si su tarjeta está activada. Si falta una sección, normalmente la conexión correspondiente no está activa o tu rol no la prevé.

## Barra superior

| Control | Para qué sirve | Notas |
|---|---|---|
| Logotipo Home Control | Vuelve a la primera página de la pantalla principal | Al lado pueden aparecer el nombre de la casa y el número de dispositivos configurados |
| Mapa 2D | Abre el mapa a pantalla completa | Solo si el mapa está activado; véase [Mapa](mappa.md) |
| Pantalla X de Y | Indica la página actual | Las tarjetas continúan en las páginas siguientes |
| Reordenar | Activa la reordenación de las tarjetas | Se convierte en **Fin** para salir; los cambios se guardan solos |
| Indicador de batería de la tableta | Muestra la carga de la tableta de casa | Solo cuando el dispositivo la expone |
| Actualizar página | Recarga la pantalla con los datos más recientes | Útil después de una configuración |
| Pantalla completa | Activa o desactiva la visualización a pantalla completa | En la aplicación Android puede abrir los ajustes de la aplicación |
| Ajustes (engranaje) | Abre la configuración | Dentro de los ajustes se convierte en **Atrás** |
| Asistente AI | Abre el chat del asistente | Botón flotante, si está activado; véase [Asistente AI](assistente-ai.md) |

Abajo encuentras las flechas **Página anterior / Página siguiente** con puntos tocables, los accesos directos **Historial: Movimientos** e **Historial: Automatizaciones** y, en el móvil, el botón del mapa. Entre páginas también se pasa con el gesto de deslizamiento. En la aplicación Android, una pulsación prolongada en la página la recarga; los ajustes de la aplicación se abren con una pulsación prolongada de la tecla Volumen +.

## Áreas y reordenación

Las áreas predefinidas son **Cancelas**, **Puertas basculantes**, **Termostato**, **Cámaras**, **Antirrobo**, **Luces**, **Otros dispositivos** y **Reloj y tiempo**. Los nombres y los iconos son personalizables por el propietario; no es una organización por habitaciones.

| Control | Para qué sirve | Notas |
|---|---|---|
| Reordenar | Muestra en cada tarjeta el asa de arrastre y las flechas ‹ › | Las tarjetas también se mueven entre páginas distintas |
| Fin | Cierra la reordenación | El nuevo orden ya está guardado |
| Toque en la tarjeta compacta | Abre la ventana con los mismos botones | Con **Cerrar** y, para el propietario, **Asociar dispositivos** |
| Mensajes en la parte inferior | Confirmaciones y errores de las acciones | Las acciones destructivas piden confirmación con **Cancelar / OK** |

## Reloj y tiempo

La tarjeta muestra la hora y la fecha actuales, el icono y la descripción del tiempo, la temperatura y la localidad. Si está asociado un sensor de temperatura y humedad en casa, sus valores reales y su batería sustituyen al dato externo, mientras que la condición meteorológica sigue siendo la del proveedor elegido.

| Control | Para qué sirve | Notas |
|---|---|---|
| ↻ Actualizar tiempo | Vuelve a leer enseguida el tiempo | En automático se actualiza aproximadamente cada media hora; el reloj, cada segundo |
| Indicador de batería del sensor | Carga del sensor de clima en porcentaje | Si el sensor no responde, el dato resulta antiguo o ausente |

Sin localidad configurada, el tiempo permanece sin configurar; el dato externo es una estimación para la localidad, no una medición en casa. En la tableta en reposo, el salvapantallas con reloj y tiempo muestra también la humedad y la batería de la tableta: un toque la despierta, pidiendo PIN o biometría si así está configurado.

## Estado de los dispositivos: honesto por principio

Cada tarjeta declara lo que sabe de verdad:

- **Estado actualizado:** el dispositivo ha respondido recientemente y los comandos están activos.
- **No actualizado / dato antiguo:** la última lectura es de hace un tiempo; la tarjeta lo señala y puede bloquear los comandos hasta que la lectura vuelva a ser fiable.
- **No disponible:** el servicio del fabricante o el dispositivo no responden; los comandos permanecen desactivados y no se inventa ningún estado.
- **Comando aceptado:** el dispositivo ha recibido la orden. Para cancelas y puertas basculantes no es una confirmación de posición: véase [Cancelas y accesos](cancelli-e-accessi.md).

Las lecturas se actualizan cuando hace falta —al abrir la pantalla, a petición con **Actualizar**, o a intervalos contenidos— para no consumir las cuotas de los servicios de los fabricantes. Después de un comando, el estado se vuelve a leer tras unos segundos.

## Sin red y sesión caducada

- **Red ausente:** pantalla bloqueante «Red no disponible» con botón **Reintentar**; los controles permanecen bloqueados para evitar comandos en vacío. La reconexión es automática cuando vuelve la red.
- **Servidor lento:** mensaje de espera con nuevos intentos automáticos; toca para reintentar enseguida.
- **Sesión de Google caducada:** pantalla de reconexión para acceder de nuevo, y luego botón para reintentar.
- **Bloqueo por inactividad:** si lo activa el propietario, tras el tiempo elegido la pantalla se bloquea y requiere de nuevo el PIN.

En todos estos casos, los dispositivos físicos siguen funcionando con sus comandos locales y con las aplicaciones de los fabricantes: Home Control es una ventana sobre la casa, no la única forma de usarla.
