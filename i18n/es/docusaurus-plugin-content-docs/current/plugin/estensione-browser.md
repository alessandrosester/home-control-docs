---
title: "Extensión del navegador para las cámaras"
description: "Ver las cámaras Dahua desde el navegador de escritorio de casa sin exponer el grabador a Internet."
sidebar_position: 8
---

# Extensión del navegador para las cámaras

## Para qué sirve

La **extensión del navegador** permite al panel abierto en el navegador del ordenador de casa, en la misma red doméstica, mostrar el vídeo local del grabador Dahua. Así las cámaras se ven en directo sin exponer el grabador a Internet y sin modificar su configuración de seguridad.

Está activa en los navegadores de escritorio compatibles; **no** funciona en el navegador del smartphone. Desde fuera de casa la visualización pasa por la tableta de casa como puente o por una red privada virtual doméstica, nunca exponiendo el grabador.

## Quién la configura

El **propietario** o el **instalador autorizado**, en el ordenador de casa. El usuario la usa simplemente abriendo el panel y la pestaña Cámaras.

## Qué hace falta antes

- Ordenador de casa en la misma red doméstica que el grabador, con navegador de escritorio compatible.
- Plugin Dahua ya configurado en Home Control, con canales asociados y mostrados: ver [Dahua](./dahua.md).
- Datos de acceso del grabador, preferiblemente el usuario dedicado de solo visualización.
- Panel ya abierto y con acceso realizado.

## Instalación y conexión

1. En **Ajustes → Dahua**, pulsa **Descargar componente para navegador de escritorio**.
2. Extrae el paquete descargado en una carpeta estable del ordenador, que no moverás: moverla puede hacer perder los ajustes de la extensión.
3. En el navegador, abre la gestión de extensiones, activa el modo de desarrollador y carga la extensión desde la carpeta extraída, según las indicaciones del navegador.
4. Abre el panel de Home Control y realiza el acceso.
5. Abre el panel de la extensión e introduce los datos solicitados para alcanzar el grabador en la red local.
6. Pulsa **Conectar al panel abierto** y autoriza solo los accesos propuestos: el panel y el grabador.
7. Vuelve a la pestaña Cámaras y comprueba el vídeo.

Los datos del grabador también deben introducirse en la extensión: no se recuperan del panel ni se envían al servidor de Home Control.

## Controles

| Control | Efecto |
| --- | --- |
| Campos de datos de conexión local del grabador | Indican a la extensión dónde está el grabador y con qué usuario entrar. Prefiere el usuario de solo visualización. |
| Campo de contraseña | Dato de acceso del grabador para la extensión. |
| Casilla **Recordar contraseña en Chrome en este dispositivo** | Si está marcada, el navegador conserva la contraseña en este ordenador. En ordenadores compartidos **no** la marques: el almacenamiento local del navegador no es una protección completa. |
| **Conectar al panel abierto** | Conecta la extensión al panel ya abierto y autenticado, pidiendo la autorización para el panel y el grabador. |
| Línea de estado | Dice si la extensión está conectada o si hay un problema. |
| En el panel: **Reintentar vídeo** | Vuelve a intentar cargar el vídeo de un canal con error. |
| En el panel: vistas **1 / 4 / 6**, ampliación, cambio de fuente | Cuántas cámaras ver, foco en un canal y elección entre red local y tableta cuando ambas están disponibles. |

## Comportamiento y tiempos

- Al ampliar una cámara, los flujos ocultos se suspenden y se reanudan al volver a la cuadrícula: así el grabador no se satura.
- Un flujo bloqueado se interrumpe después de unos **12 segundos**.
- Si el vídeo continuo se rechaza, se pasa a fotogramas individuales aproximadamente cada **3 segundos**, señalados en la tarjeta.
- Los intentos automáticos para un canal con error son limitados; usa **Reintentar vídeo** después de haber comprobado la red y el grabador.
- Fuera de la red local aparece un mensaje explícito y las solicitudes se detienen, en lugar de reintentar infinitamente.

## Verificación del funcionamiento

1. La línea de estado de la extensión indica la conexión correcta.
2. En el panel, la cuadrícula Cámaras muestra el vídeo en directo de los canales visibles.
3. Amplía un canal y vuelve a la cuadrícula: el vídeo se reanuda.
4. Cierra y vuelve a abrir el navegador: si has elegido recordar la contraseña, la conexión se restablece; en caso contrario vuelve a introducir los datos.

## Límites y sin conexión

- Compatibilidad por verificar en el modelo exacto de grabador y en tu propia red: no todos los modelos se comportan de la misma manera.
- Mantén la misma carpeta de la extensión para conservar los ajustes.
- Después de una actualización de la extensión, vuelve a conectarla desde su panel y recarga el panel.
- Si la extensión está ausente o desconectada, el panel lo señala; siguen siendo posibles la vía de la tableta y la aplicación Android.
- El número de flujos simultáneos está limitado por el grabador.

## Seguridad y privacidad

- Usa el usuario del grabador de solo visualización, no el usuario administrador.
- En ordenadores compartidos no recuerdes la contraseña y cierra la sesión al terminar de usarlo.
- Autoriza solo los accesos propuestos para el panel y el grabador; si la extensión pide otra cosa, detente y pregunta al instalador.
- No expongas el grabador a Internet para «ver desde fuera»: usa la tableta puente o una red privada doméstica.

## Problemas frecuentes

- **El panel señala extensión ausente:** comprueba que esté instalada y activa en el navegador, luego vuelve a conectarla desde el panel con el panel abierto.
- **Vídeo por fotogramas en lugar de continuo:** el flujo continuo se ha rechazado; comprueba la red local y la carga del grabador, reduce los canales mostrados.
- **Canal con error:** usa **Reintentar vídeo** una vez; si persiste, comprueba el canal y los permisos del usuario de solo visualización en el grabador.
- **Después de mover la carpeta ya no funciona:** recarga la extensión desde la nueva posición y vuelve a conectarla al panel.
