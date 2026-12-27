---
title: "Dahua"
description: "Dahua cameras on the local network, channels, motion events and recordings."
sidebar_position: 4
---

# Dahua

## What it is for

The Dahua plugin shows on the dashboard the cameras connected to the Dahua recorder on the home network, lets you enlarge a channel, collects motion events with a photo and classification (person, vehicle, bicycle, animal) and, when the access route supports it, lets you review the recordings linked to the events.

## Who configures it

The **owner** or the **authorised installer**. The user views the cameras granted to them; the invited user only the channels assigned to them.

## What is needed first

- Dahua recorder switched on and reachable on the home network, with cameras already configured and visible in its interface.
- On the recorder: a stable local address and a **dedicated user with viewing-only permissions** on the necessary channels.
- The recorder access details, not those of the manufacturer's mobile app.
- For the desktop browser: the [browser extension](./estensione-browser.md) on the home computer.
- To view from outside the home: the home tablet as a bridge, or a home virtual private network.

:::danger
Do not open the recorder ports to the Internet. From outside the home, go through the home tablet or a home virtual private network, never exposing the recorder.
:::

## Step-by-step connection

The viewing routes are complementary:

1. **Desktop browser on the local network** with the browser extension: live video on the dashboard.
2. **Home tablet as a bridge**: provides frames on request even from outside the home; it is not a continuous stream.
3. **Android app**: local viewing and, if the recorder supports it, remote access through the manufacturer's service; compatibility depends on the recorder model and updates and is not guaranteed.

In Home Control:

1. Enable the Dahua plugin in **Settings → Plugins**.
2. In **Settings → Dahua**, **Connection** tab, enter the details required to reach the recorder on the local network and save.
3. In the **Cameras** tab, give each channel a name, tick **Associate** and **Show** for those to be seen on the dashboard.
4. Press **Save visible cameras**.
5. Go back to the dashboard and check the video grid; if necessary, use **Retry video**.

## Controls

### Configuration

| Control | Effect |
| --- | --- |
| Connection mode: **Local network only** | Fixed: the recorder is reached only from the home network. |
| Local connection details fields and dedicated user | Tell Home Control where the recorder is and which viewing-only user to enter with. The reserved field left empty keeps the saved value. |
| **Protocol** menu | Local connection or secure connection with a valid certificate, depending on the recorder configuration. |
| **Save connection** | Applies the connection details. |
| **Disconnect** | Removes the connection in Home Control; it does not delete recordings on the recorder. |
| **Open recorder interface** | Opens the recorder local interface for checks and manufacturer configurations. |
| **Download component for desktop browser** | Downloads the browser extension for local video on the home computer. |
| Tablet bridge: **Update status** | Checks whether the bridge tablet is online. |
| Tablet bridge: **Revoke bridge** | Stops remote access through that tablet. A new association replaces the previous one. |
| Per channel: **Name** (maximum 70 characters) | Camera name on the dashboard. |
| Per channel: **Channel** 1–32 | Channel number on the recorder. |
| **Associate** checkbox | Connects that channel to Home Control. |
| **Show** checkbox | Makes the channel visible on the dashboard. Only associated and shown channels appear. |
| **Save visible cameras** | Applies names, associations and visibility. The editable rows are 8; other channels already associated remain unchanged. |
| **Retry video** | Goes back to the dashboard and restarts viewing. |
| **Recordings**: seconds **before** 0–30 (default 5) and **after** 5–30 (default 15), with **Save** | How much video to include before and after the event in the linked recordings. |

### Dashboard and motion history

| Control | Effect |
| --- | --- |
| Buttons **1**, **4**, **6** | How many cameras to show together in the grid. |
| Tap on a camera or enlarge icon | Takes that channel to the full panel; tapping again or **✕** returns to the grid, without opening additional streams. |
| **Expand** | Full screen. |
| Video source change | When both are available, chooses between local network and via tablet. |
| **Retry video** | Tries to load the video again after an error. |
| **Previous / Next** arrows and "Group X of Y" | Scroll through the channels beyond those visible. |
| Motion filters: **All / People / Vehicles / Bicycles / Animals** | Show only the events of that category; the filters appear only for active categories. |
| **Only notified** checkbox | Only events that generated a notification. |
| **History retention**: mode (only enabled categories / all events), days 1–30, **Save** | How long events are kept. Reducing the days asks for confirmation because it deletes the oldest events. |
| Event **Details** | Photo, camera, time, subject detected, notification outcome and linked recording. |
| **Play**, **Download**, **Share** recording | Review, save or share the event video, when available. The original formats may require the manufacturer's player. |
| **Include / Exclude** with **Reason** menu, note and **Save correction** | Teaches Home Control which events to report or ignore in future; it does not change the original outcome or send retroactive notifications. |
| **Delete event** with confirmation, **Close** | Deletes the single report from the history or closes the details. |
| **Ask in AI chat** | Asks the assistant a question about the photo or the event. |

## Timings and thresholds

- With the browser extension, if the continuous stream is not possible it switches to single frames about every **3 seconds**, marked as such.
- Blocked streams are interrupted after about **12 seconds**.
- Outside the local network, without a bridge tablet or private network, requests stop and the card indicates "not available outside the local network" with a **Retry** button.
- Events kept **1–30 days** depending on the choice; recordings with **0–30 seconds before** and **5–30 seconds after** the event.

## Checking that it works

1. On the local network, the grid shows the associated and shown channels, with the correct names.
2. Enlarge a channel and return to the grid without errors.
3. Generate movement in front of a camera and check that the event appears in the history with photo and category.
4. If you use the bridge tablet, **Update status** shows it online and frames on request arrive from outside the home.

## Limits and offline

- The number of simultaneous streams is limited by the recorder: too many open channels can saturate it.
- Event classification can be wrong: check the photo and outcome before acting.
- Recordings via bridge and manufacturer remote access for delegated or transferred homes are being verified and **must not be taken as available**.
- Generic cameras of other brands are not an active compatibility.
- If the recorder is switched off or off the network, the panels show waiting, error or not available; the previous history remains available to consult and the recorder continues to record according to its settings when it is switched on.

## Security and privacy

Images of the home are sensitive data: use a viewing-only user, limit users and permissions, do not share access to the recorder and consider the information obligations towards family members, guests and neighbours filmed. Do not expose the recorder to the Internet.

## Common problems

- **Channel absent from the dashboard:** check the **Associate** and **Show** checkboxes and that you have saved.
- **Video frozen or in frames:** slow local network or refused stream; use **Retry video** and reduce the channels shown together.
- **From outside the home nothing can be seen:** the bridge tablet online or a home private network is needed; check the bridge status.
- **Events without a category or with the wrong category:** correct with **Include/Exclude** and check the camera framing and lighting.
