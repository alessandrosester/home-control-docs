---
title: "Shelly"
description: "Conectar dispositivos Shelly para puertas, puertas basculantes, luces, sensores y enchufe de la tableta."
sidebar_position: 2
---

# Shelly

## Para qué sirve

El plugin Shelly controla y lee dispositivos Shelly ya añadidos a la casa en la aplicación oficial del fabricante. En el panel alimenta:

- **Puertas** y **Puertas basculantes**: botones por impulso;
- **Luces**: encendido, brillo y temperatura de color donde esté soportada;
- **Garaje pequeño** en la pestaña Puertas: sensor de contacto en solo lectura (máximo 1);
- **Reloj y tiempo**: sensor de temperatura y humedad en casa;
- **Enchufe de la tableta** en Otros dispositivos: solo lectura del estado de alimentación.

## Quién lo configura

El **propietario** o el **instalador autorizado**. El usuario usa los controles del panel; el usuario invitado solo los concedidos.

## Qué hace falta antes

- Dispositivos ya añadidos y verificados en línea en la aplicación oficial Shelly, con tu cuenta oficial del fabricante.
- Sensores inalámbricos asociados a un dispositivo puente compatible y visibles en el servicio del fabricante.
- Para puertas y puertas basculantes: relé adecuado para el impulso, con **apagado automático activo entre 1,40 y 1,70 segundos**, verificado directamente en el dispositivo por el instalador. Home Control lee esa duración y no la duplica. No asocies a un impulso un dispositivo no adecuado.
- Conexión a Internet: la conexión pasa por el servicio del fabricante.

## Conexión paso a paso

1. Activa el plugin Shelly en **Ajustes → Plugins**.
2. En la cuenta oficial del fabricante, habilita el acceso a través de su servicio y recupera los datos de conexión solicitados.
3. En **Ajustes → Shelly**, pestaña **Conexión**, introduce los datos solicitados y guarda.
4. Pulsa **Probar conexión**: es una comprobación en solo lectura y confirma cuántos dispositivos aparecen.
5. En la pestaña **Dispositivos**, pulsa **Detectar dispositivos** y usa **Elegir** en el dispositivo que quieres añadir.
6. Comprueba el nombre visible y el área, luego pulsa **Asociar**.
7. Repite para cada dispositivo y comprueba en el panel.

No hacen falta la contraseña de la cuenta Shelly ni los datos locales del relé individual: solo hacen falta los datos de conexión proporcionados por el portal oficial del fabricante.

## Controles

### Configuración

| Control | Efecto |
| --- | --- |
| Campos de datos de conexión, con mostrar/ocultar | Conectan la cuenta del fabricante. El valor ya guardado no se vuelve a mostrar; mostrar/ocultar revela solo lo que estás escribiendo. |
| **Guardar nueva clave** | Guarda los nuevos datos de conexión. |
| **Probar conexión** | Comprueba en solo lectura que la conexión funciona y cuántos dispositivos aparecen. |
| **Desconectar** | Elimina la conexión: las tarjetas Shelly dejan de leer y controlar hasta que la vuelvas a conectar. |
| **Detectar dispositivos** | Enumera los dispositivos de la cuenta, con nombre y modelo; los ya asociados están marcados. |
| **Elegir** | Rellena previamente el formulario de asociación con ese dispositivo. |
| Campo de identificador del dispositivo | Indica qué dispositivo asociar; normalmente lo rellena previamente **Elegir**. |
| **Nombre visible** (máximo 70 caracteres) | Nombre mostrado en el panel y en el mapa. |
| Menú **Área** | Puertas, Puertas → Garaje pequeño (máximo 1), Puertas basculantes, Termostato, Cámaras, Luces, Otros dispositivos, Reloj y tiempo → sensor de temperatura y humedad. Sensor de clima solo en Reloj y tiempo; bombillas solo en Luces; enchufe de la tableta solo en Otros dispositivos y solo si ya está emparejado desde la aplicación. |
| Menú **Cámara después del impulso** | Para puertas y puertas basculantes: **Ninguna**, o una cámara visible para ampliar después de un impulso confirmado. |
| **Verificar identificador** | Lee el estado antes de la asociación: en línea, contacto, brillo, batería, inclinación; para el sensor de clima confirma temperatura, humedad y batería. |
| **Asociar** | Hace visible el dispositivo en el panel en el área elegida. |
| **Desconectar** (sensor de clima) | Desasocia el sensor de Reloj y tiempo. |
| Menú **Duración** de vista previa de la cámara: 5, 10, 15, 20, 30, 45 o 60 segundos (predeterminado 15) y **Guardar duración** | Cuánto tiempo permanece ampliada la cámara asociada después de un impulso confirmado, con cuenta atrás y botón **✕ Cerrar**. |
| Interruptor **Vibración de controles**, **Probar vibración**, **Guardar controles** | Activa la vibración de confirmación de los controles, la prueba y guarda la elección. |

### Panel

| Control | Efecto |
| --- | --- |
| Botón redondo de puerta/puerta basculante | Envía **un único impulso** tras una verificación automática; se desactiva durante el envío y en caso de bloqueo. |
| Garaje pequeño | Solo lectura: contacto **Abierto/Cerrado/Desconocido**, brillo, batería e inclinación; avisa si la lectura es antigua. |
| Sensor del tiempo | Temperatura, humedad y batería del sensor en Reloj y tiempo. |
| Luz: **Encender/Apagar** | Enciende o apaga la bombilla. |
| Control deslizante **Brillo** 1–100 % | Regula la intensidad; activo solo con la luz encendida y estado reciente. |
| Control deslizante **Temperatura de color** 2700–6500 K, si está soportada | Regula el tono de la luz; botones rápidos **Cálida** (2700 K), **Neutra** (4600 K), **Fría** (6500 K). |
| **Actualizar** (luces) | Vuelve a leer el estado de la bombilla. El consumo instantáneo y el modo nocturno se muestran si el dispositivo los expone. |
| Enchufe de la tableta | Solo lectura: alimentación activa o suspendida, última lectura, **Historial de 24 horas** y **Actualizar**. El panel no controla el enchufe: lo gestiona la aplicación en la tableta. |

## Tiempos y umbrales

- Impulso: apagado automático del relé entre **1,40 y 1,70 segundos**, verificado por el instalador.
- Sensor de contacto: lectura considerada no actualizada después de unos **75 segundos**, oculta después de **5 minutos** sin lectura.
- Luces: ninguna consulta continua, para contener el tráfico hacia el servicio del fabricante; después de un control el estado se vuelve a leer después de unos **1,6 segundos**.
- Vista previa de la cámara después del impulso: **5–60 segundos**, predeterminado 15.

## Verificación del funcionamiento

1. **Probar conexión** correcto y número de dispositivos esperado.
2. Cada dispositivo asociado aparece en el área adecuada con estado reciente.
3. Una luz responde al encendido y a los controles deslizantes.
4. Un impulso en una puerta o puerta basculante se acepta y, si está asociada, la cámara se amplía. Comprueba siempre en persona la posición real.

## Límites y sin conexión

- Sin Internet o con el dispositivo sin conexión, los controles no se envían y el estado resulta no disponible.
- «Control aceptado» confirma la aceptación, **no la posición física** de la puerta o la puerta basculante: sin sensor físico no hay confirmación de cierre.
- Las solicitudes demasiado frecuentes pueden ser limitadas temporalmente por el fabricante: espera, sin repetir pruebas continuamente.
- Al desconectar el servicio, los dispositivos siguen funcionando con controles locales y la aplicación del fabricante.

## Seguridad y privacidad

Los datos de conexión dan acceso a los dispositivos de la cuenta: consérvalos reservados, introdúcelos solo en Home Control y en el portal oficial del fabricante, y regenéralos desde el portal si sospechas una filtración. Concede el impulso en puertas y puertas basculantes solo a quien realmente lo necesite.

## Problemas frecuentes

- **Dispositivo no detectado:** compruébalo en línea en la aplicación oficial; los sensores inalámbricos deben ser visibles a través de su dispositivo puente.
- **Impulso rechazado:** el apagado automático del relé podría no estar en la duración segura: haz que lo verifique el instalador, no lo fuerces.
- **Estado antiguo o ausente:** comprueba la conexión y la alimentación del dispositivo; espera una lectura reciente antes de controlar.
- **Las luces no reaccionan a los controles deslizantes:** deben estar encendidas y ser alcanzables; pulsa **Actualizar** y vuelve a intentarlo una vez.
