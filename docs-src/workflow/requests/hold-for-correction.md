# Hold a request for correction

> 📷 Screenshot needed: a request's **Details** tab with the hold panel open beside the previous step's fields, two fields ticked with a comment each, and a grid expanded to show **Row 1** with one cell ticked

When something an earlier step submitted is wrong or missing, the approver can send the request back for correction instead of deciding on it. The approver picks the fields to fix and says what is wrong with each; the person who filled them in corrects only those fields, and the request comes back to the same approver.

The approver must have picked up the step, and the step must have **Can Hold Previous Step** on. See [Approver actions](../process-design/step-approver-actions.md) and [Roles](../concepts/roles.md).

Open the request from **Requests** and go to the **Details** tab.

## Hold a request for correction

The request goes back one step: to the requester when the current step is the first approval step, or otherwise to the approver who approved the step before yours.

> ⚠️ **Don't hold a request back to a customer.** Customers use only the customer portal, so they can't open the request to correct it, and it stays held. For services that customers use, leave **Can Hold Previous Step** off on the first approval step. See [Approver actions](../process-design/step-approver-actions.md).

1. Under the previous step's data, select **Hold For Correction**.
2. In the panel that opens, tick the fields to send back. Ticking a panel, tab or column ticks every field inside it.
3. Under each ticked field, write what needs correcting. The person who corrects the field sees it.
4. Select **Confirm Hold**.

**Hold For Correction** is hidden on a step you have marked as reviewed. Select **Back To Review** to show it again.

While the request is held, you can't approve, not approve or cancel it. The time it waits for the correction is added back to the deadlines; see [Request deadlines and escalation](request-sla.md).

The person who must correct the request gets an email with a link to it. The process can replace that email with its own message. See [Step activities](../process-design/step-activities.md).

> ⚠️ **A hold activity replaces the standard email.** If the step being corrected has a hold activity, only the members of its activity groups receive it. If the person who must correct the request isn't in one of those groups, they aren't told.

## Send back rows of a grid

A grid lists its saved rows under its own checkbox. Expand it to choose what can change:

- Tick the grid itself to let new rows be added. Saved rows stay as they are.
- Under **Or select the rows to correct**, expand a row and tick the cells to correct. Each row with a ticked cell needs one comment, shared by its cells.

Saved rows can't be removed during the correction; rows added during the correction can.

## Correct a held request

When a request is held back to you, open it from the link in the email or from **Requests**.

1. On the **Details** tab, find the step outlined and marked **Held**.
2. Change each field that shows a comment. Those fields are required; every other field is locked.
3. Select **Update Hold**.

The request returns to the approver who held it, with the corrected fields marked as resolved.

## Hold the request again

After the correction, the step is back with the approver who held it, already picked up by them. There is nothing to confirm: review the corrected fields, then decide on the step as usual (see [Approve or decline a step](decide-on-a-step.md)), or select **Hold For Correction** again if the correction isn't enough.

## Related topics

- [Approve or decline a step](decide-on-a-step.md)
- [Approver actions](../process-design/step-approver-actions.md)
- [Step activities](../process-design/step-activities.md)
- [Form builder](../process-design/step-form-builder.md)
- [Request deadlines and escalation](request-sla.md)
- [Request and step statuses](../concepts/statuses.md)
