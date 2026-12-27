---
title: "Local assistant and AI models"
description: "On-device voice assistant, local camera vision, managing AI models on the tablet, catalogue, feedback and privacy."
sidebar_position: 7
---

# Local assistant and AI models

If enabled for your home/device, the tablet enabled for local AI becomes the "brain" in the home: it analyses camera images and hosts the artificial intelligence models, so processing stays in the home instead of going to external services. The device is enabled in [Settings](./impostazioni.md) › General › Local AI.

## Voice assistant

It is activated from the Web dashboard. Listening uses **on-device speech recognition** (it also works without a network; it requires a recent Android and the service to be available, otherwise "Offline recognition not available" appears). Replies are **read aloud** in your language and can be interrupted.

| Situation / control | Effect |
|---|---|
| First use | The app asks for the **microphone permission**. If you deny it, a message explains that without a microphone there are no voice commands. If you grant it while the app is not in the foreground, tap again to retry. |
| Exporting replies/transcripts | You can save replies and transcripts to a text file chosen by you with the Android picker. |

The list of voice commands is that of the Web/assistant part of your home: ask the Installer which phrases are enabled for your installation.

## Local vision

The enabled tablet analyses camera frames — people, vehicles, bicycles, animals, home residents, exclusion zones — to decide which alerts to send, with possible verification via a more capable model. In the [motion history](./telecamere-e-movimento.md) you see the outcome and any verifications. The choice of engine and strategy is made on the Web side; in the app you manage the device and models. Without an active model, some functions (red exclusion area, verification on the tablet) show the warning to choose the engine in Local AI first.

## "Local AI" window — the models

It opens with **"Compatible models and Automations"** in General. A model is the "engine" that the tablet uses to understand texts and images: different models have different sizes and capabilities.

### Choosing and reading the card

| Item | Meaning |
|---|---|
| **Local AI models** menu | List of models with their status: Available, Active, Disabled, To download, Downloaded, download waiting/paused/in progress/to retry, Tested on the device; during download you see the percentage. |
| Model card | Use (chat, images, or commands only without images), weight (Light/Medium/Heavy), context, download size and space occupied, most recent revision, supported image size and, when available, the last test on the device (loading and response times, speed, memory, thermal status). |

### Using the model

| Button | Effect |
|---|---|
| **"Enable"** | Makes the model selectable in the Web settings (chat, AI strategy or agent, depending on the type of model). |
| **"Disable"** | Removes it from the Web selections. |

### Installation

| Button | Effect |
|---|---|
| **"Download selected model"** | Downloads the model; **Wi-Fi** is required. First, the **model licence** may appear with **"Read licence"**, **"Cancel"** and **"I accept and download"**: read and accept only if you agree. |
| **"Cancel download"** | Interrupts the download in progress. |
| **"Update model"** | Asks for confirmation with the model name; the previous revision remains installed until the new one is verified and assigned. |
| **"Install from file"** | For models with a licence to accept with the provider: accept the licence on the provider's site, download the official package and select it with **"Choose file"** (the button to the external site and **Cancel** complete the window). The file is verified before use. |
| **"Delete selected model"** | After confirmation, removes download and cache and declares the space freed. If the model is active or assigned, the app first asks to disable it and update the assignments on the Web. |

Guided errors report insufficient space, incomplete or invalid file, download to retry, bridge not available, chat model limit or synchronisation pending.

### Catalogue

| Button | Effect |
|---|---|
| **"Update catalogue"** | Re-reads the list of available models; requires the dashboard open with Google sign-in and PIN unlocked. |
| **"Frequency and notifications"** | Opens: **Interval in hours (1–168)** field for periodic catalogue checking; ☑ **Send a push notification for new compatible models and updates** checkbox (arrives on the device already configured for notifications); **Cancel**/**Save**. |
| **"Sort models"** | Single choice of sorting: Catalogue · Weight · Images · Newest · Performance · Activation; **Cancel** closes without changing. |
| **"Close"** | Closes the Local AI window. |

### Feedback (support)

The **Feedback** group is reserved for support, with verified developer mode and connected tablet: **"Export feedback"** and **"Import feedback"**, with a choice of **"Replies and corrections only"** or **"Include test photos"**, progress, **"Stop"** button and outcomes with counts. The Include/Exclude corrections in the motion history feed this feedback.

## Privacy

- Local processing takes place on the tablet: images and questions stay in the home when your installation's rule allows it.
- Only download models from the catalogue or from an official provider file, accepting its licence.
- Only export feedback **with photos** if you are aware of the content: it may include test and camera images.
- The space occupied by models, cache and feedback is visible in [Settings](./impostazioni.md) › Storage management, where this data is protected from automatic cleaning.
