---
title: "Tiempo y servicios transversales"
description: "Reloj y tiempo, notificaciones push y correo electrónico, mapa, batería de la tableta y acceso con cuenta de Google."
sidebar_position: 7
---

# Tiempo y servicios transversales

Además de los cinco plugins, Home Control incluye servicios que atraviesan toda la casa: reloj y tiempo, notificaciones, mapa, control de la batería de la tableta y acceso con cuenta de Google. Algunos funcionan sin ningún plugin; otros requieren la tableta de casa o la configuración del propietario.

## Reloj y tiempo

**Activo también sin plugins.** La pestaña **Reloj y tiempo** muestra hora, fecha, condición meteorológica, temperatura y localidad. Si está asociado un sensor Shelly de temperatura y humedad, los valores reales en casa sustituyen el dato exterior y también se muestra la batería del sensor; la condición meteorológica sigue siendo la de la fuente elegida.

Lo configura el **propietario** (localidad y fuente), con el instalador si está presente el sensor local.

| Control | Efecto |
| --- | --- |
| **Zona horaria** | Zona usada para la hora y los horarios de la casa. |
| **Formato de hora**: 24 horas / 12 horas | Cómo se muestra la hora. |
| **Localidad del tiempo** | Ciudad o localidad para el tiempo. Sin localidad, el tiempo permanece sin configurar. |
| **Fuente del tiempo** | Condiciones actuales o previsiones, según la etiqueta mostrada. |
| **Guardar** | Aplica las elecciones. |
| **Probar** | Comprueba la localidad y muestra la temperatura detectada. |
| **↻ Actualizar tiempo** en la pestaña | Vuelve a leer enseguida el tiempo. |

Tiempos: el reloj se actualiza cada segundo, el tiempo aproximadamente cada **30 minutos**, el sensor local aproximadamente cada **minuto**. El tiempo exterior es una estimación para la localidad, no una medida en casa. Si la fuente es inalcanzable permanecen la hora y la fecha y la temperatura puede resultar ausente o anterior.

## Notificaciones push y correo electrónico

**Activas** para los dispositivos autorizados. Avisan de movimientos de las cámaras por categoría, resultados de las automatizaciones, batería de la tableta, alarma antirrobo y actualizaciones, según las preferencias personales. Los correos electrónicos de resumen se refieren a las automatizaciones programadas y requieren el correo saliente configurado por el propietario.

Cada usuario autoriza su propio teléfono y elige sus propias categorías; el propietario configura las categorías generales, el correo y los dispositivos.

| Control | Efecto |
| --- | --- |
| Interruptor **Todas** con contador | Activa o desactiva a la vez las categorías disponibles. |
| Interruptores **Personas, Vehículos, Bicicletas, Animales, Automatizaciones, Batería, Actualizaciones** | Elección personal para cada categoría. |
| **Activar notificaciones** | Autoriza las notificaciones push en este dispositivo. |
| **Desactivar** | Deja de enviar push a este dispositivo; el historial permanece. |
| **Enviar prueba** y **Probar** por dispositivo | Comprueban que la notificación llegue. |
| **Revocar** por dispositivo | Ese dispositivo ya no recibe push. |
| **Intervalo global de notificaciones push** 0–120 segundos (predeterminado 10) | Después de la primera notificación de movimiento, las siguientes al mismo destinatario se agrupan o bloquean durante el intervalo, también desde cámaras distintas. **0** desactiva la agrupación. Los eventos permanecen en el historial; las pruebas, la alarma antirrobo y las automatizaciones están excluidas. |
| Correo de automatizaciones: por horario, casillas de notificación en la aplicación y correo electrónico, **Solo anomalías / Siempre** | Deciden cuándo parten resúmenes y avisos de los controles programados. |

Límites: la entrega no está garantizada en tiempo real; la red, el ahorro de energía y los permisos del teléfono pueden retrasarla o bloquearla. El sonido y la prioridad se personalizan en los ajustes del teléfono. No uses las notificaciones como única alarma de seguridad. Un nuevo canal central de envío está en preparación y no debe darse por disponible.

## Mapa 2D

**Activo**; la compartición con los usuarios delegados está en despliegue gradual. El mapa muestra los dispositivos como marcadores en un plano o esquema neutro; tocando un marcador se abren los mismos controles del panel. El mapa no añade controles nuevos.

Lo configura el **propietario** o el **instalador**; el usuario lo consulta dentro de sus permisos. Detalles y controles completos en [Áreas y mapa](../impostazioni/aree-e-mappa.md).

| Control | Efecto |
| --- | --- |
| Interruptor **Habilitar mapa** | Muestra u oculta el mapa y el botón de apertura. |
| **Cargar imagen** / **Restablecer esquema/cuadrícula** | Plano personal o esquema neutro. Sustituir el fondo pone a cero los marcadores, con confirmación. |
| Zoom **− / +**, **Centrar**, **Leyenda**, **✕** | Navegación del mapa en consulta. |

Privacidad: un plano real revela la disposición de la casa; cárgalo solo si hace falta. El fondo configurado se muestra a los usuarios autorizados junto con los marcadores concedidos: para no mostrarlo a los invitados, usa el esquema neutro.

## Batería de la tableta y enchufe de carga

**Activo** con tableta Android de casa y enchufe Shelly emparejado. Muestra porcentaje y estado de carga de la tableta, avisa por batería baja y conserva el historial de 24 horas de lecturas y controles del enchufe. La alimentación y la suspensión de la carga según umbrales las gestiona la aplicación en la tableta: desde el panel web el enchufe está en **solo lectura**.

| Control | Efecto |
| --- | --- |
| Indicador de batería en la parte superior | Porcentaje de la tableta, cuando se expone, actualizado aproximadamente cada **10 segundos**. |
| Tarjeta del enchufe: estado **Cargando / En pausa**, última lectura | Alimentación activa o suspendida. Alimentación activa no significa necesariamente batería cargándose. |
| **Actualizar** | Vuelve a leer el estado del enchufe. |
| **Historial de 24 horas** | Abre recuentos de activaciones, suspensiones y errores, última batería y último contacto. |
| Casilla **Todas las lecturas** | Si está marcada muestra todas las lecturas; en caso contrario solo activaciones, suspensiones, avisos y errores. |
| **Actualizar historial** y cierre **✕** | Vuelve a leer el historial o cierra la ventana. |

Si la tableta se apaga, también se interrumpen el puente de cámaras, las automatizaciones programadas y el análisis local: el enchufe y los umbrales son una protección, no una garantía de continuidad. Mantén la tableta alimentada, en un lugar seguro y con restricciones de batería adecuadas.

## Acceso con cuenta de Google

**Activo** como método de acceso a Home Control, junto al PIN de la casa. El botón **Continuar con Google** verifica quién eres; luego el PIN desbloquea la casa. El registro público de nuevos usuarios está cerrado y en preparación: no lo des por disponible.

| Control | Efecto |
| --- | --- |
| **Continuar con Google** | Acceso con tu propia cuenta de Google. |
| PIN de desbloqueo de 6 cifras | Desbloquea la casa después de la verificación de la cuenta. |
| Pantalla de reconexión | Si la sesión caduca, permite acceder de nuevo y volver a intentarlo. |
| Pantalla sin conexión con **Reintentar** | Si la red no está disponible, vuelve a intentar la conexión. |

## Google Home: no disponible

**Google Home no está activo**: no es posible conectar Home Control a Google Home ni controlar los dispositivos con el Asistente de Google. No lo confundas con el acceso mediante cuenta de Google, que solo sirve para entrar en Home Control. También el uso desde el coche está en preparación y verificación, y no debe darse por disponible en cada instalación.

## Problemas frecuentes

- **Tiempo vacío:** ajusta la localidad, pulsa **Probar**, luego **Guardar**.
- **Notificaciones retrasadas o ausentes:** comprueba categorías, autorización push, permisos del teléfono e intervalo global; prueba con **Enviar prueba**.
- **Batería de la tableta no actualizada:** comprueba tableta encendida, aplicación activa y enchufe alcanzable; abre el historial de 24 horas.
- **Un invitado ve el fondo del mapa:** está previsto para los usuarios autorizados, junto con los marcadores concedidos; para no mostrar el plano a los invitados, establece el esquema neutro como fondo.
