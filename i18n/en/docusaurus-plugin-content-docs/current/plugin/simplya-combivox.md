---
title: "Simplya / Combivox"
description: "Read-only Simplya / Combivox burglar alarm status, deduced from notifications."
sidebar_position: 5
---

# Simplya / Combivox

## What it is for

The Simplya / Combivox plugin shows on the dashboard the deduced status of the burglar alarm system — **Armed**, **Disarmed**, **Alarm** or **Not known** — with the date and time of the last event and the history. The status is deduced from the texts of the notifications from the manufacturer's app received on an Android telephone or tablet at home.

:::danger
Home Control **does not control the burglar alarm** and does not check its status directly from the control panel. To arm and disarm, use the app and the devices of the system. This plugin is not a certified alarm or an emergency service.
:::

## Who configures it

The **owner**, with the system installer for the burglar alarm part. The user consults status and history; no role can control the control panel from Home Control.

## What is needed first

- A working Simplya / Combivox system, with the manufacturer's official app receiving status and alarm notifications on an Android telephone or tablet.
- That Android device always on, with a network, background execution allowed and without battery restrictions that block forwarding.
- Built-in guide on the service card, with the numbered steps for configuration on the Android device.

## Step-by-step connection

1. Check that the manufacturer's official app really receives the arming, disarming and alarm notifications.
2. Enable the plugin in **Settings → Plugins** and open **Settings → Simplya / Combivox**.
3. Tick **Show burglar alarm card on the dashboard**.
4. Give a name to the device that will forward the notifications and press **Generate code**.
5. Copy the code immediately with **Copy**: it is shown only once. Do not share it.
6. On the Android device follow the built-in guide: install the automation app indicated, grant it access to notifications limited to the burglar alarm app only, allow background execution without battery restrictions and create the rule that forwards the title and text of those notifications to Home Control using the generated code.
7. Arm or disarm the system with its devices and check that the event appears on the dashboard.

One code is needed for each telephone or tablet that forwards. If a code is lost, revoke it and create another one.

## Controls

### Configuration

| Control | Effect |
| --- | --- |
| **Show burglar alarm card on the dashboard** checkbox | If not ticked, the card remains hidden even if events arrive. |
| New device name field (maximum 80 characters) | Recognisable name of the telephone or tablet that will forward the notifications. |
| **Generate code** | Creates the personal connection code for that device, shown only once. |
| Read-only code field and **Copy** | Shows and copies the code just generated, to be entered in the rule on the Android device. |
| List of authorised devices with activation date | Devices that can forward notifications. |
| **Revoke** | Immediately blocks forwarding from that device. |
| **Update history** | Re-reads the event history. |
| **Clear** history | Deletes the burglar alarm history shown. |
| **Test interpretation**: text field (maximum 240 characters), **Armed / Disarmed / Alarm** examples, **Record event** | Tests how a notification text would be interpreted and records a test event. It does not change the real burglar alarm. |

### Dashboard and history

| Control | Effect |
| --- | --- |
| **Burglar alarm** card | Deduced status and date-time of the last event, read-only. |
| **History** | Opens the burglar alarm history. |
| **Refresh** and **Close** in the history | Re-reads the events or closes the window. |

The history keeps events for up to **6 months**; the 3 most recent notifications and the last arming or disarming always remain protected.

## Checking that it works

1. The official app receives the notification of a real arming or disarming.
2. Shortly afterwards, the Burglar alarm card shows the new status with an updated date and time.
3. The history lists the event interpreted correctly.
4. Repeat with disarming. Do not simulate statuses for testing: use real events or **Test interpretation**, which does not affect the system.

## Limits and offline

- If the telephone is switched off, without a network, with optimised battery or with access to notifications revoked, events do not arrive and the status remains that of the last known event.
- Unusual notification texts may be classified as simple information, with a **Not known** or unchanged status.
- The status shown is not a security guarantee and does not replace the control panel, dialler or monitoring service.
- By revoking the code or switching off the telephone, the history and last status remain available to consult but are not updated; the system continues to work independently.

## Security and privacy

The connection code authorises the forwarding of notifications: treat it like a key, do not share it and revoke it if the device is replaced or given away. Grant access to notifications only for the burglar alarm app, not for all apps. Burglar alarm events reveal habits of the home: limit who can see them with user permissions.

## Common problems

- **Status stuck at an old event:** telephone switched off, without a network, optimised battery or access to notifications revoked. Check the forwarding device.
- **Events classified as information:** the notification text is unusual; test the text with **Test interpretation** and report the case to support without confidential details.
- **Card absent from the dashboard:** tick **Show burglar alarm card on the dashboard** and check that the plugin is active.
- **Lost code:** revoke the device and generate a new code, then update the rule on the telephone.
