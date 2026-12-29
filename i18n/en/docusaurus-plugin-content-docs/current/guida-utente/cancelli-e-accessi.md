---
title: "Gates and access"
description: "Pulse buttons for gates and up-and-over doors, timings, camera preview and physical safety."
sidebar_position: 2
---

# Gates and access

The **Gates** and **Up-and-over doors** areas contain a button for each pulse-operated access point. Pressing the button is equivalent to pressing the remote control or the wall button: **a single pulse** is sent, and the device turns itself off thanks to its automatic switch-off, verified before sending.

:::danger Physical safety first
A pulse moves a real access point. Before operating it remotely, make sure that no one — people, animals, vehicles — is within the range of movement and that the access point is clear. Always keep a manual way to enter and exit, independent of Home Control, the Internet and manufacturers' services. Home Control is not a certified security system and does not replace photocells, sensitive edges, locks and the system's protections.
:::

## Controls

| Control | What it does | Notes |
|---|---|---|
| Round button with name and icon | Sends a pulse to that gate or up-and-over door | It is disabled during sending and if the status is not reliable; a second pulse is not queued |
| ✕ Close on the preview | Closes the enlarged camera after the pulse | The preview has a countdown and closes by itself |
| Small box (sensor, if present) | Shows Open/Closed/Unknown contact, brightness, battery and tilt | Read-only, maximum one sensor in the Gates area; warns if the reading is old |

If a camera is associated with the device, after a confirmed pulse that camera is enlarged in the Cameras panel for the time chosen by the owner — from 5 to 60 seconds — so you can see the access point move. It is a visual aid, not proof of closure.

## Pulse timings

- The pulse duration is that of the automatic switch-off set on the device itself: the installer guide indicates a safe duration **between 1.40 and 1.70 seconds**, to be verified directly on the device before use. Home Control reads that duration and does not duplicate it.
- If the automatic switch-off does not appear active and safe, the command is blocked: it is a protection, not a fault. Call the installer.
- After the pulse, wait for the complete movement before assessing: gates and up-and-over doors take their time, and pressing again can reverse or stop the travel according to the logic of the existing automation.

## What "command accepted" means

The feedback confirms that the command was accepted by the device, **not the position** of the gate or up-and-over door. Without a physical contact sensor, Home Control cannot know whether the access point is open, closed or stopped halfway. The "small box" sensor, when present and up to date, adds a contact indication, but it remains a reading to be interpreted: if it is old, the card says so.

For a scheduled check at set times, there is visual checking via cameras, described in [Automations](automazioni.md): it photographs and assesses, but **does not send commands** and is not equivalent to a sensor.

## Permissions and use by others

- Enable only the plugins needed. For example, with Gates on and Garage doors off, the person can operate the gates but cannot open the garage. A plugin disabled for the home stays unavailable. Review permissions after migration and when adding devices to a plugin.
- The installer operates access points only if expressly granted permission to do so.
- For sub-users, Android Auto follows plugin permissions automatically. No separate switch is required. When the owner revokes a plugin its commands become unavailable.

## If the command does not start

- **Button disabled or status not available:** the manufacturer's service or the device is not responding, or there is no Internet. The gate continues to work with the remote control and local controls; try again later without pressing repeatedly.
- **Pulse accepted but no movement:** check visually or with the associated camera, check the power supply and protections of the automation, then involve the installer. Do not send pulses in rapid succession.
- **Sensor "Unknown" or old reading:** the sensor has not communicated for a while: the position must be checked in person or on camera.
