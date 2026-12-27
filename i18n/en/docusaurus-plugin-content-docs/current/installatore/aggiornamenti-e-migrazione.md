---
title: "Updates and migration"
description: "Verified updates, backups, migration, transfer and closure, with the necessary cautions."
sidebar_position: 3
---

# Updates and migration

Updating, moving or closing an installation are operations for the local administrator and the hosting operator, not for family members or the installer of a home. Some of these procedures are still being verified for distribution to third parties: if your installation does not show them or whoever supplied it to you has not authorised them, do not improvise.

## Updates

The **Updates** tab of the Admin panel distinguishes four moments: checking, downloading or uploading with preparation, queuing and actual installation by the qualified local hosting process. A prepared package is not yet installed, and automatic updating without intervention must not be promised.

| Control | Effect |
|---|---|
| **Check** button | Forces a new availability check |
| **Download** button | Downloads and prepares the available official package, without installing it |
| **Package file** field and **Upload** button | Send a manually chosen package for verification and preparation |
| **Install verified update** button | After confirmation, queues the verified package; the site may enter maintenance |
| Process status | Shows installation pending or queued, installed by the local process, or cancelled with restoration of the previous version |

Practical rules:

- only use verified official packages: integrity, compatibility and origin matter more than the archive type; be wary of packages received from third parties or modified;
- before updating, prepare a restorable backup and warn users about possible maintenance;
- private configuration, data, keys and installation content must be preserved;
- if the update fails, restoration to the previous verified version must intervene: check the status before reopening normal use and do not force repeated installations on an uncertain system;
- the Android app follows its own separate channel: updating the site does not update phones and tablets.

## Backups: the operator's responsibility

In the Admin panel **there is no backup or restore button**: the fields on country and retention days only serve to declare the policy in the legal documents. Backups are the responsibility of whoever manages the installation, together with the hosting operator.

A useful backup must include, in a protected and consistent form:

- the installation data;
- the private configuration and the original protection key: without it, profiles, credentials and protected references can become unreadable even with the data intact;
- the persistent content to be retained, such as reference images and a private map if present;
- the server rules and scheduled tasks;
- the notification and integration configurations needed for restoration.

Keep backups encrypted, with limited access and outside the public pages. Test restoration on an isolated copy before you need it: a backup that has never been tested is not a guarantee. Never include backups, keys or credentials in reports or public archives.

## Migration to another address or hosting

Migration is an operator operation, not a button for the end user. In a safe summary:

1. Prepare a verified backup and an isolated test copy, with a separate address and database.
2. At the new location, only use the verified package obtained through authorised distribution, keeping configuration and data outside the public pages.
3. Restore data and content with the same original protection key; do not regenerate it.
4. Update the definitive address, Google sign-in authorisations, secure connection, scheduled tasks and notification configurations.
5. Verify Google sign-in, PIN, project, devices, notifications, cameras and revocations, without sending unplanned real commands.
6. On the Android app, explicitly confirm that the new location is the same installation before saving the new address: sessions and authorisations are not transferred without new verification, and the hardware may require explicit re-association.
7. Agree a downtime window, final switchover and rollback plan; keep the old location until the new one is stable, avoiding duplicate automations.

The installation and project identifiers help to recognise continuity, but on their own they do not grant access and do not prove that a new location is trusted. If continuity verification fails, stay on the old configuration and do not send credentials to the new location.

## Transferring a home: with caution

Transfer of ownership of a home and transfer of general administration are two separate operations. They are provided for but **not yet generally available**: this wiki does not promise them and does not indicate dates. Until they are enabled and announced, there is no procedure to follow independently.

The intended behaviour, when it is enabled, protects both parties: a single-use invitation with a short expiry to a verified recipient, double confirmation with Google verification and PIN showing identity and home, the ability to revoke before acceptance, the home identifier and data preserved, the previous owner's identity, PIN, sessions and personal preferences not transferred, previous invitations and authorisations revoked, hardware connections to be re-associated with the new owner's credentials and historical credentials never handed over in plain text.

## Removals and closure

| Action | Effect | What it does not do |
|---|---|---|
| Disable a person | Blocks their access while retaining the record for possible controlled reactivation | It does not delete historical evidence |
| Reactivate a person | Only restores the current intended access | It does not bring revoked or expired grants back to life |
| Remove a person | Closes membership and must revoke connected sessions, devices and authorisations | A command already accepted by the device before revocation could still complete |
| Switch off registration | Prevents new projects | It does not delete existing ones |
| Revoke an address or set an expiry | Blocks the connected access | It does not automatically delete the project and evidence |
| Deactivate a project | Makes it inactive after confirmation | It is not a definitive deletion |

Every operation on a person requires PIN confirmation. After removal, verify that the person no longer sees the home and that notification devices and special access have been revoked.

:::caution No definitive deletion from the interface
No uninstall, account deletion or definitive home deletion function from the Admin panel is documented, and deletion times must not be promised. Removing the app from a phone or tablet does not delete the home and does not by itself revoke invitations.
:::

Before decommissioning an installation, the operator must at least: warn owners and members and revoke invitations, installers and authorisations; export only what is needed for legal or accounting obligations, protecting the acceptance evidence; decide with the owners the fate of data, images, recordings, backups and manufacturer credentials; disconnect or revoke with the manufacturers authorisations that are no longer needed; securely remove private configuration, keys, data, content and backups according to the declared policy and the applicable rules; verify that address, app and devices no longer point to a removed or replaced installation.
