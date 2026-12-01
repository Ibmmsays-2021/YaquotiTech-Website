# Conversations and activities

> 📷 Screenshot needed: a request's **Conversations** tab with the **Step** and **Activity Type** filters and a list of messages, one of them **Failed** with its resend icon; and, as a second image, the current step's **Activities** tab showing an email preview and the **Send** button

A request sends emails, SMS and in-app notifications as it moves through its steps. The **Conversations** tab lists every message sent for the request, so you can check who was told what and whether it arrived. The **Activities** tab of the current step is where you send the messages that the process leaves to you, called activities during the step. Which messages a step sends is set on the process; see [Step activities](../process-design/step-activities.md).

No system role permission is needed to see these tabs: the **Conversations** tab is for the request's request admins, and the **Activities** tab for request admins and the step's approvers. See [Roles](../concepts/roles.md). Resending a failed message needs the **Activity Logs** permission to resend; see [System roles](../administration/system-roles.md).

Open the request from **Requests**. **Conversations** is one of the request's tabs; **Activities** is in the current step's **Step Details** on the **Details** tab.

## Review the messages sent for a request

1. Open the **Conversations** tab.
2. Optionally, narrow the list with **Step** and **Activity Type**.
3. Select a message to open its details, including its full content.

| Column | What it shows |
|---|---|
| **Activity Type** | Why the message was sent: **OnStart Activity** when the request reached a step, **During Activity** when someone sent it during a step, **SLA Activity** at a share of a step's deadline, or **Step Holding** when the request was held for correction. |
| **Subject / Template** | The email subject, or the template used. |
| **Recipient** | The person the message went to. |
| **Status** | **Delivered**, **Failed**, or **Held** when the channel was paused. |

To send a failed message again, select its **Resend** icon, or tick several failed messages and select **Resend**. How resending works is explained in [Activity logs](../process-design/activity-logs.md).

## Send an activity during a step

The current step's **Step Details** shows an **Activities** tab when the step has activities to send by hand.

1. [Pick up the step](pick-up-and-assign.md), if you haven't already.
2. In **Step Details**, open **Activities**.
3. Choose the activity in **Activity Name**. Its message appears as the recipients will see it.
4. To check who will receive it, select **Preview** next to **To**.
5. Select **Send**.

The activity is sent to the members of the activity groups set on the step, as written in its template; you can't change the text here. Once sent, it is marked **Sent** and the button reads **Already Sent**. The message then appears on the **Conversations** tab.

> ℹ️ **Each activity can be sent only once per request.** After it is sent, nobody can send it again for this request, and the button stays **Already Sent**.

Only the approver who picked up the step can send. Request admins and the step's other approvers see the same preview without the **Send** button.

## Related topics

- [Step activities](../process-design/step-activities.md)
- [Activity logs](../process-design/activity-logs.md)
- [Activity templates](../process-design/activity-templates.md)
- [Request details](request-details.md)
- [Request history](request-history.md)
- [Pick up and assign requests](pick-up-and-assign.md)
