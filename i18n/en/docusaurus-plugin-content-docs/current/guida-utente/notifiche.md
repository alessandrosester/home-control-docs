---
title: "Notifications"
description: "Phone and email alerts, categories, intervals and what to do if they do not arrive."
sidebar_position: 6
---

# Notifications

Home Control alerts about camera movements, scheduled check outcomes, low tablet battery, burglar alarm and updates, according to each person's preferences. Alerts arrive as notifications on the phone via the Android app and, for scheduled checks, also by email if configured.

Notifications help you know, but **are not guaranteed in real time** and are not an alarm: network, power saving and phone permissions can delay or block them. For security, the burglar alarm control panel, physical measures and manual access remain.

## Categories and preferences

In **General → Notifications** each person chooses their own categories:

| Control | What it does | Notes |
|---|---|---|
| All switch | Enables or disables all categories together | Shows the active/total count |
| People / Vehicles / Bicycles / Animals | Movement alerts by category | Only categories active for the home appear |
| Automations | Scheduled visual check outcomes | See [Automations](automazioni.md) |
| Battery | Tablet battery below the set threshold | Arrives on authorised devices |
| Updates | Update alerts, when provided for | |
| Retry | Reloads preferences after an error | |

Preferences apply to the current account and device. Check the phone and tablet separately. Without authorized plugins you receive no operational alerts. Available categories depend on plugin permissions.

## Notifications on this device

| Control | What it does | Notes |
|---|---|---|
| Enable notifications | Authorises this phone or tablet to receive alerts | Android asks for permission: without it, no visible alert |
| Owner ·  Send test | Sends a test notification | The outcome reports successful sends or devices that are no longer valid |
| Disable | Turns off notifications on this device | History and main screen remain available to consult |

On the phone, each type of alert has a separate **channel** in the app's Android settings — automations, camera movement, tablet battery — with sound and importance adjustable one by one. Movement notifications can include a preview photo: consider whether to show it on the lock screen. Tapping the notification opens the event detail, after unlocking with PIN or biometrics.

## Times and intervals

To avoid being overwhelmed by alerts, the home can limit movement alerts:

- **Time window per camera:** always, or only in a window — for example at night — with an optional exception if the burglar alarm is armed.
- **Minimum interval per camera:** minimum time between one alert and the next on the same channel.
- **Global interval:** after the first movement notification, subsequent ones to the same person are grouped or blocked for the set interval, even from different cameras. Events nevertheless remain in the history; tests, burglar alarm and automations are not subject to this interval.

These settings are configured by the owner or the installer. In the movement history, each event states why a notification was sent or not: outside window, interval active, category disabled, no recipient, photo attached or missing. See [Cameras and events](telecamere-ed-eventi.md).

## Email

Emails mainly concern scheduled checks: for each time you choose whether to also send an email summary, only in case of an anomaly or always, with the analysed frames. They require outgoing mail configured and verified by the owner; phone notifications work even without email. An email report can also be provided for in case of camera failure, if enabled.

## If notifications do not arrive

Check in this order:

1. **Android permission:** in the phone settings, are app notifications allowed and is the channel not silenced?
2. Preferences apply to the current account and device. Check the phone and tablet separately. Without authorized plugins you receive no operational alerts. Available categories depend on plugin permissions.
3. Check that notifications are enabled on this device.
4. **Windows and intervals:** was the event outside the time window or within the minimum interval? The history states this.
5. **Network and battery:** phone with Internet, app not blocked by power saving; home tablet on and on the home network for events and scheduled checks.
6. **Session and role:** valid Google sign-in and permissions still active for that home.

If the test arrives but events do not, the problem is almost always in categories, time windows or event analysis: compare the outcome recorded in the history before changing settings at random.
