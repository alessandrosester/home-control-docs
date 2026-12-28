---
title: "Cameras and motion"
description: "Connecting cameras at home and remotely, motion notifications per channel, exclusion area, history, residents, recordings and bridge for the Web."
sidebar_position: 5
---

# Cameras and motion

This part concerns the device enabled for local AI (usually the tablet in the home), if the cameras plugin is enabled for your home. The tab is called **Dahua**; without that plugin only the bridge section for local AI remains (**Bridge AI** tab). Camera credentials remain protected on the device and are not sent to the site during tests.

## Connecting to the recorder

At home the app immediately uses the local connection; away from home, if enabled, the remote connection takes over, otherwise home Wi-Fi or a VPN is needed.

| Control | Values (default) | Effect |
|---|---|---|
| **Recorder address (DVR)** | Provided by the Installer | Local address of the camera recorder. |
| **HTTP port** | 1–65535 (80) | Port of the local connection. |
| **DVR user** | "admin" by default | Recorder user; a dedicated view-only user is better. |
| **DVR password** | Masked field | Saved in a protected way on the device. If you change the password on the recorder, update it here too. |
| **Active channels to diagnose** (e.g. 1,2,3,4,5) | Synchronised from the Web dashboard | List of active camera channels, correctable here. |
| **"Configure cameras"** button | — | Opens the motion notification configuration per channel (below). |
| **"Interval and reports"** button | — | Opens the default interval between alerts and fault reports (below). |
| **"Test DVR · Channel 1"** button | — | Direct verification of address, port, authentication and channel 1 image; the outcome shows the image size or the remedies. It does not save and does not send the password to the site. |
| ☑ **Enable remote connection (P2P) when the recorder is not reachable on the local network** | Off by default | Away from home (mobile network or another Wi-Fi) it reaches the recorder via its remote service, with the same credentials and without opening ports on the router. The recorder must be online in its service; the first connection away from home may take a few seconds. |
| **DVR serial number (SN)** | — | Necessary for the remote connection. |
| **"Test remote connection"** button | — | Tests the remote connection even from home, with a real channel 1 image. It may require long waits; the outcome is in plain language. |

Other detailed tests and diagnostics (remote connection stability, verification of all channels, local stream status) are reserved for support/Installer in developer mode.

:::warning
Only frame your own property, inform family members and guests, protect the recorder credentials like those of the home and use exclusion areas for roads and neighbours' properties.
:::

## Motion notifications per camera

From the **"Configure cameras"** button the **"Motion notifications"** list opens with the channels (camera name or "Channel N"). Tap a channel to open its window:

| Control | Default | Effect |
|---|---|---|
| **Camera name** | Empty | Name shown in notifications and in the history (e.g. "Entrance"). |
| ☑ **People** | Off | Alerts when a person is detected. |
| ☑ **Vehicles** | Off | Alerts for vehicles. |
| ☑ **Bicycles** | Follows people/vehicles until you set it | Alerts for bicycles. |
| ☑ **Animals** | Off | Alerts for animals. |
| **"Red exclusion area"** button | — | Opens the editor for the zone to ignore (below). Requires a local AI engine chosen and an active model on the tablet; otherwise an explanatory warning appears. |
| **Block new movements on the channel (seconds)** | 60 (0–3600) | Minimum interval between one alert and the next on the same channel, so as not to receive bursts of notifications. |

In internal test versions, the local detector thresholds for day and night can be configured separately (default **70%** each) and remain independent of the cloud thresholds. The real start and end of the movement are distinct from the interval between notifications: the wait between one alert and the next does not delete the event, which remains in the history.
| ☑ **Always** (notification times) | On | Alerts at every hour. Disabling it shows the time window times. |
| **From / To** (time selectors) | 22:00–07:00 | Time window in which alerts are allowed; the two times must be different. |
| ☑ **Send outside the window if the alarm is armed** | Off | Exception: with the alarm armed, alerts are sent even outside the window. |
| **Cancel / Save** | — | "Save" applies the changes only to this channel. |

The **"Interval and reports"** window applies to all cameras:

| Control | Values (default) | Effect |
|---|---|---|
| **Default interval per camera (seconds)** | 0–3600 (60) | Interval between alerts proposed for the channels. |
| ☑ **Send an email report when a fault occurs** | — | Sends a report to the recipient configured on the Web in the event of a fault. |
| **Cancel / Save** | — | Applies or discards the global changes. |

Alert recipients are managed by the account on the Web side: here you do not choose a phone.

### Red exclusion area

Shows the camera preview. Tap **four vertices in order** along the outline of the zone to exclude (for example the road, a moving gate, a parked vehicle).

| Button | Effect |
|---|---|
| **"Redraw"** | Deletes the vertices to start again. |
| **Cancel** | Closes without saving. |
| **Save** | Saves the zone: subjects entirely inside the red area do not generate alerts. |

## Motion history

The **"Motion history"** list shows events with camera name and time ("No event recorded" if empty).

| Button | Effect |
|---|---|
| **"Previous events"** / **"More recent"** | Scroll the list in time. |
| **"Close"** | Closes the history. |

The detail of an event (title = camera name) shows a description, **notification status** (published, accepted, sending, outside time window, interval active, category disabled, no recipient; photo attached, missing or not confirmed), analysis and delivery times, possible confirmation from the local detector and the **"Person crop"** and **"Full frame"** images with acquisition times.

With **"Include"** and **"Exclude"** you teach the system to distinguish useful alerts from useless ones:

| Action | Reasons in the drop-down menu | Effect |
|---|---|---|
| **"Include"** | Correct alert · Person to report · Vehicle to report · Person with parcel · Courier with van · Guests · Postman · Technician | Confirms that the event was to be reported. |
| **"Exclude"** | Alert to exclude · No person or vehicle · Photo too dark or uncertain · Gate movement · Parked vehicle · Person from the home | Reports a false alert. |

In both cases you can add an **optional reason** in free text, then **Cancel** or **Save** ("Correction saved"). **"Close"** returns to the list.

## Residents on the tablet

If present for your home/device, the **"Residents on the tablet"** window helps recognise people from the home and reduce useless alerts ("Person from the home" reason in the history).

| Control | Effect |
|---|---|
| List of profiles (name · number of example photos) | Tap a profile to open it. |
| **"Create resident"** | Asks for the **resident's name** (Cancel/Save). |
| **"Add photos"** | Adds photos via the Android picker. At least **three clear and different photos** per profile are needed. |
| **"Delete"** | Removes the profile and confirmed photos from the tablet, after confirmation. |
| **"Export"** | Saves a file with names and confirmed photos to the destination chosen with **"Choose file"**. |
| **"Import"** | Reads a file chosen by you and reports how many example photos were imported. |
| **"Close"** | Closes the window. |

:::warning
Only use residents' photos with the consent of those concerned. The exported file contains names and photos: keep it like an identity document. Photos remain on the tablet; export only takes place if you request it.
:::

## Recordings

The **"DVR recording"** window per channel retrieves the recording from the recorder or from memory and plays it in the video panel. Statuses are declared plainly: playing, completed, not supported, or not available with remedies (connection, time, overwritten recording).

| Button | Effect |
|---|---|
| **"Download video"** | Saves the video in the device's Download/Home Control folder. If the original format is not convertible, the original is downloaded. |
| **"Share MP4"** | Prepares the video and opens Android sharing. |
| **"Close"** | Closes the window. |

## Camera bridge for the Web

The tablet in the home can act as a **bridge**: it stays on the home Wi-Fi and provides camera images to the Web dashboard when you are away, without opening ports on the router. Updated frames are sent (not continuous video) and only while an authorised browser with Google sign-in and PIN requests them.

| Control | Effect |
|---|---|
| ☑ **Enable this device as a camera bridge for Home Control Web** | Enables the bridge (without the cameras plugin the wording speaks of a shared bridge for Home Control and local AI). |
| Status and **associated Web account** | Shows whether the bridge is connected (with the requested channels), waiting for a browser, offline with the reason, revoked or in error on a channel; and which account it is associated with, or "not associated". |
| **"Re-associate Camera Bridge to my Google account"** button | When "Save" is pressed, the tablet re-associates with the Google sign-in and PIN active in the app. |

On first activation the bridge associates with the Web account open in the app: first save any new dashboard address, then enable the bridge. If the home has been transferred or shared (if enabled for your home), the guided association from the Web asks for the recorder address, port and credentials, with possible serial number for the backup remote connection; credentials remain protected only for that association.
