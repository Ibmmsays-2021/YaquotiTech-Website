# Cancel or reopen a request

> 📷 Screenshot needed: a request's **Actions** menu open, showing **Cancel** in red, with the request's status card visible above the tabs

Cancelling ends a request before it is completed. The requester can cancel at the steps where the process allows it, and an approver can cancel at their own step. A requester who cancelled by mistake can reopen the request, and it starts again from the first approval step.

No system role permission is needed: what you can do depends on your role on the request and on the step's settings. See [Roles](../concepts/roles.md), [Requester actions](../process-design/step-requester-actions.md) and [Approver actions](../process-design/step-approver-actions.md).

Open the request from **Requests**. A cancelled request shows the **Cancelled** status; see [Request and step statuses](../concepts/statuses.md).

## Cancel your request

As the requester, you can cancel while the request is at a step that allows it.

1. Select **Actions** > **Cancel**.
2. Select **Confirm**.

This also works when nobody is left to act on the current step, so you aren't stuck waiting; see [Steps without an approver](incidents.md). When a request was raised on someone else's behalf, that person is its requester.

A sub-request that an approver asked you to raise can't be cancelled by you.

> ⚠️ **Cancelling also cancels the sub-requests raised from the current step.** Their own sub-requests are cancelled with them. If the cancelled request is itself a sub-request, the step that raised it stops waiting for it. See [Sub-requests](sub-requests.md).

The process's cancel step then runs its activities, for example a cancellation email. See [Step activities](../process-design/step-activities.md).

## Cancel a request at your step

As the approver who picked up the step, you can cancel the request from the step itself, unless the step has a not-approve button instead; see [Not approve the step](decide-on-a-step.md#not-approve-the-step).

1. Below the step's fields, select the cancel button. It is named on the step, *Cancel* unless changed.
2. Enter the **Reason for Cancel**.
3. Select **Submit Cancel**.
4. If the step asks for it, confirm with a one-time password.

Every required item of the step's check list must be ticked first. The reason is recorded on the step, and what you typed in the step's fields isn't saved. As when the requester cancels, the sub-requests raised from the step are cancelled too, and the cancel step's activities run.

If the requester is a customer, a second box asks for a **Customer Cancellation Note**, which is required. The customer sees that note, not your reason. See [Customer portal: track a request](customer-portal-inquiry.md).

> ⚠️ **A request cancelled by an approver can't be reopened.** Only a request the requester cancelled can be reopened.

## Reopen a cancelled request

As the requester, you can reopen a request you cancelled yourself. Select **Actions** > **Reopen**. It happens at once, without a confirmation.

> ℹ️ **A reopened request starts again from the first approval step.** Every approval step waits to be acted on again, as if newly submitted, and the request gets the same working time again, counted from the moment you reopen it. What you submitted is kept.

## Related topics

- [Requester actions](../process-design/step-requester-actions.md)
- [Approver actions](../process-design/step-approver-actions.md)
- [Approve or decline a step](decide-on-a-step.md)
- [Sub-requests](sub-requests.md)
- [Steps without an approver](incidents.md)
- [Request and step statuses](../concepts/statuses.md)
