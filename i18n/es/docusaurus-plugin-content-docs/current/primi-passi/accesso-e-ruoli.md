---
title: "Acceso y roles"
description: "Acceso con cuenta Google y PIN de la casa, roles, invitaciones y límites prácticos."
sidebar_position: 2
---

# Acceso y roles

Entrar en una casa requiere dos elementos distintos: **quién eres** y **la llave de la casa**.

1. **Cuenta Google.** Establece la identidad de la persona. Una invitación reenviada o una dirección declarada no bastan.
2. **PIN de la casa.** Después del acceso Google, antes de ver los datos de la casa se solicita el PIN. Familiares e instaladores usan el PIN de la casa del propietario, no un PIN inventado por ellos. Excepción donde está activo: quien acepta una invitación con código de un solo uso confirma con su propia cuenta de Google y entra solo en el ámbito concedido, sin el PIN del propietario (Web y Android, donde estén activos); la ruta familiar/legacy con PIN se mantiene para los accesos existentes.

En la aplicación Android, el acceso Google se realiza en el navegador externo del teléfono o la tablet, y después se vuelve a la aplicación para la verificación. Al iniciar, la aplicación cubre la pantalla hasta que el PIN se confirma: ningún contenido es visible antes del desbloqueo. Si falta la red, aparece una pantalla «Red no disponible» con el botón **Reintentar** y los controles permanecen bloqueados, para evitar comandos en vacío. En las versiones de prueba internas, el invitado con código confirma con Google sin el PIN del propietario para el ámbito concedido; la ruta clásica sigue con PIN.

## Controles de acceso

| Control | Para qué sirve | Notas |
|---|---|---|
| Continuar con Google | Inicia la verificación de la identidad | Usar la cuenta Google personal autorizada |
| Abrir Google en el navegador | En la aplicación Android abre el navegador externo para autorizar el acceso | La solicitud caduca después de pocos minutos: si caduca, volver a intentarlo |
| He autorizado · Verificar acceso | Comprueba la autorización y activa la sesión | Aparece solo con una solicitud en curso |
| Campo PIN y teclado numérico | Desbloquea la casa después del acceso Google | La primera vez el PIN se crea con campo de confirmación; botón para mostrar u ocultar los dígitos introducidos |
| Usar PIN | Alternativa al desbloqueo biométrico en la aplicación | La biometría es opcional y solo en el dispositivo; el PIN siempre está disponible y se verifica |
| Reintentar | Nuevo intento cuando la red o la sesión no responden | Si la sesión Google ha caducado, primero se accede de nuevo |
| Casillas de privacidad y condiciones | Lectura y aceptación, cuando se solicitan | Obligatorias para continuar; el consentimiento de marketing es separado, opcional y revocable |
| Abrir casas compartidas | Elige una casa en la que se está invitado | Cambiar de casa requiere el PIN de la nueva casa, salvo el ámbito concedido por una invitación con código activa |

Reglas prácticas:

- No compartas el PIN fuera de las personas autorizadas: quien conozca la cuenta y el PIN podría operar como esa persona. Trata la invitación como una llave de casa limitada.
- Protege la cuenta Google con una contraseña robusta y la verificación en dos pasos.
- En un dispositivo compartido, cierra la sesión al terminar de usarlo. Si un teléfono se pierde o se cede, revoca sus accesos y las autorizaciones especiales.
- Si sospechas que el PIN se ha difundido, cámbialo y vuelve a revisar miembros e instaladores.
- Para operaciones sensibles —conceder el acceso a un instalador, eliminar miembros— pueden solicitarse el PIN y una nueva verificación Google reciente.

## Los roles

| Rol | Puede | No puede |
|---|---|---|
| Propietario de la casa | Controlar y configurar su propia casa, invitar a familiares e instaladores con permisos precisos, desactivar o eliminar accesos | Ver otras casas; administrar toda la instalación si no es también su administrador; leer PIN o datos de acceso ajenos |
| Familiar / invitado | Ver el mapa y los dispositivos concedidos, ejecutar solo los comandos concedidos, gestionar sus propias preferencias y notificaciones | Modificar ajustes técnicos, invitar a otros, ver dispositivos o imágenes no asignados, permanecer después de la caducidad o la eliminación |
| Instalador de la casa | Vista técnica reducida y enmascarada de una sola casa, diagnóstico en el perímetro asignado, pocos parámetros técnicos permitidos | Administrar la plataforma, gestionar usuarios, transferir la propiedad, leer datos de acceso en claro, controlar dispositivos si no se le ha concedido |
| Administrador de la instalación | Gestionar la plataforma, el registro, los documentos locales y las actualizaciones | Entrar en las casas, ver cámaras o controlar dispositivos sin un rol en esa casa |

No existe un rol de soporte con acceso a las casas: para una intervención técnica hace falta en cualquier caso la concesión de instalador del propietario, limitada a esa casa.

Los permisos de un invitado son **por dispositivo y por acción**: denegar (dispositivo oculto), solo lectura, o impulso donde sea aplicable. En caso de duda —rol, caducidad o autorización no seguros— la operación se rechaza.

## Invitaciones

La invitación es personal y limitada:

- está dirigida a la cuenta Google real de la persona;
- contiene un plan preciso de dispositivos y permisos;
- donde está activa, la invitación con código de un solo uso es válida 7 días: el invitado introduce primero el código, luego confirma con su propia cuenta de Google y entra solo en el ámbito concedido, sin el PIN del propietario; la ruta familiar/legacy con PIN se mantiene para los accesos existentes;
- el propietario puede reenviar el correo con un código sustitutivo (siempre 7 días de validez), distinguir los estados aceptado y caducado, y revocar una invitación eliminándola con sus concesiones: el mismo correo puede volver a ser invitado después. Las funciones multiusuario y de delegación siguen en verificación gradual y no están disponibles en todas partes;
- modificar los permisos crea una nueva revisión: las antiguas concesiones, en particular las de instalador, no se reactivan por sí solas;
- la desactivación, la eliminación o la caducidad cierran los accesos posteriores. Un comando ya aceptado por el dispositivo antes de la revocación podría, sin embargo, completarse.

Buenas prácticas para el propietario: concede lo mínimo necesario, primero la lectura y después los posibles comandos; para cancelas y accesos sensibles concede el control solo a quien realmente lo necesita; revisa periódicamente miembros e instaladores; al terminar la intervención, desactiva el acceso del instalador y verifica que no queden concesiones operativas.

## Límites que hay que conocer

- El registro público de nuevas casas está cerrado: se entra en una casa existente por invitación o configuración del propietario. El registro abierto **todavía no está disponible** como función general.
- La transferencia de propiedad de una casa está preparada pero **todavía no está disponible**: identidad, PIN y preferencias personales no se transfieren de todos modos con la casa.
- Conocer el enlace o el identificador de una casa no concede acceso: hacen falta una cuenta Google autorizada y la pertenencia a la casa, con PIN o, donde esté activo, con el ámbito concedido por una invitación con código confirmada vía Google.
