---
title: "Asistente local y modelos de IA"
description: "Asistente de voz en el dispositivo, visión local de las cámaras, gestión de los modelos de IA en la tablet, catálogo, comentarios y privacidad."
sidebar_position: 7
---

# Asistente local y modelos de IA

Si está activo para tu casa/dispositivo, la tablet habilitada para la IA local se convierte en el «cerebro» de la casa: analiza las imágenes de las cámaras y aloja los modelos de inteligencia artificial, de modo que el procesamiento permanece en casa en lugar de ir a servicios externos. La habilitación del dispositivo se realiza en [Ajustes](./impostazioni.md) › Generales › IA local.

## Asistente de voz

Se activa desde el panel principal Web. La escucha usa el **reconocimiento de voz en el dispositivo** (funciona también sin red; requiere un Android reciente y el servicio disponible; de lo contrario aparece «Reconocimiento sin conexión no disponible»). Las respuestas se **leen en voz alta** en tu idioma y se pueden interrumpir.

| Situación / control | Efecto |
|---|---|
| Primer uso | La app pide el **permiso de micrófono**. Si lo deniegas, un mensaje explica que sin micrófono no hay comandos de voz. Si lo concedes mientras la app no está en primer plano, toca de nuevo para reintentarlo. |
| Exportación de respuestas/transcripciones | Puedes guardar respuestas y transcripciones en un archivo de texto elegido por ti con el selector de Android. |

La lista de comandos de voz es la de la parte Web/asistente de tu casa: pregunta al instalador qué frases están activas para tu instalación.

## Visión local

La tablet habilitada analiza los fotogramas de las cámaras —personas, vehículos, bicicletas, animales, residentes de la casa, zonas de exclusión— para decidir qué avisos enviar, con una posible verificación mediante un modelo más capaz. En el [historial de movimientos](./telecamere-e-movimento.md) ves el resultado y las posibles verificaciones. La elección del motor y de la estrategia se realiza en el lado Web; en la app gestionas el dispositivo y los modelos. Sin un modelo activo, algunas funciones (área roja de exclusión, verificación en la tablet) muestran el aviso de elegir primero el motor en IA local.

## Ventana «IA local»: los modelos

Se abre con **«Modelos compatibles y Automatizaciones»** en Generales. Un modelo es el «motor» que la tablet usa para entender textos e imágenes: modelos distintos tienen pesos y capacidades distintos.

### Elegir y leer la ficha

| Elemento | Significado |
|---|---|
| Menú **Modelos de IA locales** | Lista de los modelos con su estado: Disponible, Activo, Desactivado, Por descargar, Descargado, descarga en espera/en pausa/en curso/por repetir, Probado en el dispositivo; durante la descarga ves el porcentaje. |
| Ficha del modelo | Uso (chat, imágenes, o solo comandos sin imágenes), peso (Ligero/Medio/Pesado), contexto, tamaño de la descarga y espacio ocupado, revisión más reciente, tamaño de imágenes admitido y, cuando está disponible, la última prueba en el dispositivo (tiempos de carga y respuesta, velocidad, memoria, estado térmico). |

### Uso del modelo

| Botón | Efecto |
|---|---|
| **«Activar»** | Hace que el modelo se pueda seleccionar en los ajustes Web (chat, estrategia de IA o agente, según el tipo de modelo). |
| **«Desactivar»** | Lo retira de las selecciones Web. |

### Instalación

| Botón | Efecto |
|---|---|
| **«Descargar el modelo seleccionado»** | Descarga el modelo; se requiere **Wi-Fi**. Antes puede aparecer la **licencia del modelo** con **«Leer licencia»**, **«Cancelar»** y **«Acepto y descargo»**: lee y acepta solo si estás de acuerdo. |
| **«Cancelar descarga»** | Interrumpe la descarga en curso. |
| **«Actualizar modelo»** | Pide confirmación con el nombre del modelo; la revisión anterior permanece instalada hasta que la nueva esté verificada y asignada. |
| **«Instalar desde archivo»** | Para los modelos con licencia que hay que aceptar en el proveedor: acepta la licencia en el sitio del proveedor, descarga el paquete oficial y selecciónalo con **«Elegir archivo»** (el botón hacia el sitio externo y **Cancelar** completan la ventana). El archivo se verifica antes de su uso. |
| **«Eliminar el modelo seleccionado»** | Tras la confirmación, elimina la descarga y la caché e indica el espacio liberado. Si el modelo está activo o asignado, la app pide primero desactivarlo y actualizar las asignaciones en la Web. |

Los errores guiados señalan espacio insuficiente, archivo incompleto o no válido, descarga por repetir, puente no disponible, límite de modelos en chat o sincronización en espera.

### Catálogo

| Botón | Efecto |
|---|---|
| **«Actualizar catálogo»** | Vuelve a leer la lista de modelos disponibles; requiere el panel principal abierto con acceso con Google y PIN desbloqueado. |
| **«Frecuencia y notificaciones»** | Abre: campo **Intervalo en horas (1–168)** para la comprobación periódica del catálogo; casilla ☑ **Enviar una notificación push para nuevos modelos compatibles y actualizaciones** (llega al dispositivo ya configurado para las notificaciones); **Cancelar**/**Guardar**. |
| **«Ordenar modelos»** | Elección única del orden: Catálogo · Peso · Imágenes · Novedades · Rendimiento · Activación; **Cancelar** cierra sin cambiar. |
| **«Cerrar»** | Cierra la ventana IA local. |

### Comentarios (soporte)

El grupo **Comentarios** está reservado al soporte, con modo de desarrollador verificado y tablet conectada: **«Exportar comentarios»** e **«Importar comentarios»**, con elección **«Solo respuestas y correcciones»** o **«Incluir las fotos de las pruebas»**, progreso, botón **«Detener»** y resultados con recuentos. Las correcciones Incluir/Excluir del historial de movimientos alimentan estos comentarios.

## Privacidad

- El procesamiento local se realiza en la tablet: las imágenes y las preguntas permanecen en casa cuando la regla de tu instalación lo permite.
- Descarga modelos solo desde el catálogo o desde un archivo oficial del proveedor, aceptando su licencia.
- Exporta comentarios **con las fotos** solo si eres consciente del contenido: puede incluir imágenes de las pruebas y de las cámaras.
- El espacio ocupado por modelos, caché y comentarios es visible en [Ajustes](./impostazioni.md) › Gestión de almacenamiento, donde estos datos están protegidos de la limpieza automática.
