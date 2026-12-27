---
title: "Tablet de pared y batería"
description: "Carga controlada de la tablet mediante un enchufe inteligente, umbrales, temporizador de seguridad, aviso de batería baja, historial y uso como panel de pared."
sidebar_position: 6
---

# Tablet de pared y batería

Una tablet siempre conectada al cargador se mantiene al 100 % durante meses, y la batería lo acusa. Si el plugin de enchufes está activo para tu casa, la pestaña **Shelly** de los ajustes (solo en tablet, no en teléfono) enciende y apaga el cargador mediante un **enchufe inteligente**, según el porcentaje de batería.

La función también trabaja con la pantalla apagada, mientras Android permita el servicio en segundo plano (verás una notificación permanente discreta que lo declara). La clave del servicio de enchufes permanece en el lado Web de la casa, no en la tablet.

## Optimización de la carga

| Control | Valores (predeterminado) | Efecto |
|---|---|---|
| ☑ **Optimizar la carga de la batería en esta tablet** | Desactivado por defecto | Activa el control periódico y el enchufe. Al activarlo puede pedir el permiso de notificaciones. |
| Botón **«Abrir la gestión de batería de Android»** | — | Abre los ajustes de Android de la app para permitir la actividad en segundo plano. Como alternativa: Ajustes de Android › Aplicaciones › Home Control › Batería. |
| Menú **Enchufe asociado (solo uno)** | Lista de enchufes | El enchufe que alimenta el cargador de la tablet. |
| Botón **«Buscar dispositivos desde la cuenta Shelly Web»** | — | Enumera los enchufes disponibles con nombre y modelo. Si falta algo, el error indica las soluciones (acceso con Google, PIN desbloqueado, clave configurada en la Web). |
| Botón **«Reasociar enchufe»** | — | Prepara una nueva autorización limitada al enchufe elegido, que se aplica al pulsar «Guardar» (se necesita acceso con Google activo en el panel principal). Úsalo si la sesión del enchufe ha caducado. |
| **Volver a encender al (%)** | 20–70 (40) | Por debajo de este umbral, el enchufe vuelve a encenderse y la tablet se recarga. |
| **Apagar al (%)** | 50–95 (80) | Por encima de este umbral, el enchufe se apaga. Los dos umbrales deben distar al menos **15 puntos**. |
| **Comprobar cada (min)** | 5–30 (10) | Cada cuántos minutos comprueba la app la batería. |
| **Temporizador de seguridad del enchufe (min)** | 30–180 (120) | Si la tablet o la red no responden, el enchufe vuelve a encenderse dentro de este tiempo, para que la tablet no se quede descargada. El temporizador se renueva en cada comprobación por encima del umbral mínimo. |

El recuadro de estado muestra la batería actual, la última comprobación (o «Ninguna comprobación realizada»), el resultado (alimentación activada o suspendida, temporizador renovado, plugin suspendido con la alimentación encendida, avisos de restablecimiento) y un recordatorio de seguridad.

Al guardar con la función activa, la app verifica el modelo del enchufe y el estado del servicio: los errores son guiados (acceso con Google, PIN, conexión, modelo no apto, plugin por reactivar en la Web, enchufe por seleccionar). Si desactivas la función mientras el enchufe está apagado, la app lo vuelve a encender; si el restablecimiento no se confirma, te avisa de que lo vuelvas a encender manualmente.

:::warning
Usa solo el enchufe y el cargador previstos para la tablet, comprueba que el temporizador de seguridad esté configurado y no confíes a esta función cargas críticas distintas de la tablet.
:::

## Aviso de batería baja

| Control | Valores | Efecto |
|---|---|---|
| Campo **Enviar push por debajo del (%)** | 1–100 | Por debajo de este porcentaje se envía un aviso a los dispositivos autorizados para las automatizaciones. |
| Botón **«Prueba de envío push de batería»** | — | Envía una notificación de prueba por el canal **Home Control · Avisos de batería de la tablet** y muestra el resultado. |

## Historial de batería y enchufes

Sección de soporte: registro de las lecturas y de los comandos al enchufe.

| Control | Valores (predeterminado) | Efecto |
|---|---|---|
| ☑ **Habilitar registro completo (lecturas, comandos Shelly, errores)** | — | Registra la actividad en detalle (por tiempo limitado cuando está activo el centro de desarrollador). |
| **Conservar el registro durante (días)** | 1–365 (30) | Durante cuánto tiempo permanece el historial en la tablet. |
| Botón **«Ver registro de batería / Shelly»** | — | Abre la ventana «Historial de carga» con los días conservados. |
| Botón **«Enviar registro por correo electrónico»** | — | Tras la confirmación, envía las últimas 500 líneas al destinatario configurado en la Web; se necesitan correo verificado y PIN desbloqueado. |

## La tablet como panel de pared

Para el uso en la pared, combina estos ajustes (detalles en [Ajustes](./impostazioni.md) y [Uso cotidiano](./uso-quotidiano.md)):

- **Salvapantallas con reloj y tiempo** activo, con autenticación necesaria para salir: quien pase ve la hora y el tiempo, no la casa.
- **Brillo en reposo** bajo y opacidad nocturna reducida, para no iluminar la habitación por la noche.
- **Inactividad antes del reposo** breve, para que el panel vuelva pronto al reposo.
- **Carga optimizada** activa, con umbrales por ejemplo del 40 %–80 %, para preservar la batería con el tiempo.
- Permiso de **actividad en segundo plano** concedido a Android; de lo contrario, el control de la batería y el puente de cámaras pueden ser suspendidos por el sistema.
