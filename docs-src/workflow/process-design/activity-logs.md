# Activity logs

> 📷 Screenshot needed: **Configuration** > **Activity Center** > **Activity Logs**, showing the summary cards for **Last 7 days** and the **Notifications** list with one **Failed** and one **Held** row

The activity log records every email, SMS and in-app notification the system sends: what triggered it, who received it and whether it arrived. Use it to answer "did they get the message?", to send failed messages again, and to see when sending was paused.

Your system role needs the **Activity Logs** permissions: viewing to open the log, resending to send messages again, and pausing to pause or resume sending from the [email and SMS settings](../administration/email-and-sms.md#pause-or-resume-email-or-sms-sending). See [System roles](../administration/system-roles.md).

To open it, go to **Configuration** > **Activity Center** > **Activity Logs**.

## Check whether a message was delivered

1. Choose a period: **Last 24 hours**, **Last 7 days**, **Last 30 days** or **All time**.
2. Select a summary card, such as **Failed**, to list only those messages, or select **Filter** to search by recipient, **Event**, **Channel**, **Status** or **Request ID**.
3. Select a message to open its **Notification details**.

| Status | What it means |
|---|---|
| **Delivered** | The email or SMS provider accepted the message, or the in-app notification was stored for the user. |
| **Failed** | The provider refused the message or couldn't be reached. Point at the status to see why and how many times it was tried. |
| **Held** | The message wasn't sent because its channel was paused. See [Pause or resume email or SMS sending](../administration/email-and-sms.md#pause-or-resume-email-or-sms-sending). |

The details show the message content, the template, what triggered it, the provider and any attachments. For an in-app notification they also show whether the recipient has read it. The list refreshes by itself.

> ℹ️ **One-time codes are logged, but their content isn't stored.** Every sign-in or password reset code that's sent appears in the log like any other message, with its recipient, channel, time and status, so you can check whether it was delivered. Only the message content is hidden: the code itself is never shown in the details. A failed or held code can be sent again like any other message.

Entries are deleted automatically after a number of days, shown in the tip next to the period buttons.

## Resend a failed or held message

Only failed or held emails and text messages, including one-time codes, can be sent again. In-app notifications don't need it.

To resend one message, open it and select **Send again**. To resend several at once:

1. Tick the messages in the list.
2. Select **Resend selected**.
3. In the dialog, untick anyone who shouldn't receive it.
4. Select **Send to** to send.

From a message's details, **See the other recipients of this activity** opens the same dialog for everyone the activity was sent to.

The same message can be tried again only after 20 seconds. While a channel is paused, its messages can't be resent; [resume sending](../administration/email-and-sms.md#pause-or-resume-email-or-sms-sending) first.

## Review pause history

Email and SMS sending are paused and resumed from the email and SMS settings pages; see [Pause or resume email or SMS sending](../administration/email-and-sms.md#pause-or-resume-email-or-sms-sending).

The **Pause history** tab lists every pause: the channel, who paused it and why, when it started and ended, how long it lasted and how many messages were held. On a pause that has ended, select **Send the held ones** to send the messages still waiting. Held messages are never sent automatically, so this is where you send the ones left over after a pause ended on its own.

## Related topics

- [Email and SMS settings](../administration/email-and-sms.md)
- [Activity templates](activity-templates.md)
- [Step activities](step-activities.md)
- [Notifications](../requests/notifications.md)
