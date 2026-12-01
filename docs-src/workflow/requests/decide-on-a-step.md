# Approve or decline a step

> 📷 Screenshot needed: a request's **Details** tab with the current step expanded, its **Check-list** tab showing one ticked item and one required item, and the approve, not-approve and **Save as draft** buttons below the step's fields

Once you have [picked up a step](pick-up-and-assign.md), you decide on it: you review what the earlier steps submitted, fill in the step's own fields, and approve or not approve. Which buttons you get, and whether you must confirm with a one-time password, is set on the step. See [Approver actions](../process-design/step-approver-actions.md).

No system role permission is needed: only the approver who picked up the step can decide on it. See [Roles](../concepts/roles.md).

Open the request from **Requests**. On the **Details** tab, the current step is expanded; earlier steps are read-only. How the page is laid out is explained in [Request details](request-details.md).

## Review the earlier steps

Under each earlier step that has data, select **Mark As Reviewed** once you have checked it. The step is highlighted so you can see what is left; **Back To Review** removes the mark. The marks are only a reading aid: they aren't saved and nobody else sees them.

If something an earlier step submitted is wrong, send it back instead of deciding. See [Hold a request for correction](hold-for-correction.md).

## Tick the check list

If the step has a [check list](../process-design/step-check-list.md), its **Check-list** tab shows the items, and required ones are marked with *. Hover over an item's info icon to read its description. Tick each item you have verified.

> ⚠️ **Required items block every decision.** You can't approve, not approve or cancel the request until every required item is ticked. The ticks are saved together with your decision.

## Approve the step

1. On the step's **Fields** tab, fill in the step's fields.
2. Select the approve button. It is named on the step, *Approve* unless changed.
3. If the step asks for it, [confirm with a one-time password](#confirm-with-a-one-time-password).

The request moves to the next step; after the last step, it is completed. See [Request and step statuses](../concepts/statuses.md).

You can't approve while a required field is empty, or while a required [sub-request](sub-requests.md) raised from the step is still open.

If the requester is a customer, approving first offers **Add Customer Note (optional)**. The note appears on the customer's view of the request. See [Customer portal: track a request](customer-portal-inquiry.md).

To finish later, select **Save as draft**, enter a **Draft Title** and select **Save**. At least one field must be filled in. The draft keeps the fields and the check list, and appears under **Saved Drafts** beside the step, for you only. Select it to load it again.

## Not approve the step

You get a not-approve button when the step has **Can Decline** on. Otherwise you get a cancel button, which ends the request; see [Cancel a request at your step](cancel-and-reopen.md#cancel-a-request-at-your-step).

1. Select the not-approve button. It is named on the step, *Not Approve* unless changed.
2. Enter the **Reason for Not Approving**.
3. Select **Submit**, and confirm with a one-time password if the step asks for it.

> ℹ️ **Not approving doesn't end the request.** The outcome and your reason are recorded on the step, and the request moves on to the next step as it would after approving; after the last step, it is completed. What you typed in the step's fields isn't saved.

If the requester is a customer, your reason appears on the customer's view of the request.

## Confirm with a one-time password

When the step requires it, **Verify OTP** opens after you choose to approve, not approve or cancel, and a code is sent by SMS to the mobile number in your account.

1. Enter the code in **OTP**.
2. Select **Submit**.

The code has 6 digits and is valid for 10 minutes. **Resend** becomes available after 3 minutes. Once you have confirmed a code at a step, you aren't asked again at that step.

Without a mobile number in your account, no code can be sent and you can't act on the step. Add one first; see [Profile and settings](../administration/profile-and-settings.md).

## Add a note to the step

1. Under **Step Notes**, select **Add Note**.
2. Enter the **Step Note** and select the button below it.

The button carries the step's approve name, but it only saves the note: the step isn't approved. Notes show their date and author to everyone who opens the request, and can't be edited or deleted.

## Related topics

- [Pick up and assign requests](pick-up-and-assign.md)
- [Hold a request for correction](hold-for-correction.md)
- [Cancel or reopen a request](cancel-and-reopen.md)
- [Sub-requests](sub-requests.md)
- [Approver actions](../process-design/step-approver-actions.md)
- [Check list](../process-design/step-check-list.md)
- [Request details](request-details.md)
