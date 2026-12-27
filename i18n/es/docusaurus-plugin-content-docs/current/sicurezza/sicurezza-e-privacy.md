---
title: "Seguridad y privacidad"
description: "Capas de acceso, PIN, permisos revocables, cámaras, inteligencia artificial y buenas prácticas en Home Control."
sidebar_position: 1
---

# Seguridad y privacidad

Home Control es una casa digital privada, no un panel centralizado en el que el autor ve las viviendas de los demás. Cada casa está separada: dispositivos, mapa, integraciones, imágenes y notificaciones pertenecen a una sola casa, y el acceso a una casa no da acceso a otras.

No es una alarma certificada, un servicio de emergencia, un sistema contra incendios ni un control crítico para la seguridad. El sistema antirrobo, donde está presente, es de solo lectura deducida de las notificaciones; las automatizaciones visuales controlan pero no accionan; las notificaciones no están garantizadas en tiempo real. Siempre hacen falta acceso manual, medidas físicas independientes y copias de seguridad.

## Capas de acceso

| Capa | Para qué sirve |
|---|---|
| Cuenta de Google verificada | Establece quién es la persona; una invitación reenviada o una dirección declarada no bastan |
| PIN de la casa | Después del acceso con Google, antes de ver los datos de la casa; para familiares e instaladores vale el PIN de la casa del propietario |
| Pertenencia y permisos | Invitaciones personales, para dispositivos y acciones precisos: denegado, solo lectura o impulso |
| Confirmaciones para acciones sensibles | Concesiones, eliminaciones y operaciones delicadas pueden requerir PIN y una nueva verificación reciente de Google |
| Sesión Admin separada | La administración de la instalación es distinta del área de la casa y no concede acceso a las casas |
| Conexión de la app verificada | La app de Android compara la huella de conexión proporcionada por el administrador antes de confiar en una sede |
| Biometría en el dispositivo | Desbloqueo opcional con huella o biometría fuerte, solo en ese dispositivo; el PIN sigue verificado y siempre disponible |

Cambiar de casa invalida la prueba de PIN anterior. Si una casa se revoca, se vuelve a la elección de las casas aún autorizadas. La identidad personal, el PIN, las sesiones y las preferencias no se transfieren con la casa y no los hereda un nuevo propietario.

## PIN y cuenta: las llaves de casa

- Usa un PIN que no sea trivial y no lo compartas fuera de las personas autorizadas, nunca en mensajes públicos.
- Protege la cuenta de Google con una contraseña robusta y verificación en dos pasos.
- Si sospechas que el PIN se ha difundido, cámbialo según el procedimiento de la casa y vuelve a revisar miembros e instaladores.
- Si cambias el PIN, el desbloqueo biométrico en el dispositivo se desactiva y hay que reactivarlo desde los ajustes.
- En dispositivos compartidos cierra el área de la casa y el panel Admin; si un teléfono se cede o se pierde, revoca sus autorizaciones.

## Permisos mínimos y revocables

Cada acceso adicional nace de una invitación o de una concesión precisa y puede desactivarse o eliminarse. En caso de duda sobre pertenencia, rol, caducidad o autorización, la operación se rechaza.

| Rol | Puede | No puede |
|---|---|---|
| Propietario de la casa | Controlar y configurar su propia casa, invitar y eliminar personas | Ver otras casas ni administrar toda la instalación, si no es también administrador |
| Familiar invitado | Usar solo los dispositivos y acciones concedidos | Modificar ajustes técnicos, invitar a otros, ver lo que no tiene asignado |
| Instalador de la casa | Vista técnica reducida y enmascarada de una sola casa, pocos parámetros permitidos, diagnóstico dentro del perímetro | Administrar la plataforma, gestionar usuarios, leer credenciales en claro, ver otras casas |
| Administrador de la instalación | Proyectos, registro, documentos locales, actualizaciones, usuarios en forma administrativa | Entrar en las casas, mirar cámaras ni controlar dispositivos sin un rol en esa casa |

Buenas prácticas para el propietario: invita solo la dirección de Google real de la persona; concede primero la lectura y luego los posibles controles; para puertas/portones y actuadores sensibles concede el control solo a quien realmente lo necesita; autoriza al instalador por el tiempo y la casa necesarios y elimina el acceso al terminar el trabajo; vuelve a revisar periódicamente miembros e instaladores. La revocación impide los accesos posteriores, pero un control ya aceptado por el dispositivo antes de la revocación podría no poder retirarse.

No existe un rol de soporte con acceso a las casas: existe un correo de soporte local configurable y, si hace falta, un instalador autorizado por el propietario para una casa específica.

## Cámaras e imágenes

Las cámaras trabajan en la red local: desde el ordenador con la extensión dedicada o a través de la tableta de casa como puente, sin exponer el grabador a Internet y sin abrir puertos en el router. Fuera de casa las imágenes solo salen mientras un navegador autorizado con cuenta de Google y PIN las solicita, como fotogramas actualizados y no como vídeo continuo. Las credenciales de las cámaras permanecen protegidas en el dispositivo o en la casa y no deben comunicarse a quien puede trabajar con la vista enmascarada.

- Encuadra solo tu propiedad e informa a familiares e invitados según las normas aplicables.
- Concede solo los canales necesarios y usa las zonas de exclusión para áreas públicas o de los vecinos.
- Valora los tiempos de conservación del historial, las fotos y las grabaciones; corrige los eventos en lugar de acumularlos.
- Las fotos de los residentes en la tableta, donde se usen, requieren el consentimiento de los interesados: una exportación contiene nombres y fotos y debe guardarse como un documento de identidad.
- No publiques imágenes ni grabaciones de casa.

## Inteligencia artificial: local o en la nube, declarado

El análisis local en la tableta permanece en casa cuando la regla lo permite: la tableta habilitada analiza los fotogramas para decidir los avisos y el reconocimiento de voz puede producirse en el dispositivo. Los servicios en la nube de los fabricantes y los motores de inteligencia artificial en la nube solo se usan si el propietario los ha conectado, con sus claves personales: en ese caso los datos necesarios para la función salen de casa hacia ese proveedor, según sus condiciones.

- Elige conscientemente entre motor local y en la nube para automatizaciones y movimientos, y revisa el posible motor de reserva.
- Descarga modelos solo del catálogo o de fuentes oficiales aceptando su licencia; las exportaciones de comentarios con fotos solo deben hacerse sabiendo qué contienen.
- Las correcciones Incluir/Excluir enseñan al sistema sin enviar notificaciones retroactivas.

## Notificaciones con foto

Las notificaciones de movimiento pueden incluir una vista previa fotográfica, visible también con la pantalla bloqueada según los ajustes del teléfono. Valora vistas previas y sonidos canal por canal — automatizaciones, movimiento, batería de la tableta — y concede el permiso de notificaciones solo a los dispositivos que deben recibir avisos. En el historial puedes comprobar por qué una notificación se envió o no se envió.

## Consentimientos y documentos

La lectura de la privacidad y la aceptación de las condiciones están separadas del consentimiento de marketing, que es opcional, no preseleccionado y revocable y no debe condicionar el uso esencial. Quien gestiona una instalación es responsable de identidad, alojamiento, copias de seguridad e informaciones reales; las plantillas no sustituyen una revisión profesional y los textos en borrador no deben presentarse como vigentes.

## Qué no compartir nunca

- PIN, contraseñas, códigos de un solo uso y credenciales de los fabricantes o del grabador;
- claves de protección, copias de seguridad y exportaciones completas de usuarios o pruebas de aceptación;
- imágenes, grabaciones e informes de diagnóstico en lugares públicos: incluso limpios de secretos, pueden contener horarios, nombres e historiales;
- el acceso a la casa con personas no autorizadas, aunque sea «solo por un momento»: crea una invitación limitada y revocable.
