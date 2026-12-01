# Request and step statuses

> 📷 Screenshot needed: a request in progress, with the **Processing** chip on the **Request Information** card and, below it, steps showing **Approved By** and **Picked By**

A request has one status, which says where it stands as a whole. Each of its steps has a status of its own, which says what happened at that step or who it waits for.

The request's status is on its **Request Information** card and in the **Request Status** column of the [requests list](../requests/requests-list.md). A step's status is in the step's header on the **Details** tab. See [Request details](../requests/request-details.md).

## Request statuses

| Status | What it means |
|---|---|
| **Processing** | The request is on its way through its steps. |
| **Escalated** | The request passed its own deadline before it finished. It carries on as before, with the same approvers. See [Request deadlines and escalation](../requests/request-sla.md). |
| **Completed** | The request went through all its steps. |
| **Cancelled** | The request was ended before it was completed. The requests list adds who ended it: **Cancelled \| Requester** or **Cancelled \| Approver**. See [Cancel or reopen a request](../requests/cancel-and-reopen.md). |

> ℹ️ **Completed doesn't mean every step was approved.** A step that isn't approved doesn't end the request, so a completed request can have one. Look at the steps to see each decision.

> ℹ️ **An escalated step and an escalated request are different.** A step is escalated when it uses a set share of its time, and goes to another group. The request becomes **Escalated** only when its own deadline passes.

The **Request Timing** card shows something else: whether the request is **On track**, **Due soon** or **Overdue**.

## Step statuses

While a step is open, its status says who it waits for:

| Status | What it means |
|---|---|
| **Queued** | The step waits for a member of its approval group to pick it up. |
| **Picked By** *name* | That approver has the step, and only they can act on it. |
| **Assigned by** *name* **to** *name* | A request admin handed the step to an approver, who must accept or decline it. See [Pick up and assign requests](../requests/pick-up-and-assign.md). |
| **Holded By** *name* **to** *name* | The approver sent the request back for correction, and it waits for the second person. See [Hold a request for correction](../requests/hold-for-correction.md). |
| **Holded by** *name* **to** *name* **And updated** | The correction was made, and the approver can check it. |
| **Waiting For Required SubRequests** | The step can't go on until its required sub-requests are finished. See [Sub-requests](../requests/sub-requests.md). |
| **Stopped** | A request admin stopped the step's SLA, so nobody can act on it until it runs again. See [Request deadlines and escalation](../requests/request-sla.md). |
| **Not Queued** | The request hasn't reached the step yet. |

Once a step is finished, its status says how it ended and who ended it:

| Status | What it means |
|---|---|
| **Approved By** *name* | The step was approved. **Approved By System** means a rule or the system itself approved it. |
| **Not Approved By** *name* | The step was declined, and the request moved on to the next step. |
| **Cancelled By** *name* | The request was cancelled at this step. |

> ℹ️ **Your organization can rename the decisions.** Each step can have its own names for approve, not approve and cancel. For example, a step with a *Confirm* button may show **Confirmed By** instead of **Approved By**. See [Process steps](../process-design/steps-and-flow.md#rename-a-step-or-change-its-button-labels).

## Statuses of sub-requests

A sub-request is a request, so it has the same statuses, with one more at the start: **Waiting For Requester** means an approver asked the requester to raise it and they haven't yet. See [Sub-requests](../requests/sub-requests.md).

## Statuses of backup approvals

A backup approval is **Hold** before it starts, **Active** during its period, **Completed** after it, or **Canceled**. What happens in each is explained in [Backup approvals](../requests/backup-approvals.md).

## Related topics

- [Request details](../requests/request-details.md)
- [Requests list](../requests/requests-list.md)
- [Request deadlines and escalation](../requests/request-sla.md)
- [Request history](../requests/request-history.md)
- [Roles](roles.md)
