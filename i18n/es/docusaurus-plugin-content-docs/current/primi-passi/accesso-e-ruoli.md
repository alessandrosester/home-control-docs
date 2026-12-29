---
title: "Acceso y roles"
description: "Acceso a la vivienda con Gmail y PIN"
sidebar_position: 2
---

# Acceso y roles

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Accede con la cuenta de Google correspondiente a la dirección de Gmail autorizada e introduce el PIN de la vivienda. Pídeselo al propietario en privado. Si tienes acceso a varias viviendas, elige la correcta antes de introducir el PIN.

En la aplicación Android, el acceso Google se realiza en el navegador externo del teléfono o la tablet, y después se vuelve a la aplicación para la verificación. Al iniciar, la aplicación cubre la pantalla hasta que el PIN se confirma: ningún contenido es visible antes del desbloqueo. Si falta la red, aparece una pantalla «Red no disponible» con el botón **Reintentar** y los controles permanecen bloqueados, para evitar comandos en vacío.

## Acceso denegado o bloqueado

Si tu cuenta no está autorizada, pulsa **Reintentar** y usa el Gmail autorizado. Pide al propietario que compruebe la dirección. Tras cinco accesos de Google denegados, la cuenta queda bloqueada hasta que el administrador la desbloquee. Los errores del PIN se gestionan por separado.

En **Admin → Lista negra**, el administrador ve la dirección, los intentos, la fecha y el origen del último intento y el inicio del bloqueo. **Actualizar** vuelve a cargar la lista. Pulsa **Desbloquear** y confirma para reiniciar el contador. El propietario aún debe autorizar la dirección.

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

Reglas prácticas:

- No compartas el PIN fuera de las personas autorizadas: quien conozca la cuenta y el PIN podría operar como esa persona.
- Protege la cuenta Google con una contraseña robusta y la verificación en dos pasos.
- En un dispositivo compartido, cierra la sesión al terminar de usarlo. Si un teléfono se pierde o se cede, revoca sus accesos y las autorizaciones especiales.
- Si sospechas que el PIN se ha difundido, cámbialo y vuelve a revisar miembros e instaladores.
- Para operaciones sensibles —conceder el acceso a un instalador, eliminar miembros— pueden solicitarse el PIN y una nueva verificación Google reciente.

## Los roles

| Rol | Puede | No puede |
|---|---|---|
| Propietario de la casa | Configuración y gestión de usuarios | Ver otras casas; administrar toda la instalación si no es también su administrador; leer PIN o datos de acceso ajenos |
| Subusuario | Plugins autorizados y preferencias personales | Configuración y gestión de usuarios |
| Instalador de la casa | Vista técnica reducida y enmascarada de una sola casa, diagnóstico en el perímetro asignado, pocos parámetros técnicos permitidos | Administrar la plataforma, gestionar usuarios, transferir la propiedad, leer datos de acceso en claro, controlar dispositivos si no se le ha concedido |
| Administrador de la instalación | Gestionar la plataforma, el registro, los documentos locales y las actualizaciones | Entrar en las casas, ver cámaras o controlar dispositivos sin un rol en esa casa |

No existe un rol de soporte con acceso a las casas: para una intervención técnica hace falta en cualquier caso la concesión de instalador del propietario, limitada a esa casa.

## Acceso a la vivienda

El propietario abre **Ajustes → Subusuarios**, introduce la dirección de Gmail de la persona y pulsa **Añadir**. La fila aparece de inmediato. Home Control no envía correos ni códigos.

El panel muestra los plugins autorizados con dispositivos o funciones disponibles. Si está vacío, verifica tu cuenta y pide al propietario que revise los plugins. Puedes cambiar el idioma, el tema y las notificaciones personales. El propietario gestiona la configuración de la vivienda.

## Límites que hay que conocer

- La transferencia de propiedad de una casa está preparada pero **todavía no está disponible**: identidad, PIN y preferencias personales no se transfieren de todos modos con la casa.
- El enlace por sí solo no da acceso. Necesitas una cuenta autorizada y el PIN de la casa.
