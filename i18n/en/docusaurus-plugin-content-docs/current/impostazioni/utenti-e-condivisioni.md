---
title: "Users and sharing"
description: "Invite family members and installers with per-device permissions, manage homes and understand the limits of functions in preparation."
sidebar_position: 4
---

# Users and sharing

Home Control distinguishes three roles in the home:

- **Owner**: configures the home, connects the manufacturers, invites other people and decides the permissions.
- **Authorised installer**: accesses the technical configuration granted for that home, without becoming the owner.
- **Invited user (sub-user)**: sees and uses only the devices and actions granted, plus their own personal settings.

An invitation is like a limited key: grant only what is necessary and revoke it when it is no longer needed. Access to one home does not give access to other homes.

:::note
Multi-user and delegation functions are in preparation and verification and may not be available in every installation. This page describes the intended behaviour where the function is active; do not take it as available until it is announced.
:::

## Sub-users (owner only)

In **Settings → Sub-users** the owner manages invitations and permissions.

| Control | Effect |
| --- | --- |
| **New sub-user** | Opens the creation of a new invitation. |
| **Refresh** | Re-reads the list of invitations and statuses. |
| List of invitations/accesses | Shows who has been invited and the status of each access; the accepted and expired states are easy to tell apart. The list shows no plugin or device counters. |
| **Edit / Edit permissions** | Reopens the permissions editor for that person. |
| **Send invitation** | Where active, sends an invitation with a single-use code valid for **7 days**. The existing family route, with a 6-digit family PIN, remains for accesses already in use. |
| Resend email (pending invitations, where active) | Resends the email with a replacement code, still valid for 7 days; the previous code must no longer be used. |
| **Dashboard preview** | Shows the dashboard as that sub-user would see it: useful for checking permissions before sending. |
| **Revoke / Revoke access** | Deletes the invitation and the related grants: the same email can then be invited again. Commands already accepted by a device before revocation might no longer be withdrawable. |
| Read-only code/invitation field | Code or link to copy and give to the person if the invitation email does not go out. |
| Android app instructions section | Expandable instructions to help the sub-user install and use the app. |

### Permissions editor

| Control | Effect |
| --- | --- |
| **Email** field (maximum 254 characters) | Google address of the invited person. After creation it remains locked: to change person, a new invitation is needed. |
| Switches per service (Shelly, Tuya, Dahua, Combivox, VeSync) | Show or hide the devices of that service in the editor, so you can set their permissions. |
| Permission menu per device: **Deny** | The device is hidden from that person. This is the prudent default choice. |
| Permission menu: **Read-only** | The person sees the status but cannot issue commands. |
| Permission menu: **Pulse** | The person can send the pulse, only where applicable, for example on a gate. Grant it only to those who really need it. |
| **Save** (permission editor) | Applies the permissions chosen in the editor. |

Advice: start from **Deny** for everything, add **Read-only** where information is needed and **Pulse** only for essential devices. Check the result with **Dashboard preview** and periodically re-check who still has access.

## What the invited user sees

| Control | Effect |
| --- | --- |
| **Invitation code** field (maximum 64 characters) and **Accept** | Where active, the guest first enters the single-use code received, then confirms with their own Google account: they enter only the granted scope, without the owner's PIN (Web and Android, where active). |
| Choice of the shared home | Selects which invited home to enter. For existing accesses on the family/legacy route, that home's PIN is needed; for active code invitations, the Google confirmation described above applies. |
| Assigned devices | Only those granted, read-only or with pulse command according to the permissions. |
| **Read status** | For read-only devices, re-reads the updated status. |
| Personal settings: theme | Dark, Light or Automatic, only for themselves. |
| Personal settings: language and **Save** | Interface language, only for themselves. |
| Notifications by category (People, Vehicles, Bicycles, Animals) with **All** switch | Personal alerts for that home. |
| Push notification authorisation button | Authorises notifications on their own phone. |
| **Support** | Opens support. |
| **Sign out** | Closes access on that device. |

The invited user does not change technical settings, does not invite other people, does not change permissions and does not see devices, images or logs that are not assigned. After expiry, deactivation or removal, they can no longer enter.

## Home sharing and installer role

Where home management is active, the owner finds for each home their own role (Owner, Installer or Guest) and the management buttons. The visible items depend on the role and on the release status of the function.

| Control | Effect |
| --- | --- |
| **Home configuration** | Home name, dashboard name, time zone, device labels and map editor. For technical roles also: seconds of inactivity (15–86400, default 60), idle brightness (0–100%, default 20), active brightness (0–100%, default 70), **Vibration** switch and **Apply** button. |
| **Members** | List of home members. With a confirmation PIN field, **Grant installer role** and **Revoke installer role** for each member. |
| **New invitation** (sharing) | Opens the home invitation form. |
| **Edit permissions / Re-invite** | Changes the permissions of an invitation or sends it again. |
| **Revoke access** | Removes the access linked to that invitation. |
| Invitation form email field (maximum 254 characters) | Person to invite. |
| **Role** menu: Guest / Installer | Decides whether the person enters as a guest or as an installer of the home. |
| Permission menu per device: None / Read-only / Pulse | Permission for each device included in the invitation. |
| **Send email** checkbox | If ticked, the invitation is also sent by email. |
| PIN field and **Apply / Cancel** buttons | Confirms with the PIN and saves, or cancels without changes. |
| Invitation code or link, when generated | To give to the invited person; treat it like a key. |
| **Technician** and **Developer mode** | Technical views reserved for authorised roles; see [Advanced and support](./avanzate-e-assistenza.md). |

The installer should be authorised only for the home and the time of the work. When the work is finished, the owner disables or removes the access and checks that no operational grants remain. The installer does not administer the platform, does not invite other users and does not read confidential data in plain text.

## Home transfer: not yet available

Transferring ownership of the home to another person is **in preparation and should not be taken as available**. Where transfer items appear, they should be used only if the function has been announced as active for your installation.

By way of guidance, the intended process distinguishes who sends and who receives, requires confirmation with a PIN, uses a code with an expiry and allows pending offers to be revoked. Personal identity, PIN and preferences are not transferred with the home: the new owner uses their own account and their own settings.

Until the function is active, to change who manages a home, contact support or your trusted installer instead of sharing accounts and PINs.

## Invitation security

- Invite only the person's real address and check that it is they who accept.
- Do not share PINs and invitation codes in group chats or with unauthorised people.
- For gates, up-and-over doors and cameras, think twice before granting command or viewing access.
- If a collaboration ends, revoke access immediately; if you suspect the PIN has been disclosed, change it.
