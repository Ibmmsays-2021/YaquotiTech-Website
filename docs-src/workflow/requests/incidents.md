# Steps without an approver

> 📷 Screenshot needed: **Configuration** > **Request Management** > **Incident Requests**, with **Without Approvals** selected on the left showing its count, one process row with its **Requests Count**, and the **Assign Approval** panel open on the right

When an approval group or a single approver is deactivated, deleted or removed for any other reason, requests waiting at a step that used it are left with nobody who can act on them. Request admins give those steps a new approver, one request at a time from the request itself, or for a whole process at once.

Your system role needs the **Incidents Requests** permissions for the **Incident Requests** list: **Explore** to see it and **Assign** to assign. See [System roles](../administration/system-roles.md). To solve a step from the request itself, no system role permission is needed, only the request admin role on the process; see [Roles](../concepts/roles.md). The list shows only the processes you are a request admin of.

The list is under **Configuration** > **Request Management** > **Incident Requests**.

## Recognize a step without an approver

The current step's header shows **Incident - no approver**; hover over it to read why. A step is marked this way when it is waiting for an approver whose group or user was deactivated, deleted or removed for any other reason, and nobody has picked it up, been assigned it, or had it held for correction. Someone who was already working on the step keeps it.

While the step is marked, nobody can pick it up or act on it, and the **Actions** menu offers request admins only **Solve Incident**. The requester can still cancel the request; see [Cancel or reopen a request](cancel-and-reopen.md).

## Solve the step on one request

1. Open the request and select **Actions** > **Solve Incident**.
2. In **Assign Incident Approver**, choose an employee under **Approver**, or one of the process's groups under **Approval Group**. Choosing one clears the other.
3. Select **Save**.

With a group, the step waits for one of its members to [pick it up](pick-up-and-assign.md). With a person, the step goes straight to them. The change is recorded in the [request's history](request-history.md).

## Solve the steps of a whole process

1. Go to **Configuration** > **Request Management** > **Incident Requests**.
2. Under **Without Approvals**, find the process. Its **Requests Count** shows how many requests are waiting.
3. Open the row's menu and select **Assign**.
4. In **Assign Approval**, choose an **Approver** or an **Approval Group**.
5. Select **Assign**.

To see which requests a row covers, select **Details** in its menu instead: it lists their IDs and request codes.

The assignment runs in the background. Follow its progress in your [notifications](notifications.md); the list refreshes when it finishes.

> ⚠️ **One assignment covers every waiting step of the process.** The row shows one step name, but the new approver is given to all the process's requests that are waiting without an approver, at whichever step they are.

> ℹ️ **Solving requests doesn't fix the process.** Requesters can't use the process until each of its steps has an approver again. See [Step approver](../process-design/step-approver.md).

## Related topics

- [Step approver](../process-design/step-approver.md)
- [Approval groups](../process-design/approval-groups.md)
- [Pick up and assign requests](pick-up-and-assign.md)
- [Cancel or reopen a request](cancel-and-reopen.md)
- [Notifications](notifications.md)
- [Roles](../concepts/roles.md)
- [System roles](../administration/system-roles.md)
