---
title: "Aplicación Android — visión general"
description: "Para qué sirve la aplicación Android de Home Control, diferencia entre teléfono y tableta, filosofía del producto, requisitos e idiomas."
sidebar_position: 1
---

# Aplicación Android — visión general

La aplicación Android es la **puerta de entrada móvil y de pared** de tu casa Home Control. Muestra el panel de tu instalación, lo protege con acceso de Google y PIN de la casa, y añade las funciones que solo un dispositivo Android en casa puede ofrecer: notificaciones con foto, cámaras locales, control de la carga de la tableta, asistente de voz e inteligencia artificial local en la tableta y —si está activo para tu casa/dispositivo— Android Auto.

:::info
Algunas funciones descritas en esta sección aparecen solo si están activas para tu casa/dispositivo: dependen de los plugins habilitados en la parte Web, del rol de tu cuenta y del tipo de dispositivo (teléfono o tableta). Si una opción no está presente, normalmente significa que esa función no está activa para ti.
:::

## Un dispositivo, un rol

| Dispositivo | Rol típico | Qué hace de más |
|---|---|---|
| **Teléfono** | Controlar a distancia y recibir avisos | Notificaciones de movimiento con foto, avisos de automatizaciones y batería, autorización de Android Auto si está activa |
| **Tableta en casa** | Panel de pared y «cerebro» local | Salvapantallas con reloj y tiempo, puente para las cámaras hacia la Web, análisis local de las imágenes, control de la carga de la batería mediante enchufe inteligente |

Los ajustes técnicos aparecen solo donde tienen sentido: por ejemplo, la pestaña para la batería de la tableta no está en el teléfono, y las secciones de cámaras aparecen solo en el dispositivo habilitado para la IA local.

## La filosofía del producto

- **Seguridad por capas.** La conexión a la casa se verifica con una huella que hay que comparar con la facilitada por el administrador; el acceso de Google se realiza en el navegador externo; el PIN de la casa lo verifica la propia casa; la biometría es opcional y vale solo en ese dispositivo. Las autorizaciones especiales (Android Auto, puente de cámaras, enchufe para la batería) son limitadas y revocables.
- **Privacidad en casa.** Las credenciales de las cámaras permanecen protegidas en el dispositivo; las imágenes salen de casa solo cuando un navegador autorizado las solicita o como vista previa de una notificación. La IA local procesa las imágenes en la tableta. La copia de seguridad automática de Android de los datos de la aplicación está desactivada.
- **Sin sorpresas.** Cada sección de los ajustes tiene un icono de información que explica en lenguaje sencillo qué hace. Las operaciones delicadas piden confirmación y explican las consecuencias antes de ejecutarlas.
- **Estado honesto.** Si falta la red o la casa no responde, la aplicación lo dice claramente y bloquea los comandos, en lugar de fingir que todo funciona.
- **Hardware bajo control.** Si cambias de casa/servidor, las autorizaciones de hardware no se transfieren en silencio: hay que confirmarlas de nuevo explícitamente.

Home Control no es una alarma certificada ni un sistema de emergencia: es una ayuda para ver y controlar la casa, que siempre debe acompañarse del acceso manual y de medidas físicas independientes.

## Qué se necesita

| Requisito | Por qué |
|---|---|
| ID de instalación y dirección segura (HTTPS) de la casa | Facilitados por el administrador/instalador, sirven para la primera conexión |
| Cuenta de Google autorizada para esa casa | Es la identidad con la que entras en el panel |
| PIN de la casa de 6 dígitos | Segundo nivel de protección, configurado en el lado Web |
| Conexión de red (Wi-Fi de casa o datos móviles) | Para llegar al panel y recibir notificaciones |
| Tableta en casa (opcional) | Para panel de pared, puente de cámaras, IA local y carga controlada |

## Idiomas

La interfaz está disponible en **italiano, inglés, francés, español y alemán**. El idioma sigue la preferencia de tu cuenta/panel cuando está disponible, en caso contrario el del sistema; si el idioma del sistema no está entre los admitidos, la aplicación usa el italiano. También las notificaciones y —si está activo— Android Auto siguen el idioma elegido. Algunas ventanas menores podrían no estar todavía traducidas a todos los idiomas.

## Por dónde empezar

1. [Primer inicio y conexión a la casa](./primo-avvio.md)
2. [Uso cotidiano](./uso-quotidiano.md)
3. [Ajustes](./impostazioni.md)
