---
title: "Shelly"
description: "Connect Shelly devices for gates, up-and-over doors, lights, sensors and the tablet socket."
sidebar_position: 2
---

# Shelly

## What it is for

The Shelly plugin controls and reads Shelly devices already added to the home in the manufacturer's official app. On the dashboard it powers:

- **Gates** and **Up-and-over doors**: pulse buttons;
- **Lights**: switching on, brightness and colour temperature where supported;
- **Small garage** in the Gates card: read-only contact sensor (maximum 1);
- **Clock & weather**: temperature and humidity sensor at home;
- **Tablet socket** in Other devices: read-only power status.

## Who configures it

The **owner** or the **authorised installer**. The user uses the commands on the dashboard; the invited user only those granted.

## What is needed first

- Devices already added and checked online in the official Shelly app, with your official manufacturer account.
- Wireless sensors associated with a compatible bridge device and visible in the manufacturer's service.
- For gates and up-and-over doors: a relay suitable for the pulse, with **automatic switch-off active between 1.40 and 1.70 seconds**, checked directly on the device by the installer. Home Control reads that duration and does not duplicate it. Do not associate an unsuitable device with a pulse.
- Internet connection: the connection passes through the manufacturer's service.

## Step-by-step connection

1. Enable the Shelly plugin in **Settings → Plugins**.
2. In the manufacturer's official account, enable access through its service and retrieve the connection details required.
3. In **Settings → Shelly**, **Connection** tab, enter the details required and save.
4. Press **Test connection**: it is a read-only check and confirms how many devices there are.
5. In the **Devices** tab, press **Detect devices** and use **Choose** on the device to add.
6. Check the visible name and area, then press **Associate**.
7. Repeat for each device and check on the dashboard.

Neither the Shelly account password nor local details of the individual relay are needed: only the connection details provided by the manufacturer's official portal are needed.

## Controls

### Configuration

| Control | Effect |
| --- | --- |
| Connection details fields, with show/hide | Connect the manufacturer's account. The value already saved is not shown again; show/hide reveals only what you are typing. |
| **Save new key** | Saves the new connection details. |
| **Test connection** | Read-only check that the connection works and how many devices there are. |
| **Disconnect** | Removes the connection: the Shelly cards stop reading and controlling until you reconnect. |
| **Detect devices** | Lists the account devices, with name and model; those already associated are marked. |
| **Choose** | Pre-fills the association form with that device. |
| Device identifier field | Indicates which device to associate; it is normally pre-filled by **Choose**. |
| **Visible name** (maximum 70 characters) | Name shown on the dashboard and on the map. |
| **Area** menu | Gates, Gates → Small garage (maximum 1), Up-and-over doors, Thermostat, Cameras, Lights, Other devices, Clock & weather → temperature and humidity sensor. Climate sensor only in Clock & weather; bulbs only in Lights; tablet socket only in Other devices and only if already paired from the app. |
| **Camera after the pulse** menu | For gates and up-and-over doors: **None**, or a visible camera to enlarge after a confirmed pulse. |
| **Check identifier** | Reads the status before association: online, contact, brightness, battery, tilt; for the climate sensor it confirms temperature, humidity and battery. |
| **Associate** | Makes the device visible on the dashboard in the chosen area. |
| **Disconnect** (climate sensor) | Disassociates the sensor from Clock & weather. |
| Camera preview **Duration** menu: 5, 10, 15, 20, 30, 45 or 60 seconds (default 15) and **Save duration** | How long the associated camera remains enlarged after a confirmed pulse, with countdown and **✕ Close** button. |
| **Command vibration** switch, **Test vibration**, **Save commands** | Enables confirmation vibration for commands, tests it and saves the choice. |

### Dashboard

| Control | Effect |
| --- | --- |
| Round gate/up-and-over door button | Sends **a single pulse** after automatic checking; it is disabled during sending and in the event of a block. |
| Small garage | Read-only: **Open/Closed/Not known** contact, brightness, battery and tilt; it reports if the reading is old. |
| Weather sensor | Temperature, humidity and sensor battery in Clock & weather. |
| Light: **Switch on/Switch off** | Switches the bulb on or off. |
| **Brightness** slider 1–100% | Adjusts the intensity; active only with the light on and fresh status. |
| **Colour temperature** slider 2700–6500 K, if supported | Adjusts the tone of the light; quick buttons **Warm** (2700 K), **Neutral** (4600 K), **Cool** (6500 K). |
| **Update** (lights) | Re-reads the bulb status. Instant consumption and night mode are shown if the device exposes them. |
| Tablet socket | Read-only: power active or suspended, last reading, **24-hour history** and **Update**. The dashboard does not control the socket: the app on the tablet manages it. |

## Timings and thresholds

- Pulse: relay automatic switch-off between **1.40 and 1.70 seconds**, checked by the installer.
- Contact sensor: reading considered not updated after about **75 seconds**, hidden after **5 minutes** without a reading.
- Lights: no continuous polling, to contain traffic to the manufacturer's service; after a command the status is re-read after about **1.6 seconds**.
- Camera preview after pulse: **5–60 seconds**, default 15.

## Checking that it works

1. **Test connection** successful and expected number of devices.
2. Each associated device appears in the right area with fresh status.
3. A light responds to switching on and to the sliders.
4. A pulse on a gate or up-and-over door is accepted and, if associated, the camera enlarges. Always check the real position in person.

## Limits and offline

- Without Internet or with the device offline, commands do not start and the status is not available.
- "Command accepted" confirms acceptance, **not the physical position** of the gate or up-and-over door: without a physical sensor there is no confirmation of closing.
- Too frequent requests can be temporarily limited by the manufacturer: wait, without repeating tests continuously.
- By disconnecting the service, the devices continue to work with local commands and the manufacturer's app.

## Security and privacy

The connection details give access to the account devices: keep them confidential, enter them only in Home Control and in the manufacturer's official portal, and regenerate them from the portal if you suspect a leak. Grant the pulse on gates and up-and-over doors only to those who really need it.

## Common problems

- **Device not detected:** check it is online in the official app; wireless sensors must be visible through their bridge device.
- **Pulse refused:** the relay automatic switch-off may not be within the safe duration: have it checked by the installer, do not force it.
- **Old or absent status:** check the device connection and power; wait for a fresh reading before controlling.
- **Lights do not react to the sliders:** they must be on and reachable; press **Update** and try again once.
