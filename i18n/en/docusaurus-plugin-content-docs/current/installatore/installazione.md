---
title: "Installation"
description: "Scenarios, prerequisites and the guided first-installation procedure for Home Control, when distribution is authorised."
sidebar_position: 1
---

# Installation

:::caution Authorised distribution
This page describes the intended procedure for anyone who receives Home Control through an **authorised distribution**. The wiki alone does not authorise obtaining, copying, installing for third parties or redistributing the software, and it contains no software downloads. Some independent distribution procedures are still **being verified**: if a step is not available in your installation, stop and ask whoever supplied it to you, without looking for shortcuts.
:::

No programming is required: the first installation is carried out through a guided procedure. Preparation, genuine data and the ability to stop if something does not add up are required, however. Home Control is not a certified alarm or an emergency system: always leave manual access and independent physical measures in place.

## Possible scenarios

| Scenario | What it means | Who does what |
|---|---|---|
| Home already ready | Someone has already prepared the installation and invites you as the owner, a family member or the installer of a home | You sign in with your Google account and the home PIN; you do not reinstall anything |
| New authorised installation | A trusted operator prepares a new, empty space and gives you the details for the guided procedure | You complete the seven steps and become the administrator of that installation and the owner of the first home |
| Existing installation to be corrected | The home already works, but something needs to be fixed | The first installation is not repeated: administration, diagnostics and backup are used |
| Distribution to third parties | You would like to install Home Control for other people or offer it to others | This is not promised by this wiki: explicit authorisation and verified procedures are required |

The same person can have different roles in different homes. Being the administrator of an installation does not give access to other people's homes; being the installer of a home does not allow you to administer the whole installation.

## Generic prerequisites

Before starting, the operator preparing the installation must have set up:

- a definitive site address, reachable with a valid secure connection (HTTPS);
- suitable hosting space, with a **dedicated, empty database** and its own dedicated user: never the database of another application or another home;
- a private area, outside the public pages, for configuration, keys and backups;
- an intact, verified official package, obtained only through the authorised distribution;
- a one-time installation **code**, delivered privately by the operator, to be used within its short validity period and never shared or recorded;
- the ability to create, in your own Google project, Google sign-in for this installation;
- a personal Google account, also protected with two-step verification, which will become the administrator;
- the genuine details of whoever manages the installation: operator, hosting, country of the database and of the backups, retention periods, privacy contact and any support email;
- a backup and restore plan already tested on an isolated copy.

If even one of these elements is missing, do not start. A reachable installation page does not mean that anyone can claim the installation: without a valid one-time code, the procedure does not continue.

## Preparation from the browser

From Web 1.7.50 no command line or server settings are needed.

1. Upload the contents of the package’s `webroot` folder to the public folder of your hosting.
2. Open the site. The first page checks PHP, extensions, HTTPS and folders and says what is missing.
3. Press the button to create the private folder beside the public one.
4. With the hosting file manager open `setup-code.php` in the private folder, copy the code and paste it in the page. The code proves that the hosting is yours.

If the hosting does not allow a folder beside the public one, an operator must prepare the installation.

## Guided procedure in seven steps

The procedure always shows which step you are on and reports errors generically, without exposing private data. The interface is provided in Italian, English, French, Spanish and German.

### Step 1 — Language and one-time code

| Control | Effect |
|---|---|
| **Language** menu | Chooses the language of the procedure from English, Italian, German, Spanish and French |
| **Choose language** button | Applies the chosen language |
| **One-time installation code** field | Masked, required field: accepts the private code delivered by the operator |
| **Continue** button | Verifies the code and reserves the installation for this procedure; with an invalid code, you cannot continue |

### Step 2 — Google account verification

Here you connect the Google account that will administer the installation. The on-screen instructions guide you through creating Google sign-in for this installation: the authorised origin shown must be copied exactly, and the Google sign-in **secret must never be entered**.

| Control | Effect |
|---|---|
| **Authorised origin** read-only field | Shows the exact value to copy into the Google configuration |
| **Google sign-in identifier** field | Required field in which to paste the identifier created for this installation |
| **Continue** button | Saves the identifier and shows the Google sign-in button |
| Google sign-in button | Starts identity verification with the chosen account |
| Waiting message | Indicates that the procedure is waiting for Google sign-in |

If you repeat the verification later, it must be the same Google account already connected to the procedure: a different account is rejected.

### Step 3 — Official documents

| Control | Effect |
|---|---|
| **Official licence** expandable section | Shows the full text of the licence, read-only |
| **Terms of use** expandable section | Shows the official text shown at this stage, read-only |
| **I accept the official licence and terms** checkbox | Required: without ticking it, you cannot continue |
| **Continue** button | Records the acceptance linked to your account and to the version of the documents shown |

The official documents are separate from the local documents of your installation and cannot be changed locally. If a text is marked as a draft or under review, it must not be presented to others as already in force.

### Step 4 — Dedicated, empty database

The procedure only verifies that the connection works, that the permissions are sufficient and that the database is empty. A database already used by something else is not suitable.

| Control | Effect |
|---|---|
| **Host** field | Database address provided by the operator; required |
| **Port** field | Database port; required, with an initial value already suggested |
| **Database name** field | Name of the dedicated, empty database; required |
| **User** field | User dedicated to that database; required |
| **Password** field | Masked, required field; it must not be communicated to family members or home installers |
| **Continue** button | Performs the checks and only advances if the database is suitable and empty |

### Step 5 — Installation and operator details

These details feed the local privacy and terms documents: they must describe reality, not be invented or copied from another installation.

| Control | Effect |
|---|---|
| **Site address** read-only field | Shows the definitive address set by the operator; it cannot be changed here |
| **Operator type** menu | Chooses between **Individual** and **Company** |
| **Name**, **Address**, **Privacy contact** fields | Identify whoever manages the installation; required |
| **Registration details** field | Business details, if applicable; optional |
| **Support email** field | Local address for reports; optional and does not create any access to homes |
| **Hosting provider**, **Database country**, **Backup country** fields | Declare where the installation, data and backups are located |
| **Backup retention days** field | Declares for how many days the backups are retained |
| **Transfer mechanism** menu | Declares the basis for data transfer: European Economic Area, adequacy decision, standard contractual clauses, both, other or to be defined |
| **Transfer reference** field | Detail or reference for the chosen mechanism |
| **Continue** button | Generates the preview of the local documents to review |

Declaring hosting and backups in the documents does not create backups or restore them: real protection remains the responsibility of whoever manages the installation.

### Step 6 — Review of the local documents and start

Read the documents in all the languages you will use. If the templates do not correctly describe your situation, stop and have them reviewed by a professional before publishing them.

| Control | Effect |
|---|---|
| Expandable sections of the local documents | Show the local privacy policy and terms in each language |
| **I have reviewed and authorise publication** checkbox | Required: confirms review and authorisation to publish |
| **I have read the local privacy policy** checkbox | Required |
| **I accept the local terms of use** checkbox | Required |
| **Back to settings** button | Returns to step 5 without starting anything |
| **Initialise installation** button | Starts initialisation of the dedicated, empty database only; it does not overwrite or delete existing data |

### Step 7 — Completion

| Element | Meaning |
|---|---|
| **Installation complete** heading | The first home is ready and registration remains closed |
| **Project identifier** | Stable number that identifies the home; it is not a password and does not grant access |
| **Open Admin** link | Leads to the installation administration panel |

At the end, the verified Google account is the administrator of the installation and the owner of the first home. The home area remains separate and requires Google sign-in and a PIN.

## Re-verification and blocks

In steps 3 to 6, the **Verify Google again** button is present. It returns to step 2 and discards the database details and acceptances collected, so as not to retain secrets or consents beyond a new identity verification; language, code and the account already connected remain bound to the procedure.

| Situation | What to do |
|---|---|
| Procedure unavailable or blocked | Contact whoever manages the hosting; do not force new attempts |
| Installation already exists | It is not reinitialised: use administration and diagnostics |
| Interruption during start-up | Do not delete data or configurations in order to retry: diagnosis and local restore by the operator are required |
| Database not empty or not suitable | Stop: a dedicated, empty database, prepared by the operator, is required |
| Local documents not suitable | Stop and have them reviewed before publishing them |

## Turn on notifications

Notifications travel through a central service run by the author of Home Control. Open Admin, **Notifications** tab, and copy the request code. Send it to the author: you receive an activation code valid only for your installation. Paste it in the same page. Then sign in from the Android app on each phone and allow notifications.

## Immediately after installation

1. Enter the Admin panel and verify the project, status and closed registration.
2. Check the operator, support, hosting and declared backup details.
3. Reread the published local documents in the languages used.
4. Enter the home area, protect the PIN and complete the initial guide for the empty home.
5. Connect one integration at a time, verifying the manufacturer's account, permissions and status before the first action.
6. Do not open registration until documents, backups, support and admission rules are ready.
7. Keep configuration, keys and backups outside the public pages; the used one-time code must not be reused or shared.
