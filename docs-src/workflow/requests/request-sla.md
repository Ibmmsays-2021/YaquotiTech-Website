# Request deadlines and escalation

> 📷 Screenshot needed: a request's **OLA** tab listing three steps, one with **Escalation Activated** showing **Yes** and a value under **Stopped Time**, with the **Actions** menu open above it showing **Run SLA**

Every approval step has a set time to be resolved, its SLA, and every request has a deadline built from those times. Request admins follow each step's time on the **OLA** tab, a step that runs late can be escalated to another group, and the clock can be stopped while a step waits on something outside the approver's control.

The times and escalation are set on each step; see [Step SLA](../process-design/step-sla.md). The **OLA** tab, **Stop SLA** and **Run SLA** are for the process's request admins; see [Roles](../concepts/roles.md). Open the request from **Requests**.

## Deadlines

| Deadline | How it's set |
|---|---|
| Step | Starts when the request reaches the step and lasts the step's SLA time. |
| Request | Starts when the request is submitted and lasts the total SLA time of all its steps. |

Both are counted in the working hours of the process's site and skip its holidays, so one business day is one working day, not 24 hours. See [Holidays and working hours](../administration/working-time.md).

When the request's deadline passes while it is still in progress, the request is marked as escalated and the change is recorded in its [history](request-history.md). Its approvers stay the same. See [Request and step statuses](../concepts/statuses.md).

## The OLA tab

The tab lists every approval step of the request in order, including steps added while it was in progress.

| Column | What it shows |
|---|---|
| **Approval Group** | The step's approval group, or its single approver. |
| **OLA Time** | The step's time to resolve. |
| **Start Time** | When the request reached the step. For a step not reached yet, an estimate: the previous step's deadline. |
| **End Time** | When the step was finished. |
| **Stopped Time** | How long the step's SLA was stopped, in working time. |
| **Deadline** | When the step is due. For a step not reached yet, an estimate. |
| **Time Used** | The working time from start to end, without the stopped time. |
| **Escalation Activated** | **Yes** once the step was escalated (hover over it to see when), **No** if it finished without, **Not Yet** while it is still open. |
| **Deadline Achieved** | **Yes** if the step finished by its deadline, **No** if later, **Not Yet** while it is still open. |

## Escalation

A step with escalation set is escalated when it has used the set share of its time, 30 to 100 % (51 % unless changed), counted from when the request reached the step. Its escalation group's members then become the step's approvers, receive an escalation email, and also get the step's SLA notifications.

> ⚠️ **An escalated step leaves the approver who was working on it.** Whoever had picked it up or was assigned it loses it, and the request waits for a member of the escalation group to [pick it up](pick-up-and-assign.md).

A step is escalated at most once, and not after it is finished. While its SLA is stopped, the escalation waits too.

## Stop or run a step's SLA

Stop the SLA when a step waits on something outside the approver's control, for example a document from another organization, so that time doesn't count against the step. You can do it as a request admin at a step that allows it (see [Admin actions](../process-design/step-admin-actions.md)), while the request is in progress.

To stop it:

1. Select **Actions** > **Stop SLA**.
2. Enter the **Reason**.
3. Select **Confirm**.

> ⚠️ **Stopping the SLA also stops the step.** Nobody can act on the step, not even the approver who picked it up, until a request admin runs the SLA again.

To run it again, select **Actions** > **Run SLA** and confirm.

The step goes back to whoever had picked it up or was assigned it; otherwise it waits to be picked up. The stopped working time is added to the step's deadline and to the request's, and the escalation goes on from the share of time already used. You can stop and run the SLA as often as needed; both are recorded in the request's history. A step's [logic rules](../process-design/step-logic-and-automation.md) can react the first time its SLA is stopped or run again.

## Related topics

- [Step SLA](../process-design/step-sla.md)
- [Admin actions](../process-design/step-admin-actions.md)
- [Holidays and working hours](../administration/working-time.md)
- [Pick up and assign requests](pick-up-and-assign.md)
- [Request history](request-history.md)
- [Request and step statuses](../concepts/statuses.md)
