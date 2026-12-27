---
title: "Actualizaciones y migración"
description: "Actualizaciones verificadas, copias de seguridad, migración, transferencia y cierre, con las precauciones necesarias."
sidebar_position: 3
---

# Actualizaciones y migración

Actualizar, mover o cerrar una instalación son operaciones del administrador local y del operador de alojamiento, no de los familiares ni del instalador de una casa. Algunos de estos procedimientos todavía están en verificación para la distribución a terceros: si tu instalación no los muestra o quien te la ha proporcionado no los ha autorizado, no improvises.

## Actualizaciones

La pestaña **Actualizaciones** del panel Admin distingue cuatro momentos: verificación, descarga o carga con preparación, puesta en cola e instalación efectiva por parte del proceso local cualificado del alojamiento. Un paquete preparado todavía no está instalado, y la actualización automática sin intervención no debe prometerse.

| Control | Efecto |
|---|---|
| Botón **Comprobar** | Fuerza una nueva verificación de disponibilidad |
| Botón **Descargar** | Descarga y prepara el paquete oficial disponible, sin instalarlo |
| Campo **Archivo del paquete** y botón **Cargar** | Envían un paquete elegido manualmente para su verificación y preparación |
| Botón **Instalar actualización verificada** | Tras la confirmación, pone en cola el paquete verificado; el sitio podría entrar en mantenimiento |
| Estado del proceso | Muestra la instalación en espera o en cola, instalada por el proceso local, o cancelada con restauración de la versión anterior |

Reglas prácticas:

- usa solo paquetes oficiales verificados: la integridad, la compatibilidad y el origen cuentan más que el tipo de archivo; desconfía de paquetes recibidos de terceros o modificados;
- antes de actualizar, prepara una copia de seguridad restaurable y avisa a los usuarios del posible mantenimiento;
- la configuración privada, los datos, las claves y los contenidos de la instalación deben preservarse;
- si la actualización falla, debe intervenir la restauración a la versión anterior verificada: comprueba el estado antes de reabrir el uso normal y no fuerces instalaciones repetidas en un sistema incierto;
- la app de Android sigue su canal separado: actualizar el sitio no actualiza teléfonos ni tabletas.

## Copias de seguridad: responsabilidad del operador

En el panel Admin **no hay un botón de copia ni de restauración**: los campos sobre el país y los días de conservación sirven solo para declarar la política en los documentos legales. La copia de seguridad es responsabilidad de quien gestiona la instalación, junto con el operador de alojamiento.

Una copia útil debe incluir, de forma protegida y coherente:

- los datos de la instalación;
- la configuración privada y la clave de protección original: sin ella, los perfiles, las credenciales y las referencias protegidas pueden volverse ilegibles incluso con los datos intactos;
- los contenidos persistentes que hay que conservar, como las imágenes de referencia y el mapa privado si está presente;
- las reglas del servidor y las tareas programadas;
- las configuraciones de notificación e integración necesarias para la restauración.

Conserva las copias cifradas, con acceso limitado y fuera de las páginas públicas. Prueba la restauración en una copia aislada antes de necesitarla: una copia nunca probada no es una garantía. Nunca incluyas copias, claves ni credenciales en notificaciones o archivos públicos.

## Migración a otra dirección o alojamiento

La migración es una operación del operador, no un botón para el usuario final. En resumen seguro:

1. Prepara una copia verificada y una copia aislada de prueba, con dirección y base de datos separadas.
2. En la nueva sede usa solo el paquete verificado obtenido a través de la distribución autorizada, manteniendo la configuración y los datos fuera de las páginas públicas.
3. Restaura los datos y los contenidos con la misma clave de protección original; no la regeneres.
4. Actualiza la dirección definitiva, las autorizaciones de acceso de Google, la conexión segura, las tareas programadas y las configuraciones de notificación.
5. Verifica el acceso de Google, el PIN, el proyecto, los dispositivos, las notificaciones, las cámaras y las revocaciones, sin enviar comandos reales no planificados.
6. En la app de Android, confirma explícitamente que la nueva sede es la misma instalación antes de guardar la nueva dirección: las sesiones y las autorizaciones no se transfieren sin una nueva verificación, y el hardware puede requerir una reasociación explícita.
7. Acuerda la ventana de parada, el paso final y el plan de retorno; mantén la sede antigua hasta que la nueva sea estable, evitando automatizaciones duplicadas.

Los identificadores de la instalación y del proyecto ayudan a reconocer la continuidad, pero por sí solos no conceden acceso ni prueban que una nueva sede sea de confianza. Si la verificación de continuidad falla, permanece en la configuración antigua y no envíes credenciales a la nueva sede.

## Transferencia de una casa: con precaución

La transferencia de propiedad de una casa y la de la administración general son dos operaciones separadas. Están predispuestas pero **todavía no disponibles de forma general**: esta wiki no las promete ni indica fechas. Hasta que se habiliten y se anuncien, no existe un procedimiento que seguir de forma autónoma.

El comportamiento previsto, cuando se habilite, protege a ambas partes: invitación de un solo uso con vencimiento breve a un destinatario verificado, doble confirmación con verificación de Google y PIN mostrando la identidad y la casa, posibilidad de revocar antes de la aceptación, identificador y datos de la casa preservados, identidad, PIN, sesiones y preferencias personales del antiguo propietario no transferidos, invitaciones y autorizaciones anteriores revocadas, conexiones de hardware que hay que reasociar con las credenciales del nuevo propietario y credenciales históricas nunca entregadas en claro.

## Eliminaciones y cierre

| Acción | Efecto | Qué no hace |
|---|---|---|
| Deshabilitar a una persona | Bloquea su acceso manteniendo el registro para una posible reactivación controlada | No borra las pruebas históricas |
| Reactivar a una persona | Restaura solo el acceso actual previsto | No hace revivir concesiones revocadas o vencidas |
| Eliminar a una persona | Cierra la pertenencia y debe revocar sesiones, dispositivos y autorizaciones vinculadas | Un comando ya aceptado por el dispositivo antes de la revocación podría completarse igualmente |
| Apagar el registro | Impide nuevos proyectos | No borra los existentes |
| Revocar una dirección o configurar un vencimiento | Bloquea los accesos vinculados | No borra automáticamente el proyecto y las pruebas |
| Desactivar un proyecto | Lo vuelve inactivo tras confirmación | No es un borrado definitivo |

Cada operación sobre una persona requiere confirmación con PIN. Después de la eliminación, verifica que la persona ya no vea la casa y que los dispositivos de notificación y los accesos especiales hayan sido revocados.

:::caution Ningún borrado definitivo desde la interfaz
No está documentada una función de desinstalación, borrado de cuenta ni borrado definitivo de una casa desde el panel Admin, y no deben prometerse plazos de borrado. Eliminar la app del teléfono o la tableta no borra la casa ni revoca por sí sola las invitaciones.
:::

Antes de dar de baja una instalación, el operador debe al menos: avisar a propietarios y miembros y revocar invitaciones, instaladores y autorizaciones; exportar solo lo que haga falta para obligaciones legales o contables, protegiendo las pruebas de aceptación; decidir con los propietarios el destino de datos, imágenes, grabaciones, copias y credenciales de los fabricantes; desconectar o revocar ante los fabricantes las autorizaciones ya no necesarias; eliminar de forma segura la configuración privada, las claves, los datos, los contenidos y las copias según la política declarada y las reglas aplicables; verificar que la dirección, la app y los dispositivos ya no apunten a una instalación eliminada o sustituida.
