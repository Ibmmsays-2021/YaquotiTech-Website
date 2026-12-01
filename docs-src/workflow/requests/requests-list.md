# Requests list

> 📷 Screenshot needed: **Requests**, with the side lists showing counts (a red dot on **Make An Action**), the **Filter** panel open with **Request Content**, **From** and **To**, and the table with its default columns

**Requests** gathers every request you have a part in: the ones you raised, the ones waiting for you, and the ones you manage. Side lists sort them by what you need to do, so you can start with the work that waits for you.

To open it, select **Requests** in the main menu. Select a row to open the request; see [Request details](request-details.md).

## Side lists

Each list shows how many requests it holds. Lists with nothing in them are hidden; turn on **Show All Filters** to see them all. What you are on a request decides the lists it appears in; see [Roles](../concepts/roles.md).

| List | What it holds |
|---|---|
| **All** | Every request that appears in any of the lists below. |
| **Pick** | Steps waiting for an approver to pick them up, where you are one of the approvers. See [Pick up and assign requests](pick-up-and-assign.md). |
| **Stopped SLA** | Steps you approve whose deadline is stopped. See [Request deadlines and escalation](request-sla.md). |
| **Assigned To You** | Steps a request admin assigned to you, waiting for you to accept or decline. |
| **Assign** | Waiting steps of requests you administer, which you can assign to an approver. |
| **Make An Action** | Steps you picked up, waiting for your decision. A red dot shows when there are any. See [Approve or decline a step](decide-on-a-step.md). |
| **Make An Update** | Requests held for correction back to you. An orange dot shows when there are any. See [Hold a request for correction](hold-for-correction.md). |
| **Updated** | Requests you held for correction that have been corrected and wait for you. |
| **Held By You** | Requests you held for correction that are still waiting for the correction. |
| **Managed By You** | Requests you administer. |
| **Assigned By You** | Requests in which you assigned a step to an approver. |
| **From Escalation** | Escalated steps of requests you administer or approve. |
| **My Requests** | Requests you submitted, including those you raised on behalf of someone else. |
| **On My Behalf** | Requests someone else raised on your behalf. |
| **Closed** | Requests you submitted that have finished or were cancelled. |
| **Waiting Sub Request** | Steps you approve that wait for required sub-requests. See [Sub-requests](sub-requests.md). |
| **Archive** | Requests in which you acted on an approval step. |

> ⚠️ **An escalated step moves to From Escalation.** Once a step is escalated, it leaves **Pick**, **Assign**, **Stopped SLA** and **Make An Action**, and stays in **From Escalation** until it's finished, even after someone picks it up. The escalation group and the request admins work on it from there. See [Request deadlines and escalation](request-sla.md).

> ℹ️ **A step that has no approver anymore moves to Incident Requests.** This happens when its approver or approval group is deactivated, deleted, or removed for any other reason. For more, see [Steps without an approver](incidents.md).

> ℹ️ **The numbers next to the list names refresh every 2 minutes.** The list itself updates within a few seconds of a change, so for a short time a number may not match the list. For example, after you pick up a request, it leaves **Pick** right away, but the number next to **Pick** can take up to 2 minutes to go down.

## Columns

The table starts with **Request ID**, **Process Name**, **Requester**, **Request Status**, **Creation Date** and **Request Type**. You can add **Current Step**, **Priority**, **Due Date**, **Conclusion**, **Request Code** and **Tags**.

- **Requester** is the person the request is for. For a request raised on someone's behalf, that's them, not the person who submitted it.
- **Request Type** is **Manual** for a request raised from the form, **Bulk** for one raised from an Excel file, or **Google Form** for one raised through a Google Form link.
- **Tags** shows your own tags; see [Request details](request-details.md#additional-info).

For what each status means, see [Request and step statuses](../concepts/statuses.md).

The newest requests come first. To sort by another column, select its heading: **Request ID**, **Process Name**, **Requester**, **Request Status**, **Creation Date**, **Due Date** or **Priority**. Select it again to reverse the order.

## Filter the list

1. Select a side list.
2. Type in the filter box under a column heading and press Enter. For **Request Status** and **Request Type**, choose one or more values instead.
3. To search the content of requests or by creation date, select **Filter**, fill in **Request Content**, **From** or **To**, and select **Search**.

**Request Content** finds requests where the text appears in a form value you can see, or in a note left when a step was decided, cancelled or assigned. Type at least 3 characters; a shorter search finds nothing. The same goes for the **Tags** column filter.

**Creation Date**, **Due Date** and **Priority** have no column filter. Select **Clear All** to remove every filter.

When you open a request from a filtered list, **Previous Request** and **Next Request** move through that same list. See [Request details](request-details.md).

## Choose the columns

Open **Choose Columns** and tick the columns to show; at least one must stay. Drag a column heading to move it. Your choice lasts until you leave the page.

## Related topics

- [Request details](request-details.md)
- [Submit a request](new-request-submit.md)
- [Request and step statuses](../concepts/statuses.md)
- [Roles](../concepts/roles.md)
- [Pick up and assign requests](pick-up-and-assign.md)
- [Approve or decline a step](decide-on-a-step.md)
- [Request deadlines and escalation](request-sla.md)
- [Steps without an approver](incidents.md)
