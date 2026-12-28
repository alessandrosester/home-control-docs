---
title: "Asistente de IA y ajustes de IA"
description: "Configurar chat, proveedores de IA, estrategia, modelos, historial Incluir/Excluir, costes y privacidad."
sidebar_position: 5
---

# Asistente de IA y ajustes de IA

El asistente de IA ayuda a entender qué está sucediendo en casa: responde a preguntas sobre el estado de los dispositivos, resume movimientos y controles, analiza fotos de los eventos y, solo si está habilitado, propone comandos para confirmar. La IA también puede evaluar las fotos de los movimientos de las cámaras y de los controles programados en puertas y puertas basculantes.

La IA **puede equivocarse** o no tener datos recientes. Para comandos importantes comprueba siempre en el panel. La configuración corresponde al **propietario** o al **instalador autorizado**; el usuario usa el chat dentro de los permisos recibidos.

## El chat

El chat se abre desde el botón flotante **Asistente de IA**, si está habilitado.

| Control | Efecto |
| --- | --- |
| **Escribe un mensaje** (máximo 1200 caracteres; 600 con foto adjunta) | Campo para la pregunta. En el escritorio también se envía con Intro desde el teclado. |
| **Enviar** | Envía la pregunta al asistente. |
| **Interrumpir procesamiento** | Detiene la respuesta en curso. |
| Sugerencias rápidas | Preguntas ya preparadas con el chat vacío, por ejemplo control general, estado de dispositivos, baterías, movimientos de hoy, estado del termostato o de la alarma. |
| Comandos rápidos, si están habilitados | Acciones propuestas en el chat, por ejemplo subir la temperatura un grado o enviar un comando a una puerta. En cualquier caso requieren confirmación. |
| Foto adjunta con **Eliminar foto** | Adjunta la foto de un evento o de un control para hacer una pregunta sobre ella; **Eliminar foto** la quita antes del envío. |
| Micrófono | Dictado por voz, si está habilitado; durante el dictado se convierte en el botón para detenerlo. |
| Menú **Idioma de la voz** | Italiano, English, Deutsch, Français, Español para dictado y lectura. |
| **Detener lectura** | Interrumpe la lectura en voz alta de la respuesta. |
| Menú **Historial de conversaciones** | Reabre una conversación anterior. |
| **Nueva conversación** | Inicia una conversación vacía. |
| **Exportar conversación** | Descarga el texto de la conversación. |
| **Eliminar esta conversación** | Borra la conversación abierta. |
| **Eliminar todas las conversaciones** | Borra todo el historial del chat. |
| **Reducir chat** / **Cerrar chat** | Reduce o cierra la ventana sin borrar las conversaciones. |
| **Copiar** en una respuesta | Copia el texto de la respuesta. |
| **Leer / Detener lectura** en una respuesta | Lee la respuesta en voz alta o detiene la lectura, si la síntesis de voz está activa. |
| Voto **Correcto / Incorrecto** | Indica si la respuesta era correcta; ayuda a mejorar las evaluaciones. |
| **Añadir/Editar corrección** con campo de texto (máximo 1200 caracteres), **Guardar**, **Cancelar** | Tras un voto negativo, explica qué estaba mal. |
| **Confirmar acción / Cancelar** | Si el asistente propone una acción en la casa, no sucede nada hasta que confirmas. **Cancelar** descarta la propuesta. |
| Detalles desplegables con **Detalles de foto / Abrir vídeo / Detalles del evento / Mostrar foto** | Muestran eventos, fotos y controles vinculados a la respuesta. |

## Pestañas de los ajustes de IA

En **Ajustes → IA** encontrarás las pestañas **Chat de IA**, **OpenAI**, **OpenRouter**, **Estrategia de IA**, **Act. modelos** (solo propietario) e **Historial Incluir/Excluir**. Algunas opciones técnicas aparecen solo en modo desarrollador: son para el soporte y no se necesitan en el uso normal.

### Chat de IA

| Control | Efecto |
| --- | --- |
| Interruptor **Activar asistente** | Muestra u oculta el chat. Si está apagado, el asistente no se puede usar. |
| Interruptor **Comandos en la casa** | Si está activo, el asistente puede proponer comandos, siempre con confirmación. Si está apagado, solo responde a preguntas. |
| Interruptores de voz: entrada de voz, lectura de respuestas, lectura automática, voz en la nube | Activan el dictado, la lectura en voz alta, la lectura automática de las respuestas y la voz mediante un servicio externo. Cada interruptor tiene un botón ⓘ de explicación. |
| **Conservación de conversaciones (días)** (1–180) | Durante cuántos días permanecen las conversaciones antes de eliminarse. |
| **Guardar** | Aplica interruptores y conservación. |
| Menú modelo predeterminado para texto y para fotos | Elige qué modelo responde a las preguntas de texto y cuál analiza las fotos, entre los disponibles para tu cuenta. |
| Interruptor reserva automática gratuita | Si está activo, en caso de límite del modelo elegido se recurre a un modelo gratuito disponible. |
| **Guardar ajustes del chat** | Aplica modelos y reserva. |
| Interruptor **Activar agente**, menú modelo, **Tiempo máximo** (5–60 segundos), **Límite de lecturas** (1–6) | Configuran el agente que recopila información antes de responder. Tiempos y límites más altos dan respuestas más completas pero más lentas. |
| **Guardar**, **Prueba completa**, **Descargar informe**, **Enviar informe** (agente) | Guarda la configuración, ejecuta una prueba completa y permite descargar o enviar el informe de prueba al soporte. |

### OpenAI y OpenRouter: los proveedores de IA

OpenAI y OpenRouter son servicios de IA externos. Se usan con una **cuenta personal del propietario**, creada en el portal oficial del proveedor: desde allí se obtienen los datos de acceso que se introducen en las pantallas correspondientes de Home Control. Home Control no proporciona la cuenta y no paga los consumos en tu lugar.

| Control | Efecto |
| --- | --- |
| Campo reservado datos de acceso (OpenAI) | Conecta tu cuenta de OpenAI. Dejado vacío, mantiene el valor ya guardado, que nunca se vuelve a mostrar. |
| Menús **Modelo básico** y **Modelo avanzado** (OpenAI) | Elección de los modelos entre los leídos de tu cuenta. La lista no garantiza que cada modelo analice las fotos: lo verifica el control real. |
| Menú de elección del modelo preferido: básico o avanzado (OpenAI, básico por defecto) | Decide cuál de los dos modelos OpenAI anteriores usan las automatizaciones y las cámaras Dahua cuando el motor elegido en **Estrategia de IA** es OpenAI. El chat usa sus propios modelos y no sigue esta elección. |
| **Guardar** (OpenAI) | Guarda datos de acceso y modelos. |
| **Verificar clave** (OpenAI) | Comprueba que los datos introducidos funcionan. |
| **Actualizar modelos** | Vuelve a leer la lista de modelos disponibles para tu cuenta. |
| Campos reservados principal y secundario (OpenRouter) | Conectan la cuenta de OpenRouter; el segundo es opcional y sirve como reserva. |
| Casilla **Eliminar clave secundaria** | Si está presente y marcada al guardar, elimina el dato secundario guardado. |
| Menús **Modelo de automatizaciones**, **Modelo de movimientos**, **Modelo de reserva** (OpenRouter) | Modelos usados para controles programados, análisis de movimientos y reserva en caso de límite. La reserva puede ser un modelo gratuito o la elección automática. |
| **Guardar**, **Prueba**, **Actualizar modelos** (OpenRouter) | Guarda, ejecuta una prueba y actualiza la lista de modelos. |
| Modelo para el chat con **Guardar modelo** | Elige el modelo de OpenRouter usado en el chat. |
| **Llamadas a funciones** (solo propietario): menú modelo gratuito, **Guardar modelo**, **Actualizar candidatos**, **Prueba** | Configura el modelo que prepara las acciones propuestas en el chat. La **Prueba** es demostrativa y no ejecuta acciones reales. |

Las estadísticas y los umbrales de decisión, donde sean visibles, son herramientas para el propietario y el soporte: no los modifiques sin motivo.

El estado de los modelos gratuitos distingue los resultados reales recientes de las pruebas diarias o manuales: Home Control ya no suspende localmente un modelo por un tiempo. Siguen valiendo los límites y cuotas del proveedor y la eventual reserva configurada.

### Estrategia de IA

La estrategia decide **qué motor** analiza automatizaciones y movimientos: modelo local en la tableta de casa, OpenRouter u OpenAI, con un posible motor de reserva.

| Control | Efecto |
| --- | --- |
| Menú **Motor principal** para **Automatizaciones** | Motor que evalúa las fotos de los controles programados en puertas y puertas basculantes. |
| Menú **Motor principal** para **Movimientos de cámaras** | Motor que clasifica las fotos de los eventos de movimiento. |
| Menú **Motor de reserva** | Motor usado si el principal no está disponible; puede ser **Sin alternativa**, es decir, ninguna reserva. |
| **Guardar estrategia** | Aplica las elecciones. |
| Interruptor ignorar fotos de referencia (automatizaciones) | Si está activo, la evaluación no compara con las fotos de referencia subidas. |
| Interruptor **Mejora automática de fotos de personas** | Si está activo, mejora automáticamente las fotos con personas antes del análisis. |
| Interruptor **Usar foto mejorada en la notificación** | Si está activo, la notificación muestra la foto mejorada en lugar de la original. |
| **Intervalo global de notificaciones push** (0–120 segundos, predeterminado 10) | Tras la primera notificación de movimiento, las siguientes al mismo destinatario se agrupan o se bloquean durante este intervalo, también desde cámaras distintas. **0** desactiva la agrupación. Los eventos permanecen en cualquier caso en el historial; pruebas, alarma y automatizaciones están excluidos. |

### Actualización de modelos (solo propietario)

| Control | Efecto |
| --- | --- |
| Interruptor **Control semanal** | Cada 7 días controla los modelos y envía un informe por correo electrónico. Nunca sustituye los modelos automáticamente. |
| **Guardar** | Aplica la elección sobre el control semanal. |
| **Controlar ahora** | Inicia enseguida un control. |
| **Actualizar estado** | Vuelve a leer el estado del último control. |
| Secciones **Último informe** e **Historial de controles** | Muestran el resultado más reciente y los controles anteriores. |

Los modelos locales en la tableta y las cualificaciones de los modelos gratuitos están en evolución y dependen de pruebas en el dispositivo específico: no des por sentada la disponibilidad o el rendimiento de un modelo concreto.

### Historial Incluir / Excluir

Cuando corriges un evento de movimiento con **Incluir** o **Excluir** (por ejemplo «persona de casa» que no hay que señalar, o «vehículo personal»), Home Control recuerda la regla para las evaluaciones posteriores. La corrección no cambia el resultado original y no envía notificaciones retroactivas.

| Control | Efecto |
| --- | --- |
| Pestañas **Eventos corregidos** / **Reglas** | Separan los eventos corregidos de las reglas creadas. |
| Filtro **Todos / Incluir / Excluir** | Muestra todas las entradas, solo las que hay que incluir o solo las que hay que excluir. |
| Acciones de edición en las entradas | Corrigen una regla existente. |
| Casilla **Activa/Desactivada** por regla | Una regla desactivada no se aplica, pero no borra nada. |
| Eliminación de una regla | Elimina definitivamente también los eventos asociados a esa regla. Úsala solo si estás seguro. |

## Costes y privacidad

- **Costes:** preguntas, análisis de fotos y voz mediante proveedores externos consumen el plan de tu cuenta con ese proveedor, según sus tarifas y cuotas. Al agotarse la cuota, las respuestas y los análisis se detienen o recurren al motor de reserva según la estrategia; los comandos manuales en el panel siguen disponibles.
- **Privacidad:** preguntas, fotos de eventos y fotogramas enviados a un motor externo salen de casa hacia el proveedor elegido. Las comprobaciones locales en la tableta permanecen en casa cuando la regla lo permite. El reconocimiento de las personas de casa se realiza solo en local y solo tras consentimiento; para el vehículo personal algunas fotos de referencia pueden ser usadas por los motores externos autorizados.
- **Datos de acceso:** introdúcelos solo en las pantallas de IA de Home Control y en el portal oficial del proveedor. No los compartas con familiares ni instaladores: quien los posee puede consumir tu plan.
- Sin cuenta de IA conectada o sin red, el chat y los análisis externos no funcionan; el panel y los comandos manuales siguen pudiendo usarse.
