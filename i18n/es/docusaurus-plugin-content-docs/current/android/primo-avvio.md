---
title: "Primer inicio y conexión a la casa"
description: "Conectar la aplicación Android a tu casa con ID y huella, acceso de Google, PIN, biometría y qué ocurre sin red."
sidebar_position: 2
---

# Primer inicio y conexión a la casa

En el primer inicio, la aplicación aún no sabe a qué casa conectarse. La conexión se hace una sola vez, normalmente con la ayuda del instalador o del administrador de la casa, que facilita el **ID de instalación** y la **dirección segura (HTTPS)** de la casa.

## 1. Conectar con ID

La pantalla inicial muestra el título «Home Control» y el botón **«Conectar con ID»**, que abre la ventana de conexión. Si la cancelas, la pantalla permanece disponible para intentarlo de nuevo.

| Control | Efecto |
|---|---|
| Campo **ID de instalación** | Identifica la casa que hay que conectar; las letras se convierten automáticamente en mayúsculas. Cópialo exactamente como te lo ha facilitado el administrador. |
| Campo **URL HTTPS (obligatorio)** | Dirección segura de la casa. Sin este dato no se puede continuar. |
| Botón **«Verificar conexión»** | Comprueba que la casa responda y que su identidad coincida con el ID introducido. Durante la verificación, los campos se bloquean. |
| Botón **«Cancelar»** | Cierra la ventana sin guardar nada. |

Si algo va mal, la aplicación lo dice claramente: casa no accesible (comprueba la red), verificación de la identidad no superada (comprueba el código y la dirección), servicio de conexión no disponible (contacta con el administrador) o guardado no realizado.

## 2. Confirma la huella

Si la verificación se supera, aparece la ventana **«Confirmar conexión»** con la casa verificada y la **huella de la clave**: una secuencia de caracteres que identifica de forma unívoca tu casa.

:::warning
Compara siempre la huella con la facilitada por el administrador antes de confirmar. Es la protección contra conexiones a casas equivocadas o falsificadas. No conectes nunca el dispositivo a direcciones recibidas de desconocidos.
:::

| Botón | Efecto |
|---|---|
| **«Conectar con ID»** | Confirma y guarda la conexión. |
| **«Cancelar»** | Vuelve atrás sin guardar. |

Si estás **cambiando de casa/servidor** en un dispositivo ya conectado, un aviso explica que serán necesarios un nuevo acceso de Google y el PIN, y que las autorizaciones de hardware y Android Auto (si está activo) deberán confirmarse de nuevo. Las configuraciones locales no se transfieren automáticamente a una casa distinta.

## 3. Acceso de Google

Tras la conexión, una pantalla completa guía el acceso con la cuenta de Google autorizada para la casa.

| Botón | Efecto |
|---|---|
| **«Abrir Google en el navegador»** | Abre el navegador externo del dispositivo para acceder con la cuenta de Google autorizada y pulsar «Autorizar Home Control Android». La solicitud caduca después de **5 minutos**: si caduca, repite el procedimiento. |
| **«He autorizado · Verificar acceso»** | Aparece solo con una solicitud en curso: comprueba si se ha dado la autorización y activa la sesión en el panel. |
| **«Ajustes»** | Abre los ajustes técnicos de la aplicación; aparece solo si lo permite tu rol/dispositivo. |

Los mensajes en pantalla guían cada fase: preparación, espera de la autorización, verificación en curso, sesión en activación, solicitud caducada, red ausente, casa que no responde. Si en el dispositivo falta un navegador, la aplicación lo indica. En caso de error de acceso denegado, verifica que usas la cuenta de Google correcta y que la dirección de la casa es la segura facilitada por el administrador.

## 4. PIN de la casa y biometría

Tras el acceso de Google, el panel pide el **PIN de 6 dígitos** configurado para la casa. Al inicio, la aplicación cubre el panel hasta que se confirma la pantalla del PIN: ningún contenido es visible antes del desbloqueo.

Si has activado el **desbloqueo biométrico** (véase [Ajustes](./impostazioni.md)), aparece la solicitud de Android de huella u otra biometría fuerte con el título «Desbloquear Home Control» y el botón **«Usar PIN»** como alternativa. El PIN sigue siendo verificado por la casa en cualquier caso; si el PIN de la casa cambia, la biometría se desactiva y hay que reactivarla desde los ajustes.

Consejos prácticos:

- Elige un PIN de 6 dígitos no banal (evita fechas de nacimiento y secuencias obvias).
- Protege la cuenta de Google con la verificación en dos pasos: la cuenta de Google y el PIN son las llaves de casa.
- Si cedes o pierdes el dispositivo, haz que se revoquen el acceso y las autorizaciones desde el lado Web.

## 5. Si la red no está disponible

Sin red aparece una pantalla bloqueante **«Red no disponible»** que explica el problema (comprueba el Wi-Fi o los datos móviles; la reconexión es automática).

| Botón | Efecto |
|---|---|
| **«Reintentar»** | Vuelve a intentar la conexión de inmediato. |
| **«Ajustes»** | Abre los ajustes técnicos, si lo permite el rol/dispositivo. |

Los controles del panel permanecen bloqueados hasta que vuelve la red, para evitar comandos «en vacío». Variantes del mensaje indican conexión en curso o casa lenta, con reintento automático.
