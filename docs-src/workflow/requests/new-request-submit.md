# Submit a request

> 📷 Screenshot needed: the request form of a process, showing the **Approval path** card with three steps, the **Request Form** partly filled in, and on the side the **Request Details**, **On Behalf Request Action** and **Saved Drafts** cards

The request form is where you tell the approvers what you need. Next to the form you see the **Approval path**: the steps your request will go through, how long each one may take and who approves it.

No system role permission is needed to submit a request for a service you can see. To raise a request on behalf of someone else, your system role needs the **Users** permission **Act On Behalf**. See [System roles](../administration/system-roles.md).

To open the form, go to **New Request** and choose the process; see [Choose a service](new-request-choose.md).

## Fill in and submit a request

1. Check the **Approval path**. Each step shows its **SLA Duration** and its **Approver**.
2. Fill in the **Request Form**.
3. Select **Submit**.

The request opens on its details page, where you can follow it; see [Request details](request-details.md). A request opened as a [sub-request](sub-requests.md) of another request takes you back to that request instead. The **Time zone** under **Request Details** is the clock the request's deadlines are counted on.

If the process limits how often a request can be raised, and the limit has been reached or you must wait longer before the next one, the request isn't submitted and a message tells you why. The count covers the requests the person raised and those raised on their behalf; the wait runs from the last request you submitted for this process. See [Create a process](../process-design/process-basic.md).

If the process changes while you have the form open:

| Change | What happens |
|---|---|
| The process is held or deleted | A warning may appear in the corner of the page. The request can't be submitted while the process is held, or once it's deleted. |
| The **Submit** step's form is changed | A warning tells you the form has changed. When you submit, the page reloads with the new form and your entries are cleared. |

> ⚠️ **A request that isn't submitted loses what you entered.** Whatever the reason (a limit, a held or changed process), the form is emptied and you're taken back to **New Request**, or the page reloads. If you're unsure, select **Save as Draft** before you submit; after the page reloads, open the draft to fill the form again.

## Choose the approver of a step

On some steps, the process lets you choose the approver yourself. Those steps show **Assign Approver** in the **Approval path**. See [Requester actions](../process-design/step-requester-actions.md).

Select **Assign Approver** on the step's card, make your choice, then submit the request. To undo your choice before you submit, select **Remove**; the step keeps its own approver.

You can also choose later, while the request waits at the step. What you can choose, and what each choice does, is explained in [Choose the approver for your request](pick-up-and-assign.md#choose-the-approver-for-your-request).

## Save and reuse a draft

1. Fill in at least one field.
2. Select **Save as Draft**.
3. Enter a **Draft Title** and select **Save**.

Your drafts are listed under **Saved Drafts**, newest first. Only you see them. Select a draft to fill the form with its values, then change what you need and submit. Saving again creates a new draft rather than updating the one you opened. A draft stays in the list after you submit; delete it with its **Delete** icon, or select **Delete All**.

If the form has changed since you saved a draft, values of fields that no longer exist are left out and a message tells you how many.

## Raise a request on behalf of someone

The **On Behalf Request Action** card appears when your system role allows it and the process has **Can Make Request OnBehalf** turned on. It isn't offered for sub-requests.

1. Open **Request on behalf**.
2. Find and select the person. The list shows the members of the process's user groups, grouped by user type.
3. Fill in the form and select **Submit**.

The request is raised in that person's name: they are shown as its requester and find it under **On My Behalf** in their [requests list](requests-list.md). You find it under **My Requests**.

> ℹ️ **The request's history shows who raised the request and on whose behalf.** See [Request history](request-history.md).

## Raise several requests at once

Processes with **Used as Bulk Request** turned on show **Bulk Requests** at the top of the form. Use it to raise many similar requests from one Excel file.

1. Select **Bulk Requests**.
2. Select **Download Template** and fill in one row per request.
3. Drop the file on the dialog, or select it to browse, then select **Upload**.

The requests are raised in your name in the background. You can follow the progress in your [notifications](notifications.md), and you receive an email with the file back, showing for each row whether it succeeded, with its request ID or the reason it failed. Request limits don't apply to bulk requests.

No template can be produced when the form has no fields, or has a field type the template doesn't support.

## Related topics

- [Choose a service](new-request-choose.md)
- [Request details](request-details.md)
- [Requests list](requests-list.md)
- [Create a process](../process-design/process-basic.md)
- [Form builder](../process-design/step-form-builder.md)
- [Hold, release, move or copy a process](../process-design/process-lifecycle.md)
- [Pick up and assign requests](pick-up-and-assign.md)
