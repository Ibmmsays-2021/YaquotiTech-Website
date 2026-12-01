# Email and SMS settings

> 📷 Screenshot needed: **Configuration** > **Notifications** > **Email Settings**, showing the **Email sending** card set to **On**, the **Mail Info** and **Sender Details** cards filled in, and **Test Connection** next to **Update**

Email and SMS settings connect Yaquoti to the mail server and the text message provider it sends through. Every email and text message the system sends, from [step activities](../process-design/step-activities.md) to one-time codes, goes out through these settings.

Your system role needs the **Email** permissions for email and the **SMS** permissions for text messages: **View** to open the page and **Update** to save changes. See [System roles](system-roles.md).

To open them, go to **Configuration** > **Notifications**, then select **Email Settings** or **SMS Settings**.

## Set up the mail server

1. Go to **Email Settings**.
2. Under **Mail Info**, enter the **Mail Server** and **MailPort**, and turn **Enable SSL** on or off.
3. Under **Sender Details**, enter the **Sender** address, the **SenderName** and the **Password** of the sender's mail account.
4. Optionally, select **Test Connection**.
5. Select **Update**.

| Field | Details |
|---|---|
| **Mail Server** | The address of your mail server, such as *smtp.example.com*. |
| **MailPort** | The port your mail provider tells you, usually 587, 465 or 25. |
| **Sender** | The address emails come from, and the account that signs in to the mail server. |
| **SenderName** | The name recipients see. |
| **Password** | The password of the sender's mail account. It must have a letter, a digit and one of *@ $ ! % \* ? &*, and no other symbols. |

**Test Connection** signs in to the mail server with the details on screen, without saving them, and tells you whether it worked. It doesn't send an email.

> ℹ️ **Changes apply to the next message.** Messages already sent aren't affected. To find messages that failed while the settings were wrong and send them again, see [Activity logs](../process-design/activity-logs.md).

## Set up the SMS provider

1. Go to **SMS Settings**.
2. Under **Providers**, choose the **Provider Name**. *Twilio* is the provider available.
3. Enter the **Account SID**, the **AuthToken** and the number messages are sent from, as given in your Twilio account.
4. Turn on **Active**.
5. Select **Update**.

> ⚠️ **While Active is off, no text message is sent at all.** That includes one-time codes, such as the codes people need to sign in. Use it only when no SMS provider should be used; to stop messages for a while, pause sending instead.

There's no test button for SMS. To check the settings, trigger a message, such as a sign-in code, and look it up in the [activity log](../process-design/activity-logs.md).

## Pause or resume email or SMS sending

The **Email sending** and **SMS sending** cards at the top of each page show whether the channel is **On** or **Paused**, and how many messages are held.

Pause a channel to stop all its messages for a while, for example while the mail server is being changed or after a template was sent by mistake. To pause or resume, your system role also needs the **Activity Logs** pausing permission. See [System roles](system-roles.md).

1. On the **Email sending** or **SMS sending** card, select **Pause sending**.
2. Enter a **Reason**, which everyone who sees the card can read, and choose how long to **Pause for**.
3. Select **Pause sending**.

While a channel is paused, its messages aren't sent. They're recorded as **Held** in the [activity log](../process-design/activity-logs.md), and they can't be resent until sending resumes.

> ⚠️ **Pausing stops every message on that channel, including one-time codes.** All of them, such as welcome emails and sign-in or password reset codes, are held in the [activity log](../process-design/activity-logs.md), and you can send them after you resume.

To end the pause early, select **Resume sending**. If messages were held, a dialog then offers to send them, with the recipients to choose.

> ⚠️ **Held messages are never sent automatically.** When a pause ends on its own, or you close the dialog without sending, the held messages stay held. Send them later from [Pause history](../process-design/activity-logs.md#review-pause-history) in the activity log.

## Related topics

- [Activity logs](../process-design/activity-logs.md)
- [Activity templates](../process-design/activity-templates.md)
- [Step activities](../process-design/step-activities.md)
- [Notifications](../requests/notifications.md)
- [System roles](system-roles.md)
