---
title: "Smart Life / Tuya"
description: "Connect Smart Life / Tuya thermostats and use them in the Thermostat card."
sidebar_position: 3
---

# Smart Life / Tuya

## What it is for

The Smart Life / Tuya plugin reads and sets thermostats already paired in the manufacturer's official app, in the **Thermostat** card on the dashboard: room and set temperature, automatic or manual mode, estimated heating, frost protection, battery and switching on where supported. Multiple thermostats are supported, browsable one at a time.

## Who configures it

The **owner** or the **authorised installer**: the connection also requires configuration on the manufacturer's official portal, so it is an operation to do once, calmly. The user then adjusts the temperature on the dashboard.

## What is needed first

- Thermostat paired and working in the official Smart Life app, with your official manufacturer account.
- Configuration completed on the manufacturer's official portal for the smart home, with the necessary services active and the app account connected according to the guide built into Home Control.
- Consistent region: the chosen data centre must correspond to the region of the app account (Central Europe or Western Europe).
- Manufacturer plan active: quotas and expiry dates of free or trial plans can stop readings and commands.

The app account alone is not enough: without the configuration on the official portal, Home Control cannot read the thermostat. The Smart Life app password must not be entered in Home Control.

## Step-by-step connection

There are two routes, depending on the configuration available for your account: **device sharing** and the **official connection**. The guide built into the service section indicates the numbered steps.

### Device sharing

1. Enable the plugin in **Settings → Plugins** and open **Settings → Smart Life / Tuya**.
2. In the sharing tab, enter the user code shown by the official app.
3. Press **Generate connection QR** and scan the code with the official app.
4. After approval in the app, press **I have approved**.
5. Detect the devices, associate the thermostat and check the reading with **Test reading**.
6. Enable **Enable** and, if you want to control from Home Control, the **Thermostat commands** switch.

### Official connection

1. On the manufacturer's official portal, complete the configuration and retrieve the connection details required.
2. In Home Control, choose the data centre consistent with the app account and enter the details required, then save.
3. Press **Test connection**: read-only check.
4. Press **Detect devices**, use **Choose** on the thermostat and **Read status** to confirm the reading.
5. Give a visible name, leave the **Thermostat** area and press **Associate**.
6. Optional: connect a second project as a backup and associate to each thermostat the corresponding device in the backup project.

## Controls

### Configuration

| Control | Effect |
| --- | --- |
| Internal service tabs | Separate sharing, official connection and devices, with a status indicator. |
| App user code field | Identifies the account to connect in the sharing route. |
| **Generate connection QR** | Creates the code to scan with the official app. |
| **I have approved** | Confirms that you have approved the connection in the app. |
| **Disconnect** | Removes the connection; the thermostat continues to work locally and from the official app. |
| Per thermostat: **Test reading**, **Enable**, **Thermostat commands** switch | Checks the reading, enables the thermostat in Home Control and decides whether commands are allowed or only reading. |
| **Detect**, identifier and name fields, **Associate to thermostat** | Finds the shared devices and associates the chosen one. |
| **Update thermostat now** | Forces an immediate re-reading. |
| **Geographical area** menu: Central Europe / Western Europe | Data centre of the official connection; it must correspond to the region of the app account. |
| Main and backup connection details fields, with show/hide | Connect the projects configured on the official portal. Saved values are not shown again. |
| **Save**, **Test connection**, **Disconnect** (main and backup) | Saves the details, read-only check, disconnects that project. |
| **Check status** | Checks the reachability of the main and backup projects. |
| **Detect devices**, **Choose**, **Read status**, **Associate** | Lists the devices, pre-fills the association, confirms the reading and makes the thermostat visible. Association requires a successful status reading. |
| **Visible name** (maximum 70 characters) and **Area** menu (default Thermostat) | Name and card of the thermostat on the dashboard. |
| Backup association: **Detect backup**, choice menu, **Associate backup**, **Remove backup** | Connects or disconnects the same thermostat in the backup project. |
| **Monthly quota** indicator | Local estimate of monthly requests used and remaining (reference about 26,000 per month): it is not the manufacturer's official balance. |

### Dashboard and details

| Control | Effect |
| --- | --- |
| Set temperature, room temperature, **Heating**, **Frost protection** | Thermostat status. "Heating on/off" is an estimate from the comparison between room and set temperature, not confirmation of the boiler contact. |
| **−** and **+** buttons | Lower or raise the set temperature by one step; step, minimum and maximum depend on the thermostat. Disabled if the status is not fresh. |
| **Automatic** / **Manual** | Thermostat mode, only if it exposes both. |
| **Switch on/Switch off** | Only if the device exposes it. When off, the card shows **OFF**. |
| Battery indicator | Thermostat battery level, if exposed. |
| ‹ › arrows and "1 / N" counter | Move from one thermostat to another, if there is more than one. |
| Details: **Controls** with switches, menus and numeric fields, each with **Apply** | Additional functions exposed by the model. Delicate functions such as reset, calibration, programmes and timers are excluded. |
| **Values read**, **Update data**, **Close**, **Back to dashboard** | Current values, immediate re-reading and closing the details. |
| **Configure displayed temperatures** with **Cancel / Save mapping** | Chooses which values to use for current and set temperature, heating, frost protection and decimals (0–3), when the model exposes multiple values. To be used with the installer. |

## Timings and thresholds

- Reading updated at intervals between **10 and 300 seconds** (default 15), especially while you use the dashboard, to contain the manufacturer's quota.
- Status older than about **10 minutes**: treated as not fresh, commands blocked until a new reading arrives.
- Notes at the foot of the card report old data, unreachability or unsupported functions.

## Checking that it works

1. **Test connection** or **Test reading** successful.
2. The Thermostat card shows room and set temperature consistent with the official app.
3. **−** and **+** change the set temperature and the new value is also reflected in the official app.
4. Mode and switching on, if present, respond.

## Limits and offline

- When the quota is exhausted or the plan has expired, readings and commands stop until the plan is renewed; the backup project does not guarantee an independent quota.
- Functions and temperature scales depend on the model: if the thermostat does not expose a settable temperature or mode, the buttons remain disabled with an explicit message.
- If the service is unreachable, the card shows the last status as not updated or the manufacturer's error; the thermostat continues locally and from the official app.

## Security and privacy

Enter the connection details only in Home Control and on the manufacturer's official portal; do not share them with family members or installers. Whoever holds them can access the account devices. The app password is not needed and must not be entered.

## Common problems

- **Thermostat not detected:** check that it appears in the official app and that region and data centre coincide.
- **Reading successful but commands blocked:** status not fresh, **Thermostat commands** switch off or function not exposed by the model.
- **Everything stopped from one day to the next:** possible manufacturer quota or plan expired; check the quota indicator and the official portal.
- **Inconsistent temperatures:** check with the installer the configuration of the displayed temperatures in the details.
