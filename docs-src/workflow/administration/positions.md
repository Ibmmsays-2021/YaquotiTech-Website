# Positions and position levels

> 📷 Screenshot needed: **Configuration** > **User Management** > **Positions**, showing several positions with their switches, and the **Users with Position** panel open for one of them

Every employee has a position and a position level. Group rules can match either one, for example to have every *Manager* in the requester's department approve a step; see [User groups](../process-design/user-groups.md).

Your system role needs the **Position** and **Position Level** permissions. See [System roles](system-roles.md).

To open them, go to **Configuration** > **User Management**, then select **Positions** or **Position Levels**. The two screens work the same way.

## Positions

A position is an employee's job title, such as *HR Officer* or *Accountant*.

## Position levels

A position level is an employee's grade, independent of their job title, such as *Specialist*, *Supervisor* or *Manager*.

## Create a position or position level

1. Select **New**.
2. Enter the **Position Name** or **Position Level Name**. It must be unique, ignoring capitals.
3. Select **Submit**.

## Rename a position or position level

Open the row's **Options** menu and select **Edit**, change the name, and select **Submit**. Employees and group rules that use it keep it under the new name. An inactive one can't be edited.

## See who has a position or position level

Open the row's **Options** menu and select **Preview Users**. The panel lists the employees who have it, and you can open each one's record from there.

## Deactivate or activate a position or position level

1. Use the switch on the row.
2. Confirm.

While one is inactive, it can't be chosen for employees, and group rules that name it stop counting until you activate it again.

> ⚠️ **Deactivating moves everyone who has it to Default.** A message asks you to confirm first. Each assigned employee's position or position level becomes *Default* straight away, and activating it again doesn't give it back. Check **Preview Users** first, and set the right value on those employees afterwards.

## Related topics

- [Employees](users/employees.md)
- [User groups](../process-design/user-groups.md)
- [Approval groups](../process-design/approval-groups.md)
- [Organization structure](../administration/organization-structure.md)
