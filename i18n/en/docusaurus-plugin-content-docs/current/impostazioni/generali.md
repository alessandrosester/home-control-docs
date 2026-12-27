---
title: "General settings"
description: "Settings navigation, theme, language, authorisations, notifications, time and weather, PIN and inactivity lock."
sidebar_position: 1
---

# General settings

Settings are used to personalise the home and your own access. The **owner** sees the complete home configuration. The **authorised installer** sees only the technical part granted. The **invited user** does not enter the complete settings: they can only change their own personal preferences, such as theme, language and notifications.

:::caution
Changing a home setting can affect all users of that home. Personal preferences, on the other hand, only affect your own account or device.
:::

## How to move around the settings

Tap the gear icon to open the settings. Inside the settings you will find **← Back to the dashboard** to return to the main screen. The menu can be collapsed with the dedicated button; on a smartphone it scrolls horizontally.

| Group | Items | What it is for |
| --- | --- | --- |
| General | General, Plugins, Device associations, Dashboard areas, Sub-users, 2D map | Organising the home, devices, people and map. Sub-users is reserved for the owner. |
| Advanced | Advanced, AI, Movements, Automations | Access security, AI assistant, movement history and scheduled checks. |
| Services | Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox, Levoit / VeSync | Configuring the connected manufacturers. Only enabled services appear. |
| Account | Support, Documentation, Logout / Sign out | Asking for help, reading the guides and signing out. |

Each section has a title and description. Where present, the **ⓘ** button opens an explanation; **Close** closes it without changing anything.

## General tab

The General section is divided into four internal tabs: **Basic settings**, **Authorisations**, **Notifications**, **Time and Weather**.

### Basic settings

| Control | Effect |
| --- | --- |
| Account | Shows the verified email address you signed in with. It is useful for checking that you are using the right account. |
| **Sign out** | Closes access on this device. |
| **Home name** (maximum 50 characters) | Name by which you recognise the home. It does not change devices or permissions. |
| **Dashboard name** (maximum 50 characters) | Name shown on the main screen. |
| **Automatic reload** (0–1440 minutes, default 60) | How often, in minutes, the page reloads by itself. **0** disables automatic reload. A low value updates more often but may interrupt what you are looking at. |
| **Save** | Applies the home name, dashboard name and automatic reload. |
| Theme: **Dark** | Dark appearance always active. |
| Theme: **Light** | Light appearance always active. |
| Theme: **Automatic** | Follows the appearance chosen on the device. |
| Theme: **Day-Night** | Follows sunrise and sunset for the set weather location. |
| **Language** | Choose from Italiano, English, Français, Español and Deutsch. |
| **Save language** | Applies the chosen language to your interface. |
| Marketing communications switch, if present | Enables or disables optional communications. It does not concern home security notifications. |
| **Apply** (notice) | Saves the choice on optional communications. |

If several homes or shared homes are active, this tab may show the list of homes with your role and the buttons for configuration, members and sharing. See [Users and sharing](./utenti-e-condivisioni.md).

### Authorisations

Here you check which devices can remain authorised for your account. This is an important tab if you have changed phone or used a computer that is not yours.

| Control | Effect |
| --- | --- |
| List of authorised devices | Shows the name and last access of each recognised device. |
| **Revoke** on a device | Removes authorisation from that device: it will have to be authorised again. |
| **Device name** (maximum 80 characters) | Recognisable name for the device you are using, for example “Personal phone”. |
| **Rename** | Saves the new name of the current device. |
| **Revoke all** (previous accesses) | Closes the older accesses listed in the dedicated section. |
| Confirmation PIN field | Required for sensitive actions: it confirms that you are the one requesting the change. |
| **Refresh** | Re-reads the list of authorisations. |
| **Revoke all accesses** | Removes authorisation from all devices. Use it if you suspect access that is not yours; then sign in again only from trusted devices. |
| Car authorisation status and **Revoke**, if present | Shows whether access from the car is active or expired and allows you to revoke it with confirmation. Access from the car is in preparation and should not be taken as available in every installation. |

### Notifications

Notifications are personal: each user chooses their own categories and authorises their own phone.

| Control | Effect |
| --- | --- |
| **All** switch | Enables or disables the available categories together. The counter shows how many are active out of the total. |
| **People** | Alerts for movements classified as a person. |
| **Vehicles** | Alerts for vehicles. |
| **Bicycles** | Alerts for bicycles. |
| **Animals** | Alerts for animals. |
| **Automations** | Outcomes of scheduled checks on gates and up-and-over doors. |
| **Battery** | Alerts about the home tablet battery. |
| **Updates** | Alerts relating to updates, when available. |
| **Retry** | Reloads the preferences if loading failed. |
| **Enable notifications** | Authorises push notifications on this device. The phone may ask for further confirmation. |
| **Disable** | Stops sending push notifications to this device. The history remains available to view. |
| **Send test** | Sends a test notification to check that it arrives. |
| **Test** on a registered device | Sends the test only to that device. |
| **Revoke** on a registered device | That device will no longer receive push notifications. |

Delivery is not guaranteed in real time: network, power saving and phone permissions can delay it. Notifications do not replace an alarm.

### Time and Weather

| Control | Effect |
| --- | --- |
| **Time zone** | Time zone used for the home time and times. Leave the suggested one if the home is in Italy. |
| **Time format: 24 hours / 12 hours** | Chooses how the time is shown in the Clock & weather card. |
| **Weather location** (maximum 75 characters) | Town or locality for which to show the weather. Without a location, the weather remains unconfigured. |
| **Weather source** | Chooses between the two sources offered: current conditions or forecasts, according to the label shown. |
| **Climate sensor** panel | Shows the associated temperature and humidity sensor, or indicates that there is none. The sensor is associated from the Shelly section. |
| **Save** | Applies the time zone, time format, location and weather source. |
| **Test** | Checks the location and shows the detected temperature, so you can check that you have written the right location. |

If a climate sensor at home is associated, the real temperature and humidity from the sensor replace the external data; the weather condition remains that of the chosen source. External weather is an estimate for the location, not a measurement at home.

## PIN and inactivity lock {#pin-lock}

After signing in with the Google account, the home is protected by a **6-digit PIN**. The first time, you create it and confirm it; then you enter it to unlock. Anyone who had a shorter PIN is guided to replace it with a 6-digit one.

| Control | Effect |
| --- | --- |
| Numeric keypad 0–9 | Enters the PIN digits on screen. |
| Delete / backspace | Corrects the last digit entered. |
| Show/hide PIN | Shows or hides the digits as you type them. Use it only if no one is looking at the screen. |
| **Automatic inactivity lock** switch | If active, after the chosen time the dashboard locks and requires the PIN again. |
| **Seconds of inactivity** (15–86400) | Time without activity before locking. Low values protect more but ask for the PIN more often. |
| **Unlock on reopening** switch | Remembers the device when reopened. It requires confirmation with the PIN to enable it and is not compatible with the inactivity lock. Enable it only on personal devices. |
| **Save** | Applies the lock choices. |
| **Change PIN**: current PIN, new PIN, confirmation | Replaces the PIN. All fields are 6 digits. |
| **Change PIN** | Confirms the change. From that moment, only the new PIN is valid. |

Do not share the PIN beyond authorised people: it is a key to the home. If you think it has been disclosed, change it and re-check authorised devices and invited users.

## Common problems

- **I cannot see a menu item:** it may depend on your role, on a plugin that is not active or on a function not enabled in this installation.
- **Notifications do not arrive:** check the category switches, push authorisation on this device, the phone's notification permissions and try with **Send test**.
- **The weather is empty:** set the location, press **Test**, then **Save**.
- **The dashboard locks too often:** increase the seconds of inactivity, without disabling protection on shared devices.
