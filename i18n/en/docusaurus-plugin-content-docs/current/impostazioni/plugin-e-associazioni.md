---
title: "Plugins and device associations"
description: "Enable plugins from the catalogue and organise the associated devices in the dashboard areas."
sidebar_position: 2
---

# Plugins and device associations

A **plugin** connects Home Control to a manufacturer or a service, for example Shelly or Dahua. An **association** decides which already connected devices appear on the dashboard, with what name and in which area.

They are two different things:

- enabling a plugin does not yet connect any device;
- connecting the manufacturer's account does not automatically show everything on the dashboard;
- associating a device makes it visible and, where provided for, controllable;
- removing an association takes the device out of Home Control, but does not delete it from the manufacturer's app.

Configuration is the responsibility of the **owner** or the **authorised installer**. An invited user uses only the devices that the owner has granted them.

## Plugin catalogue

In **Settings → Plugins** you will find the cards of the five services that can be connected: Shelly, Smart Life / Tuya, Dahua, Simplya / Combivox and Levoit / VeSync. Each card shows the name, description and a link to the manufacturer's official website.

| Control | Effect |
| --- | --- |
| **Active/Inactive** switch on a card | Enables or disables the preference for that manufacturer on the dashboard and in settings. |
| **Website** link | Opens the manufacturer's official website in a new tab. |
| **Refresh** | Re-reads the list and status of the plugins. |
| Preview **Device** menu: Desktop / Tablet / Smartphone | Changes the simulated layout of the dashboard preview. |
| Preview **Profile** menu: Current / New user | Shows the preview with the current home or as a new, empty home would see it. |

:::note
Full application of plugin preferences is being rolled out gradually. In some installations the switch saves the preference and updates the preview, but cards already configured may remain visible until the rollout is complete: the notice at the top of the page indicates the situation. Time and weather remain available even without active plugins.
:::

Disabling a plugin does **not** disconnect the manufacturer's account and does **not** delete the devices. To truly disconnect a manufacturer, use the disconnect button on the card of the individual service, in **Settings → Services**.

## Where devices are added

New devices are added from the sections of the individual services, not from the associations page. In general the route is always the same:

1. Enable the plugin from the catalogue, if it is not already active.
2. Open the manufacturer's section and follow its built-in connection guide.
3. Connect the manufacturer's official account using only the details requested on that screen.
4. Use **Test connection**, when present: it is a read-only check and does not control anything.
5. Detect the devices and choose those to associate.
6. Give each one a recognisable name and assign it to the right dashboard area.
7. Return to the dashboard and check that status and controls respond.

Confidential fields never show the value already saved: leaving them empty keeps the previous value. The button to show what you are typing reveals only the text entered at that moment.

## Device associations

In **Settings → Device associations** the devices are grouped by area, with the count for each group. From here you can reorder, rename, move an association to another area or remove it.

| Control | Effect |
| --- | --- |
| Group **↑ ↓** arrows | Move the whole block for that area. The order on the dashboard also changes. |
| Device **↑ ↓** arrows | Move the device within its area. It can also be dragged. |
| **Edit** | Opens the device editing window. |
| **Delete** | Removes the association from Home Control, with confirmation. The device remains on the manufacturer's original service. |
| **Save ordering** | Saves the chosen order for groups and devices. |
| Climate sensor row: **Edit** | Edits the sensor associated with the Clock & weather card. |
| Climate sensor row: **Delete** | Disassociates the sensor from Clock & weather; the card will return to using the external weather data. |

### Edit device window

| Control | Effect |
| --- | --- |
| **Visible name** (maximum 70 characters) | Name shown on the dashboard and on the map. Choose a clear name, for example "Entrance gate". |
| **Dashboard area** menu | Decides in which card the device appears. For sensors the special destinations "Gates → Small garage" and "Clock & weather → Temperature and humidity" are also provided for. Lights and the tablet socket have a fixed area. |
| Service and identifier shown | Read-only information: they say which manufacturer the device comes from. They cannot be changed here. |
| **Camera associated with the pulse** menu | For gates and up-and-over doors: **No camera**, or one of the available cameras to enlarge after a confirmed pulse. |
| **Cancel** | Closes without saving. |
| **Save changes** | Applies name, area and associated camera. |

## Practical advice

- Give short, unambiguous names: on the dashboard and on the map they must be understood at a glance, including by a family member.
- Associate only the devices that are really needed in Home Control: fewer cards, less confusion and fewer permissions to manage.
- After moving a device to another area, also check the permissions of invited users: a granted device remains granted even if it changes card.
- If a device does not appear among those detected, check it first in the manufacturer's official app: it must be present and reachable there.
- If a control does not start, do not repeat tests and pulses continuously: check status, connection and the messages shown.

## Common problems

- **I enabled the plugin but I do not see any devices:** the account connection or the association of the individual devices is missing.
- **I disabled the plugin but the cards remain:** this is the effect of the gradual rollout described in the notice on the page; to disconnect the manufacturer, use the disconnection on its card.
- **A device is in the wrong area:** use **Edit** and change the area, then save.
- **I deleted an association by mistake:** the device still exists in the manufacturer's app; reassociate it from the service section.
