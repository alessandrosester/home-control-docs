---
title: "Dahua"
description: "Cámaras Dahua en la red local, canales, eventos de movimiento y grabaciones."
sidebar_position: 4
---

# Dahua

## Para qué sirve

El plugin Dahua muestra en el panel las cámaras conectadas al grabador Dahua de la red doméstica, permite ampliar un canal, recoge los eventos de movimiento con foto y clasificación (persona, vehículo, bicicleta, animal) y, cuando la vía de acceso lo soporta, permite volver a ver las grabaciones vinculadas a los eventos.

## Quién lo configura

El **propietario** o el **instalador autorizado**. El usuario mira las cámaras concedidas; el usuario invitado solo los canales que tiene asignados.

## Qué hace falta antes

- Grabador Dahua encendido y alcanzable en la red de casa, con cámaras ya configuradas y visibles en su interfaz.
- En el grabador: dirección local estable y un **usuario dedicado con solo permisos de visualización** en los canales necesarios.
- Datos de acceso del grabador, no los de la aplicación móvil del fabricante.
- Para el navegador de escritorio: la [extensión del navegador](./estensione-browser.md) en el ordenador de casa.
- Para mirar desde fuera de casa: la tableta de casa como puente, o una red privada virtual doméstica.

:::danger
No abras hacia Internet los puertos del grabador. Desde fuera de casa se pasa por la tableta de casa o por una red privada virtual doméstica, nunca exponiendo el grabador.
:::

## Conexión paso a paso

Las vías de visualización son complementarias:

1. **Navegador de escritorio en la red local** con la extensión del navegador: vídeo en directo en el panel.
2. **Tableta de casa como puente**: proporciona fotogramas bajo demanda también desde fuera de casa; no es un flujo continuo.
3. **Aplicación Android**: visualización local y, si el grabador lo soporta, acceso remoto a través del servicio del fabricante; la compatibilidad depende del modelo y de las actualizaciones del grabador y no está garantizada.

En Home Control:

1. Activa el plugin Dahua en **Ajustes → Plugins**.
2. En **Ajustes → Dahua**, pestaña **Conexión**, introduce los datos solicitados para alcanzar el grabador en la red local y guarda.
3. En la pestaña **Cámaras**, da un nombre a cada canal, marca **Asociar** y **Mostrar** para los que quieres ver en el panel.
4. Pulsa **Guardar cámaras visibles**.
5. Vuelve al panel y comprueba la cuadrícula de vídeo; si hace falta, usa **Reintentar vídeo**.

## Controles

### Configuración

| Control | Efecto |
| --- | --- |
| Modo de conexión: **Solo red local** | Fijo: al grabador solo se llega desde la red de casa. |
| Campos de datos de conexión local y usuario dedicado | Indican a Home Control dónde está el grabador y con qué usuario de solo visualización entrar. El campo reservado dejado vacío mantiene el valor guardado. |
| Menú **Protocolo** | Conexión local o segura con certificado válido, según la configuración del grabador. |
| **Guardar conexión** | Aplica los datos de conexión. |
| **Desconectar** | Elimina la conexión en Home Control; no borra grabaciones en el grabador. |
| **Abrir interfaz del grabador** | Abre la interfaz local del grabador para comprobaciones y configuraciones del fabricante. |
| **Descargar componente para navegador de escritorio** | Descarga la extensión del navegador para el vídeo local en el ordenador de casa. |
| Puente de tableta: **Actualizar estado** | Comprueba si la tableta puente aparece en línea. |
| Puente de tableta: **Revocar puente** | Interrumpe el acceso remoto a través de esa tableta. Una nueva asociación sustituye a la anterior. |
| Por canal: **Nombre** (máximo 70 caracteres) | Nombre de la cámara en el panel. |
| Por canal: **Canal** 1–32 | Número del canal en el grabador. |
| Casilla **Asociar** | Conecta ese canal a Home Control. |
| Casilla **Mostrar** | Hace visible el canal en el panel. Solo aparecen los canales asociados y mostrados. |
| **Guardar cámaras visibles** | Aplica nombres, asociaciones y visibilidad. Las filas editables son 8; otros canales ya asociados permanecen sin cambios. |
| **Reintentar vídeo** | Vuelve al panel y reinicia la visualización. |
| **Grabaciones**: segundos **antes** 0–30 (predeterminado 5) y **después** 5–30 (predeterminado 15), con **Guardar** | Cuánto vídeo incluir antes y después del evento en las grabaciones vinculadas. |

### Panel e historial de movimientos

| Control | Efecto |
| --- | --- |
| Botones **1**, **4**, **6** | Cuántas cámaras mostrar a la vez en la cuadrícula. |
| Toque en una cámara o icono de ampliación | Lleva ese canal a todo el recuadro; tocar de nuevo o **✕** vuelve a la cuadrícula, sin abrir flujos adicionales. |
| **Expandir** | Pantalla completa. |
| Cambio de fuente de vídeo | Cuando ambas están disponibles, elige entre red local y a través de la tableta. |
| **Reintentar vídeo** | Vuelve a intentar cargar el vídeo después de un error. |
| Flechas **Anterior / Siguiente** y «Grupo X de Y» | Recorren los canales más allá de los visibles. |
| Filtros de movimientos: **Todo / Personas / Vehículos / Bicicletas / Animales** | Muestran solo los eventos de esa categoría; los filtros aparecen solo para las categorías activas. |
| Casilla **Solo notificados** | Solo eventos que han generado una notificación. |
| **Conservación del historial**: modo (solo categorías habilitadas / todos los eventos), días 1–30, **Guardar** | Cuánto tiempo permanecen los eventos. Reducir los días pide confirmación porque elimina los eventos más antiguos. |
| **Detalle** del evento | Foto, cámara, hora, sujeto detectado, resultado de la notificación y grabación vinculada. |
| **Reproducir**, **Descargar**, **Compartir** grabación | Vuelve a ver, guarda o comparte el vídeo del evento, cuando esté disponible. Los formatos originales pueden requerir el reproductor del fabricante. |
| **Incluir / Excluir** con menú **Motivo**, nota y **Guardar corrección** | Enseña a Home Control qué eventos señalar o ignorar en el futuro; no cambia el resultado original ni envía notificaciones retroactivas. |
| **Eliminar evento** con confirmación, **Cerrar** | Borra la señalización individual del historial o cierra el detalle. |
| **Preguntar en el chat de IA** | Hace una pregunta al asistente sobre la foto o el evento. |

## Tiempos y umbrales

- Con la extensión del navegador, si el flujo continuo no es posible se pasa a fotogramas individuales aproximadamente cada **3 segundos**, señalados como tales.
- Los flujos bloqueados se interrumpen después de unos **12 segundos**.
- Fuera de la red local, sin tableta puente ni red privada, las solicitudes se detienen y la tarjeta indica «no disponible fuera de la red local» con botón **Reintentar**.
- Eventos conservados **1–30 días** según la elección; grabaciones con **0–30 segundos antes** y **5–30 segundos después** del evento.

## Verificación del funcionamiento

1. En la red local, la cuadrícula muestra los canales asociados y mostrados, con nombres correctos.
2. Amplía un canal y vuelve a la cuadrícula sin errores.
3. Genera un movimiento delante de una cámara y comprueba que el evento aparezca en el historial con foto y categoría.
4. Si usas la tableta puente, **Actualizar estado** la muestra en línea y desde fuera de casa llegan los fotogramas bajo demanda.

## Límites y sin conexión

- El número de flujos simultáneos está limitado por el grabador: demasiados canales abiertos pueden saturarlo.
- La clasificación de los eventos puede equivocarse: comprueba la foto y el resultado antes de actuar.
- Las grabaciones a través del puente y el acceso remoto del fabricante para casas delegadas o transferidas están en verificación y **no deben darse por disponibles**.
- Las cámaras genéricas de otras marcas no son una compatibilidad activa.
- Si el grabador está apagado o fuera de la red, los recuadros muestran espera, error o no disponible; el historial anterior sigue consultable y el grabador sigue grabando según sus ajustes cuando está encendido.

## Seguridad y privacidad

Las imágenes de casa son datos sensibles: usa un usuario de solo visualización, limita usuarios y permisos, no compartas el acceso al grabador y valora las obligaciones de información hacia familiares, invitados y vecinos grabados. No expongas el grabador a Internet.

## Problemas frecuentes

- **Canal ausente en el panel:** comprueba las casillas **Asociar** y **Mostrar** y que hayas guardado.
- **Vídeo detenido o por fotogramas:** red local lenta o flujo rechazado; usa **Reintentar vídeo** y reduce los canales mostrados a la vez.
- **Desde fuera de casa no se ve nada:** hace falta la tableta puente en línea o una red privada doméstica; comprueba el estado del puente.
- **Eventos sin categoría o con categoría equivocada:** corrige con **Incluir/Excluir** y comprueba el encuadre y la iluminación de la cámara.
