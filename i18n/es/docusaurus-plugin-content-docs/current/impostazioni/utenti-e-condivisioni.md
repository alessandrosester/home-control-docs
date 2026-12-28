---
title: "Usuarios y uso compartido"
description: "Invitar a familiares e instaladores con permisos por dispositivo, gestionar las casas y entender los límites de las funciones en preparación."
sidebar_position: 4
---

# Usuarios y uso compartido

Home Control distingue tres roles en la casa:

- **Propietario**: configura la casa, conecta a los fabricantes, invita a otras personas y decide los permisos.
- **Instalador autorizado**: accede a la configuración técnica concedida para esa casa, sin convertirse en propietario.
- **Usuario invitado (subusuario)**: ve y usa solo los dispositivos y las acciones concedidos, además de sus ajustes personales.

Una invitación es como una llave limitada: concede solo lo necesario y revócala cuando ya no haga falta. El acceso a una casa no da acceso a otras casas.

:::note
Las funciones multiusuario y de delegación están en preparación y verificación y pueden no estar disponibles en todas las instalaciones. Esta página describe el comportamiento previsto donde la función está activa; no la des por disponible hasta que se anuncie.
:::

## Subusuarios (solo propietario)

En **Ajustes → Subusuarios** el propietario gestiona invitaciones y permisos.

| Control | Efecto |
| --- | --- |
| **Nuevo subusuario** | Abre la creación de una nueva invitación. |
| **Actualizar** | Vuelve a leer la lista de invitaciones y estados. |
| Lista de invitaciones/accesos | Muestra quién ha sido invitado y el estado de cada acceso; los estados aceptado y caducado se distinguen de un vistazo. La lista no muestra contadores de plugins ni de dispositivos. |
| **Editar / Editar permisos** | Reabre el editor de permisos de esa persona. |
| **Enviar invitación** | Donde está activo, envía una invitación con código de un solo uso válido durante **7 días**. La ruta familiar existente, con PIN familiar de 6 dígitos, se mantiene para los accesos ya en uso. |
| Reenviar el correo (invitaciones pendientes, donde está activo) | Reenvía el correo con un código sustitutivo, siempre válido 7 días; el código anterior ya no debe usarse. |
| **Vista previa del panel** | Muestra el panel como lo vería ese subusuario: útil para comprobar los permisos antes de enviar. |
| **Revocar / Revocar acceso** | Elimina la invitación y las concesiones vinculadas: el mismo correo puede volver a ser invitado después. Los comandos ya aceptados por un dispositivo antes de la revocación podrían no poder retirarse. |
| Campo código/invitación en solo lectura | Código o enlace para copiar y entregar a la persona si el correo de invitación no se envía. |
| Sección instrucciones aplicación Android | Instrucciones desplegables para ayudar al subusuario a instalar y usar la aplicación. |

### Editor de permisos

| Control | Efecto |
| --- | --- |
| Campo **Correo electrónico** (máximo 254 caracteres) | Dirección de Google de la persona invitada. Tras la creación permanece bloqueado: para cambiar de persona hace falta una nueva invitación. |
| Interruptores por servicio (Shelly, Tuya, Dahua, Combivox, VeSync) | Muestran u ocultan los dispositivos de ese servicio en el editor, para configurar sus permisos. |
| Menú permiso por dispositivo: **Denegar** | El dispositivo está oculto para esa persona. Es la opción predeterminada prudente. |
| Menú permiso: **Solo lectura** | La persona ve el estado, pero no puede controlarlo. |
| Menú permiso: **Impulso** | La persona puede enviar el impulso, solo donde sea aplicable, por ejemplo en una puerta. Concédelo solo a quien realmente lo necesite. |
| **Guardar** (editor de permisos) | Aplica los permisos elegidos en el editor. |

Consejos: parte de **Denegar** para todo, añade **Solo lectura** donde se necesite información e **Impulso** solo para los dispositivos indispensables. Comprueba el resultado con **Vista previa del panel** y vuelve a comprobar periódicamente quién sigue teniendo acceso.

## Qué ve el usuario invitado

| Control | Efecto |
| --- | --- |
| Campo **Código de invitación** (máximo 64 caracteres) y **Aceptar** | Donde está activo, el invitado introduce primero el código de un solo uso recibido y luego confirma con su propia cuenta de Google: entra solo en el ámbito concedido, sin el PIN del propietario (Web y Android, donde estén activos). |
| Elección de la casa compartida | Selecciona a qué casa invitada entrar. Para los accesos existentes de la ruta familiar/legacy hace falta el PIN de esa casa; para las invitaciones con código activas vale la confirmación de Google descrita arriba. |
| Dispositivos asignados | Solo los concedidos, en solo lectura o con comando de impulso según los permisos. |
| **Leer estado** | Para los dispositivos en solo lectura, vuelve a leer el estado actualizado. |
| Ajustes personales: tema | Oscuro, Claro o Automático, solo para sí mismo. |
| Ajustes personales: idioma y **Guardar** | Idioma de la interfaz, solo para sí mismo. |
| Notificaciones por categoría (Personas, Vehículos, Bicicletas, Animales) con interruptor **Todas** | Avisos personales para esa casa. |
| Botón autorización notificaciones push | Autoriza las notificaciones en su teléfono. |
| **Asistencia** | Abre la asistencia. |
| **Salir** | Cierra el acceso en ese dispositivo. |

El usuario invitado no modifica ajustes técnicos, no invita a otras personas, no cambia permisos y no ve dispositivos, imágenes ni registros no asignados. Tras la caducidad, la desactivación o la eliminación ya no puede entrar.

## Uso compartido de la casa y rol instalador

Donde la gestión de casas está activa, el propietario encuentra para cada casa su rol (Propietario, Instalador o Invitado) y los botones de gestión. Las opciones visibles dependen del rol y del estado de despliegue de la función.

| Control | Efecto |
| --- | --- |
| **Configuración de la casa** | Nombre de la casa, nombre del panel, zona horaria, etiquetas de dispositivos y editor de mapa. Para los roles técnicos también: segundos de inactividad (15–86400, predeterminado 60), brillo en reposo (0–100%, predeterminado 20), brillo activo (0–100%, predeterminado 70), interruptor **Vibración** y botón **Aplicar**. |
| **Miembros** | Lista de miembros de la casa. Con campo PIN de confirmación, **Conceder rol instalador** y **Revocar rol instalador** para cada miembro. |
| **Nueva invitación** (uso compartido) | Abre el formulario de invitación a la casa. |
| **Editar permisos / Volver a invitar** | Cambia los permisos de una invitación o la envía de nuevo. |
| **Revocar acceso** | Quita el acceso vinculado a esa invitación. |
| Campo correo electrónico del formulario de invitación (máximo 254 caracteres) | Persona a invitar. |
| Menú **Rol**: Invitado / Instalador | Decide si la persona entra como invitada o como instaladora de la casa. |
| Menú permiso por dispositivo: Ninguno / Solo lectura / Impulso | Permiso para cada dispositivo incluido en la invitación. |
| Casilla **Enviar correo electrónico** | Si está marcada, la invitación también se envía por correo electrónico. |
| Campo PIN y botones **Aplicar / Cancelar** | Confirma con PIN y guarda, o cancela sin cambios. |
| Código o enlace de invitación, cuando se genera | Para entregar a la persona invitada; trátalo como una llave. |
| **Técnico** y **Modo desarrollador** | Vistas técnicas reservadas a los roles autorizados; consulta [Avanzados y asistencia](./avanzate-e-assistenza.md). |

El instalador debe autorizarse solo para la casa y el tiempo de la intervención. Al terminar el trabajo, el propietario desactiva o elimina el acceso y comprueba que no queden concesiones operativas. El instalador no administra la plataforma, no invita a otros usuarios y no lee datos reservados en claro.

## Transferencia de la casa: aún no disponible

La transferencia de propiedad de la casa a otra persona está **en preparación y no debe darse por disponible**. Donde aparezcan opciones de transferencia, deben usarse solo si la función se ha anunciado como activa para tu instalación.

A modo de orientación, el recorrido previsto distingue quién envía y quién recibe, requiere confirmación con PIN, usa un código con caducidad y permite revocar las ofertas pendientes. La identidad personal, el PIN y las preferencias no se transfieren con la casa: el nuevo propietario usa su cuenta y sus ajustes.

Hasta que la función esté activa, para cambiar quién gestiona una casa dirígete a la asistencia o al instalador de confianza en lugar de compartir cuenta y PIN.

## Seguridad de las invitaciones

- Invita solo a la dirección real de la persona y comprueba que sea ella quien acepta.
- No compartas PIN y códigos de invitación en chats de grupo ni con personas no autorizadas.
- Para puertas, puertas basculantes y cámaras, piénsalo dos veces antes de conceder control o visión.
- Si una colaboración termina, revoca enseguida el acceso; si sospechas que el PIN se ha difundido, cámbialo.
