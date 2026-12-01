# Organization roles

> 📷 Screenshot needed: **Configuration** > **Organization** > **Organization Roles**, on the **Site Roles** tab, showing two role cards with their user and site counts and one card's menu open showing **Associate**, **Edit** and **Delete**

An organization role is a responsibility that one person holds for a part of the organization, such as *HR Manager* for the whole organization or *Site Manager* for each site. Group rules can match the people who hold a role, so approvals follow the role rather than a named person; see [User groups](../process-design/user-groups.md).

There are four kinds, each on its own tab:

- **Organization Roles**: one person for the whole organization, such as *Chief Financial Officer*.
- **Regional Roles**: one person for each region, such as *Regional Director*.
- **Site Roles**: one person for each site, such as *Site Manager*.
- **Department Roles**: one person for each department at each site, such as *Department Coordinator*.

To manage roles, your system role needs the **Organization Roles** permissions. See [System roles](system-roles.md).

To open them, go to **Configuration** > **Organization** > **Organization Roles**.

## Create a role

1. Select **New**.
2. In **Select Role**, choose **Organization Role**, **Regional Role**, **Site Role** or **Department Role**.
3. Enter a unique **Role Name**, and optionally a **Role Description**.
4. Select **Submit**.

> ℹ️ **A role's kind can't be changed later.** Check that you chose the right kind before you submit.

Next, choose who holds the role.

## Choose who holds a role

1. On the role's tab, open the card's menu and select **Associate**.
2. For an organization role, choose one employee in **Associate User**. For the other kinds, each region, site or department at a site has its own row: choose a person in **Select User**, or leave the row empty.
3. Select **Submit**.

Each row lists only the people who work there: in that region, at that site, or in that department at that site. An organization role card shows who holds it, or **No associated user**; the other cards show how many people hold the role and in how many places.

You can also choose role holders while editing a region, site or department, under **Regional Roles**, **Site Roles** or **Department Roles**. See [Organization structure](organization-structure.md).

> ℹ️ **A role rule matches every holder of the role.** A group rule such as *Site Role Is Site Manager* matches the site manager of every site. To reach one person, combine it with another rule; in an approval group, *Site Same As Requester* narrows it to the requester's site. See [Approval groups](../process-design/approval-groups.md).

While a region or site is inactive, the people holding its roles don't count as holders.

## Edit a role

Open the card's menu and select **Edit**, change the name or description, and select **Submit**.

> ℹ️ **Renaming a role doesn't break anything.** Group rules that use the role update to the new name by themselves, and the people who hold it keep it. You don't need to change any groups.

## Delete a role

1. Open the card's menu and select **Delete**.
2. Confirm.

> ⚠️ **Deleting a role can't be undone.** Every holder loses the role, and group rules that name it stop counting. If the role is the only rule of some groups, the confirmation lists them; change those groups' rules before you delete the role. See [User groups](../process-design/user-groups.md).

## Related topics

- [Organization structure](organization-structure.md)
- [User groups](../process-design/user-groups.md)
- [Approval groups](../process-design/approval-groups.md)
- [Users](users.md)
- [System roles](system-roles.md)
