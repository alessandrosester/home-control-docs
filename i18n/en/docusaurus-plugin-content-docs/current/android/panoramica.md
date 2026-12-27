---
title: "Android app — overview"
description: "What the Home Control Android app is for, the difference between phone and tablet, product philosophy, requirements and languages."
sidebar_position: 1
---

# Android app — overview

The Android app is the **mobile and wall-mounted gateway** to your Home Control home. It shows your installation's dashboard, protects it with Google sign-in and the home PIN, and adds the features that only an Android device in the home can offer: notifications with photos, local cameras, tablet charging control, voice assistant and local artificial intelligence on the tablet, and — if enabled for your home/device — Android Auto.

:::info
Some features described in this section only appear if they are enabled for your home/device: they depend on the plugins enabled on the Web side, your account role and the type of device (phone or tablet). If an item is not present, it usually means that feature is not enabled for you.
:::

## One device, one role

| Device | Typical role | What else it does |
|---|---|---|
| **Phone** | Control remotely and receive alerts | Motion notifications with photos, automation and battery alerts, Android Auto authorisation if enabled |
| **Tablet in the home** | Wall Panel and local "brain" | Screensaver with clock and weather, camera bridge to the Web, local image analysis, battery charging control via a smart plug |

Technical settings only appear where they make sense: for example, the tablet battery tab is not there on the phone, and the camera sections only appear on the device enabled for local AI.

## Product philosophy

- **Layered security.** The connection to the home is verified with a fingerprint to compare with the one provided by the administrator; Google sign-in takes place in the external browser; the home PIN is verified by the home itself; biometrics are optional and only apply on that device. Special authorisations (Android Auto, camera bridge, battery plug) are limited and revocable.
- **Privacy in the home.** Camera credentials remain protected on the device; images only leave the home when an authorised browser requests them or as a notification preview. Local AI processes images on the tablet. Android automatic backup of app data is disabled.
- **No surprises.** Every settings section has an information icon that explains in plain language what it does. Delicate operations ask for confirmation and explain the consequences before carrying them out.
- **Honest status.** If the network is missing or the home does not respond, the app says so clearly and blocks commands, instead of pretending everything is working.
- **Hardware under control.** If you change home/server, hardware authorisations are not transferred silently: they must be confirmed again explicitly.

Home Control is not a certified alarm or an emergency system: it is a help for viewing and controlling the home, always to be used alongside manual access and independent physical measures.

## What you need

| Requirement | Why |
|---|---|
| Installation ID and secure address (HTTPS) of the home | Provided by the administrator/Installer, needed for the first connection |
| Google account authorised for that home | It is the identity you use to enter the dashboard |
| 6-digit home PIN | Second level of protection, configured on the Web side |
| Network connection (home Wi-Fi or mobile data) | To reach the dashboard and receive notifications |
| Tablet in the home (optional) | For wall Panel, camera bridge, local AI and controlled charging |

## Languages

The interface is available in **Italian, English, French, Spanish and German**. The language follows your account/dashboard preference when available, otherwise the system language; if the system language is not among those supported, the app uses Italian. Notifications and — if enabled — Android Auto also follow the chosen language. Some minor windows may not yet be translated into all languages.

## Where to start

1. [First launch and connecting to the home](./primo-avvio.md)
2. [Everyday use](./uso-quotidiano.md)
3. [Settings](./impostazioni.md)
