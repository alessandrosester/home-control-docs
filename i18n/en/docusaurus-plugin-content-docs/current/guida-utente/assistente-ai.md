---
title: "AI Assistant"
description: "Chat and voice for asking about the home, local and external engines, privacy, costs and limits."
sidebar_position: 7
---

# AI Assistant

The assistant is a chat for asking about the home in natural language: device status, movements during the night, batteries, light consumption, anomalies in scheduled checks, and explanations of automations. If the owner enables it, it can also propose commands for the home, which only start after your explicit confirmation.

It opens from the floating **AI Assistant** button, if enabled for the home and for your role.

## Chat controls

| Control | What it does | Notes |
|---|---|---|
| Quick suggestions | Ready-made questions to tap: general check, device status, today's movements, thermostat and burglar alarm status, and others | They appear when the chat is empty |
| Quick commands | Ready-made actions, for example raising the temperature by one degree or operating a gate | Only if enabled; for gates and up-and-over doors, the warnings in [Gates and access](cancelli-e-accessi.md) apply |
| Write a message field | The question in free text | Limited length; shorter with a photo attached |
| Send | Sends the question | On a computer, also with the Enter key |
| Stop processing | Stops the response in progress | Appears during processing |
| Attached photo and Remove photo | A question about a frame from an event or a check | Preview and label visible before sending |
| Microphone | Voice dictation of the question | If enabled and supported by the device; becomes "stop dictation" |
| Voice language menu | Dictation and reading language | Italian, English, German, French, Spanish |
| Stop reading | Stops the response being read aloud | |
| Conversation history / New conversation | Resumes or starts a conversation | |
| Export conversation | Downloads the text of the conversation | May include the cited sources |
| Delete this one / Delete all | Deletes one or all conversations | Conversations are kept for the number of days set by the owner |
| Minimise chat / Close chat | Hides or closes the window | |
| Copy, Read, Correct / Incorrect | Actions on each response | With a negative rating you can add a correction |
| Confirm action / Cancel | Approves or rejects a proposed command for the home | No command starts without confirmation |

Expandable details link the response to events and photos: **Photo details**, **Open video**, **Event details**, **Show photo** for gate checks.

## Voice

In the Android app, the voice assistant uses on-device recognition, when available even without a network, and reads responses in the user's language. On first use it asks for microphone permission: without it, there are no voice commands. If offline recognition is not available on the device, the app says so.

## Local or external: who processes the questions

The owner chooses the engine for chat, movement analysis and scheduled checks:

- **Local model on the home tablet:** questions and frames stay in the home, when the rule allows it. Availability and performance depend on the specific tablet and the models enabled: some local models are still being developed and **not yet available** in general.
- **External services with the owner's personal key:** questions, event photos and frames sent leave the home for the chosen provider and involve costs or quotas according to their plan. Free models routed automatically can be selected as a fallback.
- **Mixed strategy:** different main engine and fallback for movements and automations; if the quota runs out or the network is missing, analysis stops or falls back according to the strategy, while manual commands remain available.

Recognised people in the home are verified only locally and after consent. Access details for external services must be entered only in the relevant screens by the owner and never shared.

## Limits, stated clearly

- The assistant can make mistakes, not have fresh data or misinterpret a photo: for important commands, always check on the main screen.
- It does not replace sensors and protections: a visual assessment that a gate is closed is not a physical confirmation.
- Without a key, without a network or with the quota exhausted, external responses stop; the home can still be operated manually.
- Enable switches — assistant active, commands for the home, voice input, reading responses — are managed by the owner in the AI settings, each with its own explanation.
