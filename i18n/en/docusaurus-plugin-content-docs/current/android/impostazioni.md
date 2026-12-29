---
title: "App settings"
description: "Three-tab structure of the Android settings and complete General tab — project ID, local AI, biometrics, screen, storage and diagnostics."
sidebar_position: 4
---

# App settings

They open with a **long press of the Volume + button** from the dashboard (with unlocking first, if the protected screensaver is active).

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

The dashboard shows authorized plugins with available devices or features. If it is empty, check your account and ask the owner to check the plugins. You can change your language, theme and notification preferences. The owner manages the home configuration.

In app settings you can enable biometric unlock for this account, home and device. Android accepts biometrics enrolled on the device. On a shared phone, use the PIN if others have enrolled fingerprints. A new PIN or changed fingerprints may require re-enrollment.

## Owner

The top bar is fixed: it shows the app name with the installed version and two buttons.

| Button | Effect |
|---|---|
| **"Close"** | Exits **without saving** pending changes. |
| **"Save"** | Validates and applies everything; the outcome appears at the top (✓ all good, ⚠ something to correct). |

Every section has an **information icon** that opens the explanation in plain language. Access to technical settings may be limited by your account role: to modify already associated hardware, active Google sign-in and unlocked PIN are needed.

## The three tabs

| Tab | When it appears | Content |
|---|---|---|
| **General** | Always | Project ID, local AI, storage, diagnostics, security/biometrics, screen, Android Auto (if enabled). |
| **Shelly** | Only on tablet (not phone) and with the plugs plugin enabled | Battery charging optimisation, low battery alert, history. See [Tablet and battery](./tablet-e-batteria.md). |
| **Dahua** (or **Bridge AI** if the cameras plugin is not enabled) | Only if the device is enabled for local AI | Cameras, motion notifications, camera bridge. See [Cameras and motion](./telecamere-e-movimento.md). |

If a tab is missing, the corresponding function is not enabled for your home/device.

## General tab

### Project ID

| Control | Effect |
|---|---|
| **Project ID** | Identifying number of the home, selectable and copyable. Only visible after Google sign-in and PIN unlocking (otherwise "Sign in and unlock the dashboard to view the ID" appears). Useful to give to support. |
| **"Connect with ID"** button | Only appears on existing installations not yet verified: verifies the identity of the current home by comparing the fingerprint (see [First launch](./primo-avvio.md)), without resetting hardware or local data. |

### Local AI (entry)

Only visible on eligible devices.

| Control | Effect |
|---|---|
| **"Device enabled for local AI"** button (with device name) | Opens the single-option choice: **"No device"** or **this device**. Enabling this device makes it the home's AI tablet and makes the cameras/bridge tab and the models button appear; disabling it hides them. |
| **"Compatible models and Automations"** button | Opens local AI model management (see [Local assistant](./assistente-locale.md)). |

### Security — biometric unlocking

The status is written plainly: enabled, disabled, or strong biometrics not available on this device (in that case the PIN is used).

| Button | Effect |
|---|---|
| **"Enable biometric unlocking"** | Asks for the 6-digit PIN ("Confirm Home Control PIN", masked field, **Cancel**/**Continue** buttons), then Android biometric verification. Activation is immediate, independent of "Save". |
| **"Disable biometric unlocking"** | Asks for confirmation, reminding you that the traditional PIN remains available. |

Biometrics are optional, only apply on this device (fingerprint or other strong biometrics) and do not replace the PIN: the PIN remains verified by the home and always available as an alternative with "Use PIN". If the home PIN changes, biometrics are disabled and must be re-enabled here.

### Screen and brightness

| Control | Values (default) | Effect |
|---|---|---|
| **Normal (%)** | 1–100 (80) | Brightness during use. |
| **Rest (%)** | 0–100 (20) | Brightness at rest, the same day and night. |
| **Daytime opacity (%)** | 0–100 (100) | Intensity of texts, icons, weather and battery of the screensaver during the day, without changing display brightness. |
| **Night-time opacity (%)** | 0–100 (70) | As above, at night. |
| **Inactivity before rest (seconds)** | 5–3600 (60) | After how many seconds without touches rest or the screensaver starts. |
| ☑ **Turn off the screen with Android instead of dimming it** | Off by default | Delegates switching off to Android. Excludes the screensaver with clock. |
| ☑ **Screensaver with clock and weather (touch to unlock)** | Off by default | Enables the screensaver described in [Everyday use](./uso-quotidiano.md). Excludes native switching off: enabling one disables the other. |
| ☑ **Require authentication to exit the screensaver (PIN or biometrics)** | On by default | Touching locks the session and requires unlocking. If biometrics are not available, the wording indicates "always PIN". |

The screensaver works with the app open; Android can still suspend it.

### Storage management

Shows how much space the app occupies and allows prudent cleaning of old temporary files only.

| Item | Meaning / effect |
|---|---|
| **Device space** table | Total Android space, app size, user data, cache and free space. |
| **Detected files detail** | Estimate by category: downloaded AI models, protected cache of AI engines, feedback and protected AI references, dashboard, remote camera session files, configurations, other cache/other data. Downloads saved outside the app are not included. |
| Automatic cleaning status | Indicates daily cleaning and the last run, with files removed and space freed. Android may postpone automatic cleaning. |
| **"Refresh space"** button | Re-reads the displayed values. |
| **"Clean temporary files over 7 days old"** button | Immediate removal of unused temporary files over 7 days old only. Models, AI cache, feedback, references, configurations, histories and unknown files are **protected** and are not touched. |

### App diagnostics (overview)

The diagnostics section is intended for support: app log, limited retention over time, sending the log by email to the recipient configured on the Web and deleting the history. Detailed controls appear in developer mode; the **"Developer centre"** button remains reachable even with the mode off, if your role supports it. Only enable these functions at support's request: see [Permissions and diagnostics](./permessi-e-diagnostica.md).

### Android Auto

If enabled for your home/device, at the bottom of the General tab you will find the authorisation section for the car: choice of gates/overhead doors, duration and revocation. It is described in [Android Auto](./android-auto.md).
