---
title: "Climate, lights and devices"
description: "Thermostat, lights, air purifiers, tablet socket and burglar alarm status in read-only mode."
sidebar_position: 4
---

# Climate, lights and devices

This page collects the everyday cards other than gates and cameras. The functions shown depend on the device model: if a button is missing or disabled, the device does not expose that function or the status is not up to date.

## Thermostat

The card shows the set temperature in the centre, room temperature, heating status and frost protection. If there are several thermostats, ‹ › arrows and a "1 / N" counter move from one to another. When the thermostat is off, the card shows **OFF**.

| Control | What it does | Notes |
|---|---|---|
| − and + buttons | Lower or raise the set temperature by one step | Step, minimum and maximum depend on the thermostat; disabled if the status is not fresh |
| Automatic / Manual | Changes the operating mode | Only if the thermostat exposes both |
| Turn on/Turn off | Turns the thermostat on or off | Only if the device provides for it |
| Battery indicator | Thermostat charge as a percentage | Check it before the cold season |
| Update data | Immediately re-reads the status in the detail window | Notes at the foot of the card flag old data or unsupported functions |

The "Heating on/off" status is an **estimate** from comparing room and set temperatures, not confirmation of the boiler contact. A status older than about ten minutes is treated as not fresh and blocks commands: the thermostat nevertheless continues to work locally and from its app. Sensitive functions such as reset, calibration and programmes remain in the manufacturer's app.

## Lights

| Control | What it does | Notes |
|---|---|---|
| Turn on/Turn off | Operates the individual bulb | Status shown: On, Off or Not available |
| Brightness slider | Adjusts intensity from 1 to 100% | Active only when the bulb is on and reachable |
| Colour temperature slider | From warm to cool, where supported | Quick buttons **Warm**, **Neutral**, **Cool** |
| Update | Re-reads the status | Instantaneous consumption and night mode are also shown, if the device exposes them |

Lights are re-read on request or when moving to the screen, without continuous polling. Without Internet or with the bulb off the network, the status is not available and the sliders are disabled; the wall switch continues to work.

## Air purifiers

In the **Other devices** area, each purifier shows status, air quality — Excellent, Good, Fair, Poor or Not available — filter life as a percentage and time since the last reading.

| Control | What it does | Notes |
|---|---|---|
| Turn on/Turn off | Operates the purifier | Active only with fresh status and a reachable device |
| Automatic / Night / Manual | Operating modes | Only if the model exposes them; requires the purifier to be on |
| Fan speed 1 / 2 / 3 | Fan strength in manual mode | If supported by the model |
| Display switch | Turns the purifier display on or off | If supported |
| Update | Re-reads the status | The quality shown when controls are disabled is the last known one |

The connection to purifiers uses manufacturer interfaces that can change and interrupt compatibility without notice: in case of repeated errors, check first in the official app, without insisting on continuous access attempts. The purifier continues with its local settings.

## Tablet socket

The card for the socket that powers the home tablet is **read-only**: it shows **Charging / Paused** — power active or suspended — and the last reading. Commands and charging thresholds are managed by the app on the tablet, so as not to keep it always at maximum charge.

| Control | What it does | Notes |
|---|---|---|
| 24-hour history | Opens counts of activations, suspensions and errors, with last battery level | Helps to understand whether charging behaves as expected |
| All readings checkbox | Shows every reading instead of events only | In the history |
| Update / Update history | Re-reads status or history | "Power active" does not necessarily mean the battery is charging |

If the tablet turns off, the camera bridge, scheduled checks and local analysis are also interrupted: controlled charging is a protection, not a guarantee of continuity. Use only the intended socket and charger and do not entrust the function with critical loads other than the tablet.

## Burglar alarm: read-only

The **Burglar alarm** card shows the deduced status — **Armed, Disarmed, Alarm, Unknown** — with the date and time of the last event and a **History** button.

| Control | What it does | Notes |
|---|---|---|
| History | List of interpreted events, up to six months | **Update** and **Close** buttons in the window |
| Update history | Re-reads events in the service settings | Reserved for those who configure |

Home Control **does not operate the burglar alarm**: the status is deduced from the system notifications received on a home phone or tablet, not verified directly from the control panel. To arm and disarm, use the system's app and devices. If that phone is off, without a network or with notifications blocked, events do not arrive and the status remains that of the last known event: it is not a security guarantee and does not replace the control panel, communicator or monitoring service.

## Other devices

Devices without dedicated controls appear with their name and an indication to manage them from the associations, in the owner's settings. There is no general energy or consumption section: only the instantaneous power of bulbs, when available, sensor, thermostat and tablet batteries, and the tablet socket history are shown.
