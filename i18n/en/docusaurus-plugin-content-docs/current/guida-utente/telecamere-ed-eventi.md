---
title: "Cameras and events"
description: "Live viewing with 1, 4 or 6 cameras, movement history, Include/Exclude corrections and recordings."
sidebar_position: 3
---

# Cameras and events

The **Cameras** card shows images from the home recorder. Cameras remain on the home network: from the home computer they are viewed live with the browser add-on; from outside the home they arrive via the home tablet as a bridge, in frames updated on request and only while an authorised user is watching them. No recorder ports are opened to the Internet.

## Live viewing

| Control | What it does | Notes |
|---|---|---|
| 1 / 4 / 6 buttons | Chooses how many cameras to show together | Each panel shows name and channel number |
| Tap on a camera | Brings it to the full panel; tap again or ✕ to return to the grid | Enlarging does not open additional streams on the recorder |
| Expand | Full screen of the cameras panel | Useful on the wall tablet |
| Previous / Next | Scrolls through camera groups beyond those visible | "Group X of Y" indicator |
| Change source | Switches between local network and bridge tablet | Only when both routes are available |
| Retry video | Restarts viewing after an error | In the Android app and when the card offers it |

Possible statuses: "free slot" and "no visible camera" indicate channels not configured or not granted to your role; "not available outside the local network" means you are away from home and the bridge tablet is not active or reachable. If continuous streaming is not possible, viewing switches to single frames about every 3 seconds, flagged as such. Too many channels open together can saturate the recorder: the 1 view is the lightest.

In the Android app, at home the local network is used straight away; away from home the recorder's remote connection may take over, if active and supported by the model, otherwise the home network or a private home network is needed. Compatibility depends on the recorder and is not guaranteed.

## Movement history

Each detected movement becomes an event with preview, camera, time, recognised subject — person, vehicle, bicycle, animal — and notification outcome. Tapping the notification on the phone opens the event detail, after unlocking.

The history filters are compact, to leave more room for the events. On phones and tablets, the recognition and filter windows and the free-model classification window keep the closing **✕** and the main action (for example **"Analyze now"**) visible, while the central content scrolls.

| Control | What it does | Notes |
|---|---|---|
| All / People / Vehicles / Bicycles / Animals filters | Shows only one category | Only categories active for the home appear |
| Notified only checkbox | Only events that generated a notification | Useful for understanding why an alert was not sent |
| Previous / Next | Browses event pages | Twenty events per page |
| Detail | Opens photo, outcome and actions on the individual event | Includes notification status: published, outside window, interval active, category disabled, no recipient, photo attached or missing |
| Ask in AI chat | Question to the assistant about the event photo | See [AI Assistant](assistente-ai.md) |
| Delete event | Deletes the event from the history | Asks for confirmation |
| History retention | Retention mode and days, from 1 to 30 | Reducing the days deletes the oldest events and asks for confirmation |

Automatic classification can be wrong: check the photo and outcome before acting, and do not use events as the sole security alarm.

Where shown, the owner can adjust the local detector thresholds separately for **day** and **night** (default **70%** each): they are independent of the cloud engine thresholds. Raising a threshold reduces uncertain detections but may miss real subjects; lowering it does the opposite. No threshold guarantees a given accuracy.

## Teaching the system: Include and Exclude

In the event detail, **Include** and **Exclude** record your correction and improve future alerts. The correction does not change the original outcome and does not send retrospective notifications.

| Control | What it does | Notes |
|---|---|---|
| Include | "This alert was right / to be reported" | Typical reasons: correct alert, person or vehicle to report, courier, postman, technician, guests |
| Exclude | "This alert was not needed" | Typical reasons: no person or vehicle, photo too dark or uncertain, gate movement, parked vehicle, person from the home |
| Reason menu | Classifies the correction | Required; entries may vary between the Web screen and the app |
| Note / private label | Free detail on the correction | For people from the home, a label and consent may be needed: comparison takes place only locally on the tablet |
| Save correction | Records the correction | The "Correction saved" confirmation appears |
| Enabled/Disabled checkbox on rules | Turns a learned rule for that camera on or off | Disabling does not delete anything |

To reduce unnecessary alerts there are also **exclusion areas**: zones of the frame — road, moving gate, parked vehicle — whose subjects do not generate alerts. The owner or installer draws them by tapping four vertices on the outline to exclude, when local analysis on the tablet is active.

## Recordings

When the access route supports it, from the event detail you can review the recorder recording around the movement.

| Control | What it does | Notes |
|---|---|---|
| Play | Starts the event video | Configurable interval: seconds before and after the event |
| Download video | Saves the recording on the device | If the original format is not convertible, the original is downloaded, which may require the manufacturer's player |
| Share | Prepares the video and opens sharing | Share only with those who need to see it: they are images of the home |
| Close | Returns to the history | "Not supported / not available" statuses indicate connection, time or overwriting to check |

Recordings via bridge tablet and some playback routes for shared homes are being verified and **not yet available** in general: if the button does not appear or playback is not supported, the recorder nevertheless continues to record according to its settings.

## Privacy and good use

Frame only your property, inform family members and guests, use exclusion areas for public areas and neighbours and grant guests and the installer only the necessary channels. Previews in notifications may be visible on the lock screen according to phone settings: assess them channel by channel. See [Notifications](notifiche.md).
