---
title: "Primera configuración"
description: "Desde el primer acceso a una casa vacía hasta las primeras verificaciones, sin instalación del servidor."
sidebar_position: 3
---

# Primera configuración

Esta página guía al propietario desde el primer acceso a una casa todavía vacía hasta las primeras verificaciones. Se refiere a la configuración de la casa, no a la instalación técnica de la plataforma: eso es trabajo del operador o del instalador, con requisitos previos y procedimientos dedicados que aquí no se describen. Si la casa todavía no existe o el acceso no está activo, dirígete a quien gestiona la instalación.

## 1. Primer acceso

1. Accede con la cuenta Google del propietario: ver [Acceso y roles](accesso-e-ruoli.md).
2. La primera vez crea el PIN de la casa y confírmalo. Elige un PIN no trivial: es la llave cotidiana de la casa.
3. Si aparecen la información de privacidad y las condiciones, léelas y selecciona las casillas obligatorias. El consentimiento de marketing es opcional y se puede cambiar más adelante.
4. Una casa vacía muestra un recuadro de bienvenida con tres puntos de partida: **Generales**, **Plugin** y **Documentación**.

| Control | Para qué sirve | Notas |
|---|---|---|
| Generales | Nombre de la casa, idioma, tema, hora y tiempo, notificaciones | Primer paso recomendado |
| Plugin | Lista de las conexiones con los fabricantes, con interruptor de activación | Activar solo lo que realmente se posee |
| Documentación | Guía integrada y búsqueda | Útil durante las conexiones |
| Ajustes (engranaje) | Abre todas las secciones de configuración | Dentro de los ajustes se convierte en **Atrás** |

## 2. Nombre, idioma y tema

En **Generales** establece el nombre de la casa y el nombre de la pantalla principal, el idioma de la interfaz y el tema (oscuro, claro, automático según el sistema, o día-noche según el amanecer y el atardecer de la localidad meteorológica). Guarda y verifica que la pantalla principal muestre el nombre elegido.

## 3. Hora, localidad y tiempo

También en **Generales**, ficha de hora y tiempo:

| Control | Para qué sirve | Notas |
|---|---|---|
| Zona horaria | Alinea el reloj, los horarios de las automatizaciones y el historial | Elige la de la casa |
| Formato de hora | 24 horas o 12 horas | Preferencia personal |
| Localidad meteorológica | Ciudad para las condiciones y la temperatura exteriores | Sin localidad, el tiempo permanece sin configurar |
| Fuente meteorológica | Condiciones actuales o previsiones | Según las opciones mostradas |
| Probar | Verifica la localidad y muestra la temperatura detectada | Hazlo antes de guardar |
| Guardar | Aplica las elecciones | La ficha Reloj y tiempo se actualiza por sí sola |

Si en casa hay un sensor de temperatura y humedad conectado, podrá asociarse más adelante: sus valores sustituirán el dato exterior en la ficha, manteniéndose la condición meteorológica del proveedor elegido.

## 4. Activa las conexiones, una a una

En **Plugin** encuentras las conexiones con los fabricantes compatibles, cada una con descripción, enlace al sitio oficial e interruptor **Activo/Inactivo**. La hora y el tiempo permanecen disponibles incluso sin ninguna conexión activa. Desactivar una conexión no desconecta la cuenta del fabricante ni borra los dispositivos.

Regla de oro: **una conexión a la vez**, en este orden:

1. Verifica que los dispositivos ya funcionen en la aplicación del fabricante y resulten accesibles.
2. Activa la conexión y sigue la guía integrada en su sección, con el icono de información junto al título.
3. Ejecuta la prueba de conexión, que es de solo lectura.
4. Detecta los dispositivos y asocia cada uno a un área, con un nombre visible claro.
5. Vuelve a la pantalla principal y verifica el estado y los comandos antes de pasar a la conexión siguiente.

Los datos de acceso a los servicios de los fabricantes deben introducirse solo en las pantallas de configuración de Home Control o en las aplicaciones oficiales, nunca compartirse en chats o notificaciones. Donde sea posible, usa cuentas dedicadas con permisos mínimos: para las cámaras, un usuario de solo visualización.

:::caution Seguridad física
Para cancelas y puertas basculantes, antes del primer comando el instalador debe verificar en el dispositivo el apagado automático del impulso y su duración segura. No asocies un comando de impulso a un dispositivo no adecuado, y haz la primera prueba con el acceso libre y vigilado. Ver [Cancela y accesos](../guida-utente/cancelli-e-accessi.md).
:::

## 5. Áreas y orden de las fichas

Las áreas predefinidas son Cancela, Puertas basculantes, Termostato, Cámaras, Antirrobo, Luces, Otros dispositivos y Reloj y tiempo. Una ficha aparece solo si contiene dispositivos. Los nombres, los iconos y el color en el mapa son personalizables en **Áreas del panel**; el orden de las fichas se cambia con **Reordenar** en la pantalla principal y se guarda automáticamente. Ver [Pantalla principal](../guida-utente/dashboard.md).

Si quieres el mapa, súbelo más adelante: un plano real revela la disposición de la casa, así que valora si compartirlo y con quién. Ver [Mapa](../guida-utente/mappa.md).

## 6. Personas y avisos

- Invita a familiares e instalador solo cuando la casa funcione, con los permisos mínimos: ver [Acceso y roles](accesso-e-ruoli.md).
- En el teléfono de cada persona, activa las notificaciones y haz una prueba: ver [Notificaciones](../guida-utente/notifiche.md).
- Si hay una tablet de pared, configúrala después de la casa: el salvapantallas, la carga controlada y el puente de cámaras son funciones de la tablet.

## 7. Verificaciones finales

Antes de considerar la casa lista, comprueba:

- [ ] El acceso Google y el PIN funcionan; al salir y volver a entrar, la casa se desbloquea correctamente.
- [ ] Cada dispositivo aparece en el área correcta, con un nombre claro y el estado actualizado.
- [ ] Un dispositivo desconectado a propósito resulta «no disponible», sin estados inventados.
- [ ] Cámaras visibles en casa y, si está previsto, desde fuera de casa a través de la tablet.
- [ ] Notificación de prueba recibida en el teléfono.
- [ ] Invitaciones y permisos revisados de nuevo; ningún acceso técnico ha quedado activo sin motivo.
- [ ] Acceso manual a cancelas y puertas siempre posible, independientemente de Home Control.
