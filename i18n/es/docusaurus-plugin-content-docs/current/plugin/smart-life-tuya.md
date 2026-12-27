---
title: "Smart Life / Tuya"
description: "Conectar termostatos Smart Life / Tuya y usarlos en la pestaña Termostato."
sidebar_position: 3
---

# Smart Life / Tuya

## Para qué sirve

El plugin Smart Life / Tuya lee y ajusta los termostatos ya emparejados en la aplicación oficial del fabricante, en la pestaña **Termostato** del panel: temperatura ambiente y configurada, modo automático o manual, calefacción estimada, protección contra heladas, batería y encendido donde esté soportado. Se soportan varios termostatos, que se pueden recorrer uno a uno.

## Quién lo configura

El **propietario** o el **instalador autorizado**: la conexión también requiere la configuración en el portal oficial del fabricante, así que es una operación que hay que hacer una vez con calma. El usuario regula después la temperatura en el panel.

## Qué hace falta antes

- Termostato emparejado y funcionando en la aplicación oficial Smart Life, con tu cuenta oficial del fabricante.
- Configuración completada en el portal oficial del fabricante para el hogar inteligente, con los servicios necesarios activos y la cuenta de la aplicación conectada según la guía integrada en Home Control.
- Región coherente: el centro de datos elegido debe corresponder a la región de la cuenta de la aplicación (Europa central o Europa occidental).
- Plan del fabricante activo: las cuotas y caducidades de los planes gratuitos o de prueba pueden detener las lecturas y los controles.

La cuenta de la aplicación por sí sola no basta: sin la configuración en el portal oficial, Home Control no puede leer el termostato. La contraseña de la aplicación Smart Life no debe introducirse en Home Control.

## Conexión paso a paso

Existen dos vías, según la configuración disponible para tu cuenta: la **compartición del dispositivo** y la **conexión oficial**. La guía integrada en la sección del servicio indica los pasos numerados.

### Compartición del dispositivo

1. Activa el plugin en **Ajustes → Plugins** y abre **Ajustes → Smart Life / Tuya**.
2. En la pestaña de compartición, introduce el código de usuario mostrado por la aplicación oficial.
3. Pulsa **Generar QR de conexión** y encuadra el código con la aplicación oficial.
4. Después de la aprobación en la aplicación, pulsa **Ya lo he aprobado**.
5. Detecta los dispositivos, asocia el termostato y comprueba la lectura con **Probar lectura**.
6. Activa **Habilitar** y, si quieres controlar desde Home Control, el interruptor **Controles del termostato**.

### Conexión oficial

1. En el portal oficial del fabricante completa la configuración y recupera los datos de conexión solicitados.
2. En Home Control elige el centro de datos coherente con la cuenta de la aplicación e introduce los datos solicitados, luego guarda.
3. Pulsa **Probar conexión**: comprobación en solo lectura.
4. Pulsa **Detectar dispositivos**, usa **Elegir** en el termostato y **Leer estado** para confirmar la lectura.
5. Dale un nombre visible, deja el área **Termostato** y pulsa **Asociar**.
6. Opcional: conecta un segundo proyecto como reserva y asocia a cada termostato el dispositivo correspondiente en el proyecto de reserva.

## Controles

### Configuración

| Control | Efecto |
| --- | --- |
| Pestañas internas del servicio | Separan compartición, conexión oficial y dispositivos, con indicador de estado. |
| Campo de código de usuario de la aplicación | Identifica la cuenta que se va a conectar en la vía de compartición. |
| **Generar QR de conexión** | Crea el código para encuadrar con la aplicación oficial. |
| **Ya lo he aprobado** | Confirma que has aprobado la conexión en la aplicación. |
| **Desconectar** | Elimina la conexión; el termostato sigue funcionando en local y desde la aplicación oficial. |
| Por termostato: **Probar lectura**, **Habilitar**, interruptor **Controles del termostato** | Comprueba la lectura, activa el termostato en Home Control y decide si se permiten los controles o solo la lectura. |
| **Detectar**, campos de identificador y nombre, **Asociar al termostato** | Encuentra los dispositivos compartidos y asocia el elegido. |
| **Actualizar termostato ahora** | Fuerza una relectura inmediata. |
| Menú **Área geográfica**: Europa central / Europa occidental | Centro de datos de la conexión oficial; debe corresponder a la región de la cuenta de la aplicación. |
| Campos de datos de conexión principal y de reserva, con mostrar/ocultar | Conectan los proyectos configurados en el portal oficial. Los valores guardados no se vuelven a mostrar. |
| **Guardar**, **Probar conexión**, **Desconectar** (principal y reserva) | Guarda los datos, comprueba en solo lectura, desconecta ese proyecto. |
| **Verificar estado** | Comprueba la alcanzabilidad de los proyectos principal y de reserva. |
| **Detectar dispositivos**, **Elegir**, **Leer estado**, **Asociar** | Enumera los dispositivos, rellena previamente la asociación, confirma la lectura y hace visible el termostato. La asociación requiere una lectura de estado correcta. |
| **Nombre visible** (máximo 70 caracteres) y menú **Área** (predeterminada Termostato) | Nombre y pestaña del termostato en el panel. |
| Asociación de reserva: **Detectar reserva**, menú de elección, **Asociar reserva**, **Eliminar reserva** | Conecta o desconecta el mismo termostato en el proyecto de reserva. |
| Indicador **Cuota mensual** | Estimación local de las solicitudes mensuales usadas y restantes (referencia de unas 26.000 al mes): no es el saldo oficial del fabricante. |

### Panel y detalle

| Control | Efecto |
| --- | --- |
| Temperatura configurada, ambiente, **Calefacción**, **Protección contra heladas** | Estado del termostato. «Calefacción encendida/apagada» es una estimación a partir de la comparación entre ambiente y temperatura configurada, no la confirmación del contacto de la caldera. |
| Botones **−** y **+** | Bajan o suben la temperatura configurada en un paso; el paso, el mínimo y el máximo dependen del termostato. Desactivados si el estado no es reciente. |
| **Automático** / **Manual** | Modos del termostato, solo si expone ambos. |
| **Encender/Apagar** | Solo si el dispositivo lo expone. Apagado, la tarjeta muestra **OFF**. |
| Indicador de batería | Nivel de batería del termostato, si se expone. |
| Flechas ‹ › y contador «1 / N» | Pasan de un termostato a otro, si hay más de uno. |
| Detalle: **Controles** con interruptores, menús y campos numéricos, cada uno con **Aplicar** | Funciones adicionales expuestas por el modelo. Funciones delicadas como restablecimiento, calibración, programas y temporizadores están excluidas. |
| **Valores leídos**, **Actualizar datos**, **Cerrar**, **Volver al panel** | Valores actuales, relectura inmediata y cierre del detalle. |
| **Configurar temperaturas mostradas** con **Cancelar / Guardar asignación** | Elige qué valores usar para la temperatura actual y la configurada, la calefacción, la protección contra heladas y los decimales (0–3), cuando el modelo expone varios valores. Para usar con el instalador. |

## Tiempos y umbrales

- Lectura actualizada a intervalos de entre **10 y 300 segundos** (predeterminado 15), sobre todo mientras usas el panel, para contener la cuota del fabricante.
- Estado con más de unos **10 minutos**: tratado como no reciente, controles bloqueados hasta que llegue una lectura nueva.
- Notas al pie de la tarjeta señalan datos antiguos, inalcanzabilidad o funciones no soportadas.

## Verificación del funcionamiento

1. **Probar conexión** o **Probar lectura** correctos.
2. La pestaña Termostato muestra ambiente y temperatura configurada coherentes con la aplicación oficial.
3. **−** y **+** cambian la temperatura configurada y el nuevo valor se refleja también en la aplicación oficial.
4. El modo y el encendido, si están presentes, responden.

## Límites y sin conexión

- Al agotarse la cuota o caducar el plan, las lecturas y los controles se detienen hasta que se renueve el plan; el proyecto de reserva no garantiza una cuota independiente.
- Las funciones y escalas de temperatura dependen del modelo: si el termostato no expone temperatura configurable o modos, los botones permanecen desactivados con un mensaje explícito.
- Si el servicio es inalcanzable, la tarjeta muestra el último estado como no actualizado o el error del fabricante; el termostato sigue en local y desde la aplicación oficial.

## Seguridad y privacidad

Introduce los datos de conexión solo en Home Control y en el portal oficial del fabricante; no los compartas con familiares ni instaladores. Quien los posee puede acceder a los dispositivos de la cuenta. La contraseña de la aplicación no hace falta y no debe introducirse.

## Problemas frecuentes

- **Termostato no detectado:** comprueba que aparezca en la aplicación oficial y que la región y el centro de datos coincidan.
- **Lectura correcta pero controles bloqueados:** estado no reciente, interruptor **Controles del termostato** apagado o función no expuesta por el modelo.
- **Todo detenido de un día para otro:** posible cuota o plan del fabricante caducado; comprueba el indicador de cuota y el portal oficial.
- **Temperaturas incoherentes:** comprueba con el instalador la configuración de las temperaturas mostradas en el detalle.
