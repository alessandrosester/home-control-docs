---
title: "Home Control"
description: "What Home Control is, its philosophy and how to read this guide."
sidebar_position: 1
---

# Home Control

Home Control brings together the connected devices in a home on a single screen: gates and up-and-over doors, cameras, thermostat, lights, air purifiers and other compatible appliances. It is used from the browser on computers and smartphones, or from the Android app on phones and tablets. A tablet left at home can become the wall panel, with a clock and the weather when it is idle.

This guide is written for people who use the home every day and for the installer who sets it up. It explains what you see, what each button does and what to expect when something is unreachable. You do not need to know how the programme works internally.

## HMS philosophy and integrations {#hms-philosophy}

HMS stands for **Home Management System**: a modular system for the intelligent, centralised management of your home, designed to bring devices, systems, services and automations from different manufacturers together in a single environment. Home Control aims to offer a more accessible and immediate alternative to traditional home-automation platforms, while keeping flexibility, autonomy and room to grow.

The philosophy rests on six fundamental principles:

1. **Local First** — favour local processing and management, keeping control of the data and the system in the owner's hands.
2. **Cloud Connected** — use external cloud services when needed, for example for push notifications, authentication or integrations that require manufacturers' infrastructure.
3. **Privacy by Design** — limit data sharing, protect credentials and keep personal information separate from external services.
4. **Plugin Based** — use modular integrations to connect devices and services from different companies, without tying the whole system to a single manufacturer.
5. **AI Local First** — favour artificial intelligence running locally, turning to cloud models only as support or an alternative.
6. **User Ownership** — leave the owner in control of their installation, users, permissions and connected devices.

### Architecture in brief

Home Control consists of two complementary applications:

- **Home Control Web** is the management centre for the system, integrations, automations, users and configuration.
- **Home Control Android** lets you use the system's features from a smartphone or tablet, receive notifications and interact with your home.

The Android tablet can also act as a **local hub**, when supported by the installed configuration, hosting connection services, AI processing and support features.

## The philosophy: the home as a perimeter

The underlying idea, summed up in the acronym HMS, is simple: **one home, one perimeter**. Devices, map, images, automations and notifications belong to that single home. Being authorised in one home does not give access to another, and every additional access arises from a precise, limited and revocable grant.

From this idea follow some choices that you will find throughout the guide:

- **Minimum access.** A family member or an installer is granted only what they need: certain devices, read-only or with control, for the time necessary.
- **Honest status, never invented.** If a device does not respond or a piece of data is old, the interface says so — "not available", "not updated", "not verifiable" — and disables the controls instead of showing an assumed status. "Command accepted" does not mean "gate closed": without a physical sensor there is no confirmation of the position.
- **Local first, cloud declared.** Cameras stay on the home network and are not exposed to the Internet. Device manufacturers' services and any external artificial intelligence engines are used only if the owner connects them, and the guide says so clearly where that happens.
- **Physical safety before automation.** Home Control is not a certified alarm nor an emergency system. Manual access, independent physical measures and backups are always needed. Notifications help, but they are not guaranteed in real time.

## Three levels not to confuse

Home Control distinguishes three separate levels. No role implies the others.

| Level | What it concerns | Example |
|---|---|---|
| Installation | The platform as a whole: registration, projects present, documents, updates | Whoever manages the installation decides whether to open registration |
| Home | Devices, map, members and installer of that single home | The owner invites a family member to see only certain devices |
| Personal account | Google identity, language, theme, preferences and PIN | Changing language does not grant new permissions |

Whoever administers the installation does not thereby see the homes, cameras or controls. The installer of a home does not administer the platform. A guest does not become an owner. The same person can have different roles in different homes: each time they explicitly choose which home to operate on. The details are in [Access and roles](primi-passi/accesso-e-ruoli.md).

## Areas, not rooms

The main screen is organised by customisable **areas** — Gates, Up-and-over doors, Thermostat, Cameras, Burglar alarm, Lights, Other devices, Clock and weather — and not by rooms. There are no general scenes or macros: the automations provided are the scheduled visual checks of gates and up-and-over doors, described in [Automations](guida-utente/automazioni.md). Each area appears only if it contains connected and active devices for that home.

## Who does what

- **Home owner:** controls the devices, sets up connections and areas, decides invitations and permissions.
- **Family member or guest:** uses only the devices and actions granted, with their own personal preferences.
- **Installer:** accesses a reduced technical view of a single home, for the duration of the work.
- **Installation administrator:** manages the platform, with no implicit access to homes.

## Project status, stated clearly

Home Control is a personal, demonstration project, evolving. Some functions described in this guide depend on the connected devices, on the account role and on what is active for the single home: if a section does not appear, it usually means that the relevant connection is not active or that your role does not provide for it.

Other functions are prepared but **not yet available** to everyone — for example public registration of new homes, transfer of ownership of a home, use from the car and connection with external home assistants. Where necessary, the guide indicates them as not yet available instead of promising them.

## Languages and devices

The interface is prepared in Italian, English, French, Spanish and German; the personal language follows the account. The same home can be followed from a desktop browser, smartphone, tablet and Android app, with the practical differences explained in [Overview](primi-passi/panoramica.md).

## How to read this guide

- **Getting started** explains the ecosystem, access and first set-up of an empty home.
- **User guide** describes everyday use: main screen, gates, cameras, climate and lights, map, notifications, assistant and automations.
- The "Control | What it is for | Notes" tables list buttons, tick boxes, menus and fields as they appear on screen. Labels may vary slightly according to language and configuration.
- The physical safety warnings should be read before controlling gates and up-and-over doors: a pulse moves a real access point, with people and vehicles around.

To get started: [Overview](primi-passi/panoramica.md), then [Access and roles](primi-passi/accesso-e-ruoli.md) and [First set-up](primi-passi/prima-configurazione.md).
