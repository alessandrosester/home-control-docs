---
title: "Wall tablet and battery"
description: "Controlled tablet charging via a smart plug, thresholds, safety timer, low battery alert, history and use as a wall Panel."
sidebar_position: 6
---

# Wall tablet and battery

A tablet always connected to the charger stays at 100% for months, and the battery suffers. If the plugs plugin is enabled for your home, the **Shelly** tab in the settings (only on tablet, not on phone) switches the charger on and off via a **smart plug**, based on the battery percentage.

The function also works with the screen off, as long as Android allows the background service (you will see a discreet persistent notification declaring it). The plugs service key remains on the home's Web side, not on the tablet.

## Charging optimisation

| Control | Values (default) | Effect |
|---|---|---|
| ☑ **Optimise battery charging on this tablet** | Off by default | Enables periodic checking and the plug. On activation it may ask for the notifications permission. |
| **"Open Android battery management"** button | — | Opens the app's Android settings to allow background activity. Alternatively: Android Settings › Apps › Home Control › Battery. |
| **Associated plug (only one)** menu | List of plugs | The plug that powers the tablet charger. |
| **"Search devices from the Shelly Web account"** button | — | Lists available plugs with name and model. If something is missing, the error indicates the remedies (Google sign-in, unlocked PIN, key configured on the Web). |
| **"Re-associate plug"** button | — | Prepares a new authorisation limited to the chosen plug, applied when "Save" is pressed (active Google sign-in in the dashboard is needed). To use if the plug session has expired. |
| **Turn back on at (%)** | 20–70 (40) | Below this threshold the plug turns back on and the tablet recharges. |
| **Turn off at (%)** | 50–95 (80) | Above this threshold the plug turns off. The two thresholds must be at least **15 points** apart. |
| **Check every (min)** | 5–30 (10) | Every how many minutes the app checks the battery. |
| **Plug safety timer (min)** | 30–180 (120) | If the tablet or network do not respond, the plug turns back on within this time, so the tablet does not run flat. The timer renews at each check above the minimum threshold. |

The status panel shows the current battery, the last check (or "No check performed"), the outcome (power activated or suspended, timer renewed, plugin suspended with power on, recovery warnings) and a safety reminder.

When saving with the function enabled, the app verifies the plug model and service status: errors are guided (Google sign-in, PIN, connection, unsuitable model, plugin to re-enable on the Web, plug to select). If you disable the function while the plug is off, the app turns it back on; if recovery is not confirmed, it warns you to turn it back on manually.

:::warning
Only use the plug and charger intended for the tablet, check that the safety timer is set and do not entrust this function with critical loads other than the tablet.
:::

## Low battery alert

| Control | Values | Effect |
|---|---|---|
| **Send push below (%)** field | 1–100 | Below this percentage an alert is sent to devices authorised for automations. |
| **"Test battery push sending"** button | — | Sends a test notification on the **Home Control · Tablet battery alerts** channel and shows the outcome. |

## Battery and plug history

Support section: log of readings and commands to the plug.

| Control | Values (default) | Effect |
|---|---|---|
| ☑ **Enable full log (readings, Shelly commands, errors)** | — | Records activity in detail (time-limited when the developer centre is enabled). |
| **Keep log for (days)** | 1–365 (30) | How long the history remains on the tablet. |
| **"View battery / Shelly log"** button | — | Opens the "Charging history" window with the retained days. |
| **"Send log by email"** button | — | After confirmation, sends the last 500 lines to the recipient configured on the Web; verified email and unlocked PIN are needed. |

## The tablet as a wall Panel

For wall use, combine these settings (details in [Settings](./impostazioni.md) and [Everyday use](./uso-quotidiano.md)):

- **Screensaver with clock and weather** enabled, with authentication required to exit: passers-by see the time and weather, not the home.
- Low **rest brightness** and reduced night-time opacity, so as not to light up the room at night.
- Short **inactivity before rest**, so the Panel soon returns to rest.
- **Optimised charging** enabled, with thresholds for example 40%–80%, to preserve the battery over time.
- **Background activity** permission granted to Android, otherwise battery control and the camera bridge may be suspended by the system.
