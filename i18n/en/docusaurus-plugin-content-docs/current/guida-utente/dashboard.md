---
title: "Main screen"
description: "Top bar, areas, clock and weather, device status and behaviour off network."
sidebar_position: 1
---

# Main screen

The main screen — the "dashboard" — is the home at a glance: cards by area, spread over several pages, with the same controls on computers, smartphones and tablets. A card appears only if it contains connected and active devices; the burglar alarm appears only if its card is enabled. If a section is missing, usually the relevant connection is not active or your role does not provide for it.

## Top bar

| Control | What it is for | Notes |
|---|---|---|
| Home Control logo | Returns to the first page of the main screen | Next to it the home name and number of configured devices may appear |
| 2D Map | Opens the map full screen | Only if the map is enabled; see [Map](mappa.md) |
| Screen X of Y | Indicates the current page | The cards continue on the following pages |
| Reorder | Activates card reordering | Becomes **Done** to exit; changes are saved on their own |
| Tablet battery indicator | Shows the home tablet's charge | Only when the device exposes it |
| Refresh page | Reloads the screen with the most recent data | Useful after a configuration |
| Full screen | Enables or disables full-screen display | In the Android app it may open the app settings |
| Settings (gear) | Opens the configuration | Inside Settings it becomes **Back** |
| AI Assistant | Opens the assistant chat | Floating button, if enabled; see [AI Assistant](assistente-ai.md) |

At the bottom you will find **Previous page / Next page** arrows with tappable dots, the **History: Movements** and **History: Automations** shortcuts and, on mobile, the map button. You can also move between pages with the swipe gesture. In the Android app, a long press on the page reloads it; the app settings open with a long press of the Volume + key.

## Areas and reordering

The default areas are **Gates**, **Up-and-over doors**, **Thermostat**, **Cameras**, **Burglar alarm**, **Lights**, **Other devices** and **Clock and weather**. Names and icons are customisable by the owner; it is not an organisation by rooms.

| Control | What it is for | Notes |
|---|---|---|
| Reorder | Shows on each card a drag handle and ‹ › arrows | Cards also move between different pages |
| Done | Closes reordering | The new order is already saved |
| Tap on the compact card | Opens the window with the same buttons | With **Close** and, for the owner, **Associate devices** |
| Messages at the bottom | Confirmations and errors for actions | Destructive actions ask for confirmation with **Cancel / OK** |

## Clock and weather

The card shows the current time and date, weather icon and description, temperature and location. If a temperature and humidity sensor at home is associated, its real values and its battery replace the external data, while the weather condition remains that of the chosen provider.

| Control | What it is for | Notes |
|---|---|---|
| ↻ Refresh weather | Re-reads the weather immediately | Automatically it updates about every half hour; the clock every second |
| Sensor battery indicator | Climate sensor charge as a percentage | If the sensor does not respond, the data is old or absent |

Without a configured location the weather remains not configured; the external data is an estimate for the location, not a measurement at home. On the idle tablet, the screensaver with clock and weather also shows humidity and the tablet battery: a tap wakes it, asking for the PIN or biometrics if set that way.

## Device status: honest as a principle

Each card states what it really knows:

- **Updated status:** the device responded recently and the controls are active.
- **Not updated / old data:** the last reading was some time ago; the card flags it and may block the controls until the reading becomes reliable again.
- **Not available:** the manufacturer's service or the device do not respond; the controls remain disabled and no status is invented.
- **Command accepted:** the device received the order. For gates and up-and-over doors it is not a confirmation of position: see [Gates and access points](cancelli-e-accessi.md).

Readings are updated when needed — opening the screen, on request with **Refresh**, or at limited intervals — so as not to consume manufacturers' service quotas. After a command, the status is re-read after a few seconds.

## Off network and expired session

- **Network absent:** blocking "Network not available" screen with a **Retry** button; the controls remain locked to avoid empty commands. Reconnection is automatic when the network returns.
- **Slow server:** waiting message with automatic new attempts; tap to try again immediately.
- **Google session expired:** reconnection screen to sign in again, then a button to try again.
- **Inactivity lock:** if enabled by the owner, after the chosen time the screen locks and asks for the PIN again.

In all these cases the physical devices continue to work with their local controls and with the manufacturers' apps: Home Control is a window onto the home, not the only way to use it.
