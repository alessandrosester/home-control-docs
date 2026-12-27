---
title: "Resumen de los plugins"
description: "Los cinco plugins activos de Home Control, cómo activarlos, compatibilidad y comportamiento sin conexión."
sidebar_position: 1
---

# Resumen de los plugins

Home Control reúne en un único panel dispositivos de distintos fabricantes. Cada fabricante se conecta mediante un **plugin**: activas el plugin, conectas la cuenta oficial del fabricante y asocias los dispositivos que quieres ver y controlar.

Conectar un fabricante es una operación del **propietario** o del **instalador autorizado**. El **usuario** diario usa los controles del panel; el usuario invitado solo ve lo que el propietario le ha concedido.

## Los cinco plugins activos

| Plugin | Para qué sirve | Página |
| --- | --- | --- |
| **Shelly** | Puertas y puertas basculantes por impulso, luces, sensor de contacto, sensor de temperatura y humedad, enchufe de la tableta en solo lectura. | [Shelly](./shelly.md) |
| **Smart Life / Tuya** | Termostatos: temperatura, modo automático/manual, encendido donde esté soportado. | [Smart Life / Tuya](./smart-life-tuya.md) |
| **Dahua** | Cámaras del grabador de casa, eventos de movimiento y grabaciones cuando estén disponibles. | [Dahua](./dahua.md) |
| **Simplya / Combivox** | Estado de la alarma antirrobo en solo lectura, deducido de las notificaciones. No controla la central. | [Simplya / Combivox](./simplya-combivox.md) |
| **Levoit / VeSync** | Purificadores de aire: estado, calidad del aire, filtro y controles principales. | [Levoit / VeSync](./levoit-vesync.md) |

Junto a los plugins hay servicios transversales —tiempo, notificaciones, mapa, batería de la tableta, acceso con cuenta de Google— descritos en [Tiempo y servicios](./meteo-e-servizi.md). Para ver las cámaras desde el navegador del ordenador de casa hace falta la [extensión del navegador](./estensione-browser.md).

**Google Home no está disponible**: no es posible controlar los dispositivos de Home Control a través de Google Home ni del Asistente de Google. El acceso con cuenta de Google, en cambio, está activo y solo sirve para entrar en Home Control.

## Cómo activar un plugin

1. En **Ajustes → Plugins**, activa el interruptor del fabricante.
2. Abre la sección del fabricante en **Ajustes → Servicios** y lee la guía de conexión integrada.
3. Prepara los dispositivos en la aplicación oficial del fabricante: deben estar presentes y funcionar allí antes de conectarlos aquí.
4. Conecta la cuenta oficial del fabricante introduciendo solo los datos solicitados en la pantalla de Home Control.
5. Ejecuta **Probar conexión**, cuando esté presente: es una comprobación en solo lectura.
6. Detecta los dispositivos, elige los que quieres asociar, dales un nombre claro y asígnalos al área adecuada.
7. Vuelve al panel y comprueba el estado y los controles.

| Control | Efecto |
| --- | --- |
| Interruptor **Activo/Inactivo** en la tarjeta del plugin | Activa o desactiva la preferencia para ese fabricante. |
| Enlace **Sitio web** | Abre el sitio oficial del fabricante. |
| **Actualizar** | Vuelve a leer la lista y el estado de los plugins. |
| Menús **Dispositivo** y **Perfil** de la vista previa | Simulan el panel en Escritorio, Tableta o Smartphone, con el perfil actual o como casa nueva. |
| **Probar conexión** en la tarjeta del servicio | Comprueba en solo lectura que la conexión funciona; no controla nada. |
| **Desconectar / Desvincular** en la tarjeta del servicio | Elimina de verdad la conexión con el fabricante. |
| **Detectar dispositivos** y **Elegir** | Enumeran los dispositivos de la cuenta y rellenan previamente la asociación del elegido. |
| **Asociar** | Hace visible el dispositivo en el panel, en el área elegida. |

:::note
La aplicación completa de las preferencias de plugins está en despliegue gradual: en algunas instalaciones el interruptor guarda la preferencia y actualiza la vista previa, pero las tarjetas ya configuradas pueden seguir visibles. Desactivar un plugin no desconecta la cuenta ni borra los dispositivos; para desconectar usa la desconexión en la tarjeta del servicio. La hora y el tiempo siguen disponibles también sin plugins.
:::

## Compatibilidad: qué está confirmado y qué no

La compatibilidad depende del modelo, de las funciones expuestas por el dispositivo y del plan de la cuenta del fabricante. Por eso distinguimos tres niveles:

- **Confirmado**: funciones descritas en las páginas de los plugins y verificadas en el uso real de la instalación.
- **Soportado en principio**: dispositivos del mismo fabricante ya presentes en la aplicación oficial y detectados por Home Control; las funciones disponibles dependen del modelo y pueden ser parciales.
- **No verificado**: modelos, funciones o vías de acceso nunca probados en hardware real. No des por hecho que funcionan hasta que se anuncien o se prueben en tu instalación.

Reglas prácticas:

- Si una función no la expone el dispositivo (por ejemplo, un modo del termostato), el botón correspondiente permanece desactivado o ausente, con un mensaje explícito.
- Las cámaras genéricas de otras marcas no son una compatibilidad activa: las cámaras gestionadas son los canales del grabador Dahua configurado.
- Algunas conexiones usan servicios del fabricante con cuotas o caducidades: al agotarse la cuota, las lecturas y los controles se detienen hasta que se renueve el plan.
- Antes de comprar un dispositivo para Home Control, comprueba que funcione en la aplicación oficial del fabricante y pide confirmación al instalador.

## Si algo está sin conexión

Home Control no inventa los estados: si un servicio es inalcanzable o un dato es antiguo, lo declara y desactiva los controles hasta que la lectura vuelva a ser fiable.

| Situación | Efecto visible | Qué sigue funcionando |
| --- | --- | --- |
| Servicio del fabricante inalcanzable | Estados no actualizados, controles desactivados o errores explícitos. | Dispositivos con controles locales y aplicación del fabricante. |
| Grabador de cámaras apagado o fuera de la red | Canales no disponibles con botón **Reintentar**; historial anterior consultable. | Otros plugins; grabación local si el grabador está encendido. |
| Tableta de casa apagada o descargada | Sin fotogramas remotos de las cámaras, controles programados no verificables, análisis local detenido. | Panel local y controles a través de los servicios de los fabricantes. |
| Teléfono que reenvía las notificaciones de la alarma apagado | Estado de la alarma detenido en el último evento conocido. | Central de alarma y su aplicación, de forma autónoma. |
| Plugin desactivado desde el catálogo | Preferencia guardada; efecto visual según el despliegue gradual. | Conexión con el fabricante, hasta que uses **Desconectar**. |
| Servicio desconectado en su tarjeta | Lecturas y controles de ese fabricante detenidos hasta que lo vuelvas a conectar. | Dispositivos con aplicación y controles locales del fabricante. |

## Seguridad general

- Introduce los datos de acceso a los fabricantes solo en las pantallas de Home Control o en las aplicaciones oficiales, nunca en chats ni correos electrónicos.
- Donde sea posible usa cuentas dedicadas con permisos mínimos, por ejemplo solo visualización para las cámaras.
- Los campos reservados no vuelven a mostrar el valor guardado: vacío significa «mantener el anterior».
- Si sospechas que un dato de acceso se ha difundido, cámbialo desde el portal oficial del fabricante y vuelve a conectar el servicio.
