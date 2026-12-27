---
title: "Dashboard areas and 2D map"
description: "Customise the names, icons and colours of the areas and configure the map of the home with device markers."
sidebar_position: 3
---

# Dashboard areas and 2D map

Home Control organises the home by **areas**, not by rooms: Gates, Up-and-over doors, Thermostat, Cameras, Burglar alarm, Lights, Other devices and Clock & weather. Each area is a dashboard card; a card appears only if it contains devices. The **2D map** shows the same devices as markers on a floor plan or on a neutral diagram.

Areas and the map are configured by the **owner** or the **authorised installer**. An invited user sees the map only if it is shared and only with the devices granted to them; the map does not give them any new controls.

## Dashboard areas

In **Settings → Dashboard areas** you customise each area, including Clock & weather.

| Control | Effect |
| --- | --- |
| **Area name** (maximum 40 characters) | Name of the card on the dashboard and in the map legend. |
| **Icon** menu | Icon for the area. Options: Gate, Garage, Shield, Thermometer, Camera, Light bulb, Home, Socket, Clock, Wi-Fi, Gear, Adjustments, List, Telephone, Other. |
| **Colour on the map** | Colour of the icons of the devices in that area on the map. |
| **Automatic** | Returns to the automatic colour for that area. |
| **Save areas** | Applies the names, icons and colours of all the areas. |
| **Reset names, icons and colours** | Returns the areas to their default values, with confirmation. It does not affect devices or associations. |

The order of the cards on the dashboard is changed with **Reorder** on the main screen: a drag handle or ‹ › arrows to move a card, including between pages; the changes are saved automatically and **Done** closes the mode. The order of the devices within an area is changed instead in [Device associations](./plugin-e-associazioni.md).

## Configuring the 2D map

In **Settings → 2D map** you decide whether the map is active, which background to use and where the markers are.

| Control | Effect |
| --- | --- |
| **Enable map** switch | Shows or hides the map and its button to open it. |
| **Share background with guests** switch | If active, guests also see the background image. If off, they see only the markers. Sharing with delegated users is being rolled out gradually. |
| **Upload image** | Uploads the floor plan as the background (image, maximum 8 MB). Replacing the image resets the marker positions, with confirmation. |
| **Restore diagram/grid** | Returns to the default neutral diagram, without a real floor plan. |
| **Position suggested gates** | Suggests initial positions for the gates, to be corrected manually afterwards. |
| **Preview** | Shows how the map will appear, before saving. |
| **Device to position** menu | Lists the devices with their area and indicates which ones are already positioned. |
| Padlock button | The editor starts **locked** to prevent accidental moves: the padlock unlocks or relocks editing. |
| Tap on the map (editor unlocked) | Positions or moves the marker of the selected device to the point tapped. |
| **+ Zoom / − Zoom / Centre** | Zoom in, zoom out or reset the framing while editing. |
| **Remove** | Removes the position of the selected device. The device remains on the dashboard. |
| Device list with **Delete** | Shows who is positioned and who is not; **Delete** removes the individual position. |
| Positioned devices counter | Says how many devices have a marker out of the total. |
| **Save map** | Saves the background, switches and positions. |

### Recommended route

1. Enable **Enable map**.
2. Choose the background: an uploaded floor plan or the neutral diagram.
3. If you have gates, try **Position suggested gates** as a starting point.
4. Unlock the editor with the padlock.
5. For each device: select it from the menu and tap the right point on the map.
6. Check the counter and use **Preview**.
7. Press **Save map** and relock the editor.

## Using the map

The map is opened from the map button at the top or bottom, or by tapping the name of the home on desktop.

| Control | Effect |
| --- | --- |
| **+** and **−** | Zoom in and out. The two-finger gesture also works. |
| **Centre** | Resets the initial framing. |
| Dragging | Moves the view over the map. |
| **Legend** | Opens the list of the areas present with icon and colour; **✕** closes it. |
| Tap on a marker | Opens the device panel with the same controls as the dashboard: gate or up-and-over door pulse, lights, thermostat, purifier, tablet socket, read-only climate sensor, burglar alarm card with **History**, individual camera. |
| Panel **✕** | Closes the device panel and returns to the map. |
| Map **✕** | Closes the map and returns to the dashboard. |

After a pulse given from the map, if a camera is associated with the device, it is shown in a timed preview with a countdown and an **✕ Close** button, as on the dashboard.

## Privacy and advice

- A real floor plan reveals the layout of the home: upload it only if needed and consider the neutral diagram, especially for demonstration installations.
- Do not share the background with guests without a reason: the markers are enough to use the controls granted.
- Devices from disabled plugins or not granted to a user do not appear on their map or cannot be controlled from there.
- If you replace the background, be prepared to reposition all the markers: the old positions are reset.

## Common problems

- **I cannot move a marker:** the editor is locked; unlock it with the padlock.
- **A device is not in the menu:** it must first be associated on the dashboard; check [Plugins and associations](./plugin-e-associazioni.md).
- **The map does not open:** check that **Enable map** is active and that you have saved.
- **A guest sees the markers but not the background:** this is the intended effect of the **Share background with guests** switch being off.
