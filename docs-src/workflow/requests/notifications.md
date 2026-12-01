# Notifications

> 📷 Screenshot needed: the notifications panel opened from the bell, with an unread count on the bell, one request notification expanded to show **View Request**, one system notification and an **In progress** task with its progress bar

Notifications tell you inside Yaquoti Workflow when something needs your attention: a request reached a step you're involved in, a vendor is waiting for your approval, or a long task you started has finished. Employees and vendors receive them.

## The bell and the notifications list

The bell at the top of every page shows how many notifications you haven't read. Select it to see your six newest unread notifications and any task still running. **See All Notifications** opens the full list, with every notification, read or not; select **Load More** to see older ones. New notifications appear in both places as they arrive, without refreshing the page.

Select a request notification to read its message, with the **Request ID**, **Request Code** and **Process Name**. **View Request** opens the request at its current step. Opening a notification doesn't mark it as read: select **Mark as read** on it, or **Mark all as read**.

> ℹ️ **In the bell, Mark all as read covers only what the panel shows.** Older unread notifications stay unread. To mark everything as read, use **Mark all as read** on the full list.

## Request notifications

A request notification is a **System Notification** activity that the process designer set up on a step, sent when a request reaches the step, sent by hand while the request is at the step, or sent at a share of the step's deadline. Who receives it depends on that setup, not on your role in the request. See [Step activities](../process-design/step-activities.md) and [Conversations and activities](conversations-and-activities.md).

## System notifications

System notifications come from the system itself rather than from a step. Their **Type** tells you what they're about:

| Type | When you receive it |
|---|---|
| **Vendors** | A vendor registered in a vendor category you administer. **Open** takes you to the [home page](home.md), where you accept or reject them. |
| **Announcements** | An announcement starts showing on the customer portal. Every employee and vendor receives it, once per announcement period. See [Announcements](announcements.md). |
| **Exports** | An export you started is ready. Select **Download** to get the file. |
| **Reports** | A scheduled report you own has been generated. See [Saved and scheduled reports](../administration/saved-and-scheduled-reports.md). |
| **Bulk operations** | Requests you created from a file have been processed, with how many succeeded and failed. |
| **Processes** | Processes you imported or cloned are ready. See [Hold, release, move or copy a process](../process-design/process-lifecycle.md). |
| **Requests** | The requests you reassigned from a step without an approver have been assigned. See [Steps without an approver](incidents.md). |
| **Users** | A user you created has been added, or users you imported from a file have been created. |
| **Integrations** | An Active Directory sync has finished, if you're allowed to run it, or an integration key you created is about to expire or has expired. See [Vaults, keys and Google Forms](../process-design/vaults-keys-and-google-forms.md). |

While a task such as an export or a bulk import runs, it appears at the top with its progress. You can leave the page; the task continues and its notification changes when it finishes. A running task can't be marked as read.

> ℹ️ **Downloads are kept for seven days.** Only you can download a file from your notification, and only for seven days. After that, run the export again. You can run one export at a time.

Email and SMS messages don't appear here. To check whether any message reached someone, see [Activity logs](../process-design/activity-logs.md).

## Related topics

- [Step activities](../process-design/step-activities.md)
- [Activity logs](../process-design/activity-logs.md)
- [Conversations and activities](conversations-and-activities.md)
- [Announcements](announcements.md)
- [Home page](home.md)
