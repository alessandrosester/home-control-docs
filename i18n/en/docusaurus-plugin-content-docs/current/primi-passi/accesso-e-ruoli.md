---
title: "Access and roles"
description: "Home access with Gmail and a PIN"
sidebar_position: 2
---

# Access and roles

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

Sign in with the Google account matching the authorized Gmail address and enter the home PIN. Ask the owner for the PIN privately. If you have access to several homes, select the correct one before entering its PIN.

In the Android app, Google sign-in takes place in the phone or tablet's external browser, then you return to the app for verification. On start-up the app covers the screen until the PIN is confirmed: no content is visible before unlocking. If the network is missing, a "Network not available" screen appears with a **Retry** button and the controls remain locked, to avoid empty commands.

## Denied or blocked sign-in

If your account is not authorized, select **Retry** and use the approved Gmail account. Ask the owner to check the address. After five denied Google sign-ins, the account stays blocked until the administrator unblocks it. PIN errors are handled separately.

In **Admin → Blacklist**, the administrator can see the email, attempt count, time and source of the last attempt and when the block began. **Refresh** reloads the list. Select **Unblock** and confirm to reset the count. The owner must still authorize the address.

## Access controls

| Control | What it is for | Notes |
|---|---|---|
| Continue with Google | Starts identity verification | Use the authorised personal Google account |
| Open Google in the browser | In the Android app it opens the external browser to authorise access | The request expires after a few minutes: if it expires, try again |
| I have authorised · Verify access | Checks the authorisation and activates the session | Appears only with a request in progress |
| PIN field and numeric keypad | Unlocks the home after Google sign-in | The first time the PIN is created with a confirmation field; button to show or hide the digits entered |
| Use PIN | Alternative to biometric unlocking in the app | Biometrics are optional and only on the device; the PIN always remains available and is verified |
| Retry | New attempt when the network or session do not respond | If the Google session has expired, sign in again first |
| Privacy and terms tick boxes | Acknowledgement and acceptance, when requested | Mandatory to continue; marketing consent is separate, optional and revocable |

Practical rules:

- Do not share the PIN outside authorised people: whoever knows the account and PIN could operate as that person.
- Protect your Google account with a strong password and two-step verification.
- On a shared device, close the session at the end of use. If a phone is lost or handed over, revoke its accesses and special authorisations.
- If you suspect the PIN has been disclosed, change it and check members and installers again.
- For sensitive operations — granting access to an installer, removing members — the PIN and a fresh recent Google verification may be requested.

## Roles

| Role | Can | Cannot |
|---|---|---|
| Home owner | Configuration and user management | See other homes; administer the whole installation unless they are also its administrator; read other people's PINs or sign-in data |
| Sub-user | Authorized plugins and personal preferences | Configuration and user management |
| Home installer | Reduced and masked technical view of a single home, diagnostics within the assigned perimeter, a few permitted technical parameters | Administer the platform, manage users, transfer ownership, read sign-in data in plain text, control devices unless granted |
| Installation administrator | Manage the platform, registration, local documents and updates | Enter homes, see cameras or control devices without a role in that home |

There is no support role with access to homes: for technical work the owner's installer grant is still needed, limited to that home.

## Home access

The owner opens **Settings → Sub-users**, enters the person’s Gmail address and selects **Add**. The row appears immediately. Home Control sends no email or code.

The dashboard shows authorized plugins with available devices or features. If it is empty, check your account and ask the owner to check the plugins. You can change your language, theme and notification preferences. The owner manages the home configuration.

## Limits to know

- Transfer of ownership of a home is prepared but **not yet available**: identity, PIN and personal preferences are not transferred with the home in any case.
- A home link alone gives no access. You need an authorized account and the home PIN.
