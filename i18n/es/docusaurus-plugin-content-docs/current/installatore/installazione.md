---
title: "Instalación"
description: "Escenarios, requisitos previos y asistente de primera instalación de Home Control, cuando la distribución está autorizada."
sidebar_position: 1
---

# Instalación

:::caution Distribución autorizada
Esta página describe el procedimiento previsto para quien recibe Home Control a través de una **distribución autorizada**. La wiki por sí sola no autoriza a obtener, copiar, instalar para terceros ni redistribuir el software, y no contiene descargas del software. Algunos procedimientos de distribución independiente todavía están **en verificación**: si un paso no está disponible en tu instalación, detente y pregunta a quien te la ha proporcionado, sin buscar atajos.
:::

No hace falta programar: la primera instalación se realiza con un asistente guiado. Pero sí hacen falta preparación, datos reales y la posibilidad de detenerse si algo no cuadra. Home Control no es una alarma certificada ni un sistema de emergencia: deja siempre un acceso manual y medidas físicas independientes.

## Escenarios posibles

| Escenario | Qué significa | Quién hace qué |
|---|---|---|
| Casa ya lista | Alguien ya ha preparado la instalación y te invita como propietario, familiar o instalador de una casa | Tú accedes con tu cuenta de Google y el PIN de la casa; no reinstalas nada |
| Nueva instalación autorizada | Un operador de confianza prepara un espacio nuevo y vacío y te entrega los datos para el asistente guiado | Tú completas los siete pasos y te conviertes en administrador de esa instalación y propietario de la primera casa |
| Instalación existente que corregir | La casa ya funciona, pero hay algo que arreglar | No se repite la primera instalación: se usan la administración, el diagnóstico y la copia de seguridad |
| Distribución a terceros | Querrías instalar Home Control para otras personas u ofrecérselo a otros | No lo promete esta wiki: hace falta una autorización explícita y procedimientos verificados |

Una misma persona puede tener roles distintos en casas distintas. Ser administrador de una instalación no da acceso a las casas de los demás; ser instalador de una casa no permite administrar toda la instalación.

## Requisitos previos generales

Antes de empezar, el operador que prepara la instalación debe haber predispuesto:

- una dirección del sitio definitiva, accesible con una conexión segura (HTTPS) válida;
- un espacio de alojamiento adecuado, con una **base de datos dedicada y vacía** y su usuario dedicado: nunca la base de datos de otra aplicación o de otra casa;
- un área privada, fuera de las páginas públicas, para la configuración, las claves y las copias de seguridad;
- un paquete oficial íntegro y verificado, obtenido solo a través de la distribución autorizada;
- un **código de un solo uso** de instalación, entregado en privado por el operador, para usar dentro de su breve validez y que nunca debe compartirse ni registrarse;
- la posibilidad de crear, en un proyecto de Google propio, el acceso de Google para esta instalación;
- una cuenta de Google personal, protegida también con la verificación en dos pasos, que se convertirá en administradora;
- los datos reales de quien gestiona la instalación: gestor, alojamiento, país de la base de datos y de las copias de seguridad, plazos de conservación, contacto para la privacidad y posible correo electrónico de soporte;
- un plan de copias de seguridad y restauración ya probado en una copia aislada.

Si falta aunque sea uno solo de estos elementos, no empieces. Que una página de instalación sea accesible no significa que cualquiera pueda reclamar la instalación: sin un código de un solo uso válido, el procedimiento no continúa.

## Preparación desde el navegador

Desde Web 1.7.50 no hacen falta línea de comandos ni ajustes del servidor.

1. Sube el contenido de la carpeta `webroot` del paquete a la carpeta pública de tu alojamiento.
2. Abre el sitio. La primera página comprueba PHP, extensiones, HTTPS y carpetas e indica qué falta.
3. Pulsa el botón para crear la carpeta privada junto a la pública.
4. Con el gestor de archivos del alojamiento abre `setup-code.php` en la carpeta privada, copia el código y pégalo en la página. El código demuestra que el alojamiento es tuyo.

Si el alojamiento no permite una carpeta junto a la pública, un operador debe preparar la instalación.

## Asistente guiado en siete pasos

El asistente muestra siempre en qué paso estás y señala los errores de forma genérica, sin exponer datos privados. La interfaz está predispuesta en italiano, inglés, francés, español y alemán.

### Paso 1 — Idioma y código de un solo uso

| Control | Efecto |
|---|---|
| Menú **Idioma** | Elige el idioma del asistente entre inglés, italiano, alemán, español y francés |
| Botón **Elegir idioma** | Aplica el idioma elegido |
| Campo **Código de instalación de un solo uso** | Campo enmascarado y obligatorio: acoge el código privado entregado por el operador |
| Botón **Continuar** | Verifica el código y reserva la instalación para este procedimiento; con un código no válido no se continúa |

### Paso 2 — Verificación de la cuenta de Google

Aquí vinculas la cuenta de Google que administrará la instalación. Las instrucciones en pantalla guían en la creación del acceso de Google para esta instalación: hay que copiar exactamente el origen autorizado mostrado, y **nunca debe introducirse el secreto** del acceso de Google.

| Control | Efecto |
|---|---|
| Campo de solo lectura **Origen autorizado** | Muestra el valor exacto que hay que copiar en la configuración de Google |
| Campo **Identificador de acceso de Google** | Campo obligatorio en el que pegar el identificador creado para esta instalación |
| Botón **Continuar** | Guarda el identificador y muestra el botón de acceso de Google |
| Botón de acceso de Google | Inicia la verificación de la identidad con la cuenta elegida |
| Mensaje de espera | Indica que el asistente está esperando el acceso de Google |

Si repites la verificación más adelante, debe ser la misma cuenta de Google ya vinculada al asistente: una cuenta distinta se rechaza.

### Paso 3 — Documentos oficiales

| Control | Efecto |
|---|---|
| Sección desplegable **Licencia oficial** | Muestra el texto completo de la licencia, de solo lectura |
| Sección desplegable **Condiciones de uso** | Muestra el texto oficial mostrado en esta fase, de solo lectura |
| Casilla **Acepto la licencia y las condiciones oficiales** | Obligatoria: sin marcarla no se continúa |
| Botón **Continuar** | Registra la aceptación vinculada a tu cuenta y a la versión de los documentos mostrados |

Los documentos oficiales están separados de los documentos locales de tu instalación y no se modifican localmente. Si un texto está indicado como borrador o en revisión, no debe presentarse a otros como ya vigente.

### Paso 4 — Base de datos dedicada y vacía

El asistente verifica solo que la conexión funcione, que los permisos sean suficientes y que la base de datos esté vacía. Una base de datos ya usada por otra cosa no es idónea.

| Control | Efecto |
|---|---|
| Campo **Host** | Dirección de la base de datos proporcionada por el operador; obligatorio |
| Campo **Puerto** | Puerto de la base de datos; obligatorio, con un valor inicial ya propuesto |
| Campo **Nombre de la base de datos** | Nombre de la base de datos dedicada y vacía; obligatorio |
| Campo **Usuario** | Usuario dedicado a esa base de datos; obligatorio |
| Campo **Contraseña** | Campo enmascarado y obligatorio; no debe comunicarse a familiares ni instaladores de la casa |
| Botón **Continuar** | Realiza las comprobaciones y avanza solo si la base de datos es idónea y está vacía |

### Paso 5 — Datos de la instalación y del gestor

Estos datos alimentan los documentos locales de privacidad y condiciones: deben describir la realidad, no ser inventados ni copiados de otra instalación.

| Control | Efecto |
|---|---|
| Campo de solo lectura **Dirección del sitio** | Muestra la dirección definitiva fijada por el operador; no se cambia aquí |
| Menú **Tipo de gestor** | Elige entre **Persona física** y **Empresa** |
| Campos **Nombre**, **Dirección**, **Contacto de privacidad** | Identifican a quien gestiona la instalación; obligatorios |
| Campo **Datos de registro** | Datos de la actividad, si son aplicables; opcional |
| Campo **Correo electrónico de soporte** | Dirección local para las notificaciones; opcional y no crea ningún acceso a las casas |
| Campos **Proveedor de alojamiento**, **País de la base de datos**, **País de las copias de seguridad** | Declaran dónde están la instalación, los datos y las copias de seguridad |
| Campo **Días de conservación de las copias de seguridad** | Declara durante cuántos días se conservan las copias |
| Menú **Mecanismo de transferencia** | Declara la base de la transferencia de datos: espacio económico europeo, decisión de adecuación, cláusulas contractuales tipo, ambas, otro o por definir |
| Campo **Referencia de la transferencia** | Detalle o referencia del mecanismo elegido |
| Botón **Continuar** | Genera la vista previa de los documentos locales que hay que revisar |

Declarar el alojamiento y las copias de seguridad en los documentos no crea copias ni las restaura: la protección real sigue siendo responsabilidad de quien gestiona la instalación.

### Paso 6 — Revisión de los documentos locales e inicio

Lee los documentos en todos los idiomas que vayas a usar. Si las plantillas no describen correctamente tu situación, interrumpe el proceso y haz que un profesional las revise antes de publicarlas.

| Control | Efecto |
|---|---|
| Secciones desplegables de los documentos locales | Muestran la privacidad y las condiciones locales en cada idioma |
| Casilla **He verificado y autorizo la publicación** | Obligatoria: confirma la revisión y la autorización para publicar |
| Casilla **He leído el aviso de privacidad local** | Obligatoria |
| Casilla **Acepto las condiciones de uso locales** | Obligatoria |
| Botón **Volver a los ajustes** | Vuelve al paso 5 sin iniciar nada |
| Botón **Inicializar instalación** | Inicia la inicialización solo de la base de datos dedicada y vacía; no sobrescribe ni borra datos existentes |

### Paso 7 — Finalización

| Elemento | Significado |
|---|---|
| Título **Instalación completada** | La primera casa está lista y el registro permanece cerrado |
| **Identificador del proyecto** | Número estable que reconoce la casa; no es una contraseña y no concede acceso |
| Enlace **Abrir Admin** | Lleva al panel de administración de la instalación |

Al terminar, la cuenta de Google verificada es administradora de la instalación y propietaria de la primera casa. El área de la casa permanece separada y requiere acceso de Google y PIN.

## Nueva verificación y bloqueos

En los pasos del 3 al 6 está presente el botón **Verificar de nuevo Google**. Vuelve al paso 2 y descarta los datos de la base de datos y las aceptaciones recopilados, para no conservar secretos ni consentimientos más allá de una nueva verificación de identidad; el idioma, el código y la cuenta ya vinculada permanecen ligados al asistente.

| Situación | Qué hacer |
|---|---|
| Asistente no disponible o bloqueado | Contacta con quien gestiona el alojamiento; no fuerces nuevos intentos |
| Instalación ya existente | No se reinicializa: usa la administración y el diagnóstico |
| Interrupción durante el inicio | No borres datos ni configuraciones para reintentarlo: hace falta diagnóstico y restauración local por parte del operador |
| Base de datos no vacía o no idónea | Detente: hace falta una base de datos dedicada y vacía, preparada por el operador |
| Documentos locales no adecuados | Interrumpe el proceso y haz que se revisen antes de publicarlos |

## Activar las notificaciones

Las notificaciones pasan por un servicio central gestionado por el autor de Home Control. Abre Admin, pestaña **Notificaciones**, y copia el código de solicitud. Envíalo al autor: recibirás un código de activación válido solo para tu instalación. Pégalo en la misma página. Después inicia sesión desde la app Android en cada teléfono y permite las notificaciones.

## Justo después de la instalación

1. Entra en el panel Admin y verifica el proyecto, el estado y el registro cerrado.
2. Comprueba los datos del gestor, el soporte, el alojamiento y las copias de seguridad declarados.
3. Vuelve a leer los documentos locales publicados en los idiomas utilizados.
4. Entra en el área de la casa, protege el PIN y completa la guía inicial de la casa vacía.
5. Conecta una integración cada vez, verificando la cuenta del fabricante, los permisos y el estado antes de la primera acción.
6. No abras el registro hasta que los documentos, las copias de seguridad, el soporte y las reglas de admisión estén listos.
7. Conserva fuera de las páginas públicas la configuración, las claves y las copias de seguridad; el código de un solo uso utilizado no debe reutilizarse ni compartirse.
