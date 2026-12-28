---
title: "Cámaras y movimiento"
description: "Conexión de cámaras en casa y a distancia, notificaciones de movimiento por canal, zona de exclusión, historial, residentes, grabaciones y puente para la Web."
sidebar_position: 5
---

# Cámaras y movimiento

Esta parte se refiere al dispositivo habilitado para la IA local (normalmente la tableta en casa), si el plugin de cámaras está activo para tu casa. La pestaña se llama **Dahua**; sin ese plugin queda solo la sección del puente para la IA local (pestaña **Bridge AI**). Las credenciales de las cámaras permanecen protegidas en el dispositivo y no se envían al sitio durante las pruebas.

## Conexión al grabador

En casa, la aplicación usa de inmediato la conexión local; fuera de casa, si está activa, entra en funcionamiento la conexión remota; en caso contrario, se necesita el Wi-Fi de casa o una VPN.

| Control | Valores (predeterminado) | Efecto |
|---|---|---|
| **Dirección del grabador (DVR)** | Facilitada por el instalador | Dirección local del grabador de las cámaras. |
| **Puerto HTTP** | 1–65535 (80) | Puerto de la conexión local. |
| **Usuario DVR** | «admin» por defecto | Usuario del grabador; mejor un usuario dedicado de solo visualización. |
| **Contraseña DVR** | Campo enmascarado | Guardada de forma protegida en el dispositivo. Si cambias la contraseña en el grabador, actualízala también aquí. |
| **Canales activos que hay que diagnosticar** (p. ej. 1,2,3,4,5) | Sincronizado desde el panel Web | Lista de los canales de cámara activos, corregible aquí. |
| Botón **«Configurar cámaras»** | — | Abre la configuración de las notificaciones de movimiento por canal (abajo). |
| Botón **«Intervalo e informes»** | — | Abre el intervalo predeterminado entre avisos y los informes de avería (abajo). |
| Botón **«Probar DVR · Canal 1»** | — | Verificación directa de dirección, puerto, autenticación e imagen del canal 1; el resultado muestra el tamaño de la imagen o las soluciones. No guarda ni envía la contraseña al sitio. |
| ☑ **Activar conexión remota (P2P) cuando el grabador no es accesible en la red local** | Desactivado por defecto | Fuera de casa (red móvil u otro Wi-Fi) llega al grabador a través de su servicio remoto, con las mismas credenciales y sin abrir puertos en el router. El grabador debe aparecer en línea en su servicio; la primera conexión fuera de casa puede requerir algunos segundos. |
| **Número de serie (SN) del DVR** | — | Necesario para la conexión remota. |
| Botón **«Probar conexión remota»** | — | Prueba la conexión remota incluso desde casa, con imagen real del canal 1. Puede requerir esperas largas; el resultado está en lenguaje sencillo. |

Otras pruebas y diagnósticos detallados (estabilidad de la conexión remota, verificación de todos los canales, estado de los flujos locales) están reservados al soporte/instalador en modo desarrollador.

:::warning
Encuadra solo tu propiedad, informa a familiares e invitados, protege las credenciales del grabador como las de casa y usa las zonas de exclusión para calles y propiedades de los vecinos.
:::

## Notificaciones de movimiento por cámara

Desde el botón **«Configurar cámaras»** se abre la lista **«Notificaciones de movimiento»** con los canales (nombre de la cámara o «Canal N»). Toca un canal para abrir su ventana:

| Control | Predeterminado | Efecto |
|---|---|---|
| **Nombre de la cámara** | Vacío | Nombre mostrado en las notificaciones y en el historial (p. ej. «Entrada»). |
| ☑ **Personas** | Desactivado | Avisa cuando se detecta una persona. |
| ☑ **Vehículos** | Desactivado | Avisa por los vehículos. |
| ☑ **Bicicletas** | Sigue a personas/vehículos hasta que lo configures | Avisa por las bicicletas. |
| ☑ **Animales** | Desactivado | Avisa por los animales. |
| Botón **«Zona roja de exclusión»** | — | Abre el editor de la zona que hay que ignorar (abajo). Requiere un motor de IA local elegido y un modelo activo en la tableta; en caso contrario aparece un aviso explicativo. |
| **Bloqueo de nuevos movimientos en el canal (segundos)** | 60 (0–3600) | Intervalo mínimo entre un aviso y el siguiente en el mismo canal, para no recibir ráfagas de notificaciones. |

En las versiones de prueba internas, los umbrales del detector local para día y noche son configurables por separado (predeterminados **70 %** cada uno) y siguen siendo independientes de los umbrales en la nube. El inicio y el fin reales del movimiento son distintos del intervalo entre notificaciones: la espera entre un aviso y el siguiente no borra el evento, que permanece en el historial.
| ☑ **Siempre** (horarios de notificaciones) | Activado | Avisos a cualquier hora. Al desactivarlo aparecen los horarios de la franja. |
| **Desde / Hasta** (selectores de hora) | 22:00–07:00 | Franja horaria en la que los avisos están permitidos; las dos horas deben ser distintas. |
| ☑ **Enviar fuera de la franja si la alarma antirrobo está activada** | Desactivado | Excepción: con la alarma antirrobo activada, los avisos se envían también fuera de la franja. |
| **Cancelar / Guardar** | — | «Guardar» aplica los cambios solo a este canal. |

La ventana **«Intervalo e informes»** vale para todas las cámaras:

| Control | Valores (predeterminado) | Efecto |
|---|---|---|
| **Intervalo predeterminado por cámara (segundos)** | 0–3600 (60) | Intervalo entre avisos propuesto para los canales. |
| ☑ **Enviar un informe por correo electrónico cuando se produzca una avería** | — | Envía un informe al destinatario configurado en la Web en caso de avería. |
| **Cancelar / Guardar** | — | Aplica o descarta los cambios globales. |

Los destinatarios de los avisos los gestiona la cuenta en el lado Web: aquí no se elige un teléfono.

### Zona roja de exclusión

Muestra la vista previa de la cámara. Toca **cuatro vértices en orden** a lo largo del contorno de la zona que hay que excluir (por ejemplo, la calle, una puerta/portón que se mueve, un vehículo aparcado).

| Botón | Efecto |
|---|---|
| **«Redibujar»** | Borra los vértices para empezar de nuevo. |
| **Cancelar** | Cierra sin guardar. |
| **Guardar** | Guarda la zona: los sujetos que estén totalmente dentro de la zona roja no generan avisos. |

## Historial de movimientos

La lista **«Historial de movimiento»** muestra los eventos con el nombre de la cámara y la hora («Ningún evento registrado» si está vacía).

| Botón | Efecto |
|---|---|
| **«Eventos anteriores»** / **«Más recientes»** | Desplazan la lista en el tiempo. |
| **«Cerrar»** | Cierra el historial. |

El detalle de un evento (título = nombre de la cámara) muestra la descripción, el **estado de la notificación** (publicada, aceptada, en envío, fuera de la franja horaria, intervalo activo, categoría desactivada, ningún destinatario; foto adjunta, ausente o no confirmada), los tiempos de análisis y entrega, la eventual confirmación del detector local y las imágenes **«Recorte de la persona»** y **«Fotograma completo»** con los tiempos de adquisición.

Con **«Incluir»** y **«Excluir»** enseñas al sistema a distinguir los avisos útiles de los inútiles:

| Acción | Motivos en el menú desplegable | Efecto |
|---|---|---|
| **«Incluir»** | Aviso correcto · Persona que hay que señalar · Vehículo que hay que señalar · Persona con paquete · Mensajero con furgoneta · Invitados · Cartero · Técnico | Confirma que el evento había que señalarlo. |
| **«Excluir»** | Aviso que hay que excluir · Ninguna persona o vehículo · Foto demasiado oscura o incierta · Movimiento de la puerta/portón · Vehículo aparcado · Persona de casa | Indica un aviso falso. |

En ambos casos puedes añadir un **motivo opcional** en texto libre, y después **Cancelar** o **Guardar** («Corrección guardada»). **«Cerrar»** vuelve a la lista.

## Residentes en la tableta

Si está presente para tu casa/dispositivo, la ventana **«Residentes en la tableta»** ayuda a reconocer a las personas de casa y reducir los avisos inútiles (motivo «Persona de casa» en el historial).

| Control | Efecto |
|---|---|
| Lista de perfiles (nombre · número de fotos de ejemplo) | Toca un perfil para abrirlo. |
| **«Crear residente»** | Pide el **nombre del residente** (Cancelar/Guardar). |
| **«Añadir foto»** | Añade fotos mediante el selector de Android. Se necesitan al menos **tres fotos nítidas y distintas** por perfil. |
| **«Eliminar»** | Elimina el perfil y las fotos confirmadas de la tableta, tras confirmación. |
| **«Exportar»** | Guarda un archivo con nombres y fotos confirmadas en el destino elegido con **«Elegir archivo»**. |
| **«Importar»** | Lee un archivo elegido por ti e indica cuántas fotos de ejemplo se han importado. |
| **«Cerrar»** | Cierra la ventana. |

:::warning
Usa las fotos de los residentes solo con el consentimiento de los interesados. El archivo exportado contiene nombres y fotos: guárdalo como un documento de identidad. Las fotos permanecen en la tableta; la exportación se realiza solo si tú la pides.
:::

## Grabaciones

La ventana **«Grabación DVR»** por canal recupera la grabación del grabador o de la memoria y la reproduce en el recuadro de vídeo. Los estados se declaran claramente: en reproducción, completada, no admitida o no disponible con las soluciones (conexión, hora, grabación sobrescrita).

| Botón | Efecto |
|---|---|
| **«Descargar vídeo»** | Guarda el vídeo en la carpeta Descargas/Home Control del dispositivo. Si el formato original no es convertible, se descarga el original. |
| **«Compartir MP4»** | Prepara el vídeo y abre la opción de compartir de Android. |
| **«Cerrar»** | Cierra la ventana. |

## Puente de cámaras para la Web

La tableta en casa puede hacer de **puente**: permanece en el Wi-Fi de casa y proporciona las imágenes de las cámaras al panel Web cuando estás fuera, sin abrir puertos en el router. Se envían fotogramas actualizados (no vídeo continuo) y solo mientras un navegador autorizado con acceso de Google y PIN los solicita.

| Control | Efecto |
|---|---|
| ☑ **Habilitar este dispositivo como puente de cámaras para Home Control Web** | Activa el puente (sin el plugin de cámaras, el texto habla de puente compartido para Home Control e IA local). |
| Estado y **cuenta Web asociada** | Muestra si el puente está conectado (con los canales solicitados), en espera de navegador, sin conexión con el motivo, revocado o con error en un canal; y a qué cuenta está asociado, o «no asociado». |
| Botón **«Reasociar Camera Bridge a mi cuenta de Google»** | Al pulsar «Guardar», la tableta se reasocia con el acceso de Google y el PIN activos en la aplicación. |

En la primera activación, el puente se asocia a la cuenta Web abierta en la aplicación: guarda primero una eventual nueva dirección del panel y después activa el puente. Si la casa se ha transferido o compartido (si está activo para tu casa), la asociación guiada desde la Web pide la dirección, el puerto y las credenciales del grabador, con el eventual número de serie para la conexión remota de reserva; las credenciales permanecen protegidas solo para esa asociación.
