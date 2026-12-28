---
title: "Weather and cross-cutting services"
description: "Clock and weather, push and email notifications, map, tablet battery and sign-in with a Google account."
sidebar_position: 7
---

# Weather and cross-cutting services

In addition to the five plugins, Home Control includes services that span the whole home: clock and weather, notifications, map, tablet battery control and sign-in with a Google account. Some work without any plugin; others require the home tablet or configuration by the owner.

## Clock and weather

**Active even without plugins.** The **Clock & weather** card shows the time, date, weather condition, temperature and location. If a Shelly temperature and humidity sensor is associated, the real values at home replace the external data and the sensor battery is also shown; the weather condition remains that of the chosen source.

The **owner** configures it (location and source), with the installer if the local sensor is present.

| Control | Effect |
| --- | --- |
| **Time zone** | Time zone used for the home time and times. |
| **Time format**: 24 hours / 12 hours | How the time is shown. |
| **Weather location** | City or location for the weather. Without a location, the weather remains not configured. |
| **Weather source** | Current conditions or forecasts, depending on the label shown. |
| **Save** | Applies the choices. |
| **Test** | Checks the location and shows the temperature detected. |
| **↻ Update weather** in the card | Re-reads the weather immediately. |

Timings: the clock updates every second, the weather about every **30 minutes**, the local sensor about every **minute**. The external weather is an estimate for the location, not a measurement at home. If the source is unreachable, the time and date remain and the temperature may be absent or previous.

## Push and email notifications

**Active** for authorised devices. They warn about camera movements by category, automation outcomes, tablet battery, burglar alarm and updates, depending on personal preferences. Summary emails concern scheduled automations and require outgoing mail configured by the owner.

Each user authorises their own telephone and chooses their own categories; the owner configures general categories, mail and devices.

| Control | Effect |
| --- | --- |
| **All** switch with counter | Enables or disables the available categories together. |
| **People, Vehicles, Bicycles, Animals, Automations, Battery, Updates** switches | Personal choice for each category. |
| **Enable notifications** | Authorises push notifications on this device. |
| **Disable** | Stops sending push to this device; the history remains. |
| **Send test** and **Test** per device | Check that the notification arrives. |
| **Revoke** per device | That device no longer receives push. |
| **Global push notification interval** 0–120 seconds (default 10) | After the first motion notification, subsequent ones to the same recipient are grouped or blocked for the interval, even from different cameras. **0** disables grouping. Events remain in the history; tests, burglar alarm and automations are excluded. |
| Automation emails: per time, notification checkboxes in the app and email, **Only anomalies / Always** | Decide when summaries and warnings from scheduled checks are sent. |

Limits: delivery is not guaranteed in real time; network, power saving and telephone permissions can delay or block it. Sound and priority are customised in the telephone settings. Do not use notifications as the only security alarm. A new central sending channel is in preparation and must not be taken as available.

## 2D map

**Active**; sharing with delegated users is being rolled out gradually. The map shows devices as markers on a floor plan or neutral diagram; tapping a marker opens the same controls as the dashboard. The map does not add new commands.

The **owner** or the **installer** configures it; the user consults it within their permissions. Full details and controls in [Areas and map](../impostazioni/aree-e-mappa.md).

| Control | Effect |
| --- | --- |
| **Enable map** switch | Shows or hides the map and opening button. |
| **Upload image** / **Restore diagram/grid** | Personal floor plan or neutral diagram. Replacing the background resets the markers, with confirmation. |
| Zoom **− / +**, **Centre**, **Legend**, **✕** | Map navigation while consulting it. |

Privacy: a real floor plan reveals the layout of the home; upload it only if needed. The configured background is shown to authorised users together with the granted markers: to avoid showing it to guests, use the neutral diagram.

## Tablet battery and charging socket

**Active** with a home Android tablet and paired Shelly socket. It shows the tablet charge percentage and status, warns about low battery and keeps the 24-hour history of socket readings and commands. Powering and pausing charging according to thresholds are managed by the app on the tablet: from the web dashboard the socket is **read-only**.

| Control | Effect |
| --- | --- |
| Battery indicator at the top | Tablet percentage, when exposed, updated about every **10 seconds**. |
| Socket card: **Charging / Paused** status, last reading | Power active or suspended. Active power does not necessarily mean the battery is charging. |
| **Update** | Re-reads the socket status. |
| **24-hour history** | Opens counts of activations, suspensions and errors, last battery and last contact. |
| **All readings** checkbox | If ticked it shows all readings; otherwise only activations, suspensions, warnings and errors. |
| **Update history** and **✕** close | Re-reads the history or closes the window. |

If the tablet switches off, the camera bridge, scheduled automations and local analysis are also interrupted: socket and thresholds are a protection, not a guarantee of continuity. Keep the tablet powered, in a safe place and with suitable battery restrictions.

## Sign-in with a Google account

**Active** as a method of signing in to Home Control, together with the home PIN. The **Continue with Google** button verifies who you are; then the PIN unlocks the home. Public registration of new users is closed and in preparation: do not take it as available.

| Control | Effect |
| --- | --- |
| **Continue with Google** | Sign-in with your own Google account. |
| 6-digit unlock PIN | Unlocks the home after account verification. |
| Reconnection screen | If the session expires, lets you sign in again and retry. |
| Offline screen with **Retry** | If the network is not available, retries the connection. |

## Google Home: not available

**Google Home is not active**: it is not possible to connect Home Control to Google Home or control devices with Google Assistant. Do not confuse it with sign-in via a Google account, which is only for entering Home Control. Use from the car is also in preparation and verification, and must not be taken as available in every installation.

## Common problems

- **Empty weather:** set the location, press **Test**, then **Save**.
- **Delayed or absent notifications:** check categories, push authorisation, telephone permissions and global interval; test with **Send test**.
- **Tablet battery not updated:** check the tablet is on, the app is active and the socket is reachable; open the 24-hour history.
- **A guest sees the map background:** this is intended for authorised users, together with the granted markers; to avoid showing the floor plan to guests, set the neutral diagram as the background.
