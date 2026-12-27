---
title: "Levoit / VeSync"
description: "Conectar purificadores Levoit mediante la cuenta VeSync y controlarlos desde Home Control."
sidebar_position: 6
---

# Levoit / VeSync

## Para qué sirve

El plugin Levoit / VeSync muestra y controla los purificadores de aire Levoit conectados a tu cuenta VeSync, en la pestaña **Otros dispositivos**: estado, calidad del aire cuando se expone, vida del filtro y controles principales.

## Quién lo configura

El **propietario**. El usuario usa los controles del panel; el usuario invitado solo los concedidos.

## Qué hace falta antes

- Purificadores emparejados y verificados en la aplicación oficial VeSync, con tu cuenta oficial del fabricante.
- Acceso a la cuenta con correo electrónico y contraseña utilizables directamente: si entras en la aplicación solo a través de un proveedor externo, comprueba antes que puedes acceder con las credenciales de la cuenta VeSync.
- Región correcta de la cuenta: Europa para las cuentas europeas, resto del mundo en caso contrario.

No hacen falta proyectos en el portal del fabricante ni claves adicionales.

## Conexión paso a paso

1. Activa el plugin en **Ajustes → Plugins**.
2. En **Ajustes → Levoit / VeSync**, introduce el correo electrónico y la contraseña de tu cuenta oficial.
3. Elige **Región** y **Código de país** coherentes con el registro de la cuenta.
4. Deja el **Intervalo de lectura** predeterminado, salvo necesidades particulares.
5. Pulsa **Guardar**, luego **Probar conexión**.
6. Pulsa **Importar / Actualizar dispositivos** y usa **Asociar** para cada purificador que quieres mostrar.
7. Comprueba en el panel, en Otros dispositivos. Los purificadores se pueden renombrar y reordenar entre las asociaciones.

## Controles

### Configuración

| Control | Efecto |
| --- | --- |
| Campo de correo electrónico de la cuenta | Cuenta oficial VeSync a la que están emparejados los purificadores. |
| Campo de contraseña | Dejado vacío mantiene la guardada, que no se vuelve a mostrar. |
| Menú **Región**: Europa / Resto del mundo | Debe corresponder al registro de la cuenta. |
| Campo **Código de país** (2 letras) | País de la cuenta, coherente con el registro. |
| **Intervalo de lectura** 60–3600 segundos, en pasos de 30 (predeterminado 300) | Cada cuánto vuelve a leer Home Control el estado mientras miras la pestaña. Más breve significa estado más reciente pero más tráfico hacia el servicio del fabricante. |
| **Guardar** | Aplica cuenta, región e intervalo. |
| **Probar conexión** | Comprueba que el acceso a la cuenta funcione. |
| **Importar / Actualizar dispositivos** | Enumera los purificadores de la cuenta con modelo y disponibilidad de los controles. |
| **Asociar** en un purificador | Lo hace visible en Otros dispositivos. Si ya está conectado, se indica como tal. |
| **Desconectar** | Elimina la conexión; los purificadores siguen con los ajustes locales y la aplicación oficial. |

### Panel

| Control | Efecto |
| --- | --- |
| **Encender/Apagar** | Activo solo con estado reciente y dispositivo en línea. |
| Modos **Automático / Noche / Manual** | Solo si el modelo los expone; requiere el purificador encendido. |
| Velocidad del ventilador **1 / 2 / 3** | En modo manual, si está soportada. |
| Interruptor **Pantalla** | Enciende o apaga la pantalla del purificador, si está soportado. |
| Calidad del aire | Franja mostrada: Excelente, Buena, Media, Mala o No disponible. Con los controles desactivados es la última conocida. |
| Barra **Vida del filtro** en % | Cuánto queda antes de la sustitución del filtro. |
| Tiempo desde la última lectura y **Actualizar** | Dice cuán reciente es la lectura y la vuelve a leer enseguida. |

## Tiempos y umbrales

- Ninguna consulta continua en segundo plano: la lectura se actualiza mientras miras la pestaña, respetando el intervalo configurado (**60–3600 segundos**, predeterminado 300).
- Después de un control, el estado se vuelve a leer después de unos **2 segundos**.

## Verificación del funcionamiento

1. **Probar conexión** correcto.
2. **Importar / Actualizar dispositivos** enumera los purificadores esperados.
3. Después de **Asociar**, la pestaña muestra estado, calidad del aire y filtro coherentes con la aplicación oficial.
4. El encendido, el modo y la velocidad responden y se reflejan en la aplicación oficial.

## Límites y sin conexión

- Las funciones dependen del modelo: modo, velocidad, pantalla y calidad del aire aparecen solo si se exponen.
- La conexión usa interfaces del servicio del fabricante **no oficiales**, que el fabricante puede cambiar interrumpiendo la compatibilidad sin previo aviso.
- En caso de errores repetidos no insistas con accesos continuos: comprueba antes en la aplicación oficial.
- Si el servicio es inalcanzable o el purificador está sin conexión, la pestaña muestra estado no actualizado o no disponible y desactiva los controles; el purificador sigue en local y desde la aplicación oficial.

## Seguridad y privacidad

Las credenciales introducidas son las completas de tu cuenta: usa una contraseña dedicada, introdúcela solo en Home Control y en la aplicación oficial, y no la compartas con familiares ni instaladores. Si sospechas una filtración, cambia la contraseña desde la aplicación oficial y actualiza la conexión.

## Problemas frecuentes

- **Probar conexión fallido:** comprueba correo electrónico, contraseña, región y código de país; prueba el acceso en la aplicación oficial.
- **Purificador no importado:** compruébalo emparejado y en línea en la aplicación oficial, luego pulsa **Importar / Actualizar dispositivos**.
- **Controles desactivados:** estado no reciente o dispositivo sin conexión; pulsa **Actualizar** y espera la lectura.
- **Funciones ausentes:** el modelo podría no exponerlas; compáralo con lo que muestra la aplicación oficial.
