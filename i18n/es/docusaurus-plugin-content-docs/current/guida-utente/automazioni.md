---
title: "Automatizaciones"
description: "Controles visuales programados de cancelas y puertas basculantes: horarios, resultados, notificaciones y límites de seguridad."
sidebar_position: 8
---

# Automatizaciones

En Home Control, «automatizaciones» significa una cosa precisa: **controles visuales programados de cancelas y puertas basculantes**. A horarios preestablecidos, las cámaras fotografían los accesos elegidos y un análisis valora si están cerrados, abiertos o no verificables, registrando el historial y enviando avisos según las elecciones.

No son escenas generales y **no envían comandos**: ningún control programado abre ni cierra una cancela. Es una verificación, no un accionamiento, y no equivale a un sensor físico.

:::caution Seguridad física
Un resultado «CERRADO» es una valoración visual sobre un fotograma, no una garantía. Si el resultado es «ABIERTO» o «NO VERIFICABLE», verifica en persona o en la cámara antes de actuar, y no acciones el acceso a distancia sin estar seguro de que está libre. Mantén siempre el acceso manual y protecciones físicas independientes.
:::

## Cómo funciona

Se necesitan la tableta de casa activa como puente de cámaras y un motor de análisis elegido por el propietario, local en la tableta o externo: véase [Asistente AI](assistente-ai.md). Sin tableta o sin motor, los controles resultan no verificables o no ejecutados y el historial lo registra; las cancelas y las puertas basculantes no se mueven.

Los resultados posibles son tres:

| Resultado | Significado |
|---|---|
| CERRADO | En el fotograma, el acceso resulta cerrado |
| ABIERTO | En el fotograma, el acceso resulta abierto: anomalía por verificar |
| NO VERIFICABLE | Imagen ausente, oscura, cubierta o valoración incierta: ninguna conclusión inventada |

## Configuración: horarios y avisos

La sección **Automatizaciones** tiene tres pestañas: **Historial**, **Dispositivos**, **Configuración**.

| Control | Para qué sirve | Notas |
|---|---|---|
| Interruptor Activar controles programados | Enciende o apaga los controles por horario | Requiere al menos un horario y un dispositivo con cámara |
| + Añadir horario | Añade un horario diario | Hasta 12 horarios al día, en la zona horaria de la casa |
| Campo de horario | Hora del control | La ejecución puede retrasarse un poco: no está garantizada al segundo |
| Casilla Notificación en la aplicación | Aviso en el teléfono para ese horario | Independiente del correo electrónico |
| Casilla Notificación por correo electrónico | Resumen por correo electrónico para ese horario, con fotogramas | Requiere correo saliente configurado y verificado |
| Botón Quitar | Elimina ese horario | |
| Menú Cuándo enviar las notificaciones | **Solo anomalías** o **Siempre, incluso cuando todo está cerrado** | Vale para los avisos en el teléfono y por correo electrónico seleccionados |
| Guardar configuración | Aplica horarios y elecciones | |

## Dispositivos por verificar

| Control | Para qué sirve | Notas |
|---|---|---|
| + Añadir dispositivo | Añade un acceso por controlar | Hasta 16 accesos |
| Casilla Control programado | Incluye el acceso en los controles por horario | El chat puede usar la cámara incluso con la casilla desmarcada |
| Campo Nombre | Nombre del acceso, por ejemplo «Cancela de la calle» | Obligatorio |
| Menú Tipo | Cancela o Puerta basculante | Ayuda al análisis a interpretar la imagen |
| Menú Cámara | Canal que encuadra el acceso | Debe elegirse entre las cámaras configuradas |
| Campo Instrucciones para el análisis visual | Describe la posición y los criterios de abierto/cerrado | Cuanto más preciso, mejor la valoración |
| Foto de referencia: tipo Cerrado/Abierto, luz Día/Noche, Subir imagen, Eliminar | Ejemplos visuales para comparar los fotogramas | Máximo 5 por dispositivo, ninguna obligatoria; se suben después del primer guardado |
| Guardar automatizaciones | Aplica la lista de accesos | |
| Controlar ahora | Ejecuta enseguida un control fuera de horario | Puede enviar aviso en el teléfono si está activado; correo electrónico solo en los horarios seleccionados |

## Historial

| Control | Para qué sirve | Notas |
|---|---|---|
| Controlar ahora | Control inmediato también desde la pestaña de historial | |
| Campo Conservación del historial (días) y Guardar | Cuánto conservar los controles pasados, de 1 a 30 días | Reducirlo pide confirmación porque elimina los más antiguos |
| Anteriores / Siguientes | Recorre los controles | Cada control muestra resultados por dispositivo y resultado del envío de avisos |
| Actualizar historial | Vuelve a leer la lista | |
| Comparar | Comparación entre el fotograma actual y el original, con resultado esperado | Ayuda a entender una valoración equivocada |
| Probar la foto en el chat AI | Pide al asistente que valore ese fotograma | Véase [Asistente AI](assistente-ai.md) |

## Límites y mantenimiento

- El encuadre, la luz y los obstáculos deciden la calidad: una cámara desplazada, un objetivo sucio o la oscuridad total producen «NO VERIFICABLE», correctamente.
- Actualiza las fotos de referencia y las instrucciones cuando cambie la escena: vehículo habitual, vegetación, obras.
- Los avisos siguen las preferencias personales de la categoría **Automatizaciones**: véase [Notificaciones](notifiche.md). La entrega no está garantizada en tiempo real.
- Para accionar de verdad un acceso se usa el botón por impulso, con sus advertencias: véase [Cancelas y accesos](cancelli-e-accessi.md).
