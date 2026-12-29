---
title: "Cancelas y accesos"
description: "Botones por impulso para cancelas y puertas basculantes, tiempos, vista previa de cámara y seguridad física."
sidebar_position: 2
---

# Cancelas y accesos

Las áreas **Cancelas** y **Puertas basculantes** contienen un botón por cada acceso accionado por impulso. Pulsar el botón equivale a pulsar el mando a distancia o el pulsador de pared: parte **un único impulso**, y el dispositivo se apaga solo gracias a su apagado automático, verificado antes del envío.

:::danger La seguridad física ante todo
Un impulso mueve un acceso real. Antes de accionar a distancia, asegúrate de que nadie —personas, animales, vehículos— esté en el radio de movimiento y de que el acceso esté libre. Mantén siempre una forma manual de entrar y salir, independiente de Home Control, de Internet y de los servicios de los fabricantes. Home Control no es un sistema de seguridad certificado y no sustituye fotocélulas, bordes sensibles, cerraduras ni las protecciones de la instalación.
:::

## Controles

| Control | Para qué sirve | Notas |
|---|---|---|
| Botón redondo con nombre e icono | Envía un impulso a esa cancela o puerta basculante | Se desactiva durante el envío y si el estado no es fiable; un segundo impulso no se pone en cola |
| ✕ Cerrar en la vista previa | Cierra la cámara ampliada después del impulso | La vista previa tiene una cuenta atrás y se cierra sola |
| Garaje pequeño (sensor, si está presente) | Muestra contacto Abierto/Cerrado/Desconocido, luminosidad, batería e inclinación | Solo lectura, máximo un sensor en el área Cancelas; señala si la lectura es antigua |

Si al dispositivo está asociada una cámara, después de un impulso confirmado esa cámara se amplía en el recuadro Cámaras durante el tiempo elegido por el propietario —de 5 a 60 segundos—, así puedes ver cómo se mueve el acceso. Es una ayuda visual, no una prueba de cierre.

## Tiempos del impulso

- La duración del impulso es la del apagado automático configurado en el propio dispositivo: la guía para el instalador indica una duración segura **entre 1,40 y 1,70 segundos**, que debe verificarse directamente en el dispositivo antes del uso. Home Control lee esa duración y no la duplica.
- Si el apagado automático no resulta activo y seguro, el comando se bloquea: es una protección, no una avería. Llama al instalador.
- Después del impulso, espera el movimiento completo antes de valorar: las cancelas y las puertas basculantes tardan su tiempo, y pulsar de nuevo puede invertir o detener el recorrido según la lógica de la automatización existente.

## Qué significa «comando aceptado»

La respuesta confirma que el comando ha sido aceptado por el dispositivo, **no la posición** de la cancela o de la puerta basculante. Sin un sensor físico de contacto, Home Control no puede saber si el acceso está abierto, cerrado o detenido a mitad. El sensor «garaje pequeño», cuando está presente y actualizado, añade una indicación de contacto, pero sigue siendo una lectura que hay que interpretar: si es antigua, la tarjeta lo declara.

Para un control programado a horarios preestablecidos existe la verificación visual mediante cámaras, descrita en [Automatizaciones](automazioni.md): fotografía y valora, pero **no envía comandos** y no equivale a un sensor.

## Permisos y uso por parte de otros

- Activa solo los plugins necesarios. Por ejemplo, con las puertas de acceso activadas y las de garaje desactivadas, la persona puede accionar las primeras sin abrir el garaje. Un plugin desactivado para la vivienda sigue sin estar disponible. Revisa los permisos tras la migración y al añadir dispositivos a un plugin.
- El instalador acciona los accesos solo si se le ha concedido expresamente.
- Para los subusuarios, Android Auto sigue automáticamente los permisos de los plugins. No hace falta otro interruptor. Si el propietario revoca un plugin, sus comandos dejan de estar disponibles.

## Si el comando no parte

- **Botón desactivado o estado no disponible:** el servicio del fabricante o el dispositivo no responden, o falta Internet. La cancela sigue funcionando con el mando a distancia y los comandos locales; inténtalo más tarde sin pulsar repetidamente.
- **Impulso aceptado pero ningún movimiento:** verifica visualmente o con la cámara asociada, comprueba la alimentación y las protecciones de la automatización, y luego recurre al instalador. No envíes impulsos en ráfaga.
- **Sensor «Desconocido» o lectura antigua:** el sensor no se comunica desde hace un tiempo: la posición debe verificarse en persona o en la cámara.
