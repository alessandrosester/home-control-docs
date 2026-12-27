---
title: "Security and privacy"
description: "Access layers, PIN, revocable permissions, cameras, artificial intelligence and good practice in Home Control."
sidebar_position: 1
---

# Security and privacy

Home Control is a private digital home, not a centralised panel in which the author sees other people's dwellings. Each home is separate: devices, map, integrations, images and notifications belong to a single home, and access to one home does not give access to others.

It is not a certified alarm, an emergency service, a fire system or a safety-critical control. The burglar alarm, where present, is read-only and inferred from notifications; visual automations check but do not actuate; notifications are not guaranteed in real time. Manual access, independent physical measures and backups are always needed.

## Access layers

| Layer | What it is for |
|---|---|
| Verified Google account | Establishes who the person is; a forwarded invitation or a declared address is not enough |
| Home PIN | After Google sign-in, before seeing the home's data; for family members and installers the owner's home PIN applies |
| Membership and permissions | Personal invitations, for precise devices and actions: denied, read-only or pulse |
| Confirmations for sensitive actions | Grants, removals and delicate operations may require a PIN and a recent new Google verification |
| Separate Admin session | Administration of the installation is distinct from the home area and does not grant access to homes |
| Verified app connection | The Android app compares the connection fingerprint provided by the administrator before trusting a site |
| Biometrics on the device | Optional unlocking with fingerprint or strong biometrics, only on that device; the PIN remains verified and always available |

Changing home invalidates the previous PIN proof. If a home is revoked, you return to the choice of homes still authorised. Personal identity, PIN, sessions and preferences are not transferred with the home and are not inherited by a new owner.

## PIN and account: the keys to the home

- Use a non-trivial PIN and do not share it outside the authorised people, never in public messages.
- Protect your Google account with a strong password and two-step verification.
- If you suspect that the PIN has been disclosed, change it following the home's procedure and recheck members and installers.
- If you change the PIN, biometric unlocking on the device is disabled and must be re-enabled from Settings.
- On shared devices, close the home area and the Admin panel; if a phone is handed over or lost, revoke its authorisations.

## Minimal, revocable permissions

Every additional access arises from an invitation or a precise grant and can be disabled or removed. In case of doubt about membership, role, expiry or authorisation, the operation is refused.

| Role | Can | Cannot |
|---|---|---|
| Home owner | Control and configure their own home, invite and remove people | See other homes or administer the whole installation, unless they are also an administrator |
| Invited family member | Use only the devices and actions granted | Modify technical settings, invite others, see what is not assigned to them |
| Home installer | Reduced, masked technical view of a single home, few permitted parameters, diagnostics within the perimeter | Administer the platform, manage users, read credentials in plain text, see other homes |
| Installation administrator | Projects, registration, local documents, updates, users in administrative form | Enter homes, watch cameras or control devices without a role in that home |

Good practice for the owner: invite only the person's real Google address; grant reading first and then any commands; for gates and sensitive actuators grant the command only to those who really need it; authorise the installer for the time and the home needed and remove access when the work is finished; periodically recheck members and installers. Revocation prevents subsequent access, but a command already accepted by the device before the revocation may not be retractable.

There is no support role with access to homes: there is a configurable local support email and, if needed, an installer authorised by the owner for a specific home.

## Cameras and images

Cameras work on the local network: from the computer with the dedicated extension or through the home tablet as a bridge, without exposing the recorder to the Internet and without opening ports on the router. Away from home, images are sent only while an authorised browser with a Google account and PIN requests them, as updated frames and not as continuous video. Camera credentials remain protected on the device or in the home and must not be communicated to those who can work with the masked view.

- Frame only your own property and inform family members and guests according to the applicable rules.
- Grant only the channels needed and use exclusion zones for public areas or neighbours' areas.
- Consider retention times for history, photos and recordings; correct events instead of accumulating them.
- Photos of residents on the tablet, where used, require the consent of the people concerned: an export contains names and photos and must be kept like an identity document.
- Do not publish images or recordings of the home.

## Artificial intelligence: local or cloud, declared

Local analysis on the tablet stays at home when the rule allows it: the enabled tablet analyses the frames to decide alerts and speech recognition can take place on the device. Manufacturers' cloud services and cloud artificial intelligence engines are used only if connected by the owner, with their personal keys: in that case the data needed for the feature leaves the home to that provider, under its terms.

- Choose consciously between a local and a cloud engine for automations and motion, and check any fallback engine.
- Download models only from the catalogue or from official sources, accepting their licence; feedback exports with photos should be made only knowing what they contain.
- Include/Exclude corrections teach the system without sending retroactive notifications.

## Notifications with photos

Motion notifications may include a photo preview, visible even on the lock screen according to the phone's settings. Consider previews and sounds channel by channel — automations, motion, tablet battery — and grant the notification permission only to devices that need to receive alerts. In the history you can check why a notification was or was not sent.

## Consents and documents

Acknowledgement of the privacy policy and acceptance of the terms are separate from marketing consent, which is optional, not pre-selected and revocable and must not condition essential use. Whoever operates an installation is responsible for identity, hosting, backups and real privacy notices; templates do not replace a professional review and draft texts must not be presented as being in force.

## What never to share

- PINs, passwords, one-time codes and manufacturer or recorder credentials;
- protection keys, backups and complete exports of users or proof of acceptance;
- images, recordings and diagnostic reports in public places: even cleaned of secrets, they may contain times, names and histories;
- access to the home with unauthorised people, even "just for a moment": create a limited, revocable invitation.
