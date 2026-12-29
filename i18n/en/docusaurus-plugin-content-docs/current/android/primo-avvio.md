---
title: "First launch and connecting to the home"
description: "Home access with Gmail and a PIN"
sidebar_position: 2
---

# First launch and connecting to the home

:::note
Home Control Web 1.7.38 · Android 1.3.16
:::

## 1. Home access

On Android, open the installation’s Web address in your browser and choose **Open Android app**. Check the home before confirming. The link identifies the installation and grants no access.

Compare the displayed address with the one supplied by the owner. Select **Continue** only if they match. Otherwise cancel and check the link.

## 2. Google sign-in

After connecting, a full-screen screen guides sign-in with the Google account authorised for the home.

| Button | Effect |
|---|---|
| **"Open Google in the browser"** | Opens the device's external browser to sign in with the authorised Google account and press "Authorise Home Control Android". The request expires after **5 minutes**: if it expires, repeat the procedure. |
| **"I have authorised · Verify access"** | Only appears with a request in progress: checks whether authorisation has been given and activates the session in the dashboard. |
| **"Settings"** | Opens the app's technical settings; only appears if allowed by your role/device. |

On-screen messages guide each phase: preparation, waiting for authorisation, verification in progress, session being activated, request expired, network absent, home not responding. If there is no browser on the device, the app reports it. In the event of an access denied error, check that you are using the right Google account and that the home address is the secure one provided by the administrator.

## 3. Home PIN and biometrics

Sign in with the Google account matching the authorized Gmail address and enter the home PIN. Ask the owner for the PIN privately. If you have access to several homes, select the correct one before entering its PIN.

In app settings you can enable biometric unlock for this account, home and device. Android accepts biometrics enrolled on the device. On a shared phone, use the PIN if others have enrolled fingerprints. A new PIN or changed fingerprints may require re-enrollment.

Practical tips:

- Protect your Google account with two-step verification: Google account and PIN are the keys to the home.
- If you give away or lose the device, have access and authorisations revoked from the Web side.

## 4. If the network is not available

Without a network, a blocking **"Network not available"** screen appears explaining the problem (check Wi-Fi or mobile data; reconnection is automatic).

| Button | Effect |
|---|---|
| **"Retry"** | Immediately retries the connection. |
| **"Settings"** | Opens the technical settings, if allowed by your role/device. |

Dashboard controls remain blocked until the network returns, to avoid "empty" commands. Message variants report connection in progress or slow home, with automatic retry.
