---
title: "Cámaras y eventos"
description: "Visión en directo con 1, 4 o 6 cámaras, historial de movimientos, correcciones Incluir/Excluir y grabaciones."
sidebar_position: 3
---

# Cámaras y eventos

La tarjeta **Cámaras** muestra las imágenes del grabador de casa. Las cámaras permanecen en la red doméstica: desde el ordenador de casa se ven en directo con el componente adicional para el navegador; desde fuera de casa llegan a través de la tableta de casa como puente, en fotogramas actualizados a petición y solo mientras un usuario autorizado las está mirando. No se abren puertos del grabador hacia Internet.

## Visión en directo

| Control | Para qué sirve | Notas |
|---|---|---|
| Botones 1 / 4 / 6 | Elige cuántas cámaras mostrar a la vez | Cada recuadro muestra el nombre y el número de canal |
| Toque en una cámara | La lleva a todo el recuadro; toque de nuevo o ✕ para volver a la cuadrícula | Ampliar no abre flujos adicionales en el grabador |
| Expandir | Pantalla completa del recuadro de cámaras | Útil en la tableta de pared |
| Anterior / Siguiente | Recorre los grupos de cámaras más allá de las visibles | Indicador «Grupo X de Y» |
| Cambiar fuente | Pasa entre red local y tableta puente | Solo cuando ambas vías están disponibles |
| Reintentar vídeo | Reinicia la visión después de un error | En la aplicación Android y cuando la tarjeta lo propone |

Estados posibles: «hueco libre» y «ninguna cámara visible» indican canales no configurados o no concedidos a tu rol; «no disponible fuera de la red local» significa que estás fuera de casa y la tableta puente no está activa o alcanzable. Si el flujo continuo no es posible, la visión pasa a fotogramas individuales aproximadamente cada 3 segundos, señalados como tales. Demasiados canales abiertos a la vez pueden saturar el grabador: la vista de 1 es la más ligera.

En la aplicación Android, en casa se usa enseguida la red local; fuera de casa puede intervenir la conexión remota del grabador, si está activa y la admite el modelo; en caso contrario se necesitan la red de casa o una red privada doméstica. La compatibilidad depende del grabador y no está garantizada.

## Historial de movimientos

Cada movimiento detectado se convierte en un evento con vista previa, cámara, hora, sujeto reconocido —persona, vehículo, bicicleta, animal— y resultado de la notificación. Tocar la notificación en el teléfono abre el detalle del evento, tras el desbloqueo.

Los filtros del historial son compactos, para dejar más espacio a los eventos. En teléfono y tableta, las ventanas de reconocimiento y filtro y la de clasificación con los modelos gratuitos mantienen visibles la **✕** de cierre y la acción principal (por ejemplo, el análisis inmediato), mientras el contenido central se desplaza.

| Control | Para qué sirve | Notas |
|---|---|---|
| Filtros Todo / Personas / Vehículos / Bicicletas / Animales | Muestra solo una categoría | Solo aparecen las categorías activas para la casa |
| Casilla Solo notificados | Solo eventos que han generado una notificación | Útil para entender por qué un aviso no partió |
| Anteriores / Siguientes | Recorre las páginas de eventos | Veinte eventos por página |
| Detalle | Abre la foto, el resultado y las acciones sobre el evento individual | Incluye el estado de la notificación: publicada, fuera de franja, intervalo activo, categoría desactivada, ningún destinatario, foto adjunta o ausente |
| Preguntar en el chat AI | Pregunta al asistente sobre la foto del evento | Véase [Asistente AI](assistente-ai.md) |
| Eliminar evento | Borra el evento del historial | Pide confirmación |
| Conservación del historial | Modo y días de conservación, de 1 a 30 | Reducir los días elimina los eventos más antiguos y pide confirmación |

La clasificación automática puede equivocarse: verifica la foto y el resultado antes de actuar, y no uses los eventos como única alarma de seguridad.

Donde se muestran, el propietario puede ajustar los umbrales del detector local por separado para **día** y **noche** (predeterminados **70 %** cada uno): son independientes de los umbrales de los motores en la nube. Subir un umbral reduce las detecciones inciertas pero puede perder sujetos reales; bajarlo hace lo contrario. Ningún umbral garantiza una precisión determinada.

## Enseñar al sistema: Incluir y Excluir

En el detalle del evento, **Incluir** y **Excluir** registran tu corrección y mejoran los avisos futuros. La corrección no cambia el resultado original ni envía notificaciones retroactivas.

| Control | Para qué sirve | Notas |
|---|---|---|
| Incluir | «Este aviso era correcto / había que señalarlo» | Motivos típicos: aviso correcto, persona o vehículo por señalar, mensajero, cartero, técnico, invitados |
| Excluir | «Este aviso no servía» | Motivos típicos: ninguna persona ni vehículo, foto demasiado oscura o incierta, movimiento de la cancela, vehículo aparcado, persona de casa |
| Menú Motivo | Clasifica la corrección | Obligatorio; las entradas pueden variar entre la pantalla Web y la aplicación |
| Nota / etiqueta privada | Detalle libre sobre la corrección | Para las personas de casa puede hacer falta una etiqueta y el consentimiento: la comparación se realiza solo en local en la tableta |
| Guardar corrección | Registra la corrección | Aparece la confirmación «Corrección guardada» |
| Casilla Activada/Desactivada en las reglas | Enciende o apaga una regla aprendida para esa cámara | Desactivar no borra nada |

Para reducir los avisos inútiles existen también las **áreas de exclusión**: zonas del encuadre —calle, cancela que se mueve, vehículo aparcado— cuyos sujetos no generan avisos. Las dibuja el propietario o el instalador tocando cuatro vértices en el contorno por excluir, cuando el análisis local en la tableta está activo.

## Grabaciones

Cuando la vía de acceso lo admite, desde el detalle del evento se puede volver a ver la grabación del grabador alrededor del movimiento.

| Control | Para qué sirve | Notas |
|---|---|---|
| Reproducir | Inicia el vídeo del evento | Intervalo configurable: segundos antes y después del evento |
| Descargar vídeo | Guarda la grabación en el dispositivo | Si el formato original no es convertible, se descarga el original, que puede requerir el reproductor del fabricante |
| Compartir | Prepara el vídeo y abre la compartición | Comparte solo con quien deba verlo: son imágenes de casa |
| Cerrar | Vuelve al historial | Los estados «no admitida / no disponible» indican conexión, hora o sobrescritura por verificar |

Las grabaciones a través de la tableta puente y algunas vías de reproducción para casas compartidas están en verificación y **todavía no están disponibles** en general: si el botón no aparece o la reproducción no se admite, el grabador sigue grabando de todos modos según sus ajustes.

## Privacidad y buen uso

Encuadra solo tu propiedad, informa a familiares e invitados, usa las áreas de exclusión para áreas públicas y vecinos y concede a invitados e instalador solo los canales necesarios. Las vistas previas en las notificaciones pueden ser visibles en la pantalla bloqueada según los ajustes del teléfono: valóralas canal por canal. Véase [Notificaciones](notifiche.md).
