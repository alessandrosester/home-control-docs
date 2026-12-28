---
title: "Administración"
description: "El panel Admin de Home Control, pestaña a pestaña, con el efecto de cada control."
sidebar_position: 2
---

# Administración

El panel **Admin** gestiona toda la instalación: proyectos, registro, usuarios en forma administrativa, documentos legales locales y actualizaciones. Está separado del área de la casa y usa una sesión propia: salir de Admin no equivale a salir del área de la casa y viceversa, así que en un dispositivo compartido cierra ambas sesiones.

El administrador ve solo datos administrativos mínimos —proyecto, propietario, rol, estado, vencimientos, aceptaciones— y **no** entra en las casas, no mira cámaras, no controla dispositivos y no lee credenciales ni PIN ajenos. Si debe intervenir en una casa ajena, sigue haciendo falta una concesión como instalador para esa casa.

Antes de las pestañas puede aparecer una pantalla legal obligatoria, cuando debes leer o aceptar documentos actualizados.

| Control | Efecto |
|---|---|
| Lista de documentos con texto desplegable | Muestra los documentos aplicables y su versión |
| Casilla de privacidad | Obligatoria: registra la lectura del aviso |
| Casilla de condiciones | Obligatoria: registra la aceptación de las condiciones |
| Casilla de marketing | Opcional y separada: no condiciona el uso esencial |
| Botón **Continuar** | Registra las elecciones y, si están completas, abre el panel |

Las pestañas son seis: **General, Base de datos, Proyectos, Usuarios, Documentos legales, Actualizaciones**. Algunas opciones aparecen solo cuando la función correspondiente está activa en la instalación: el registro público, las delegaciones generalizadas y otras funciones cerradas o en verificación no deben prometerse como disponibles.

## Pestaña General

### Dirección del sitio

| Control | Efecto |
|---|---|
| Campo **Dirección del sitio** | Muestra la dirección definitiva de la instalación; puede ser de solo lectura |
| Botón **Vista previa** | Muestra en vista previa la dirección principal, la dirección de Admin y el origen que hay que autorizar para el acceso de Google, sin cambiar nada |
| ID de instalación portable | Un único ID para facilitar al propietario para la conexión Android de su casa: contiene los datos públicos de enrutamiento y verificación necesarios. Trátalo de todos modos como un dato para entregar solo al propietario, no para publicar ni reenviar a otros. |

Cambiar la dirección no se hace modificando este campo: requiere el procedimiento de migración con el operador.

### Soporte

| Control | Efecto |
|---|---|
| Campo **Correo electrónico de soporte** | Dirección local para las notificaciones; puede quedar vacío si no ofreces soporte por correo electrónico |
| Indicación de envío de correo | Dice si el envío está listo o falta la configuración |
| Botón **Aplicar** | Guarda la dirección; desactivado hasta que los datos estén cargados |

Configurar un correo electrónico de soporte no crea un rol de soporte ni concede acceso a las casas.

### Gestor local, alojamiento y copias declaradas

Estos datos alimentan los documentos legales locales y deben describir la realidad.

| Control | Efecto |
|---|---|
| Menú **Tipo de gestor** | Elige entre **Persona física** y **Empresa** |
| Campos **Nombre**, **Dirección**, **Contacto de privacidad**, **Datos de registro** | Identifican a quien gestiona la instalación |
| Campos **Proveedor de alojamiento**, **País de la base de datos**, **País de las copias de seguridad** | Declaran dónde están la instalación, los datos y las copias de seguridad |
| Campo **Días de conservación de las copias de seguridad** | Declara los días de conservación, de 0 a 3650 |
| Menú **Mecanismo de transferencia** | Elige entre por definir, espacio económico europeo, decisión de adecuación, cláusulas contractuales tipo, ambas u otro |
| Campo **Referencia de la transferencia** | Detalle del mecanismo elegido |
| Botón **Aplicar** | Guarda los datos del gestor y del alojamiento; desactivado si la gestión legal no está activa |

Estos campos declaran la situación en los documentos: no crean copias de seguridad, no las restauran y no mueven datos.

## Pestaña Base de datos

Sirve para verificar y, solo cuando esté permitido, actualizar la conexión con la base de datos. No es una herramienta para explorar ni modificar los datos de las casas.

| Control | Efecto |
|---|---|
| Campos **Host**, **Puerto**, **Nombre de la base de datos**, **Usuario de la base de datos** | Parámetros de conexión; todos obligatorios |
| Campo **Contraseña de la base de datos** | Campo enmascarado: no muestra la existente y se vacía después del envío |
| Botón **Probar** | Verifica los parámetros introducidos sin aplicar el cambio |
| Botón **Actualizar base de datos** | Aplica los nuevos parámetros tras una confirmación explícita; desactivado cuando la actualización no está permitida |
| Mensaje de estado | Informa del resultado de la prueba o del guardado |

Prueba siempre antes de actualizar, ten a mano los parámetros anteriores y una copia de seguridad verificada: un cambio erróneo puede hacer que la instalación sea inaccesible. Nunca introduzcas los datos de otra instalación y nunca comuniques la contraseña a familiares ni instaladores.

## Pestaña Proyectos

### Preparación y registro

El registro de nuevos proyectos está **cerrado por defecto** y, en muchas instalaciones, permanece cerrado o controlado hasta que se anuncie la distribución. No lo presentes como disponible si el interruptor no está activo.

| Control | Efecto |
|---|---|
| Botón **Preparar estructura de proyectos** | Visible solo cuando hace falta en una instalación existente: prepara de forma aditiva la estructura para varios proyectos, preservando los datos; no abre el registro ni transfiere la propiedad |
| Botones **Cancelar** / **Aplicar** en la confirmación | Cancelan o aplican la preparación |
| Texto de estado del registro | Dice si el registro está abierto o cerrado |
| Interruptor **Permitir registro público** | Abre o cierra nuevos proyectos en esta instalación; permanece desactivado hasta que los documentos legales requeridos estén publicados. Al apagarlo, los proyectos existentes no se borran |

Cada nuevo registrado, cuando el registro está activo, recibe una casa vacía y separada, sin dispositivos ni contenidos copiados de otros, y no se convierte en administrador.

### Modo y direcciones autorizadas

Esta parte aparece solo cuando está presente la política de direcciones autorizadas.

| Control | Efecto |
|---|---|
| Menú **Modo** | Elige entre **Registro abierto** y **Solo direcciones autorizadas** |
| Campo **Correo electrónico** | Dirección de Google que hay que autorizar; obligatorio |
| Campo **Vencimiento** | Fecha a partir de la cual la autorización ya no es válida; obligatorio |
| Campo **Zona horaria** | Zona con la que interpretar el vencimiento; obligatorio |
| Botón **Añadir** | Inserta la dirección en la lista |
| Campos de fecha y zona de una fila existente | Permiten modificar el vencimiento y la zona de esa dirección |
| Botón **Renovar** | Guarda el nuevo vencimiento; no reactives en silencio una autorización revocada por seguridad |
| Botón **Revocar** | Pide confirmación y revoca la autorización; desactivado si ya está revocada |

Cada fila muestra también el estado: en espera, activo, vencido o revocado. El vencimiento o la revocación deben bloquear los accesos vinculados, sin borrar automáticamente el proyecto y las pruebas históricas.

### Lista de proyectos y vencimientos de proyecto

| Control | Efecto |
|---|---|
| Fila de proyecto | Muestra el propietario y el identificador numérico estable del proyecto |
| Interruptor **Activo/Inactivo** | Activa o desactiva el proyecto tras confirmación; desactivado cuando no es modificable desde aquí. Desactivar no borra |
| Campo **Fecha** del vencimiento de proyecto | Configura el vencimiento de acceso de todo el proyecto; obligatorio |
| Campo **Zona horaria** | Zona con la que interpretar la fecha; obligatorio |
| Botón **Guardar** vencimiento | Pide confirmación y configura o renueva el vencimiento del proyecto |
| Botón **Revocar** vencimiento | Pide confirmación y elimina la concesión con vencimiento; desactivado si no hay vencimiento |

El vencimiento de proyecto afecta a toda la casa; el vencimiento de una dirección autorizada afecta a la persona individual. Ninguno de los dos borra el proyecto.

## Pestaña Usuarios

| Control | Efecto |
|---|---|
| Menú **Proyecto** | Filtra la lista: **Todos** o un solo proyecto |
| Texto de estado | Explica si la gestión de miembros está activa o la lista es de solo lectura |
| Fila de usuario | Muestra la cuenta, el proyecto, el rol —administrador, propietario, instalador o familiar— y el estado: activo, inactivo, deshabilitado o eliminado |
| Interruptor de habilitación | Apagarlo deshabilita a la persona, encenderlo la reactiva; aparece solo cuando es modificable |
| Botón **Eliminar** | Inicia la eliminación de la pertenencia; aparece solo cuando es modificable |

La deshabilitación, la reactivación y la eliminación abren una ventana de confirmación:

| Control | Efecto |
|---|---|
| Campo **PIN** | PIN numérico obligatorio como confirmación de la operación |
| Botón **Cancelar** | Cierra sin modificar nada |
| Botón **Aplicar** | Ejecuta la operación elegida |

Los propietarios y administradores no se pueden deshabilitar ni eliminar desde estos controles, y no se puede eliminar al único administrador desde esta interfaz. La eliminación debe revocar de inmediato autorizaciones, sesiones y dispositivos vinculados, conservando solo las pruebas históricas requeridas.

También el propietario de una casa tiene una vista de miembros limitada a su propio proyecto, con los mismos interruptor, botón de eliminación y confirmación con PIN. Quien entra como instalador ve solo su propio rol y los límites de su acceso, no la lista gestionable.

## Pestaña Documentos legales

Gestiona los documentos **locales** de la instalación. Los documentos oficiales del autor permanecen separados y no modificables localmente; los textos en borrador no deben presentarse como vigentes.

| Control | Efecto |
|---|---|
| Estado del documento | Muestra la versión y la fecha de publicación, o borrador o no disponible |
| Menú de tipo de documento | Elige entre **Aviso de privacidad**, **Condiciones de uso** y **Marketing** |
| Áreas de texto por idioma | Texto del documento en italiano, inglés, francés, español y alemán; desactivadas si la gestión legal no está activa |
| Sección **Vista previa** | Muestra el texto resultante en los cinco idiomas, con los datos del gestor insertados |
| Botón **Guardar borrador** | Guarda sin publicar |
| Botón **Publicar** | Hace vigente la nueva versión; las versiones anteriores y las aceptaciones históricas permanecen inmutables |

La privacidad y las condiciones completas y publicadas son necesarias antes de abrir el registro; el marketing sigue siendo opcional para el usuario. Una modificación sustancial puede requerir una nueva lectura o aceptación. Si las plantillas no describen correctamente la instalación, detente y haz que un profesional las revise.

### Pruebas de aceptación

| Control | Efecto |
|---|---|
| Lista de cuentas | Muestra para cada cuenta el rol y el estado de las elecciones sobre privacidad, condiciones y marketing, con versión y fecha cuando están presentes |
| Botón **Exportar todo** | Descarga las pruebas de aceptación de todas las cuentas |
| Botón de exportación por fila | Descarga las pruebas de la cuenta individual, cuando está presente |

Las exportaciones contienen datos personales y pruebas legales: consérvalas en un lugar protegido, no se las envíes a familiares ni instaladores y no las publiques.

## Pestaña Actualizaciones

| Control | Efecto |
|---|---|
| Fila **Versión instalada** | Muestra la versión actualmente en uso |
| Fila **Versión disponible** | Muestra la última versión compatible detectada, o un guion si es desconocida |
| Estado y fecha de verificación | Dicen si hay una actualización, si ya está actualizado, es incompatible o no está disponible, y cuándo se comprobó |
| Sección **Notas de la versión** | Muestra las notas, solo si están presentes |
| Botón **Comprobar** | Fuerza una nueva verificación; desactivado durante una operación en curso |
| Botón **Descargar** | Descarga y prepara el paquete oficial disponible; preparar todavía no instala |
| Campo **Archivo del paquete** | Acepta solo el tipo de archivo previsto, para la carga manual |
| Botón **Cargar** | Envía el paquete elegido para su verificación y preparación |
| Botón **Instalar actualización verificada** | Tras la confirmación, pone en cola el paquete verificado para la instalación local cualificada; el sitio podría entrar en mantenimiento |

Usa solo paquetes oficiales verificados: un archivo no es fiable solo por su tipo. Antes de actualizar hacen falta una copia de seguridad restaurable y un aviso a los usuarios. La actualización automática sin intervención no debe prometerse: el navegador prepara y pone en cola, la aplicación corresponde al proceso local del alojamiento cualificado. Detalles en [Actualizaciones y migración](aggiornamenti-e-migrazione).
