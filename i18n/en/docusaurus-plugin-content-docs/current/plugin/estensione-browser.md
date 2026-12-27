---
title: "Browser extension for the cameras"
description: "See the Dahua cameras from the home desktop browser without exposing the recorder to the Internet."
sidebar_position: 8
---

# Browser extension for the cameras

## What it is for

The **browser extension** allows the dashboard open in the browser of the home computer, on the same home network, to show the local video from the Dahua recorder. In this way the cameras can be seen live without exposing the recorder to the Internet and without changing its security configuration.

It is active on compatible desktop browsers; it does **not** work on a smartphone browser. Away from home, viewing goes through the home tablet as a bridge or through a home virtual private network, never exposing the recorder.

## Who configures it

The **owner** or the **authorised installer**, on the home computer. The user simply uses it by opening the dashboard and the Cameras card.

## What is needed first

- Home computer on the same home network as the recorder, with a compatible desktop browser.
- Dahua plugin already configured in Home Control, with channels associated and shown: see [Dahua](./dahua.md).
- Recorder access details, preferably the dedicated view-only user.
- Dashboard already open and signed in.

## Installation and connection

1. In **Settings → Dahua**, press **Download component for desktop browser**.
2. Extract the downloaded package into a stable folder on the computer, which you will not move: moving it may cause the extension settings to be lost.
3. In the browser, open extension management, enable developer mode and load the extension from the extracted folder, following the browser's instructions.
4. Open the Home Control dashboard and sign in.
5. Open the extension panel and enter the details requested to reach the recorder on the local network.
6. Press **Connect to the open dashboard** and authorise only the accesses offered: the dashboard and the recorder.
7. Return to the Cameras card and check the video.

The recorder details must also be entered in the extension: they are not retrieved from the dashboard and are not sent to the Home Control server.

## Controls

| Control | Effect |
| --- | --- |
| Recorder local connection detail fields | Tell the extension where the recorder is and with which user to sign in. Prefer the view-only user. |
| Password field | Recorder access detail for the extension. |
| **Remember password in Chrome on this device** checkbox | If ticked, the browser keeps the password on this computer. On shared computers do **not** tick it: the browser's local storage is not complete protection. |
| **Connect to the open dashboard** | Connects the extension to the dashboard already open and authenticated, asking for authorisation for the dashboard and the recorder. |
| Status row | Says whether the extension is connected or whether there is a problem. |
| On the dashboard: **Retry video** | Tries again to load the video of a channel in error. |
| On the dashboard: **1 / 4 / 6** views, enlargement, source change | How many cameras to see, focus on one channel and choice between local network and tablet when both are available. |

## Behaviour and timings

- When a camera is enlarged, the hidden streams are suspended and resumed on returning to the grid: in this way the recorder is not saturated.
- A blocked stream is interrupted after about **12 seconds**.
- If continuous video is refused, it switches to individual frames about every **3 seconds**, indicated on the card.
- Automatic attempts for a channel in error are limited; use **Retry video** after checking the network and recorder.
- Outside the local network an explicit message appears and requests stop, instead of retrying endlessly.

## Checking that it works

1. The extension status row indicates a successful connection.
2. On the dashboard, the Cameras grid shows the live video of the visible channels.
3. Enlarge a channel and return to the grid: the video resumes.
4. Close and reopen the browser: if you chose to remember the password, the connection is restored; otherwise re-enter the details.

## Limits and offline

- Compatibility to be checked on the exact recorder model and on your own network: not all models behave in the same way.
- Keep the same extension folder to preserve the settings.
- After an extension update, reconnect it from its panel and reload the dashboard.
- If the extension is absent or disconnected, the dashboard indicates this; the tablet route and the Android app remain possible.
- The number of simultaneous streams is limited by the recorder.

## Security and privacy

- Use the recorder's view-only user, not the administrator user.
- On shared computers do not remember the password and sign out at the end of use.
- Authorise only the accesses offered for dashboard and recorder; if the extension asks for anything else, stop and ask the installer.
- Do not expose the recorder to the Internet to "see from outside": use the bridge tablet or a home private network.

## Common problems

- **Dashboard indicates extension absent:** check that it is installed and active in the browser, then reconnect it from the panel with the dashboard open.
- **Video in frames instead of continuous:** the continuous stream has been refused; check the local network and recorder load, reduce the channels shown.
- **Channel in error:** use **Retry video** once; if it persists, check the channel and the permissions of the view-only user on the recorder.
- **After moving the folder it no longer works:** reload the extension from the new location and reconnect it to the dashboard.
