# Sub-requests

> 📷 Screenshot needed: the current step's **Sub Requests** tab on a request, listing one started sub-request and one row **Waiting For Requester** marked **Required**, with the **Create Sub-Request** dialog open

A sub-request is a request in another process, raised from a step of the current request, for example a purchase order raised from a project approval. The approver raises it, or asks the requester to raise it, and can make the step wait until it is finished.

To raise sub-requests, you must have picked up the step, and the step must have **Approver can make another request** on. See [Approver actions](../process-design/step-approver-actions.md) and [Roles](../concepts/roles.md).

Open the request from **Requests**. On the **Details** tab, the current step has its own **Sub Requests** tab; the request also has **Sub Requests** and **Sub Requests Report** tabs next to **Details**.

## Create a sub-request

1. On the current step, open the **Sub Requests** tab and select **Create**.
2. In **Choose From Sub Process**, choose the process. The list shows the processes allowed on the step that are ready for requests and not on hold.
3. Under **Requested By**, choose **Approver** to raise it yourself in the form that opens, or **Requester** to email the requester a link to raise it.
4. For **Requester**, turn **Required** off if the step shouldn't wait for it. A sub-request you raise yourself is always required.
5. Select **Create**.

> ⚠️ **Don't ask a customer for a sub-request.** Customers use only the customer portal, so they can't open the link. If the sub-request is required, the step waits until you cancel it. Choose **Approver** and raise it yourself instead.

You can't ask the requester for the same process twice from one step while the first sub-request is still waiting or in progress. You can't create sub-requests while the step's deadline is stopped; see [Request deadlines and escalation](request-sla.md).

> ⚠️ **A required sub-request holds the step.** Once it is raised, or as soon as it is asked of the requester, the step waits for it: nobody can approve, not approve or hold the step, and the step's deadline is paused. When every required sub-request is completed or cancelled, the step goes back to its approver and the deadline runs again.

An optional sub-request never holds the step.

## Raise a sub-request you were asked for

As the requester, open the link in the email and fill in the request as usual. See [Submit a request](new-request-submit.md).

The link works only for you, only once, and not after the approver cancels the sub-request. You can't cancel the sub-request yourself once you have raised it.

## Cancel a sub-request

On the current step's **Sub Requests** tab, select **Cancel** on the sub-request's row.

- A sub-request still **Waiting For Requester** is withdrawn, and its link stops working.
- A sub-request already raised is cancelled, together with the sub-requests raised from it.

Cancelling the parent request also cancels the sub-requests raised from its current step. See [Cancel or reopen a request](cancel-and-reopen.md).

## Follow a request's sub-requests

The request's **Sub Requests** tab lists the sub-requests of every step, with their current step and status, for the requester and the request admins. Select **View** to open one. Rows still waiting for the requester show whether they are **Required** or **Optional**.

The **Sub Requests Report** tab, for request admins, summarizes them:

- Choose **Whole Request** or one step at the top.
- A chart counts the sub-requests by status. Select a status to open the **Sub Requests** tab filtered on it.
- Three counts show all sub-requests, those raised from the current step, and those you created.

What each status means is explained in [Request and step statuses](../concepts/statuses.md).

## Related topics

- [Approver actions](../process-design/step-approver-actions.md)
- [Approve or decline a step](decide-on-a-step.md)
- [Submit a request](new-request-submit.md)
- [Cancel or reopen a request](cancel-and-reopen.md)
- [Request details](request-details.md)
- [Request and step statuses](../concepts/statuses.md)
