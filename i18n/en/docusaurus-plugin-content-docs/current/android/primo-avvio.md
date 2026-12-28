---
title: "First launch and connecting to the home"
description: "Connect the Android app to your home as owner or guest, Google sign-in, PIN, biometrics and what happens without a network."
sidebar_position: 2
---

# First launch and connecting to the home

On first launch the app does not yet know which home to connect to. In internal test versions the initial screen distinguishes two separate actions: the **owner's**, which connects their own home, and the **guest's**, which enters with an invitation code. The classic/existing route described below remains valid for connections already in use.

- **Owner (internal test versions):** pastes the single **portable installation ID** provided by the administrator, then signs in with Google. In this route there is no separate URL field to fill in.
- **Guest (internal test versions):** pastes the **invitation code** received, then confirms with their own Google account: they enter only the granted scope, without the owner's PIN, where active.

## 1. Connect with ID

The initial screen shows the title "Home Control" and the **"Connect with ID"** button, which opens the connection window. If you cancel it, the screen remains available to try again. The following instructions describe the classic/existing route with ID and secure address provided by the installer or administrator.

| Control | Effect |
|---|---|
| **Installation ID** field | Identifies the home to connect to; letters automatically become uppercase. Copy it exactly as the administrator provided it to you. |
| **HTTPS URL (required)** field | Secure address of the home. Without this information you cannot proceed. |
| **"Verify connection"** button | Checks that the home responds and that its identity matches the ID entered. During verification the fields are locked. |
| **"Cancel"** button | Closes the window without saving anything. |

If something is wrong, the app says so plainly: home unreachable (check the network), identity verification failed (check the code and address), connection service unavailable (contact the administrator) or saving failed.

## 2. Confirm the fingerprint

If verification succeeds, the **"Confirm connection"** window appears with the verified home and the **key fingerprint**: a sequence of characters that uniquely identifies your home.

:::warning
Always compare the fingerprint with the one provided by the administrator before confirming. It is the protection against connections to wrong or counterfeit homes. Never connect the device to addresses received from strangers.
:::

| Button | Effect |
|---|---|
| **"Connect with ID"** | Confirms and saves the connection. |
| **"Cancel"** | Goes back without saving. |

If you are **changing home/server** on an already connected device, a warning explains that a new Google sign-in and the PIN will be needed, and that hardware and Android Auto authorisations (if enabled) will need to be confirmed again. Local configurations are not automatically transferred to a different home.

## 3. Google sign-in

After connecting, a full-screen screen guides sign-in with the Google account authorised for the home.

| Button | Effect |
|---|---|
| **"Open Google in the browser"** | Opens the device's external browser to sign in with the authorised Google account and press "Authorise Home Control Android". The request expires after **5 minutes**: if it expires, repeat the procedure. |
| **"I have authorised · Verify access"** | Only appears with a request in progress: checks whether authorisation has been given and activates the session in the dashboard. |
| **"Settings"** | Opens the app's technical settings; only appears if allowed by your role/device. |

On-screen messages guide each phase: preparation, waiting for authorisation, verification in progress, session being activated, request expired, network absent, home not responding. If there is no browser on the device, the app reports it. In the event of an access denied error, check that you are using the right Google account and that the home address is the secure one provided by the administrator.

## 4. Home PIN and biometrics

After Google sign-in, the dashboard asks for the **6-digit PIN** configured for the home. On launch the app covers the dashboard until the PIN screen is confirmed: no content is visible before unlocking. The exception, where active in internal test versions, is the guest with a code: after Google confirmation they access only the granted scope without the owner's PIN. For the owner and the classic route the PIN remains required.

If you have enabled **biometric unlocking** (see [Settings](./impostazioni.md)), the Android request for fingerprint or other strong biometrics appears with the title "Unlock Home Control" and the **"Use PIN"** button as an alternative. The PIN is in any case verified by the home; if the home PIN changes, biometrics are disabled and must be re-enabled from the settings.

Practical tips:

- Choose a non-trivial 6-digit PIN (avoid dates of birth and obvious sequences).
- Protect your Google account with two-step verification: Google account and PIN are the keys to the home.
- If you give away or lose the device, have access and authorisations revoked from the Web side.

## 5. If the network is not available

Without a network, a blocking **"Network not available"** screen appears explaining the problem (check Wi-Fi or mobile data; reconnection is automatic).

| Button | Effect |
|---|---|
| **"Retry"** | Immediately retries the connection. |
| **"Settings"** | Opens the technical settings, if allowed by your role/device. |

Dashboard controls remain blocked until the network returns, to avoid "empty" commands. Message variants report connection in progress or slow home, with automatic retry.
