---
title: "Users and sharing"
description: "Home access with Gmail and a PIN"
sidebar_position: 4
---

# Users and sharing

:::note
Home Control Web 1.7.50 · Android 1.3.25
:::

## Owner

The owner opens **Settings → Sub-users**, enters the person’s Gmail address and selects **Add**. The row appears immediately. Home Control sends no email or code.

Open **Plugins** in the Gmail row. All switches start off. Each change saves immediately. If an error appears, reopen the panel and check the saved state before continuing.

Enable only the plugins needed. For example, with Gates on and Garage doors off, the person can operate the gates but cannot open the garage. A plugin disabled for the home stays unavailable. Review permissions after migration and when adding devices to a plugin.

**Delete** asks for confirmation and revokes home access. Adding the same address again starts with all plugins off. A command already received by a device may still finish.

## Sub-user

Sign in with the Google account matching the authorized Gmail address and enter the home PIN. Ask the owner for the PIN privately. If you have access to several homes, select the correct one before entering its PIN.

The dashboard shows authorized plugins with available devices or features. If it is empty, check your account and ask the owner to check the plugins. You can change your language, theme and notification preferences. The owner manages the home configuration.

Preferences apply to the current account and device. Check the phone and tablet separately. Without authorized plugins you receive no operational alerts. Available categories depend on plugin permissions.

For sub-users, Android Auto follows plugin permissions automatically. No separate switch is required. When the owner revokes a plugin its commands become unavailable.

In app settings you can enable biometric unlock for this account, home and device. Android accepts biometrics enrolled on the device. On a shared phone, use the PIN if others have enrolled fingerprints. A new PIN or changed fingerprints may require re-enrollment.

## Additional homes

Each home has its own sub-users. Select the home in the dashboard, then open **Settings → Sub-users** and add the Gmail address. The person sees only the devices, cameras and notifications of that home. The PIN is the household one, the same in all your homes. If you delete an additional home, its sub-users lose access immediately.

## Home sharing and installer role

Where home management is active, the owner finds for each home their own role (Owner, Installer or Guest) and the management buttons. The visible items depend on the role and on the release status of the function.

| Control | Effect |
| --- | --- |
| **Home configuration** | Home name, dashboard name, time zone, device labels and map editor. For technical roles also: seconds of inactivity (15–86400, default 60), idle brightness (0–100%, default 20), active brightness (0–100%, default 70), **Vibration** switch and **Apply** button. |
| **Members** | List of home members. With a confirmation PIN field, **Grant installer role** and **Revoke installer role** for each member. |

The installer should be authorised only for the home and the time of the work. When the work is finished, the owner disables or removes the access and checks that no operational grants remain. The installer does not administer the platform, does not invite other users and does not read confidential data in plain text.

## Home transfer: not yet available

Transferring ownership of the home to another person is **in preparation and should not be taken as available**. Where transfer items appear, they should be used only if the function has been announced as active for your installation.

By way of guidance, the intended process distinguishes who sends and who receives, requires confirmation with a PIN, uses a code with an expiry and allows pending offers to be revoked. Personal identity, PIN and preferences are not transferred with the home: the new owner uses their own account and their own settings.

Until the function is active, to change who manages a home, contact support or your trusted installer instead of sharing accounts and PINs.
