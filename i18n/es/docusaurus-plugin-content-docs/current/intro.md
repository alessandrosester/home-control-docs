---
title: "Home Control"
description: "Qué es Home Control, su filosofía y cómo leer esta guía."
sidebar_position: 1
---

# Home Control

Home Control reúne en una única pantalla los dispositivos conectados de una casa: cancelas y puertas basculantes, cámaras, termostato, luces, purificadores de aire y otros aparatos compatibles. Se usa desde el navegador en el ordenador y el smartphone, o desde la aplicación Android en el teléfono y la tablet. Una tablet que se deja en casa puede convertirse en el panel de pared, con reloj y tiempo meteorológico cuando está en reposo.

Esta guía está escrita para quien usa la casa cada día y para el instalador que la configura. Explica qué se ve, qué hace cada botón y qué cabe esperar cuando algo no está accesible. No es necesario conocer el funcionamiento interno del programa.

## Filosofía HMS e integraciones {#hms-philosophy}

HMS significa **Home Management System**: un sistema modular para la gestión inteligente y centralizada de la vivienda, diseñado para integrar en un único entorno dispositivos, instalaciones, servicios y automatizaciones de fabricantes diferentes. El objetivo de Home Control es ofrecer una alternativa más accesible e inmediata a las plataformas domóticas tradicionales, manteniendo flexibilidad, autonomía y posibilidad de ampliación.

La filosofía se basa en seis principios fundamentales:

1. **Local First** — priorizar el procesamiento y la gestión locales, manteniendo el control de los datos y de la instalación en manos del propietario.
2. **Cloud Connected** — utilizar servicios en la nube externos cuando sean necesarios, por ejemplo para notificaciones push, autenticación o integraciones que requieren las infraestructuras de los fabricantes.
3. **Privacy by Design** — limitar el intercambio de datos, proteger las credenciales y separar la información personal de los servicios externos.
4. **Plugin Based** — utilizar integraciones modulares para conectar dispositivos y servicios de empresas diferentes, sin vincular todo el sistema a un único fabricante.
5. **AI Local First** — priorizar la inteligencia artificial ejecutada localmente, recurriendo eventualmente a modelos en la nube como apoyo o alternativa.
6. **User Ownership** — dejar en manos del propietario el control de su instalación, de los usuarios, de los permisos y de los dispositivos conectados.

### Arquitectura en resumen

Home Control está compuesto por dos aplicaciones complementarias:

- **Home Control Web** es el centro de gestión de la instalación, las integraciones, las automatizaciones, los usuarios y las configuraciones.
- **Home Control Android** permite utilizar las funciones del sistema desde el smartphone y la tableta, recibir notificaciones e interactuar con la vivienda.

La tableta Android puede además asumir el papel de **hub local**, cuando la configuración instalada lo admite, alojando servicios de conexión, procesamiento de IA y funciones de apoyo.

## La filosofía: la casa como perímetro

La idea de fondo, resumida en las siglas HMS, es sencilla: **una casa, un perímetro**. Dispositivos, mapa, imágenes, automatizaciones y notificaciones pertenecen a esa única casa. Estar autorizado en una casa no da acceso a otra, y cada acceso adicional nace de una concesión precisa, limitada y revocable.

De esta idea se derivan algunas elecciones que encontrarás en toda la guía:

- **Acceso mínimo.** A un familiar o a un instalador se le concede solo lo que necesita: algunos dispositivos, en solo lectura o con control, durante el tiempo necesario.
- **Estado honesto, nunca inventado.** Si un dispositivo no responde o un dato es antiguo, la interfaz lo declara —«no disponible», «no actualizado», «no verificable»— y desactiva los controles en lugar de mostrar un estado presunto. «Comando aceptado» no significa «cancela cerrada»: sin un sensor físico no hay confirmación de la posición.
- **Local primero, nube declarada.** Las cámaras permanecen en la red de casa y no se exponen a Internet. Los servicios de los fabricantes de los dispositivos y los posibles motores de inteligencia artificial externos se usan solo si el propietario los conecta, y la guía lo dice claramente donde ocurre.
- **Seguridad física antes que la automatización.** Home Control no es una alarma certificada ni un sistema de emergencia. Siempre hacen falta un acceso manual, medidas físicas independientes y copias de seguridad. Las notificaciones ayudan, pero no están garantizadas en tiempo real.

## Tres planos que no hay que confundir

Home Control distingue tres planos separados. Ningún rol implica los demás.

| Plano | Qué abarca | Ejemplo |
|---|---|---|
| Instalación | La plataforma en su conjunto: registro, proyectos presentes, documentos, actualizaciones | Quien gestiona la instalación decide si abrir el registro |
| Casa | Dispositivos, mapa, miembros e instalador de esa única casa | El propietario invita a un familiar a ver solo algunos dispositivos |
| Cuenta personal | Identidad Google, idioma, tema, preferencias y PIN | Cambiar el idioma no concede nuevos permisos |

Quien administra la instalación no ve por ello las casas, las cámaras ni los controles. El instalador de una casa no administra la plataforma. Un invitado no se convierte en propietario. Una misma persona puede tener roles distintos en casas distintas: cada vez elige explícitamente sobre qué casa operar. Los detalles están en [Acceso y roles](primi-passi/accesso-e-ruoli.md).

## Áreas, no habitaciones

La pantalla principal está organizada por **áreas** personalizables —Cancela, Puertas basculantes, Termostato, Cámaras, Antirrobo, Luces, Otros dispositivos, Reloj y tiempo— y no por habitaciones. No hay escenas ni macros generales: las automatizaciones previstas son los controles visuales programados de cancelas y puertas basculantes, descritos en [Automatizaciones](guida-utente/automazioni.md). Cada área aparece solo si contiene dispositivos conectados y activos para esa casa.

## Quién hace qué

- **Propietario de la casa:** controla los dispositivos, configura conexiones y áreas, decide invitaciones y permisos.
- **Familiar o invitado:** usa solo los dispositivos y las acciones concedidos, con sus propias preferencias personales.
- **Instalador:** accede a una vista técnica reducida de una sola casa, durante el tiempo de la intervención.
- **Administrador de la instalación:** gestiona la plataforma, sin acceso implícito a las casas.

## Estado del proyecto, dicho con claridad

Home Control es un proyecto personal y demostrativo, en evolución. Algunas funciones descritas en esta guía dependen de los dispositivos conectados, del rol de la cuenta y de lo que está activo para la casa concreta: si una sección no aparece, normalmente significa que la conexión correspondiente no está activa o que tu rol no la prevé.

Otras funciones están preparadas pero **todavía no están disponibles** para todos —por ejemplo, el registro público de nuevas casas, la transferencia de propiedad de una casa, el uso desde el coche y la conexión con asistentes domésticos externos—. Donde hace falta, la guía las indica como todavía no disponibles en lugar de prometerlas.

## Idiomas y dispositivos

La interfaz está preparada en italiano, inglés, francés, español y alemán; el idioma personal sigue a la cuenta. La misma casa se puede seguir desde el navegador de escritorio, el smartphone, la tablet y la aplicación Android, con las diferencias prácticas explicadas en [Panorama general](primi-passi/panoramica.md).

## Cómo leer esta guía

- **Primeros pasos** explica el ecosistema, el acceso y la primera configuración de una casa vacía.
- **Guía del usuario** describe el uso cotidiano: pantalla principal, cancelas, cámaras, clima y luces, mapa, notificaciones, asistente y automatizaciones.
- Las tablas «Control | Para qué sirve | Notas» enumeran botones, casillas, menús y campos tal como aparecen en pantalla. Las etiquetas pueden variar ligeramente según el idioma y la configuración.
- Las advertencias de seguridad física deben leerse antes de controlar cancelas y puertas basculantes: un impulso mueve un acceso real, con personas y vehículos alrededor.

Para empezar: [Panorama general](primi-passi/panoramica.md), después [Acceso y roles](primi-passi/accesso-e-ruoli.md) y [Primera configuración](primi-passi/prima-configurazione.md).
