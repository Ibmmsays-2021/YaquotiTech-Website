# Request details

> 📷 Screenshot needed: a request open on its **Details** tab, with the toolbar (**Back to Make An Action**, the request pager, **Print / Export** and **Actions**), the four top cards, the **Request Steps** rail on the right and the current step expanded

The request details page shows everything about one request: who raised it, where it stands, what each step submitted and who acts next. You reach it by selecting a request in the [requests list](requests-list.md), or straight after you [submit a request](new-request-submit.md). What you see and can do depends on your role on the request; see [Roles](../concepts/roles.md).

## Toolbar

| Part | What it does |
|---|---|
| **Back to** *list* | Returns to the list you opened the request from, for example **Back to Make An Action**. It reads **Request List** when you came from elsewhere. |
| **Previous Request** and **Next Request** | Open the request before or after this one in the list you came from, without going back to it. Between them, **Selected Filter** shows the list's name and the request's position, such as *3 / 12*. Shift + ← and Shift + → do the same. |
| **Print / Export** | Prints the request's data or its print template. See [Print or export a request](print-and-export.md). |
| **Actions** | Lists the actions open to you on the request right now, such as **Cancel**, **Reopen**, **Assign** or **Stop SLA**. It is hidden when there are none. |

> ℹ️ **Previous and Next follow the requests list you opened the request from.** They use the same side list and the same filters you applied there, such as a column filter, **Request Content** or a date range, so they move only through the requests you were looking at, newest first. If you opened the request another way, such as from a notification or right after submitting it, the pager shows **No Filter Selected** and the buttons are off. See [Requests list](requests-list.md).

What each action does is explained on its own page: [Pick up and assign requests](pick-up-and-assign.md), [Cancel or reopen a request](cancel-and-reopen.md), [Request deadlines and escalation](request-sla.md) and [Steps without an approver](incidents.md).

## Top cards

| Card | What it shows |
|---|---|
| **Requester Information** | **Requested By**, with the email, phone and user type. For a request raised on someone's behalf, this is the person it is for. |
| **Request Information** | The **Request ID**, the request's status, priority and type, the **Request Code** and the **Process Name**. A sub-request also shows its **Parent Request**. |
| **Request Timing** | How much of the request's time is used, with the time left or how late it is, and when it was created, last changed and is due. |
| **Request Participants** | **You Joined As**: your role on the request. **Current Approver** or **Current Approval Group** for the current step; select the group to see its members. **Request Admins** > **View members** lists the request admins. |

The timing chip reads **On track**, **Due soon** once three quarters of the request's working time is used, or **Overdue**. A finished request shows **Completed** or **Cancelled** instead. For how deadlines are set, see [Request deadlines and escalation](request-sla.md); for what each status means, see [Request and step statuses](../concepts/statuses.md).

When the current step has neither an approver nor an approval group, **Request Participants** shows **No Approver** in red. On a request still in progress, this usually means the step's group or approver was removed and a request admin must solve it; see [Steps without an approver](incidents.md).

## Steps

The **Details** tab lists the request's steps from first to last. The **Request Steps** rail on the right numbers them: finished steps are green, the cancel step is red and the current step is outlined. Select a number to jump to that step.

The first step, under **Submitted Data**, holds the form as the requester submitted it. Each later step shows its name and its status; point at the status to see the approver's name, contact details, position, department and approval group. Only the current step opens expanded; select any other step to open it.

| Part of a step | What it shows |
|---|---|
| **Step Due Date** | When the current step should be finished. |
| **Step Description** | The current step's description, when it has one. |
| **Step Details** | The step's tabs: **Fields** with the values entered on the step, and on the current step **Check-list**, **Activities** and **Sub Requests** when they apply. |
| **Step Notes** | Notes added on the step, with their date and author. See [Approve or decline a step](decide-on-a-step.md). |

You see only the fields the process lets you see on each step; see [Allowed fields](../process-design/step-allowed-fields.md). The current step's header also holds **Pickup** or **Unpick-Up** when they apply; see [Pick up and assign requests](pick-up-and-assign.md). For the **Activities** tab, see [Conversations and activities](conversations-and-activities.md).

## Tabs

| Tab | Who sees it | What it holds |
|---|---|---|
| **Details** | Everyone who can open the request | The steps described above. |
| **Conversations** | Request admins | Every message sent for the request. See [Conversations and activities](conversations-and-activities.md). |
| **History** | Everyone who can open the request | Everything that happened to the request. See [Request history](request-history.md). |
| **OLA** | Request admins | The deadline of each step. See [Request deadlines and escalation](request-sla.md). |
| **Sub Requests** | Request admins and the requester | The request's sub-requests. See [Sub-requests](sub-requests.md). |
| **Sub Requests Report** | Request admins | A summary of the sub-requests. See [Sub-requests](sub-requests.md). |

## Additional info

Below the tabs, the **Additional Info** card holds two things:

- **Request Tags** are your own labels for the request, for example *urgent* or *Q3 audit*. Only you see them, and you can search them in the **Tags** column of the requests list. Select **Add Tag** to add them, or **Edit Tags** to change them.
- **Request Conclusion** is a closing summary that everyone who opens the request can read. Only request admins can write it: select **Add Conclusion**, write it, and select **Add**. To change it, select **Edit Conclusion**, then **Save Conclusion**.

## Related topics

- [Requests list](requests-list.md)
- [Request history](request-history.md)
- [Conversations and activities](conversations-and-activities.md)
- [Approve or decline a step](decide-on-a-step.md)
- [Pick up and assign requests](pick-up-and-assign.md)
- [Print or export a request](print-and-export.md)
- [Request and step statuses](../concepts/statuses.md)
- [Roles](../concepts/roles.md)
