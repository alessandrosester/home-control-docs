---
title: "Plugin overview"
description: "The five active Home Control plugins, how to enable them, compatibility and behaviour without a connection."
sidebar_position: 1
---

# Plugin overview

Home Control brings together devices from different manufacturers in a single dashboard. Each manufacturer is connected through a **plugin**: you enable the plugin, connect the manufacturer's official account and associate the devices you want to see and control.

Connecting a manufacturer is an operation for the **owner** or the **authorised installer**. The everyday **user** uses the controls on the dashboard; an invited user sees only what the owner has granted them.

## The five active plugins

| Plugin | What it is for | Page |
| --- | --- | --- |
| **Shelly** | Pulse gates and up-and-over doors, lights, contact sensor, temperature and humidity sensor, read-only tablet socket. | [Shelly](./shelly.md) |
| **Smart Life / Tuya** | Thermostats: temperature, automatic/manual mode, switching on where supported. | [Smart Life / Tuya](./smart-life-tuya.md) |
| **Dahua** | Cameras of the home recorder, motion events and recordings when available. | [Dahua](./dahua.md) |
| **Simplya / Combivox** | Read-only burglar alarm status, deduced from notifications. It does not control the control panel. | [Simplya / Combivox](./simplya-combivox.md) |
| **Levoit / VeSync** | Air purifiers: status, air quality, filter and main controls. | [Levoit / VeSync](./levoit-vesync.md) |

Alongside the plugins there are cross-cutting services — weather, notifications, map, tablet battery, access with a Google account — described in [Weather and services](./meteo-e-servizi.md). To see the cameras from the browser of the home computer you need the [browser extension](./estensione-browser.md).

**Google Home is not available**: it is not possible to control Home Control devices through Google Home or Google Assistant. Access with a Google account is active instead and is only for entering Home Control.

## How to enable a plugin

1. In **Settings → Plugins**, enable the manufacturer's switch.
2. Open the manufacturer's section in **Settings → Services** and read the built-in connection guide.
3. Prepare the devices in the manufacturer's official app: they must be present and working there before connecting them here.
4. Connect the manufacturer's official account by entering only the details requested on the Home Control screen.
5. Run **Test connection**, when present: it is a read-only check.
6. Detect the devices, choose those to associate, give them a clear name and assign them to the right area.
7. Return to the dashboard and check status and controls.

| Control | Effect |
| --- | --- |
| **Active/Inactive** switch on the plugin card | Enables or disables the preference for that manufacturer. |
| **Website** link | Opens the manufacturer's official website. |
| **Refresh** | Re-reads the plugin list and status. |
| Preview **Device** and **Profile** menus | Simulate the dashboard on Desktop, Tablet or Smartphone, with the current profile or as a new home. |
| **Test connection** on the service card | Read-only check that the connection works; it does not control anything. |
| **Disconnect** on the service card | Truly removes the connection with the manufacturer. |
| **Detect devices** and **Choose** | List the devices on the account and pre-fill the association of the chosen one. |
| **Associate** | Makes the device visible on the dashboard, in the chosen area. |

:::note
Full application of plugin preferences is being rolled out gradually: in some installations the switch saves the preference and updates the preview, but cards already configured may remain visible. Disabling a plugin does not disconnect the account and does not delete the devices; to disconnect, use the disconnection on the service card. Time and weather remain available even without plugins.
:::

## Compatibility: what is confirmed and what is not

Compatibility depends on the model, the functions exposed by the device and the plan of the manufacturer's account. For this reason we distinguish three levels:

- **Confirmed**: functions described on the plugin pages and verified in real use of the installation.
- **Supported in principle**: devices from the same manufacturer already present in the official app and detected by Home Control; the functions available depend on the model and may be partial.
- **Not verified**: models, functions or access routes never tested on real hardware. Do not assume they work until they are announced or tested on your installation.

Practical rules:

- If a function is not exposed by the device (for example a thermostat mode), the corresponding button remains disabled or absent, with an explicit message.
- Generic cameras from other brands are not an active compatibility: the cameras managed are the channels of the configured Dahua recorder.
- Some connections use manufacturer services with quotas or expiry dates: when the quota is exhausted, readings and controls stop until the plan is renewed.
- Before buying a device for Home Control, check that it works in the manufacturer's official app and ask the installer for confirmation.

## If something is offline

Home Control does not invent statuses: if a service is unreachable or a piece of data is old, it declares this and disables the controls until the reading is reliable again.

| Situation | Visible effect | What continues to work |
| --- | --- | --- |
| Manufacturer's service unreachable | Statuses not updated, controls disabled or explicit errors. | Devices with local controls and the manufacturer's app. |
| Camera recorder switched off or off the network | Channels unavailable with a **Retry** button; previous history can be consulted. | Other plugins; local recording if the recorder is on. |
| Home tablet switched off or flat | No remote camera frames, scheduled controls cannot be checked, local analysis stopped. | Local dashboard and controls through the manufacturers' services. |
| Telephone forwarding burglar alarm notifications switched off | Burglar alarm status stuck at the last known event. | Burglar alarm control panel and its app, independently. |
| Plugin disabled from the catalogue | Preference saved; visual effect according to the gradual rollout. | Connection to the manufacturer, until you use **Disconnect**. |
| Service disconnected on its card | Readings and controls for that manufacturer stopped until you reconnect. | Devices with the manufacturer's app and local controls. |

## General security

- Enter manufacturer access details only on Home Control screens or in the official apps, never in chat or email.
- Where possible, use dedicated accounts with minimum permissions, for example view-only for the cameras.
- Confidential fields do not show the saved value again: empty means "keep the previous one".
- If you suspect that an access detail has been disclosed, change it from the manufacturer's official portal and reconnect the service.
