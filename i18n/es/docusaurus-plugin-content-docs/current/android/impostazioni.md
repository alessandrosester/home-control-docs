---
title: "Ajustes de la aplicación"
description: "Estructura en tres pestañas de los ajustes de Android y pestaña Generales completa — ID del proyecto, IA local, biometría, pantalla, almacenamiento y diagnóstico."
sidebar_position: 4
---

# Ajustes de la aplicación

Se abren con la **pulsación prolongada del botón Volumen +** desde el panel (con el eventual desbloqueo previo, si el salvapantallas protegido está activo).

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

El panel muestra los plugins autorizados con dispositivos o funciones disponibles. Si está vacío, verifica tu cuenta y pide al propietario que revise los plugins. Puedes cambiar el idioma, el tema y las notificaciones personales. El propietario gestiona la configuración de la vivienda.

En los ajustes de la aplicación puedes activar el desbloqueo biométrico para esta cuenta, vivienda y dispositivo. Android acepta la biometría registrada en el dispositivo. Si otras personas han registrado huellas en un teléfono compartido, usa el PIN. Los cambios de PIN o de huellas pueden requerir una nueva activación.

## Propietario

La barra superior es fija: muestra el nombre de la aplicación con la versión instalada y dos botones.

| Botón | Efecto |
|---|---|
| **«Cerrar»** | Sale **sin guardar** los cambios pendientes. |
| **«Guardar»** | Valida y aplica todo; en la parte superior aparece el resultado (✓ todo bien, ⚠ algo que corregir). |

Cada sección tiene un **icono de información** que abre la explicación en lenguaje sencillo. El acceso a los ajustes técnicos puede estar limitado por el rol de tu cuenta: para modificar hardware ya asociado se necesitan el acceso de Google activo y el PIN desbloqueado.

## Las tres pestañas

| Pestaña | Cuándo aparece | Contenido |
|---|---|---|
| **Generales** | Siempre | ID del proyecto, IA local, almacenamiento, diagnóstico, seguridad/biometría, pantalla, Android Auto (si está activo). |
| **Shelly** | Solo en tableta (no en teléfono) y con el plugin de enchufes activo | Optimización de la carga de la batería, aviso de batería baja, historial. Véase [Tableta y batería](./tablet-e-batteria.md). |
| **Dahua** (o **Bridge AI** si el plugin de cámaras no está activo) | Solo si el dispositivo está habilitado para la IA local | Cámaras, notificaciones de movimiento, puente de cámaras. Véase [Cámaras y movimiento](./telecamere-e-movimento.md). |

Si falta una pestaña, la función correspondiente no está activa para tu casa/dispositivo.

## Pestaña Generales

### ID del proyecto

| Control | Efecto |
|---|---|
| **ID del proyecto** | Número identificativo de la casa, seleccionable y copiable. Visible solo tras el acceso de Google y el desbloqueo con PIN (en caso contrario aparece «Accede y desbloquea el panel para ver el ID»). Útil para comunicarlo al soporte. |
| Botón **«Conectar con ID»** | Aparece solo en instalaciones existentes aún no verificadas: verifica la identidad de la casa actual comparando la huella (véase [Primer inicio](./primo-avvio.md)), sin restablecer el hardware ni los datos locales. |

### IA local (entrada)

Visible solo en los dispositivos adecuados.

| Control | Efecto |
|---|---|
| Botón **«Dispositivo habilitado para IA local»** (con el nombre del dispositivo) | Abre la elección de opción única: **«Ningún dispositivo»** o **este dispositivo**. Habilitar este dispositivo lo convierte en la tableta de IA de la casa y hace aparecer la pestaña de cámaras/puente y el botón de los modelos; deshabilitarlo los oculta. |
| Botón **«Modelos compatibles y Automatizaciones»** | Abre la gestión de los modelos de IA locales (véase [Asistente local](./assistente-locale.md)). |

### Seguridad — desbloqueo biométrico

El estado está escrito claramente: activa, desactivada o biometría fuerte no disponible en este dispositivo (en tal caso se usa el PIN).

| Botón | Efecto |
|---|---|
| **«Activar desbloqueo biométrico»** | Pide el PIN de 6 dígitos («Confirmar PIN de Home Control», campo enmascarado, botones **Cancelar**/**Continuar**), y después la verificación biométrica de Android. La activación es inmediata, independiente de «Guardar». |
| **«Desactivar desbloqueo biométrico»** | Pide confirmación, recordando que el PIN tradicional sigue disponible. |

La biometría es opcional, vale solo en este dispositivo (huella u otra biometría fuerte) y no sustituye al PIN: el PIN sigue siendo verificado por la casa y siempre está disponible como alternativa con «Usar PIN». Si el PIN de la casa cambia, la biometría se desactiva y hay que reactivarla aquí.

### Pantalla y brillo

| Control | Valores (predeterminado) | Efecto |
|---|---|---|
| **Normal (%)** | 1–100 (80) | Brillo durante el uso. |
| **Reposo (%)** | 0–100 (20) | Brillo en reposo, igual de día y de noche. |
| **Opacidad diurna (%)** | 0–100 (100) | Intensidad de textos, iconos, tiempo y batería del salvapantallas de día, sin cambiar el brillo de la pantalla. |
| **Opacidad nocturna (%)** | 0–100 (70) | Como arriba, de noche. |
| **Inactividad antes del reposo (segundos)** | 5–3600 (60) | Tras cuántos segundos sin toques se inicia el reposo o el salvapantallas. |
| ☑ **Apagar la pantalla con Android en lugar de oscurecerla** | Desactivado por defecto | Delega el apagado a Android. Excluye el salvapantallas con reloj. |
| ☑ **Salvapantallas con reloj y tiempo (tocar para desbloquear)** | Desactivado por defecto | Activa el salvapantallas descrito en [Uso cotidiano](./uso-quotidiano.md). Excluye el apagado nativo: activar uno desactiva el otro. |
| ☑ **Solicitar autenticación para salir del salvapantallas (PIN o biometría)** | Activado por defecto | El toque bloquea la sesión y solicita el desbloqueo. Si la biometría no está disponible, el texto indica «siempre PIN». |

El salvapantallas funciona con la aplicación abierta; Android puede suspenderla igualmente.

### Gestión del almacenamiento

Muestra cuánto espacio ocupa la aplicación y permite una limpieza prudente solo de los archivos temporales antiguos.

| Elemento | Significado / efecto |
|---|---|
| Tabla **Espacio del dispositivo** | Espacio total de Android, tamaño de la aplicación, datos del usuario, caché y espacio libre. |
| **Detalle de archivos detectados** | Estimación por categoría: modelos de IA descargados, caché protegida de los motores de IA, comentarios y referencias de IA protegidos, panel, archivos de sesión de cámaras remotas, configuraciones, otra caché/otros datos. Las descargas guardadas fuera de la aplicación no están incluidas. |
| Estado de la limpieza automática | Indica la limpieza diaria y la última ejecución, con archivos eliminados y espacio liberado. Android puede aplazar la limpieza automática. |
| Botón **«Actualizar espacio»** | Vuelve a leer los valores mostrados. |
| Botón **«Limpiar temporales de más de 7 días»** | Eliminación inmediata solo de los temporales sin usar desde hace más de 7 días. Modelos, caché de IA, comentarios, referencias, configuraciones, historiales y archivos desconocidos están **protegidos** y no se tocan. |

### Diagnóstico de la aplicación (mención)

La sección de diagnóstico está pensada para el soporte: registro de la aplicación, conservación limitada en el tiempo, envío del registro por correo electrónico al destinatario configurado en la Web y eliminación del historial. Los controles detallados aparecen en modo desarrollador; el botón **«Centro de desarrollador»** sigue siendo accesible incluso con el modo desactivado, si tu rol lo admite. Activa estas funciones solo a petición del soporte: véase [Permisos y diagnóstico](./permessi-e-diagnostica.md).

### Android Auto

Si está activo para tu casa/dispositivo, al final de la pestaña Generales encontrarás la sección de autorización para el coche: elección de las puertas/portones/puertas basculantes, duración y revocación. Está descrita en [Android Auto](./android-auto.md).
