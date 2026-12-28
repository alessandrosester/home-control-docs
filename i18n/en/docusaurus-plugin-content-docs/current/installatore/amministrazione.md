---
title: "Administration"
description: "The Home Control Admin panel, tab by tab, with the effect of each control."
sidebar_position: 2
---

# Administration

The **Admin** panel manages the whole installation: projects, registration, users in administrative form, local legal documents and updates. It is separate from the home area and uses its own session: signing out of Admin is not the same as signing out of the home area and vice versa, so on a shared device close both sessions.

The administrator only sees minimal administrative data — project, owner, role, status, expiry dates, acceptances — and does **not** enter homes, look at cameras, command devices or read other people's credentials or PINs. If they need to intervene in someone else's home, an installer grant for that home is still required.

Before the tabs, a mandatory legal screen may appear, when you need to read or accept updated documents.

| Control | Effect |
|---|---|
| List of documents with expandable text | Shows the applicable documents and their version |
| Privacy checkbox | Required: records that the privacy policy has been read |
| Terms checkbox | Required: records acceptance of the terms |
| Marketing checkbox | Optional and separate: it does not condition essential use |
| **Continue** button | Records the choices and, if complete, opens the panel |

There are six tabs: **General, Database, Projects, Users, Legal documents, Updates**. Some items only appear when the relevant function is active in the installation: public registration, generalised delegations and other closed functions or functions being verified must not be promised as available.

## General tab

### Site address

| Control | Effect |
|---|---|
| **Site address** field | Shows the definitive address of the installation; it may be read-only |
| **Preview** button | Shows a preview of the main address, Admin address and origin to authorise for Google sign-in, without changing anything |
| Portable installation ID | A single ID to give the owner for connecting Android to their home: it contains the necessary public routing and verification data. Treat it anyway as data to hand over only to the owner, not to publish or forward to others. |

Changing the address is not done by modifying this field: it requires the migration procedure with the operator.

### Support

| Control | Effect |
|---|---|
| **Support email** field | Local address for reports; it can remain empty if you do not offer support by email |
| Mail sending indication | Says whether sending is ready or the configuration is missing |
| **Apply** button | Saves the address; disabled until the data has been loaded |

Setting a support email does not create a support role and does not grant access to homes.

### Local operator, hosting and declared backups

These details feed the local legal documents and must describe reality.

| Control | Effect |
|---|---|
| **Operator type** menu | Chooses between **Individual** and **Company** |
| **Name**, **Address**, **Privacy contact**, **Registration details** fields | Identify whoever manages the installation |
| **Hosting provider**, **Database country**, **Backup country** fields | Declare where the installation, data and backups are located |
| **Backup retention days** field | Declares the retention days, from 0 to 3650 |
| **Transfer mechanism** menu | Chooses between to be defined, European Economic Area, adequacy decision, standard contractual clauses, both or other |
| **Transfer reference** field | Detail of the chosen mechanism |
| **Apply** button | Saves the operator and hosting details; disabled if legal management is not active |

These fields declare the situation in the documents: they do not create backups, do not restore them and do not move data.

## Database tab

This is used to verify and, only when permitted, update the database connection. It is not a tool for browsing or modifying home data.

| Control | Effect |
|---|---|
| **Host**, **Port**, **Database name**, **Database user** fields | Connection parameters; all required |
| **Database password** field | Masked field: it does not show the existing one and is cleared after submission |
| **Test** button | Verifies the entered parameters without applying the change |
| **Update database** button | Applies the new parameters after explicit confirmation; disabled when updating is not permitted |
| Status message | Reports the outcome of the test or of saving |

Always test before updating, keep the previous parameters and a verified backup to hand: an incorrect change can make the installation unreachable. Never enter the details of another installation and never communicate the password to family members or installers.

## Projects tab

### Preparation and registration

Registration of new projects is **closed by default** and, in many installations, remains closed or controlled until distribution is announced. Do not present it as available if the switch is not active.

| Control | Effect |
|---|---|
| **Prepare projects structure** button | Visible only when needed on an existing installation: prepares the structure for multiple projects in an additive way, preserving the data; it does not open registration and does not transfer ownership |
| **Cancel** / **Apply** buttons in the confirmation | Cancel or apply the preparation |
| Registration status text | Says whether registration is open or closed |
| **Allow public registration** switch | Opens or closes new projects on this installation; it remains disabled until the required legal documents are published. Switching it off does not delete existing projects |

Each newly registered person, when registration is active, receives an empty, separate home, with no devices or content copied from others, and does not become an administrator.

### Mode and authorised addresses

This part only appears when the authorised addresses policy is present.

| Control | Effect |
|---|---|
| **Mode** menu | Chooses between **Open registration** and **Authorised addresses only** |
| **Email** field | Google address to authorise; required |
| **Expiry** field | Date after which the authorisation is no longer valid; required |
| **Time zone** field | Time zone with which to interpret the expiry; required |
| **Add** button | Inserts the address into the list |
| Date and time zone fields of an existing row | Allow the expiry and time zone of that address to be modified |
| **Renew** button | Saves the new expiry; do not silently reactivate an authorisation revoked for security reasons |
| **Revoke** button | Asks for confirmation and revokes the authorisation; disabled if already revoked |

Each row also shows the status: pending, active, expired or revoked. Expiry or revocation must block the connected access, without automatically deleting the project and historical evidence.

### Project list and project expiry dates

| Control | Effect |
|---|---|
| Project row | Shows the owner and stable numeric identifier of the project |
| **Active/Inactive** switch | Activates or deactivates the project after confirmation; disabled when not modifiable from here. Deactivating does not delete |
| **Date** field for project expiry | Sets the access expiry of the whole project; required |
| **Time zone** field | Time zone with which to interpret the date; required |
| **Save** expiry button | Asks for confirmation and sets or renews the project expiry |
| **Revoke** expiry button | Asks for confirmation and removes the expiry grant; disabled if there is no expiry |

Project expiry concerns the whole home; expiry of an authorised address concerns the individual person. Neither deletes the project.

## Users tab

| Control | Effect |
|---|---|
| **Project** menu | Filters the list: **All** or a single project |
| Status text | Explains whether member management is active or the list is read-only |
| User row | Shows account, project, role — administrator, owner, installer or family member — and status: active, inactive, disabled or removed |
| Enable switch | Switching it off disables the person, switching it on reactivates them; it only appears when modifiable |
| **Remove** button | Starts removal of membership; it only appears when modifiable |

Disabling, reactivating and removing open a confirmation window:

| Control | Effect |
|---|---|
| **PIN** field | Required numeric PIN to confirm the operation |
| **Cancel** button | Closes without modifying anything |
| **Apply** button | Performs the chosen operation |

Owners and administrators cannot be disabled or removed from these controls, and the sole administrator cannot be deleted from this interface. Removal must immediately revoke connected authorisations, sessions and devices, retaining only the required historical evidence.

The owner of a home also has a members view limited to their own project, with the same switch, removal button and PIN confirmation. Anyone entering as an installer only sees their own role and the limits of their access, not the manageable list.

## Legal documents tab

This manages the **local** documents of the installation. The author's official documents remain separate and cannot be modified locally; draft texts must not be presented as in force.

| Control | Effect |
|---|---|
| Document status | Shows version and publication date, or draft or not available |
| Document type menu | Chooses between **Privacy policy**, **Terms of use** and **Marketing** |
| Text areas by language | Document text in Italian, English, French, Spanish and German; disabled if legal management is not active |
| **Preview** section | Shows the resulting text in the five languages, with the operator details inserted |
| **Save draft** button | Saves without publishing |
| **Publish** button | Makes the new version current; previous versions and historical acceptances remain immutable |

Complete, published privacy policy and terms are required before opening registration; marketing remains optional for the user. A substantial change may require reading or accepting again. If the templates do not correctly describe the installation, stop and have them reviewed by a professional.

### Acceptance evidence

| Control | Effect |
|---|---|
| Account list | Shows for each account the role and status of the choices on privacy, terms and marketing, with version and date when present |
| **Export all** button | Downloads the acceptance evidence for all accounts |
| Export button for a row | Downloads the evidence for the individual account, when present |

Exports contain personal data and legal evidence: keep them in a protected place, do not send them to family members or installers and do not publish them.

## Updates tab

| Control | Effect |
|---|---|
| **Installed version** row | Shows the version currently in use |
| **Available version** row | Shows the latest compatible version detected, or a dash if unknown |
| Status and verification date | Say whether there is an update, whether it is already up to date, incompatible or not available, and when it was checked |
| **Release notes** section | Shows the notes, only if present |
| **Check** button | Forces a new check; disabled during an operation in progress |
| **Download** button | Downloads and prepares the available official package; preparing does not install yet |
| **Package file** field | Only accepts the intended archive type, for manual upload |
| **Upload** button | Sends the chosen package for verification and preparation |
| **Install verified update** button | After confirmation, queues the verified package for qualified local installation; the site may enter maintenance |

Only use verified official packages: an archive is not reliable just because of its type. Before updating, a restorable backup and notice to users are required. Automatic updating without intervention must not be promised: the browser prepares and queues, application is the responsibility of the qualified local hosting process. Details in [Updates and migration](aggiornamenti-e-migrazione).
