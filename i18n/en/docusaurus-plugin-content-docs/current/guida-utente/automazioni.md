---
title: "Automations"
description: "Scheduled visual checks of gates and up-and-over doors: times, outcomes, notifications and safety limits."
sidebar_position: 8
---

# Automations

In Home Control, "automations" means one precise thing: **scheduled visual checks of gates and up-and-over doors**. At set times, the cameras photograph the selected access points and an analysis assesses whether they are closed, open or unverifiable, recording the history and sending alerts according to the choices made.

They are not general scenes and **do not send commands**: no gate is opened or closed by a scheduled check. It is a check, not an operation, and it is not equivalent to a physical sensor.

:::caution Physical safety
A "CLOSED" outcome is a visual assessment of a frame, not a guarantee. If the outcome is "OPEN" or "UNVERIFIABLE", check in person or on camera before acting, and do not operate the access point remotely without being certain it is clear. Always keep manual access and independent physical protections.
:::

## How it works

You need the home tablet active as a camera bridge and an analysis engine chosen by the owner, local on the tablet or external: see [AI Assistant](assistente-ai.md). Without a tablet or engine, checks are unverifiable or not carried out and the history records this; gates and up-and-over doors are not moved.

There are three possible outcomes:

| Outcome | Meaning |
|---|---|
| CLOSED | In the frame, the access point appears closed |
| OPEN | In the frame, the access point appears open: an anomaly to check |
| UNVERIFIABLE | Image missing, dark, covered or assessment uncertain: no conclusion is invented |

## Configuration: times and alerts

The **Automations** section has three tabs: **History**, **Devices**, **Configuration**.

| Control | What it does | Notes |
|---|---|---|
| Enable scheduled checks switch | Turns timed checks on or off | Requires at least one time and one device with a camera |
| + Add time | Adds a daily time | Up to 12 times a day, in the home's time zone |
| Time field | Time of the check | Execution may be delayed slightly: it is not guaranteed to the second |
| App notification checkbox | Alert on the phone for that time | Independent of email |
| Email notification checkbox | Email summary for that time, with frames | Requires outgoing mail configured and verified |
| Remove button | Deletes that time | |
| When to send notifications menu | **Anomalies only** or **Always, even when everything is closed** | Applies to selected phone alerts and emails |
| Save configuration | Applies times and choices | |

## Devices to check

| Control | What it does | Notes |
|---|---|---|
| + Add device | Adds an access point to check | Up to 16 access points |
| Scheduled check checkbox | Includes the access point in timed checks | The chat can use the camera even when the checkbox is unticked |
| Name field | Name of the access point, for example "Street gate" | Required |
| Type menu | Gate or Up-and-over door | Helps the analysis interpret the image |
| Camera menu | Channel that frames the access point | To be chosen from the configured cameras |
| Instructions for visual analysis field | Describes position and open/closed criteria | The more precise it is, the better the assessment |
| Reference photos: type Closed/Open, light Day/Night, Upload image, Delete | Visual examples for comparing frames | Maximum 5 per device, none required; they are uploaded after the first save |
| Save automations | Applies the access point list | |
| Check now | Immediately runs a check outside the schedule | May send a phone alert if enabled; email only at the selected times |

## History

| Control | What it does | Notes |
|---|---|---|
| Check now | Immediate check also from the history tab | |
| History retention (days) field and Save | How long to keep past checks, from 1 to 30 days | Reducing asks for confirmation because it deletes the oldest ones |
| Previous / Next | Browses the checks | Each check shows outcomes per device and alert sending outcome |
| Update history | Re-reads the list | |
| Compare | Comparison between the current frame and the original, with expected outcome | Helps to understand a wrong assessment |
| Try the photo in AI chat | Asks the assistant to assess that frame | See [AI Assistant](assistente-ai.md) |

## Limits and maintenance

- Framing, light and obstacles determine quality: a moved camera, dirty lens or total darkness produce "UNVERIFIABLE", correctly.
- Update reference photos and instructions when the scene changes: usual vehicle, vegetation, works.
- Alerts follow personal preferences for the **Automations** category: see [Notifications](notifiche.md). Delivery is not guaranteed in real time.
- To actually operate an access point, use the pulse button, with its warnings: see [Gates and access](cancelli-e-accessi.md).
