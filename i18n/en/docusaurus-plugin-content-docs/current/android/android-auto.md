---
title: "Android Auto"
description: "Authorise gates and overhead doors in the car if the function is enabled, durations, PIN, revocation and safe use while driving."
sidebar_position: 8
---

# Android Auto

:::info
Home Control Web 1.7.38 · Android 1.3.16 For sub-users, Android Auto follows plugin permissions automatically. No separate switch is required. When the owner revokes a plugin its commands become unavailable.
:::

With Android Auto you can pulse authorised gates and overhead doors from the car screen, without picking up your phone. Authorisation is granted from the phone, is limited to the chosen devices, has an expiry and can be revoked at any time.

## Owner

The **Android Auto · IoT** section is in [Settings](./impostazioni.md) › General (it appears with the plugs plugin enabled for the home). The status is written plainly: authorisation saved with the granted duration, not authorised, or previous authorisation awaiting verification with the current account.

| Control | Values / effect |
|---|---|
| **New authorisation expiry** menu | **90 days · 180 days · 365 days (1 year) · 730 days (2 years) · Never (no expiry)**. "Save" only stores the choice: to change the already active expiry you need to re-authorise with the PIN. Prefer a limited duration to "Never". |
| **"Authorise / renew Android Auto"** button | Opens the **"Android Auto devices"** window: multiple-choice checkboxes with name and group (Gates/Overhead doors); **Cancel**/**Continue** (at least one device is needed). |
| **"Authorise Android Auto"** window | Summary of the duration and **home PIN** field with 6 digits, masked and **not saved**: it is verified once on the phone. **Cancel**/**Authorise**. |
| **"Revoke Android Auto"** button | Immediate revocation of the authorisation. If revocation is not confirmed, retry or use the Web side. |

Important rules:

- A **new authorisation replaces the previous one**: always re-check the list of devices.
- Revocation is also possible from the General settings on the Web side.
- **Google sign-out revokes** the authorisation.
- Authorise and revoke **with the vehicle stationary**, never while moving.
- Only authorise the necessary devices.


## In the car

The screen in the car shows a simple grid:

| Item | Effect |
|---|---|
| **Home Control** title and **refresh** button | Reloads the list and statuses. |
| **Gates** / **Overhead doors** labels | Group the authorised devices. |
| Device tile | Tap = control pulse, with visual feedback of acceptance. A second pulse is not queued: wait for the outcome before tapping again. |
| **Alarm** tile | Shows the status: Armed, Disarmed, Alarm detected, Status not up to date, Unknown status. It does not appear for delegated access. It is a status reading, not an arming command. |
| **"More"** button with page indicator | Goes to the next screen when the devices do not fit on one. |
| **"Retry"** button | Appears in the event of a connection error. |

Possible messages: "No gate or overhead door authorised. Renew the authorisation from the phone.", "Authorise Android Auto on the phone…", "Connection not available. Check the network and the WEB.".

## Safety while driving

- While moving, only use the essential tiles, with brief taps; for everything else, stop.
- "Command accepted" means the pulse has been sent, not that the gate is closed: without a physical sensor there is no position confirmation. Always check visually.
- If you change phone or give it away, immediately revoke the authorisation from the phone or from the Web.
