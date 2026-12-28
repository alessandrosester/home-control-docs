---
title: "Access and roles"
description: "Access with a Google account and the home PIN, roles, invitations and practical limits."
sidebar_position: 2
---

# Access and roles

Entering a home requires two distinct elements: **who you are** and **the key to the home**.

1. **Google account.** It establishes the person's identity. A forwarded invitation or a stated address are not enough.
2. **Home PIN.** After Google sign-in, before seeing the home data, the PIN is requested. Family members and installers use the owner's home PIN, not a PIN invented by them. Exception where active: someone accepting a single-use code invitation confirms with their own Google account and enters only the granted scope, without the owner's PIN (Web and Android, where active); the family/legacy PIN route remains for existing accesses.

In the Android app, Google sign-in takes place in the phone or tablet's external browser, then you return to the app for verification. On start-up the app covers the screen until the PIN is confirmed: no content is visible before unlocking. If the network is missing, a "Network not available" screen appears with a **Retry** button and the controls remain locked, to avoid empty commands. In internal test versions, a guest with a code confirms with Google without the owner's PIN for the granted scope; the classic route still uses the PIN.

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
| Open shared homes | Chooses a home you are invited to | Changing home requires the new home's PIN, except for the scope granted by an active code invitation |

Practical rules:

- Do not share the PIN outside authorised people: whoever knows the account and PIN could operate as that person. Treat the invitation as a limited house key.
- Protect your Google account with a strong password and two-step verification.
- On a shared device, close the session at the end of use. If a phone is lost or handed over, revoke its accesses and special authorisations.
- If you suspect the PIN has been disclosed, change it and check members and installers again.
- For sensitive operations — granting access to an installer, removing members — the PIN and a fresh recent Google verification may be requested.

## Roles

| Role | Can | Cannot |
|---|---|---|
| Home owner | Control and set up their own home, invite family members and installers with precise permissions, disable or remove accesses | See other homes; administer the whole installation unless they are also its administrator; read other people's PINs or sign-in data |
| Family member / guest | See the map and the devices granted, carry out only the controls granted, manage their own preferences and notifications | Change technical settings, invite others, see devices or images not assigned, stay after expiry or removal |
| Home installer | Reduced and masked technical view of a single home, diagnostics within the assigned perimeter, a few permitted technical parameters | Administer the platform, manage users, transfer ownership, read sign-in data in plain text, control devices unless granted |
| Installation administrator | Manage the platform, registration, local documents and updates | Enter homes, see cameras or control devices without a role in that home |

There is no support role with access to homes: for technical work the owner's installer grant is still needed, limited to that home.

A guest's permissions are **per device and per action**: deny (device hidden), read-only, or pulse where applicable. In case of doubt — role, expiry or authorisation not certain — the operation is refused.

## Invitations

The invitation is personal and limited:

- it is addressed to the person's real Google account;
- it contains a precise plan of devices and permissions;
- where active, the single-use code invitation is valid for 7 days: the guest first enters the code, then confirms with their own Google account and enters only the granted scope, without the owner's PIN; the family/legacy PIN route remains for existing accesses;
- the owner can resend the email with a replacement code (still 7 days' validity), tell the accepted and expired states apart, and revoke an invitation by deleting it together with its grants: the same email can then be invited again. Multi-user and delegation features remain in gradual verification and are not available everywhere;
- changing the permissions creates a new revision: old grants, in particular installer grants, do not reactivate on their own;
- disabling, removal or expiry close subsequent accesses. A command already accepted by the device before revocation could however complete.

Good practice for the owner: grant the minimum necessary, reading first and then any controls; for gates and sensitive access points grant control only to those who really need it; check members and installers periodically; when the work is finished, disable the installer's access and verify that no operational grants remain.

## Limits to know

- Public registration of new homes is closed: you enter an existing home by invitation or by the owner's configuration. Open registration is **not yet available** as a general function.
- Transfer of ownership of a home is prepared but **not yet available**: identity, PIN and personal preferences are not transferred with the home in any case.
- Knowing a home's link or identifier does not grant access: an authorised Google account and membership of the home are needed, with the PIN or, where active, with the scope granted by a code invitation confirmed via Google.
