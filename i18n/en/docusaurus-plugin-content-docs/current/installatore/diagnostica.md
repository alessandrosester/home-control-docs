---
title: "Diagnostics"
description: "Practical checks for installer and administrator when something is offline or does not respond, without exposing secrets."
sidebar_position: 4
---

# Diagnostics

Home Control honestly declares its own status: if a service is unreachable or a piece of data is old, the interface reports it as unavailable, not up to date or not verifiable and disables commands, instead of showing an assumed status. "Command accepted" does not mean "gate closed": without a physical sensor there is no confirmation of position.

Work by elimination, from the simplest to the most specific, and note the time and symptom before changing settings. It is not an emergency system: if there is a physical risk, use manual access and independent measures.

## Practical checks

### Access and network

| Symptom | Checks |
|---|---|
| Network unavailable screen | Check the device's Wi-Fi or mobile data; wait for automatic reconnection and use **Retry**. Commands remain blocked until the network returns, to avoid commands sent into the void |
| Google sign-in does not complete | Use the same authorised account; in the Android app the authorisation request expires after a few minutes, so repeat from the sign-in button in the external browser |
| PIN rejected | Sign in with the Google account matching the authorized Gmail address and enter the home PIN. Ask the owner for the PIN privately. If you have access to several homes, select the correct one before entering its PIN. |
| Home no longer visible | The dashboard shows authorized plugins with available devices or features. If it is empty, check your account and ask the owner to check the plugins. You can change your language, theme and notification preferences. The owner manages the home configuration. |
| App connection to confirm | Compare the connection fingerprint shown by the app with the one provided by the administrator before confirming; never connect to addresses received from strangers |

### Plugins and offline devices

| Symptom | Checks |
|---|---|
| A whole integration is offline | Verify that the manufacturer's service is active for the home, that the manufacturer's account is the right one and that its authorisations have not expired or been revoked |
| A single device does not respond | Check the device's power supply and network, then refresh the status: if the data is old, the interface must declare it |
| Command accepted but no movement | The feedback confirms acceptance, not the physical position: verify on site, power supply and mechanics, without blindly repeating impulses |
| Section absent in the Android app | Sections follow active plugins, role and device type: a battery tab, for example, makes sense on a tablet and not on a phone |

### Notifications

| Symptom | Checks |
|---|---|
| No notification on the phone | Verify the Android notification permission, the active categories for the home and that the device is among the authorised recipients |
| Notification with missing photo | The event history indicates whether the photo was attached, missing or not confirmed, and why a notification did not go out: outside the time window, interval active, category deactivated or no recipient |
| Tablet battery alerts absent | Check the set threshold, notification permission and that the tablet's background service is allowed by Android |

Notifications are not guaranteed in real time: do not base physical security on them.

### Cameras

| Symptom | Checks |
|---|---|
| Cameras visible at home but not away | At home the local network is used; away from home the bridge tablet active on the home Wi-Fi is required, or the recorder's remote connection, if configured. No port must be exposed to the Internet |
| Still or delayed images | Away from home, updated frames arrive while an authorised browser requests them, not a continuous video: a delay is normal, a prolonged freeze should be reported |
| Camera access rejected | The recorder credentials remain protected on the device or in the home: if the recorder password changes, it must also be updated where it is configured, by the owner or by whoever is authorised |
| Strange motion events | Check active categories per channel, time window, interval between alerts and exclusion zones; correct events with Include/Exclude instead of deactivating everything |

### Tablet, battery and local artificial intelligence

| Symptom | Checks |
|---|---|
| Charging socket does not follow the thresholds | Verify the associated socket, switch-on-again and switch-off thresholds, check interval and safety timer; if you deactivate the function with the socket off and restoration is not confirmed, switch it back on manually |
| Local analysis does not start | Check that the tablet is the device enabled for local analysis, that a model is active and that there is free space; without an active model some functions show an explanatory warning |
| Slow app or full space | Check the device space and cleaning of old temporary files: models, configurations and histories are protected and must not be deleted manually |

## Developer mode: only at support's request

Developer mode unlocks detailed logs, tests and technical reports. Activate it **only at the request of trusted support** and deactivate it after the intervention. Exported reports are cleaned of secrets, but may contain times, device names and event history: send them only to official support or to the authorised installer, never to public places.

## What to collect for support, without secrets

A good report contains:

- what you expected and what happened, with date and time;
- home and role with which you had entered (owner, family member, installer, administrator), without access details;
- device used (phone, tablet, computer) and whether you were at home or away;
- precise symptom: message shown, declared status, device or channel involved;
- what you have already tried and with what outcome;
- photos or short videos only if chosen voluntarily and without people or unnecessary private details.

Never send: PINs, passwords, one-time codes, manufacturer or recorder credentials, keys, backups, complete exports of users or acceptance evidence, unnecessary private images. If support asks you for a secret, stop and verify who is asking you for it.
