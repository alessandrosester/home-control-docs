---
title: "Permissions and diagnostics"
description: "Android permissions requested and why, consequences if denied, developer centre, technical status of the home and attachments for support."
sidebar_position: 9
---

# Permissions and diagnostics

## Android permissions: why they are needed

The app asks for few permissions, only when a function requires them. No location, contacts, SMS or permanent gallery permission is requested: photos, videos, models and reports pass through the Android file pickers, one at a time, chosen by you.


:::important On installation
For reliable notifications, as soon as you install the app enable the **notification permission**, set battery use to **Unrestricted** (remove battery optimisation/restrictions for Home Control) and allow **background use**: Android Settings › Apps › Home Control › Notifications / Battery. Without these permissions Android may delay or suspend alerts.
:::

| Permission | When it is requested | Why it is needed / if you deny it |
|---|---|---|
| **Internet** | Always (system) | Dashboard, notifications, remote cameras, model downloads. Without a network the app shows the "Network not available" screen. |
| **Network state** | Always (system) | Detect the absent network and reconnect automatically. |
| **Notifications** | At the first function that uses them (e.g. battery optimisation) | Motion, automation and battery alerts. Without permission, no visible alert. You can adjust sound and importance per channel in Android settings. |
| **Microphone** | At first use of the voice assistant | On-device speech recognition. Without it, no voice commands. |
| **Biometrics** | When enabling biometric unlocking | Unlocking with fingerprint or strong biometrics. The PIN alternative always remains present. |
| **Foreground service** (declared special use) | With tablet battery control or camera bridge enabled | Charging control and sending frames requested by authorised browsers, with a persistent notification declaring the function. |
| **Automatic start on switch-on** | System | Restore battery control and bridge after the tablet restarts. |
| **Brief keep-active** (wake lock) | System | Complete brief operations (alerts and services) without interruptions. |

Connecting to the home always requires the secure connection (HTTPS); unencrypted traffic is only allowed towards older-generation cameras on the local home network. Android automatic backup of app data is disabled.

## Roles and visibility

What you see depends on your role and the plugins enabled on the Web side:

| Role | What they can do in the app |
|---|---|
| **Ordinary / delegated user** | Dashboard, notifications, Android Auto if authorised and enabled. Technical settings limited or hidden. |
| **Installer / home administrator** | Home connection, hardware, cameras, tablet battery, bridge, AI models, technical status. |
| **Developer mode** | Advanced diagnostics, logs and tests. Only to be enabled at support's request and disabled afterwards. |

Plugins off on the Web ⇒ corresponding sections absent in the app. Phone and tablet show different tabs. When changing account or home, authorisations and hardware are not transferred silently: explicit re-association is needed, to protect the previous home.

## Developer centre (only at support's request)

The **"Developer centre"** window is reached from [Settings](./impostazioni.md) › General even with the mode off, if your role supports it. It is used to collect a technical report when support asks for it.

| Control | Effect |
|---|---|
| ☑ **Developer mode** | Unlocks diagnostic controls in the settings. |
| ☑ **Detailed log (60 minutes)** | Time-limited detailed log; only enabled with developer mode on. |
| **"Apply"** button | Applies the two choices above. |
| **Search** field | Searches for text inside the report. |
| Report (Web diagnostics + local diagnostics) | Selectable text with app and battery logs. |
| **"Retry"** | Regenerates the report. |
| **"Copy"** | Copies the report to paste where support asks. |
| **"Download"** | Saves the report to a file chosen by you ("Report saved"). |
| **"Share"** | Opens Android sharing. |
| **"Close"** | Closes the window. |

In the General tab, in developer mode, you also find: ☑ **Enable full App log (launch, dashboard, network errors)** checkbox (on by default), **Keep diagnostics for (days, 1–90)** field (default 14), **"View full App log"**, **"Send full log by email"** (with confirmation explaining the recipient configured on the Web and requirements: Google sign-in, PIN unlocked, verified email; with protection against repeated sends close together) and **"Delete diagnostic log"** (with confirmation, deletes the history on the device).

Exported reports are cleaned of secrets, but may contain times, device names and event history: only send them **to official/trusted support**.

## Technical status of the home

If your role allows it, from the Web side the **"Technical status of the home"** window opens: configured integrations, technical status, associated devices (name, service, group), operations log (date, service, operation, outcome) and possible **quarantined hardware** warning, which requires explicit re-association (this happens for example after a change of home/server). **"Close"** button to exit; if the window is not available for your role, a dedicated message appears.

## Helping support (without risks)

| What to communicate | Where you find it |
|---|---|
| **Project ID** of the home | Settings › General, after sign-in and PIN unlocking. |
| Installed **app version** | Top bar of the Settings. |
| **Photo or video of the problem** | From the dashboard, voluntary attachments (maximum 3 files) via the Android picker. |
| **Log or technical report** | Only if support asks for it: sending by email to the recipient configured on the Web, or copy/download/share from the developer centre. |

Never send anyone your PIN, camera passwords or credentials: official support will not ask you for them.
