---
title: "Diagnóstico"
description: "Comprobaciones prácticas para el instalador y el administrador cuando algo está sin conexión o no responde, sin exponer secretos."
sidebar_position: 4
---

# Diagnóstico

Home Control declara honestamente su propio estado: si un servicio es inaccesible o un dato es antiguo, la interfaz lo señala como no disponible, no actualizado o no verificable y deshabilita los comandos, en lugar de mostrar un estado presunto. «Comando aceptado» no significa «puerta/portón cerrado»: sin un sensor físico no hay confirmación de posición.

Trabaja por exclusión, de lo más sencillo a lo más específico, y anota la hora y el síntoma antes de cambiar los ajustes. No es un sistema de emergencia: si hay un riesgo físico, usa el acceso manual y medidas independientes.

## Comprobaciones prácticas

### Acceso y red

| Síntoma | Comprobaciones |
|---|---|
| Pantalla de red no disponible | Verifica el Wi-Fi o los datos móviles del dispositivo; espera la reconexión automática y usa **Reintentar**. Los comandos permanecen bloqueados hasta que la red vuelva, para evitar comandos en vacío |
| El acceso de Google no se completa | Usa la misma cuenta autorizada; en la app de Android la solicitud de autorización caduca después de pocos minutos, así que repítela desde el botón de acceso en el navegador externo |
| PIN rechazado | Accede con la cuenta de Google correspondiente a la dirección de Gmail autorizada e introduce el PIN de la vivienda. Pídeselo al propietario en privado. Si tienes acceso a varias viviendas, elige la correcta antes de introducir el PIN. |
| Casa ya no visible | El panel muestra los plugins autorizados con dispositivos o funciones disponibles. Si está vacío, verifica tu cuenta y pide al propietario que revise los plugins. Puedes cambiar el idioma, el tema y las notificaciones personales. El propietario gestiona la configuración de la vivienda. |
| Conexión de la app por confirmar | Compara la huella de conexión mostrada por la app con la proporcionada por el administrador antes de confirmar; nunca te conectes a direcciones recibidas de desconocidos |

### Plugin y dispositivos sin conexión

| Síntoma | Comprobaciones |
|---|---|
| Una integración entera está sin conexión | Verifica que el servicio del fabricante esté activo para la casa, que la cuenta del fabricante sea la correcta y que sus autorizaciones no hayan vencido ni hayan sido revocadas |
| Un solo dispositivo no responde | Comprueba la alimentación y la red del dispositivo, luego actualiza el estado: si el dato es antiguo, la interfaz debe declararlo |
| Comando aceptado pero ningún movimiento | La respuesta confirma la aceptación, no la posición física: verifica en el lugar, la alimentación y la mecánica, sin repetir impulsos a ciegas |
| Sección ausente en la app de Android | Las secciones siguen los plugin activos, el rol y el tipo de dispositivo: una pestaña de batería, por ejemplo, tiene sentido en la tableta y no en el teléfono |

### Notificaciones

| Síntoma | Comprobaciones |
|---|---|
| Ninguna notificación en el teléfono | Verifica el permiso de notificaciones de Android, las categorías activas para la casa y que el dispositivo esté entre los destinatarios autorizados |
| Notificación con foto faltante | En el historial del evento se indica si la foto estaba adjunta, faltaba o no estaba confirmada, y por qué una notificación no se envió: fuera de la franja horaria, intervalo activo, categoría desactivada o ningún destinatario |
| Avisos de batería de la tableta ausentes | Comprueba el umbral configurado, el permiso de notificaciones y que el servicio en segundo plano de la tableta esté permitido por Android |

Las notificaciones no están garantizadas en tiempo real: no bases en ellas la seguridad física.

### Cámaras

| Síntoma | Comprobaciones |
|---|---|
| Cámaras visibles en casa pero no fuera | En casa se usa la red local; fuera de casa hace falta la tableta puente activa en el Wi-Fi de casa o la conexión remota del grabador, si está configurada. Ningún puerto debe exponerse a Internet |
| Imágenes fijas o con retraso | Fuera de casa llegan fotogramas actualizados mientras un navegador autorizado los solicita, no un vídeo continuo: un retraso es normal, un bloqueo prolongado debe notificarse |
| Acceso a las cámaras rechazado | Las credenciales del grabador permanecen protegidas en el dispositivo o en la casa: si la contraseña del grabador cambia, también hay que actualizarla donde está configurada, por el propietario o por quien esté autorizado |
| Eventos de movimiento extraños | Comprueba las categorías activas por canal, la franja horaria, el intervalo entre avisos y las zonas de exclusión; corrige los eventos con Incluir/Excluir en lugar de desactivarlo todo |

### Tableta, batería e inteligencia artificial local

| Síntoma | Comprobaciones |
|---|---|
| El enchufe de carga no sigue los umbrales | Verifica el enchufe asociado, los umbrales de reencendido y apagado, el intervalo de comprobación y el temporizador de seguridad; si desactivas la función con el enchufe apagado y la restauración no está confirmada, vuelve a encenderlo manualmente |
| El análisis local no se inicia | Comprueba que la tableta sea el dispositivo habilitado para el análisis local, que un modelo esté activo y que haya espacio libre; sin un modelo activo algunas funciones muestran un aviso explicativo |
| App lenta o espacio lleno | Comprueba el espacio del dispositivo y la limpieza de los temporales antiguos: los modelos, las configuraciones y los historiales están protegidos y no deben borrarse a mano |

## Modo desarrollador: solo a petición del soporte

El modo desarrollador desbloquea registros detallados, pruebas e informes técnicos. Actívalo **solo a petición del soporte de confianza** y desactívalo después de la intervención. Los informes exportados están limpios de secretos, pero pueden contener horarios, nombres de los dispositivos e historial de eventos: envíalos solo al soporte oficial o al instalador autorizado, nunca a lugares públicos.

## Qué recopilar para el soporte, sin secretos

Una buena notificación contiene:

- qué esperabas y qué ha sucedido, con fecha y hora;
- la casa y el rol con el que habías entrado (propietario, familiar, instalador, administrador), sin datos de acceso;
- el dispositivo usado (teléfono, tableta, ordenador) y si estabas en casa o fuera;
- el síntoma preciso: mensaje mostrado, estado declarado, dispositivo o canal implicado;
- qué has probado ya y con qué resultado;
- fotos o vídeos breves solo si se eligen voluntariamente y sin personas ni detalles privados innecesarios.

Nunca envíes: PIN, contraseñas, códigos de un solo uso, credenciales de los fabricantes o del grabador, claves, copias de seguridad, exportaciones completas de usuarios o pruebas de aceptación, imágenes privadas innecesarias. Si el soporte te pide un secreto, detente y verifica quién te lo está pidiendo.
