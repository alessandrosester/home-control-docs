---
title: "Levoit / VeSync"
description: "Connect Levoit purifiers through a VeSync account and control them from Home Control."
sidebar_position: 6
---

# Levoit / VeSync

## What it is for

The Levoit / VeSync plugin shows and controls the Levoit air purifiers connected to your VeSync account, on the **Other devices** card: status, air quality when exposed, filter life and main controls.

## Who configures it

The **owner**. The user uses the controls on the dashboard; an invited user only those granted.

## What is needed first

- Purifiers paired and checked in the official VeSync app, with your official manufacturer account.
- Access to the account with an email and password that can be used directly: if you sign in to the app only through an external provider, first check that you can sign in with the VeSync account credentials.
- Correct account region: Europe for European accounts, rest of the world otherwise.

No projects on the manufacturer's portal or additional keys are needed.

## Step-by-step connection

1. Enable the plugin in **Settings → Plugins**.
2. In **Settings → Levoit / VeSync**, enter the email and password of your official account.
3. Choose a **Region** and **Country code** consistent with the account registration.
4. Leave the **Reading interval** at its default, unless there are particular needs.
5. Press **Save**, then **Test connection**.
6. Press **Import / Update devices** and use **Associate** for each purifier to show.
7. Check on the dashboard, in Other devices. Purifiers can be renamed and reordered among the associations.

## Controls

### Configuration

| Control | Effect |
| --- | --- |
| Account email field | Official VeSync account to which the purifiers are paired. |
| Password field | Left empty, it keeps the saved one, which is not shown again. |
| **Region** menu: Europe / Rest of the world | Must match the account registration. |
| **Country code** field (2 letters) | Account country, consistent with the registration. |
| **Reading interval** 60–3600 seconds, in steps of 30 (default 300) | How often Home Control re-reads the status while you are looking at the card. Shorter means a fresher status but more traffic towards the manufacturer's service. |
| **Save** | Applies account, region and interval. |
| **Test connection** | Checks that access to the account works. |
| **Import / Update devices** | Lists the purifiers on the account with model and readiness of the controls. |
| **Associate** on a purifier | Makes it visible in Other devices. If already connected, it is indicated as such. |
| **Disconnect** | Removes the connection; the purifiers continue with local settings and the official app. |

### Dashboard

| Control | Effect |
| --- | --- |
| **Switch on/off** | Active only with a fresh status and the device online. |
| **Automatic / Night / Manual** modes | Only if the model exposes them; requires the purifier to be on. |
| Fan speed **1 / 2 / 3** | In manual mode, if supported. |
| **Display** switch | Switches the purifier display on or off, if supported. |
| Air quality | Band shown: Excellent, Good, Medium, Poor or Not available. When the controls are disabled it is the last known one. |
| **Filter life** bar in % | How much remains before the filter needs replacing. |
| Time since the last reading and **Refresh** | Says how fresh the reading is and re-reads it immediately. |

## Timings and thresholds

- No continuous background polling: the reading is updated while you are looking at the card, respecting the configured interval (**60–3600 seconds**, default 300).
- After a command, the status is re-read after about **2 seconds**.

## Checking that it works

1. **Test connection** successful.
2. **Import / Update devices** lists the expected purifiers.
3. After **Associate**, the card shows status, air quality and filter consistent with the official app.
4. Switching on, mode and speed respond and are reflected in the official app.

## Limits and offline

- Functions depend on the model: mode, speed, display and air quality appear only if exposed.
- The connection uses **unofficial** interfaces of the manufacturer's service, which the manufacturer may change, interrupting compatibility without notice.
- In the event of repeated errors, do not insist on continuous sign-ins: check first in the official app.
- If the service is unreachable or the purifier is offline, the card shows a status that is not updated or not available and disables the controls; the purifier continues locally and from the official app.

## Security and privacy

The credentials entered are the full credentials of your account: use a dedicated password, enter it only in Home Control and in the official app, and do not share it with family members or installers. If you suspect a leak, change the password from the official app and update the connection.

## Common problems

- **Test connection failed:** check email, password, region and country code; try signing in to the official app.
- **Purifier not imported:** check that it is paired and online in the official app, then press **Import / Update devices**.
- **Controls disabled:** status not fresh or device offline; press **Refresh** and wait for the reading.
- **Missing functions:** the model may not expose them; compare with what the official app shows.
