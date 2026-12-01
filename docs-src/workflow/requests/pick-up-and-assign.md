# Pick up and assign requests

> 📷 Screenshot needed: a request's **Details** tab, with the current step's header showing its waiting status and the **Pickup** button, and the **Actions** menu open showing **Assign**

When a step's approver is an [approval group](../process-design/approval-groups.md), any member can act on it, so one of them first picks it up to make it theirs. This stops two approvers working on the same step. A request admin can instead hand the step to a chosen member, and on some steps the requester chooses the approver.

No system role permission is needed: what you can do depends on your role on the request. See [Roles](../concepts/roles.md).

Open the request from **Requests**. The pick-up buttons sit in the current step's header on the **Details** tab; the other actions are in the **Actions** menu above the request's cards.

## Pick up a step

While a step waits for an approver, each member of its approval group sees **Pickup** in the step's header. Select it. The step is now yours, and only you can act on it; see [Approve or decline a step](decide-on-a-step.md).

If another member picks it up first, your pick-up is refused and the step shows them as its approver.

When the step's approver is a single user rather than a group, the step goes straight to that user and there is nothing to pick up. See [Step approver](../process-design/step-approver.md).

A step whose group or approver was deactivated, deleted or removed for any other reason shows **Incident - no approver** instead of **Pickup**. Nobody can pick it up until a request admin solves it. See [Steps without an approver](incidents.md).

## Release a step you picked up

Release a step when you can't handle it, so another member of the group can pick it up.

1. In the step's header, select **Unpick-Up**.
2. Select **Unpick** to confirm.

The step waits to be picked up again. Its approvers are worked out again from the approval group, so anyone who joined or left the group since the step started is taken into account.

**Unpick-Up** isn't offered when the step was given to you by name: because you are the step's single approver, or because the requester chose you.

## Assign a step to an approver

As a request admin, you can hand a waiting step to one member of its approval group, for example to spread the work evenly.

1. Select **Actions** > **Assign**.
2. In **Select User From Approval Group**, choose the approver.
3. Select **Save**.

The list shows the people who can currently approve the step. **Assign** is offered only while nobody has picked up the step, only when its approver is a group, and not on requests you raised yourself.

The step then waits for the chosen approver's answer. Nobody else can pick it up in the meantime.

## Accept or decline an assignment

When a request admin assigns a step to you, the request's **Details** tab shows that it was assigned to you, with two buttons:

- **Accept** makes the step yours, as if you had picked it up. You can release it later with **Unpick-Up**.
- **Decline** puts the step back in the queue, where any member of the group can pick it up.

## Choose the approver for your request

On some steps, the process lets the requester choose who approves; see [Requester actions](../process-design/step-requester-actions.md). You can also choose before you submit; see [Submit a request](new-request-submit.md#choose-the-approver-of-a-step).

1. While the step waits for an approver, select **Actions** > **Assign Approver**.
2. In **Choose Approver group**, choose one of the groups the process allows for this step.
3. Optionally, choose one of its members in **Choose Approver**.
4. Select **Save**.

If you choose a person, the step goes straight to them, and they can't release it. If you choose only a group, it replaces the step's approval group, and its members can pick up the step.

**Assign Approver** disappears once someone has picked up the step.

## Related topics

- [Approve or decline a step](decide-on-a-step.md)
- [Step approver](../process-design/step-approver.md)
- [Requester actions](../process-design/step-requester-actions.md)
- [Approval groups](../process-design/approval-groups.md)
- [Request admin groups](../process-design/request-admin-groups.md)
- [Steps without an approver](incidents.md)
- [Roles](../concepts/roles.md)
