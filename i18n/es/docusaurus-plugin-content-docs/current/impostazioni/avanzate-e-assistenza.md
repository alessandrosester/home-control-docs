---
title: "Avanzados y asistencia"
description: "Copia de seguridad de la configuración, correo saliente, modo desarrollador para el soporte, asistencia y documentación."
sidebar_position: 6
---

# Avanzados y asistencia

La sección **Avanzados** reúne herramientas delicadas: PIN y bloqueo, copia de seguridad de la configuración, correo saliente para informes y notificaciones, y el modo desarrollador para el diagnóstico. Son herramientas del **propietario** y, para el diagnóstico, del **instalador autorizado**. El usuario invitado no las usa.

El PIN y el bloqueo por inactividad se explican en [Ajustes generales](./generali.md#pin-lock).

## Copia de seguridad de la configuración

La copia de seguridad conserva la configuración de la casa para poder restaurarla. Está protegida por PIN y por una frase de protección elegida por ti: sin esa frase la copia de seguridad no se vuelve a abrir.

| Control | Efecto |
| --- | --- |
| **Exportar copia de seguridad** | Abre la ventana de exportación. |
| Campo PIN (6 dígitos) | Confirma que eres tú quien exporta o restaura. |
| Campo frase de protección (mínimo 12 caracteres) | Frase que protege la copia de seguridad. Consérvala en un lugar seguro, separado de la propia copia. |
| **Exportar** | Crea la copia de seguridad protegida para conservar. |
| **Importar copia de seguridad** | Abre la ventana de restauración. |
| Elección del archivo de copia de seguridad | Selecciona la copia de seguridad que se va a restaurar. |
| **Restaurar** | Sustituye la configuración actual por la de la copia de seguridad, con confirmación. Los cambios realizados después de la copia se pierden. |
| **Cancelar** | Cierra sin exportar ni restaurar. |

Consejos: exporta una copia de seguridad tras cada configuración importante y antes de cambios relevantes; consérvala fuera del dispositivo de casa; comprueba que recuerdas la frase de protección. Una copia de seguridad nunca probada es una esperanza, no una garantía: si es posible, prueba la restauración con el instalador.

## Correo saliente para notificaciones e informes

Home Control puede enviar correos electrónicos por los resultados de las automatizaciones programadas y por algunos informes. La configuración requiere los datos del servicio de correo elegido por el propietario; es una operación de propietario o instalador, que se hace una vez y luego se deja estar.

| Control | Efecto |
| --- | --- |
| Interruptor **Activar** | Activa o desactiva el envío de correo electrónico. Si está apagado, no se envía ningún correo; las notificaciones push siguen funcionando. |
| Campos del servicio de correo (servidor, puerto, usuario, dato reservado, remitente, destinatario) | Datos proporcionados por tu servicio de correo. El campo reservado no muestra el valor ya guardado: vacío significa «mantén el anterior». |
| Menú **Seguridad** | Elige el tipo de protección de la conexión entre las opciones propuestas; debe corresponderse con lo indicado por el servicio de correo. |
| **Guardar** | Aplica la configuración. |
| **Enviar prueba** | Envía un correo electrónico de prueba al destinatario para comprobar que todo funciona. |

Si la prueba no llega, comprueba los datos introducidos, la carpeta de spam y los límites del servicio de correo antes de reintentarlo muchas veces. Sin correo configurado, el botón de envío de las notificaciones de asistencia puede permanecer desactivado.

## Mantenimiento y archivo de datos

En algunas instalaciones aparecen pestañas de **Mantenimiento** y **Archivo de datos**, reservadas al propietario. Se refieren a controles periódicos de actualización y conexiones de servicio: son herramientas de gestión de la instalación, no se necesitan en el uso diario y deben modificarse solo por indicación del soporte o del instalador. Los interruptores y los menús presentes deciden si ejecutar los controles y con qué frecuencia; los botones de prueba ejecutan una comprobación inmediata sin cambiar la configuración guardada.

## Modo desarrollador: solo para soporte y diagnóstico

El modo desarrollador desbloquea secciones técnicas adicionales: registros detallados, diagnóstico por servicio, contadores y umbrales avanzados. Sirve al instalador o al soporte para entender un problema; **no** sirve para usar la casa y no debe dejarse activo sin motivo.

| Control | Efecto |
| --- | --- |
| Interruptor **Modo desarrollador** | Muestra u oculta las secciones técnicas adicionales. |
| Interruptor **Registro detallado** | Registra información más detallada para el diagnóstico. |
| **Aplicar** | Aplica las dos opciones. |
| Menú **Periodo**: 1 / 7 / 30 días | Intervalo de tiempo de los registros mostrados. |
| Menú **Filtro de servicio** | Muestra solo los registros de un servicio (por ejemplo Shelly, Dahua, tiempo) o todos. |
| Campo **Buscar** (máximo 100 caracteres) | Busca una palabra en los registros. |
| **Actualizar** | Vuelve a leer los registros. |
| **Copiar**, **Descargar**, **Compartir** | Copian, descargan o comparten los registros para enviarlos al soporte. |
| **Cargar más** | Muestra registros más antiguos. |
| Botones de diagnóstico por servicio | Comprobaciones de solo lectura para cada fabricante conectado. |

Antes de enviar registros al soporte, recuerda que pueden contener horarios y hábitos de casa: envíalos solo a quien te está asistiendo y solo si te los piden. No incluyas nunca PIN ni datos de acceso en las notificaciones.

## Asistencia

En **Ajustes → Asistencia** encontrarás dos caminos:

| Control | Efecto |
| --- | --- |
| **Chat de asistencia** | Abre el asistente de IA para las preguntas más comunes. En el panel compartido puede aparecer un formulario de pregunta (máximo 500 caracteres) con botón **Enviar** y respuestas con fuentes. |
| **Asunto** (máximo 120 caracteres, obligatorio) | Título breve del problema notificado. |
| **Mensaje** (máximo 6000 caracteres, obligatorio) | Descripción del problema: qué has hecho, qué esperabas, qué ha sucedido, desde cuándo. |
| **Adjuntos** | Imágenes o vídeos en apoyo de la notificación; los límites de número y tamaño se muestran en pantalla. |
| **Enviar** | Envía la notificación. Solo está activo si el servicio de correo electrónico está configurado. |

Una buena notificación indica: dispositivo o tarjeta implicados, hora del problema, mensaje de error exacto y si el problema se repite. No escribas PIN, datos de acceso a los fabricantes ni otros secretos: la asistencia nunca te los pedirá.

No existe un soporte que pueda entrar en tu casa, ver las cámaras o leer tus datos sin una concesión explícita tuya: si se necesita una intervención técnica, autoriza a un instalador para esa casa y revoca el acceso al terminar el trabajo.

## Documentación

| Control | Efecto |
| --- | --- |
| **Buscar en la documentación** | Busca una palabra o un tema en las guías. |
| Secciones desplegables | Abren los temas con los enlaces a las páginas de ayuda. |
| **Preguntar al asistente** | Pasa la pregunta al asistente de IA. |

Las guías de conexión de los fabricantes individuales también se encuentran dentro de sus secciones en **Ajustes → Servicios**, con pasos numerados.
