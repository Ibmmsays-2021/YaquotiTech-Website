# Backup approvals

> 📷 Screenshot needed: **Configuration** > **User Management** > **Backup Approvals**, showing the list with one **Active** and one **Hold** row, and the **New Backup Approval** panel open with **Move pending approvals** ticked

A backup approval lets one employee cover another's approvals for a set period, for example while they're on leave. During that period, steps that would go to the approver go to the backup approver instead, for new requests and, if you choose, for requests already waiting. Only approvals move; nothing else about the approver changes. When the period ends, the work goes back to the approver.

Only the approver's direct manager can arrange their backup, so the list shows only backups for people who report to you; see [Employees](users/employees.md). Your system role needs the **Backup Approvals** permissions: **View** to see a backup's details, and **Delete** to cancel one. See [System roles](system-roles.md).

To open it, go to **Configuration** > **User Management** > **Backup Approvals**.

## Arrange a backup approval

1. Select **New**.
2. Choose the **Approver** who will be away, then the **Backup Approval**: the colleague who covers for them.
3. Enter the **Start Date** and **End Date**, and optionally a **Description**.
4. Optionally, tick **Move pending approvals** and choose the requests in **Select Requests**.
5. Select **Save**.

| Field | Details |
|---|---|
| **Approver** | Only people who report to you are offered. |
| **Backup Approval** | Any employee other than the approver. |
| **Start Date**, **End Date** | The backup starts at the beginning of the start day and ends at the end of the end day. A backup that starts today takes effect at once. |

> ℹ️ **Only steps that name the approver directly are covered.** Steps where the approver comes from a group, or from a rule such as the requester's direct manager, don't change, so those requests still reach the approver during the period. See [Step approver](../process-design/step-approver.md). If the approver isn't named on any step, you must move at least one pending request.

People can't be double-booked. For any overlapping period:

- the approver can't have a second backup, and the backup approver can't cover a second person;
- the approver can't be someone else's backup approver;
- the backup approver can't have a backup of their own.

## Move pending approvals

Without this option, the backup approver receives only requests that reach the approver's steps during the period. Requests already waiting for the approver stay with them.

Tick **Move pending approvals** to hand over those waiting requests too. **Select Requests** lists the approver's requests still in progress; choose the ones to move, or **Select All**. Each moved request arrives already picked up by the backup approver, who can act on it straight away alongside the new ones.

When the backup ends, moved requests that the backup approver hasn't acted on go back to the approver. Requests they've already acted on stay with them.

## Track a backup approval

The **Status** column shows where each backup stands. See [Request and step statuses](../concepts/statuses.md).

| Status | What happens |
|---|---|
| **Hold** | Before the start date. Nothing has moved yet. |
| **Active** | During the period. The backup approver receives the approver's work. |
| **Completed** | The end date has passed, and the work has gone back to the approver. |
| **Canceled** | The backup was cancelled, and any work it moved has gone back. |

To see what a backup covers, select **Details** on its row. **Steps At Setup** lists the steps handed over, with their process, and **Moved Requests** lists the requests you moved, with their current status.

## Cancel a backup approval

Cancel a backup when the approver comes back early or plans change. Only a **Hold** or **Active** backup can be cancelled.

1. Select **Cancel** on the row.
2. Select **Cancel backup** to confirm.

Cancelling an **Active** backup returns the steps and moved requests to the approver at once. Cancelling a **Hold** backup means it never starts.

> ⚠️ **Cancelling can't be undone.** To cover the approver again, arrange a new backup.

## Related topics

- [Employees](users/employees.md)
- [Step approver](../process-design/step-approver.md)
- [Pick up and assign requests](../requests/pick-up-and-assign.md)
- [Request and step statuses](../concepts/statuses.md)
- [Roles](../concepts/roles.md)
