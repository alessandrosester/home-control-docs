---
title: "Advanced and support"
description: "Configuration backup, outgoing mail, developer mode for support, support and documentation."
sidebar_position: 6
---

# Advanced and support

The **Advanced** section brings together sensitive tools: PIN and locking, configuration backup, outgoing mail for reports and notifications, and developer mode for diagnostics. They are tools for the **owner** and, for diagnostics, for the **authorised installer**. An invited user does not use them.

The PIN and inactivity locking are explained in [General settings](./generali.md#pin-lock).

## Configuration backup

The backup preserves the configuration of the home so that it can be restored. It is protected by a PIN and by a protection phrase chosen by you: without that phrase the backup cannot be reopened.

| Control | Effect |
| --- | --- |
| **Export backup** | Opens the export window. |
| PIN field (6 digits) | Confirms that it is you exporting or restoring. |
| Protection phrase field (minimum 12 characters) | Phrase that protects the backup. Keep it in a safe place, separate from the backup itself. |
| **Export** | Creates the protected backup to keep. |
| **Import backup** | Opens the restore window. |
| Choice of backup file | Selects the backup to restore. |
| **Restore** | Replaces the current configuration with that in the backup, with confirmation. Changes made after the backup are lost. |
| **Cancel** | Closes without exporting or restoring. |

Advice: export a backup after every important configuration and before significant changes; keep it away from the home device; make sure you remember the protection phrase. A backup that has never been tested is a hope, not a guarantee: if possible, test the restore with the installer.

## Outgoing mail for notifications and reports

Home Control can send email for the outcomes of scheduled automations and for some reports. Configuration requires the details of the mail service chosen by the owner; it is an operation for the owner or installer, to be done once and then left alone.

| Control | Effect |
| --- | --- |
| **Enable** switch | Enables or disables sending email. If off, no email is sent; push notifications continue to work. |
| Mail service fields (server, port, user, confidential detail, sender, recipient) | Details provided by your mail service. The confidential field does not show the value already saved: empty means "keep the previous one". |
| **Security** menu | Chooses the type of connection protection from the options offered; it must match what the mail service indicates. |
| **Save** | Applies the configuration. |
| **Send test** | Sends a test email to the recipient to check that everything works. |

If the test does not arrive, check the details entered, the spam folder and the limits of the mail service before trying many times. Without mail configured, the button to send support reports may remain disabled.

## Maintenance and data archive

In some installations **Maintenance** and **Data archive** cards appear, reserved for the owner. They concern periodic update checks and service connections: they are installation management tools, they are not needed in everyday use and should be changed only on the instructions of support or the installer. The switches and menus present decide whether and how often to run the checks; the test buttons run an immediate check without changing the saved configuration.

## Developer mode: only for support and diagnostics

Developer mode unlocks additional technical sections: detailed logs, diagnostics by service, counters and advanced thresholds. It is for the installer or support to understand a problem; it is **not** needed to use the home and should not be left active without a reason.

| Control | Effect |
| --- | --- |
| **Developer mode** switch | Shows or hides the additional technical sections. |
| **Detailed log** switch | Records more detailed information for diagnostics. |
| **Apply** | Applies the two choices. |
| **Period** menu: 1 / 7 / 30 days | Time interval of the logs shown. |
| **Service filter** menu | Shows only the logs of one service (for example Shelly, Dahua, weather) or all of them. |
| **Search** field (maximum 100 characters) | Searches for a word in the logs. |
| **Refresh** | Re-reads the logs. |
| **Copy**, **Download**, **Share** | Copy, download or share the logs to send them to support. |
| **Load more** | Shows older logs. |
| Service diagnostics buttons | Read-only checks for each connected manufacturer. |

Before sending logs to support, remember that they may contain times and habits of the home: send them only to whoever is assisting you and only if requested. Never include PINs or access details in reports.

## Support

In **Settings → Support** you will find two routes:

| Control | Effect |
| --- | --- |
| **Support chat** | Opens the AI assistant for the most common questions. In the shared panel a question form may appear (maximum 500 characters) with a **Send** button and answers with sources. |
| **Subject** (maximum 120 characters, required) | Short title of the problem reported. |
| **Message** (maximum 6000 characters, required) | Description of the problem: what you did, what you expected, what happened, since when. |
| **Attachments** | Images or videos to support the report; number and size limits are shown on screen. |
| **Send** | Sends the report. It is active only if the email service is configured. |

A good report says: the device or card involved, the time of the problem, the exact error message and whether the problem recurs. Do not write PINs, manufacturer access details or other secrets: support will never ask you for them.

There is no support that can enter your home, see the cameras or read your data without your explicit grant: if technical work is needed, authorise an installer for that home and revoke access when the work is finished.

## Documentation

| Control | Effect |
| --- | --- |
| **Search the documentation** | Searches for a word or a topic in the guides. |
| Expandable sections | Open the topics with links to the help pages. |
| **Ask the assistant** | Passes the question to the AI assistant. |

The connection guides for the individual manufacturers are also found within their sections in **Settings → Services**, with numbered steps.
