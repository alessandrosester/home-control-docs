---
title: "Everyday use"
description: "Full-screen dashboard, gesture for settings, screensaver with clock and weather, notifications and Android channels."
sidebar_position: 3
---

# Everyday use

## The dashboard

The main screen is the **full-screen home dashboard**: contents, areas and controls are the same as on the Web side (gates, overhead doors, cameras, lights and so on, depending on the plugins enabled for your home). The app loads it from your installation's site.

| Gesture / action | Effect |
|---|---|
| **Long press on the page** | Reloads the dashboard. Useful if a section seems not up to date. |
| **Long press of the Volume + button** | Opens the app **Settings**. If the protected screensaver is active, it first starts unlocking with PIN/biometrics. |
| **Tap on a motion notification** | Opens the event detail, after any unlocking and network recovery. |

:::tip
There is no fixed button for the app settings: the gesture to remember is the **long press of Volume +**. It is designed this way so as not to clutter the dashboard, especially on the wall tablet.
:::

From the dashboard, when enabled for your home/device, you can also open: technical settings, technical status of the home, Android Auto authorisation, camera bridge association, voice assistant, camera recordings and motion history. For support you can voluntarily attach photos or videos (maximum 3 files) chosen with the Android picker: no permanent access to the gallery.

Brightness and rest follow the [screen settings](./impostazioni.md): after the set inactivity, brightness drops or the screensaver starts.

## Screensaver with clock and weather

Typical of the wall tablet, if enabled for your device. It shows:

- time in large type;
- weather icon and temperature, current conditions and location (if available; otherwise "Weather not available");
- humidity and battery of the weather sensor, if available;
- tablet battery percentage, with a different colour while charging;
- the text **"Touch to unlock"**.

The weather updates periodically. On touch:

| Situation | Effect |
|---|---|
| Authentication required | The session is locked and the PIN screen (or biometrics) appears. Status messages guide the phases ("Preparing PIN unlock…", "Opening PIN screen…"); in the event of an error the app invites you to retry. |
| Authentication not required | Touching wakes the dashboard directly. |

Day/night palettes and opacity are adjusted separately in the screen settings; rest brightness is single. The screensaver works with the app open: Android can still suspend it according to its energy saving rules.

## Notifications

The app uses **three separate Android notification channels**, each with sound and importance adjustable in the app's Android settings (Android Settings › Apps › Home Control › Notifications):

| Channel | Content |
|---|---|
| **Home Control · Automations** | Alerts from automatic controls of gates and overhead doors. |
| **Home Control · Motion** (cameras) | Alerts for detected people and vehicles, with photo when available. |
| **Home Control · Tablet battery alerts** | Tablet battery below threshold and test notifications. |

Good to know:

- The Android **notifications permission** is requested when needed (for example when enabling tablet battery optimisation). Without permission, alerts do not appear.
- Motion notifications can include a **photo preview**: tapping them opens the event detail (see [Cameras and motion](./telecamere-e-movimento.md)). In the history you also see whether the photo was attached and, if a notification was not sent, the reason (outside time window, interval between alerts active, category disabled, no recipient).
- The tablet low battery alert reaches devices authorised for automations; on the phone you can enable the notification flash in Android settings.
- If enabled, a notification also arrives for **new compatible local AI models** or updates (see [Local assistant](./assistente-locale.md)).
- Background services (battery control, camera bridge) show a **discreet persistent notification** declaring the active function: this is normal and is required by Android.
- Photo previews may also be visible on the lock screen, depending on your Android settings: assess channel by channel what to show.
