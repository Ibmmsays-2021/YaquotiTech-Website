# Roles

> 📷 Screenshot needed: a request's **Request Participants** card, showing **You Joined As** with *Requester | Admin*, the current approver and **Request Admins** > **View members**

Your role on a request is the part you play in it: you raised it, you approve a step of it, or you administer it. It decides which lists the request appears in, which tabs you see and which actions you get. You can have more than one role on the same request, and different roles on different requests.

To see your role, open the request and look at **You Joined As** on the **Request Participants** card. See [Request details](../requests/request-details.md).

> ℹ️ **A role on a request isn't a system role.** A [system role](../administration/system-roles.md) decides which **Configuration** screens you can use. It doesn't make you an approver or an admin of any request.

## Requester

The requester is the person the request is for. When someone raises a request on your behalf, you are its requester, and it appears in your **On My Behalf** list.

As the requester, you can:

- Follow the request and its history. See [Request details](../requests/request-details.md).
- Correct it when the first approver holds it back to you. See [Hold a request for correction](../requests/hold-for-correction.md).
- Cancel it at the steps that allow it, and reopen a request you cancelled yourself. See [Cancel or reopen a request](../requests/cancel-and-reopen.md).
- Choose who approves a step, where the process lets you. See [Pick up and assign requests](../requests/pick-up-and-assign.md).
- Raise a sub-request that an approver asks you for, and follow the request's sub-requests. See [Sub-requests](../requests/sub-requests.md).

Who may raise a request for a process is decided by its [user groups](../process-design/user-groups.md).

## Approver

An approver works on one step of the request. The step names either one person or an [approval group](../process-design/approval-groups.md). With a group, any member can pick up the step, and whoever picks it up becomes its approver.

As the approver of a step, you can:

- Pick it up, and release it if you can't handle it. See [Pick up and assign requests](../requests/pick-up-and-assign.md).
- Approve it, not approve it or cancel the request, depending on the step. See [Approve or decline a step](../requests/decide-on-a-step.md).
- Hold the request for correction, or raise sub-requests, where the step allows it. See [Approver actions](../process-design/step-approver-actions.md).

> ℹ️ **You Joined As shows Approver only once the step is yours.** While the step still waits to be picked up, its members can open the request and pick it up, but the card doesn't list them as approvers yet.

A step can change hands: it can be escalated to another group, or your approvals can go to a colleague while you're away. See [Request deadlines and escalation](../requests/request-sla.md) and [Backup approvals](../requests/backup-approvals.md).

## Request admin

Request admins look after the requests of a process. They are the members of the process's [request admin groups](../process-design/request-admin-groups.md), worked out when the request is submitted. On the request, the role is shown as **Admin**.

As a request admin, you can:

- See every request of the process under **Managed By You**. See [Requests list](../requests/requests-list.md).
- Assign a waiting step to a member of its approval group. See [Pick up and assign requests](../requests/pick-up-and-assign.md).
- Stop and run a step's SLA, where the step allows it, and follow the deadlines on the **OLA** tab. See [Request deadlines and escalation](../requests/request-sla.md).
- Give a new approver to a step that has none. See [Steps without an approver](../requests/incidents.md).
- See every message sent for the request on the **Conversations** tab. See [Conversations and activities](../requests/conversations-and-activities.md).
- Write the request's conclusion, and see its sub-requests report. See [Request details](../requests/request-details.md).

> ⚠️ **Being an admin doesn't let you decide.** A request admin who isn't the step's approver can't approve or decline it.

## Who can have each role

Employees can have any role. Vendors can raise requests, approve steps and be request admins. Customers and Google Form users can only be requesters. See [Users](../administration/users.md) and [Vendors](../administration/vendors.md).

## Related topics

- [Request details](../requests/request-details.md)
- [Approval groups](../process-design/approval-groups.md)
- [Request admin groups](../process-design/request-admin-groups.md)
- [System roles](../administration/system-roles.md)
- [Request and step statuses](statuses.md)
