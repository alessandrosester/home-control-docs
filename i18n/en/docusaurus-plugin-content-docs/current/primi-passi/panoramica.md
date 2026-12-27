---
title: "Overview"
description: "Browser, Android app, phone and home tablet: how Home Control is made up and what is needed to get started."
sidebar_position: 1
---

# Overview

Home Control is used in three complementary ways. The home is the same: what changes is the device from which you look at it and, with it, some available functions.

| Way | What it is for | Notes |
|---|---|---|
| Browser on a computer | Full screen, configuration, cameras on the home network | For local camera video the desktop browser add-on, installed by the installer, may be needed |
| Browser on a smartphone | Quick control away from home | Cameras from away from home arrive via the home tablet, if active |
| Android app on a phone | Alerts with photos, remote controls, event details | Tapping a motion notification opens the event, after unlocking |
| Android app on a tablet at home | Wall panel, screensaver with clock and weather, bridge for the cameras, local event analysis | Technical settings appear only where they make sense: for example charging management is not on the phone |

## One device, one role

The phone is for receiving alerts and controlling remotely. The tablet at home can stay always on in the wall mount: it shows the time and weather when idle, wakes with a tap, acts as a bridge so that camera images stay at home and can be requested only by those who are authorised, and can host local analysis of motion events. If the tablet switches off or loses the home network, remote camera viewing, scheduled checks and local analysis are interrupted or are not verifiable: the screen states this instead of pretending a status.

## Supported scenarios

- **Single home with an owner:** the basic situation. The owner connects the devices, organises them into areas and controls them.
- **Invited family members:** they see and, if granted, control only the assigned devices. See [Access and roles](accesso-e-ruoli.md).
- **Authorised installer:** reduced technical view of a single home, for the work.
- **Wall tablet:** home panel with screensaver, controlled charging via a smart plug and low-battery warning.
- **Multiple homes for the same person:** for example their own and a relative's where they are invited. Each home is chosen explicitly and requires its own PIN.

The following are not available as general functions: public registration of new homes, transfer of ownership, use from the car and connection with external home assistants. They are prepared or being verified and should be considered **not yet available** until they are announced.

## What is needed to get started

1. **A Google account** for each person who needs to enter. Identity is personal and is not shared.
2. **The home PIN**, set by the owner and communicated only to authorised people.
3. **Devices already working in their apps** and connected to the home network or to the manufacturer's service, depending on the type. Home Control brings them together: it does not replace the first physical installation, which remains the installer's work.
4. **For the cameras:** a recorder on the home network and, to see them from away from home, the home tablet active as a bridge. The recorder's ports are not opened towards the Internet.
5. **For alerts on the phone:** the Android app installed and notification permission granted.

Connections to individual manufacturers are set up by the owner or the authorised installer, one at a time, verifying the status before the first command. The recommended sequence for an empty home is in [First set-up](prima-configurazione.md).

## What Home Control is not

- It is not a certified alarm: the burglar alarm status is read-only, deduced from the system's notifications. See [Climate, lights and devices](../guida-utente/clima-luci-dispositivi.md).
- It does not confirm the position of gates and up-and-over doors without a physical sensor: it confirms only that the command was accepted. See [Gates and access points](../guida-utente/cancelli-e-accessi.md).
- It does not organise the home by rooms and does not offer general scenes: areas and scheduled visual checks are its logic. See [Automations](../guida-utente/automazioni.md).
- It does not guarantee real-time notifications: network, power saving and phone permissions can delay them.

## Languages

The interface and app are prepared in Italian, English, French, Spanish and German. The language follows the account preference when available; some minor windows might not yet be translated into all languages.
