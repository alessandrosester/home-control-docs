---
title: "AI assistant and AI settings"
description: "Configure chat, AI providers, strategy, models, Include/Exclude history, costs and privacy."
sidebar_position: 5
---

# AI assistant and AI settings

The AI assistant helps you understand what is happening at home: it answers questions about the status of devices, summarises movements and checks, analyses event photos and, only if enabled, proposes commands for you to confirm. AI can also assess photos of camera movements and of scheduled checks on gates and up-and-over doors.

AI **can make mistakes** or may not have up-to-date data. For important commands, always check in the dashboard. Configuration is the responsibility of the **owner** or the **authorised installer**; the user uses the chat within the permissions they have received.

## The chat

The chat opens from the floating **AI assistant** button, if enabled.

| Control | Effect |
| --- | --- |
| **Write a message** (maximum 1200 characters; 600 with a photo attached) | Field for your question. On desktop, you can also send it with the Enter key. |
| **Send** | Sends the question to the assistant. |
| **Stop processing** | Stops the response in progress. |
| Quick suggestions | Ready-made questions when the chat is empty, for example general check, device status, batteries, today's movements, thermostat or alarm status. |
| Quick commands, if enabled | Actions proposed in the chat, for example raising the temperature by one degree or sending a command to a gate. They still require confirmation. |
| Attached photo with **Remove photo** | Attaches the photo of an event or a check so you can ask a question about it; **Remove photo** removes it before sending. |
| Microphone | Voice dictation, if enabled; during dictation it becomes the button to stop it. |
| **Voice language** menu | Italiano, English, Deutsch, Français, Español for dictation and reading aloud. |
| **Stop reading** | Stops the response being read aloud. |
| **Conversation history** menu | Reopens a previous conversation. |
| **New conversation** | Starts an empty conversation. |
| **Export conversation** | Downloads the text of the conversation. |
| **Delete this conversation** | Deletes the open conversation. |
| **Delete all conversations** | Deletes the entire chat history. |
| **Minimise chat** / **Close chat** | Minimises or closes the window without deleting the conversations. |
| **Copy** on a response | Copies the text of the response. |
| **Read / Stop reading** on a response | Reads the response aloud or stops the reading, if speech synthesis is active. |
| **Correct / Not correct** rating | Indicates whether the response was right; it helps improve the assessments. |
| **Add/Edit correction** with text field (maximum 1200 characters), **Save**, **Cancel** | After a negative rating, explains what was wrong. |
| **Confirm action / Cancel** | If the assistant proposes an action on the home, nothing happens until you confirm. **Cancel** discards the proposal. |
| Expandable details with **Photo details / Open video / Event details / Show photo** | Show events, photos and checks linked to the response. |

## AI settings tabs

In **Settings → AI** you will find the **AI chat**, **OpenAI**, **OpenRouter**, **AI strategy**, **Update models** (owner only) and **Include/Exclude history** tabs. Some technical items appear only in developer mode: they are for support and are not needed in normal use.

### AI chat

| Control | Effect |
| --- | --- |
| **Enable assistant** switch | Shows or hides the chat. If off, the assistant cannot be used. |
| **Commands on the home** switch | If active, the assistant can propose commands, always with confirmation. If off, it only answers questions. |
| Voice switches: voice input, read responses, automatic reading, cloud voice | Enable dictation, reading aloud, automatic reading of responses and voice via an external service. Each switch has an ⓘ explanation button. |
| **Conversation retention (days)** (1–180) | How many days conversations remain before they are deleted. |
| **Save** | Applies the switches and retention. |
| Default model menu for text and for photos | Chooses which model answers text questions and which analyses photos, from those available for your account. |
| Automatic free fallback switch | If active, if the chosen model reaches its limit, it falls back to an available free model. |
| **Save chat settings** | Applies the models and fallback. |
| **Enable agent** switch, model menu, **Maximum time** (5–60 seconds), **Reading limit** (1–6) | Configure the agent that gathers information before responding. Higher times and limits give more complete but slower responses. |
| **Save**, **Full test**, **Download report**, **Send report** (agent) | Saves the configuration, runs a full test and lets you download or send the test report to support. |

### OpenAI and OpenRouter: the AI providers

OpenAI and OpenRouter are external AI services. They are used with a **personal owner account**, created on the provider's official portal: from there you obtain the access details to enter in the relevant Home Control screens. Home Control does not provide the account and does not pay for usage on your behalf.

| Control | Effect |
| --- | --- |
| Confidential access details field (OpenAI) | Connects your OpenAI account. If left empty, it keeps the value already saved, which is never shown again. |
| **Base model** and **Advanced model** menus (OpenAI) | Choice of models from those read from your account. The list does not guarantee that every model analyses photos: the actual check verifies this. |
| **Preferred model: Base/Advanced** menu (OpenAI, default **Base**) | Decides which of the two OpenAI models above Automations and Dahua cameras use when **AI strategy** selects OpenAI as the engine. Chat uses its own models and does not follow this choice. |
| **Save** (OpenAI) | Saves the access details and models. |
| **Verify key** (OpenAI) | Checks that the details entered work. |
| **Update models** | Re-reads the list of models available for your account. |
| Main and secondary confidential fields (OpenRouter) | Connect the OpenRouter account; the second is optional and serves as a fallback. |
| **Remove secondary key** checkbox | If present and ticked when saving, deletes the saved secondary detail. |
| **Automations model**, **Movements model**, **Fallback model** menus (OpenRouter) | Models used for scheduled checks, movement analysis and fallback in the event of a limit. The fallback can be a free model or automatic choice. |
| **Save**, **Test**, **Update models** (OpenRouter) | Saves, runs a test and updates the model list. |
| Model for the chat with **Save model** | Chooses the OpenRouter model used in the chat. |
| **Function calls** (owner only): free model menu, **Save model**, **Update candidates**, **Test** | Configures the model that prepares the actions proposed in the chat. The **Test** is for demonstration and does not perform real actions. |

Statistics and decision thresholds, where visible, are tools for the owner and support: do not change them without reason.

The free-model status distinguishes recent real outcomes from daily or manual tests: Home Control no longer suspends a model locally for a period of time. Provider limits and quotas and any configured fallback still apply.

### AI strategy

The strategy decides **which engine** analyses automations and movements: local model on the home tablet, OpenRouter or OpenAI, with a possible fallback engine.

| Control | Effect |
| --- | --- |
| **Main engine** menu for **Automations** | Engine that assesses photos from scheduled checks on gates and up-and-over doors. |
| **Main engine** menu for **Camera movements** | Engine that classifies photos of movement events. |
| **Fallback engine** menu | Engine used if the main one is unavailable; it can be **No fallback**, that is, no fallback. |
| **Save strategy** | Applies the choices. |
| Ignore reference photos switch (automations) | If active, the assessment does not compare with the uploaded reference photos. |
| **Automatic enhancement of photos of people** switch | If active, automatically enhances photos with people before analysis. |
| **Use enhanced photo in the notification** switch | If active, the notification shows the enhanced photo instead of the original. |
| **Global push notification interval** (0–120 seconds, default 10) | After the first movement notification, subsequent ones to the same recipient are grouped or blocked for this interval, even from different cameras. **0** disables grouping. Events still remain in the history; tests, alarm and automations are excluded. |

### Model updates (owner only)

| Control | Effect |
| --- | --- |
| **Weekly check** switch | Every 7 days it checks the models and sends a report by email. It never replaces models automatically. |
| **Save** | Applies the choice on the weekly check. |
| **Check now** | Starts a check immediately. |
| **Update status** | Re-reads the status of the last check. |
| **Last report** and **Check history** sections | Show the most recent outcome and previous checks. |

Local models on the tablet and the qualifications of free models are evolving and depend on tests on the specific device: do not take the availability or performance of a particular model for granted.

### Include / Exclude history

When you correct a movement event with **Include** or **Exclude** (for example “person from the household” not to be reported, or “personal vehicle”), Home Control remembers the rule for subsequent assessments. The correction does not change the original outcome and does not send retrospective notifications.

| Control | Effect |
| --- | --- |
| **Corrected events** / **Rules** tabs | Separate corrected events from the rules created. |
| **All / Include / Exclude** filter | Shows all entries, only those to include or only those to exclude. |
| Edit actions on entries | Correct an existing rule. |
| **Enabled/Disabled** checkbox per rule | A disabled rule is not applied but does not delete anything. |
| Deleting a rule | Also permanently deletes the events associated with that rule. Use it only if you are sure. |

## Costs and privacy

- **Costs:** questions, photo analysis and voice via external providers consume the plan of your account with that provider, according to its rates and quotas. When the quota is exhausted, responses and analyses stop or fall back to the fallback engine according to the strategy; manual commands in the dashboard remain available.
- **Privacy:** questions, event photos and frames sent to an external engine leave the home for the chosen provider. Local checks on the tablet remain at home when the rule allows it. Recognition of people from the household takes place only locally and only after consent; for the personal vehicle, some reference photos may be used by the authorised external engines.
- **Access details:** enter them only in the Home Control AI screens and in the provider's official portal. Do not share them with family members or installers: anyone who has them can consume your plan.
- Without a connected AI account or without a network, the chat and external analyses do not work; the dashboard and manual commands remain usable.
