---
title: "Complementos y asociaciones de dispositivos"
description: "Activar los complementos desde el catálogo y organizar los dispositivos asociados en las áreas del panel."
sidebar_position: 2
---

# Complementos y asociaciones de dispositivos

Un **complemento** conecta Home Control con un fabricante o un servicio, por ejemplo Shelly o Dahua. La **asociación** decide qué dispositivos ya conectados aparecen en el panel, con qué nombre y en qué área.

Son dos cosas distintas:

- activar un complemento aún no conecta ningún dispositivo;
- conectar la cuenta del fabricante no muestra automáticamente todo en el panel;
- asociar un dispositivo lo hace visible y, donde esté previsto, controlable;
- eliminar una asociación quita el dispositivo de Home Control, pero no lo borra de la aplicación del fabricante.

La configuración corresponde al **propietario** o al **instalador autorizado**. El usuario invitado usa solo los dispositivos que el propietario le ha concedido.

## Catálogo de complementos

En **Ajustes → Complementos** encontrarás las tarjetas de los cinco servicios conectables: Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox y Levoit / VeSync. Cada tarjeta muestra el nombre, la descripción y el enlace al sitio oficial del fabricante.

| Control | Efecto |
| --- | --- |
| Interruptor **Activo/Inactivo** en una tarjeta | Activa o desactiva la preferencia para ese fabricante en el panel y en los ajustes. |
| Enlace **Sitio web** | Abre el sitio oficial del fabricante en una pestaña nueva. |
| **Actualizar** | Vuelve a leer la lista y el estado de los complementos. |
| Menú **Dispositivo** de la vista previa: Escritorio / Tableta / Smartphone | Cambia la disposición simulada de la vista previa del panel. |
| Menú **Perfil** de la vista previa: Actual / Nuevo usuario | Muestra la vista previa con la casa actual o como la vería una casa nueva y vacía. |

:::note
La aplicación completa de las preferencias de complementos está en despliegue gradual. En algunas instalaciones el interruptor guarda la preferencia y actualiza la vista previa, pero las tarjetas ya configuradas pueden seguir visibles hasta que el despliegue se complete: el aviso en la parte superior de la página indica la situación. La hora y el tiempo siguen disponibles incluso sin complementos activos.
:::

Desactivar un complemento **no** desconecta la cuenta del fabricante y **no** borra los dispositivos. Para desconectar de verdad un fabricante se usa el botón de desconexión en la tarjeta del servicio individual, en **Ajustes → Servicios**.

## Dónde se añaden los dispositivos

Los nuevos dispositivos se añaden desde las secciones de los servicios individuales, no desde la página de asociaciones. En general, el recorrido es siempre el mismo:

1. Activa el complemento desde el catálogo, si aún no está activo.
2. Abre la sección del fabricante y sigue su guía de conexión integrada.
3. Conecta la cuenta oficial del fabricante usando solo los datos solicitados en esa pantalla.
4. Usa **Probar conexión**, cuando esté presente: es una comprobación de solo lectura y no controla nada.
5. Detecta los dispositivos y elige los que se van a asociar.
6. Da a cada uno un nombre reconocible y asígnalo al área correcta del panel.
7. Vuelve al panel y comprueba que el estado y los comandos responden.

Los campos reservados nunca muestran el valor ya guardado: dejarlos vacíos mantiene el valor anterior. El botón para mostrar lo que estás escribiendo revela solo el texto introducido en ese momento.

## Asociaciones de dispositivos

En **Ajustes → Asociaciones de dispositivos** los dispositivos están agrupados por área, con el recuento de cada grupo. Desde aquí se reordena, se renombra, se mueve de área o se elimina una asociación.

| Control | Efecto |
| --- | --- |
| Flechas **↑ ↓** del grupo | Mueven todo el bloque de esa área. También cambia el orden en el panel. |
| Flechas **↑ ↓** del dispositivo | Mueven el dispositivo dentro de su área. También es posible arrastrarlo. |
| **Editar** | Abre la ventana de edición del dispositivo. |
| **Eliminar** | Elimina la asociación de Home Control, con confirmación. El dispositivo permanece en el servicio original del fabricante. |
| **Guardar orden** | Guarda el orden elegido para grupos y dispositivos. |
| Fila sensor de clima: **Editar** | Edita el sensor asociado a la tarjeta Reloj y tiempo. |
| Fila sensor de clima: **Eliminar** | Desasocia el sensor de Reloj y tiempo; la tarjeta volverá a usar el dato meteorológico externo. |

### Ventana Editar dispositivo

| Control | Efecto |
| --- | --- |
| **Nombre visible** (máximo 70 caracteres) | Nombre mostrado en el panel y en el mapa. Elige un nombre claro, por ejemplo «Puerta de entrada». |
| Menú **Área del panel** | Decide en qué tarjeta aparece el dispositivo. Para los sensores también están previstos los destinos especiales «Puertas → Garaje pequeño» y «Reloj y tiempo → Temperatura y humedad». Las luces y el enchufe de la tableta tienen área fija. |
| Servicio e identificador mostrados | Información de solo lectura: indica de qué fabricante procede el dispositivo. No se pueden modificar aquí. |
| Menú **Cámara asociada al impulso** | Para puertas y puertas basculantes: **Ninguna cámara**, o una de las cámaras disponibles para ampliar tras un impulso confirmado. |
| **Cancelar** | Cierra sin guardar. |
| **Guardar cambios** | Aplica nombre, área y cámara asociada. |

## Consejos prácticos

- Da nombres breves e inequívocos: en el panel y en el mapa deben entenderse de un vistazo, también para un familiar.
- Asocia solo los dispositivos que realmente se necesitan en Home Control: menos tarjetas, menos confusión y menos permisos que gestionar.
- Después de mover un dispositivo de área, comprueba también los permisos de los usuarios invitados: un dispositivo concedido sigue concedido aunque cambie de tarjeta.
- Si un dispositivo no aparece entre los detectados, compruébalo primero en la aplicación oficial del fabricante: debe estar presente y ser accesible allí.
- Si un comando no se inicia, no repitas pruebas e impulsos continuamente: comprueba el estado, la conexión y los mensajes mostrados.

## Problemas frecuentes

- **He activado el complemento pero no veo dispositivos:** falta la conexión de la cuenta o la asociación de los dispositivos individuales.
- **He desactivado el complemento pero las tarjetas siguen ahí:** es el efecto del despliegue gradual descrito en el aviso de la página; para desconectar al fabricante usa la desconexión en su tarjeta.
- **Un dispositivo está en el área equivocada:** usa **Editar** y cambia el área, luego guarda.
- **He eliminado una asociación por error:** el dispositivo sigue existiendo en la aplicación del fabricante; vuelve a asociarlo desde la sección del servicio.
