# Employees

> 📷 Screenshot needed: **Configuration** > **User Management** > **Users**, **Employee** tab, showing the list with the **Fast User** and **Added By** columns, one row's **Options** menu open, and the **Excel Template**, **Bulk** and **New** buttons

Employees are the people in your organization who raise, approve and administer requests. Each employee record sets their place in the organization, and group rules and approvals rely on it.

Your system role needs the **Users** permissions: **Explore** to see the list, **View** for an employee's details, **Create** to add employees, **Upload** for the Excel template, **Update** to edit them, **Activate** and **Deactivate**, **Assign** to give a system role, and **Handover**. Setting a fast user's password is available only to users with the built-in **Administrator** role. See [System roles](../system-roles.md).

To open it, go to **Configuration** > **User Management** > **Users**, **Employee** tab. **Added By** shows whether each employee was added here or came from your directory.

## Ways to add employees

| Way | Use it for |
|---|---|
| [**New**](#create-an-employee) | One employee at a time, as a full user or a fast user. |
| [**Bulk**](#add-employees-with-bulk) | Up to 50 employees typed into a grid on screen. |
| [**Excel Template**](#import-employees-with-the-excel-template) | Up to 999 employees filled in a spreadsheet. |
| [Active Directory](#add-employees-from-active-directory) | Employees who already have an account in your organization's directory. |

Every way creates an employee with the built-in **Guest** role, which opens no configuration screens; see [Assign a system role](#assign-a-system-role). Every way also includes your [additional fields](../additional-fields.md).

> ℹ️ **Reports To is the employee's direct manager.** Group rules use it to find a requester's direct manager, for example to send a step to them for approval. Keep it up to date when people change teams.

## Create an employee

Choose the kind of account first:

| Account | When to use it |
|---|---|
| Full user (**Fast User Creation** off) | The employee has an email address. They're emailed a temporary password and set their own when they first sign in; see [Sign in](../../administration/sign-in.md). |
| Fast user (**Fast User Creation** on) | The employee has no email address. No email is sent: a temporary password is shown to you once, and the employee gets notifications only by SMS or in the application. |

1. Select **New**.
2. Optionally, turn on **Fast User Creation**.
3. Enter the **Basics**: name, **User Name**, **Region**, **Site**, **Department**, **Position**, **Position Level** and **Reports To**.
4. Fill in the **Additional Fields**, if your organization uses any.
5. Enter the **Contact Information**, then select **Submit**.

| Field | Details |
|---|---|
| **User Name** | Must be unique. Can't be changed later. |
| **EmailAddress** | Required for a full user, locked for a fast user. Must not belong to any other account, including a customer's. |
| **Mobile** | Required, with its country code. Must be unique. |

> ⚠️ **Copy a fast user's password before you close it.** It's shown only once, and a fast user can't change their own password. To give them a new one later, see [Set a new password for a fast user](#set-a-new-password-for-a-fast-user).

If email settings haven't been set up, you can create only fast users; see [Email and SMS settings](../../administration/email-and-sms.md). If the welcome email fails to send, the account is still created and you're told the email wasn't sent.

## Add employees with Bulk

1. Select **Bulk**.
2. Fill in the first row. The fields are the same as when you create an employee.
3. Add a row with **User**, or press Ctrl + U. To start from an existing row, select its copy icon: everything except **User Name**, **EmailAddress** and **Mobile** is copied.
4. Select **Add Users**.

The counters at the top track the grid:

| Counter | What it counts |
|---|---|
| **Errors** | Rows that still have a mistake. Their row number turns red. |
| **Valid** | Rows ready to be sent. Only these are sent when you select **Add Users**. |
| **Total** | All rows in the grid. |
| **Imported** | Employees created so far. |

Created employees leave the grid. A row whose email address, user name or mobile already belongs to another account stays, with that field marked; change it and select **Add Users** again.

> ⚠️ **Closing the window discards every row not yet added.** You're asked to confirm first.

## Import employees with the Excel template

1. Select **Excel Template**, then **Download Template**.
2. Fill in one row per employee, choosing values from the dropdowns. Pick **Region**, **Site** and **Department** in that order: each list offers only what belongs to the one before it.
3. Back in the **Excel Template** window, drag the file in or select **browse**, then select **Upload File**.
4. Open the report that downloads and check each row's **Status**.

> ⚠️ **The template is a snapshot.** Its dropdowns and columns are built from your organization and [additional fields](../additional-fields.md) as they are when you download it. A region, site, department, position, level, manager or additional field added afterwards isn't in it. Download a fresh template after any such change.

**Email**, **User Name** and **Mobile** must be unique, within the file as well as in Yaquoti. A blank additional-field cell takes the field's default value.

Each row of the report shows **Success** or **Failed**, with the reason in **Error Message**. To fix the failed rows, correct them in the report itself and upload the report again the same way. Rows marked **Success** are locked and skipped, so no one is created twice. Welcome emails are sent a few moments after the import.

## Add employees from Active Directory

If your organization uses an on-premises Active Directory or Azure Active Directory, employees can be imported or synced from it instead of being added by hand. They then sign in with their directory account. Setting this up is done under **Configuration** > **Active Directory Integration**; see [Active Directory](../../administration/active-directory.md).

## Manage an employee

Each row's **Options** menu holds the actions for that employee. Actions other than **Details** are unavailable for a deactivated employee.

| Action | What it does |
|---|---|
| **Details** | Opens the employee's record without changing it. |
| **Edit** | Changes the employee's details. See [Edit an employee](#edit-an-employee). |
| **Assign Role** | Gives the employee a system role. See [Assign a system role](#assign-a-system-role). |
| **Handover** | Moves the employee's work to someone else and deactivates them. See [Hand over an employee's work](#hand-over-an-employees-work). |
| **Change Password** | Sets a new password for a fast user. See [Set a new password for a fast user](#set-a-new-password-for-a-fast-user). |

## Edit an employee

Open the employee's **Options** menu, select **Edit**, make your changes and select **Submit**. The **User Name** can't be changed, and neither can a full user's email address.

> ℹ️ **Adding an email address turns a fast user into a full user.** Enter it in **EmailAddress** and save. From then on they're a full user and receive email like everyone else.

## Assign a system role

1. Open the employee's **Options** menu and select **Assign Role**.
2. Choose the **Role Name** and select **Submit**.

An employee has one system role, so the new one replaces the old. Only the system's main administrator account can change the role of someone who has the **Administrator** role.

## Hand over an employee's work

Use **Handover** when someone leaves or changes job and another employee takes over their work.

1. Open the employee's **Options** menu and select **Handover**.
2. Select the replacement user.
3. Optionally, tick **Include requests created by the user**.
4. Select **Submit**.

The replacement takes over:

- the employee's region, site, department, position, level, manager, organization roles, system role and group memberships;
- the steps that named the employee as approver, and the requests where they were request admin;
- requests raised on the employee's behalf and, if you ticked the option, the requests they created.

Steps the employee had picked up or been assigned are released, and each affected request records the handover in its [history](../../requests/request-history.md).

> ⚠️ **A handover can't be undone.** The employee is deactivated at once, and the replacement loses their own system role, organization roles and place in the organization, which are overwritten by the employee's.

## Deactivate or activate an employee

Use the switch on the employee's row. A deactivated employee can't sign in, and group rules that name them stop applying until you activate them again. You can't deactivate yourself or the main administrator account.

Before an employee is deactivated, the system checks whether they're still:

- the only member of a group;
- the named approver on a process step;
- associated with an organization role;
- a department head;
- in a vendor category.

> ⚠️ **An employee still in any of these places isn't deactivated.** A message lists each place, with a link to it, and the employee stays active. Replace them in each place, then use the switch again. To move all of their work in one go, use [Handover](#hand-over-an-employees-work) instead.

## Set a new password for a fast user

Open the fast user's **Options** menu and select **Change Password**. Enter a **New password** of at least 8 characters, confirm it, and select **Save password**. Then give the password to the employee.

## Related topics

- [Users](../users.md)
- [Additional fields](../additional-fields.md)
- [System roles](../system-roles.md)
- [Positions and position levels](../positions.md)
- [Backup approvals](../backup-approvals.md)
- [Active Directory](../../administration/active-directory.md)
- [Organization structure](../../administration/organization-structure.md)
- [User groups](../../process-design/user-groups.md)
