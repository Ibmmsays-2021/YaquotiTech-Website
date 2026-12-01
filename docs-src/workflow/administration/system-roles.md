# System roles

> 📷 Screenshot needed: **Configuration** > **User Management** > **System Roles** > **New**, with a **Role Name** entered, the **Users** card expanded showing some permissions granted, and the granted count at the top

A system role is a set of permissions. It decides which **Configuration** screens a user sees in the menu and what they can do on each one. Every user has exactly one system role. It doesn't decide who approves or administers a request; that comes from groups and step settings, see [Roles](../concepts/roles.md).

Your system role needs the **Roles** permissions: **Explore** to see the list, **View** for a role's details, **Create** and **Update** to change roles, **Activate** and **Deactivate**, and **Preview** to see a role's users.

To open it, go to **Configuration** > **User Management** > **System Roles**.

Two roles are built in and can't be edited or deactivated:

| Role | What it gives |
|---|---|
| **Administrator** | Every permission. |
| **Guest** | No permissions. The user can raise and work on requests but sees no configuration screens. Every new employee starts with it. |

## Create a system role

1. Select **New**.
2. Enter a **Role Name**. It must be unique, including among inactive roles.
3. Grant permissions: select each one you need in an area's card, or tick the card's box to grant the whole area. **Select All** grants everything.
4. Select **Submit**.

Then give the role to employees; see [Assign a system role](users/employees.md#assign-a-system-role).

## Edit a system role

Open the role's **Options** menu and select **Edit**, change the name or permissions, and select **Submit**. An inactive role can't be edited until you activate it.

> ℹ️ **A change applies to everyone who has the role, straight away.** Screens a permission opened disappear from those users' menus as soon as you remove it.

To see the role's permissions without changing them, select **Details**; **Show granted only** hides the rest. To see who has the role, select **Preview Users**.

## Deactivate or activate a system role

Use the switch on the role's row.

> ⚠️ **Deactivating a role moves all its users to Guest.** They lose its permissions at once, and group rules that use the role stop applying. Activating the role again doesn't give it back to them: assign it to each user again.

## Choose the permissions a role needs

Most areas share the same permissions: **Explore** opens the screen's list, **View** opens an item's details, and **Create**, **Update**, **Activate**, **Deactivate** and **Delete** allow those changes. The table lists what each area opens and the permissions that go further.

| Area | What it opens | Other permissions |
|---|---|---|
| **Users** | The **Employee** tab of [Users](users.md) | **Upload**: the Excel template. **Assign**: give a system role. **Handover**. **Act On Behalf**: raise requests on someone's behalf where the process allows it. |
| **Customers** | The **Customer** tab of [Users](users.md) | |
| **Google Forms Users** | The **Google-Form** tab of [Users](users.md) | **Block** and **Unblock**: deactivate and activate those users. |
| **Roles** | This page | **Preview**: see a role's users. |
| **Position**, **Position Level** | [Positions and position levels](positions.md) | **Preview**: see who has one. |
| **Additional Fields** | [Additional fields](additional-fields.md) | |
| **Backup Approvals** | [Backup approvals](backup-approvals.md) | **Delete**: cancel a backup. |
| **Active Directory** | [Active Directory](../administration/active-directory.md) | **Import**, **Sync**. |
| **Group** | User, approval, activity and request admin groups; see [User groups](../process-design/user-groups.md) | **Assign**. |
| **Process** | Processes and everything inside their steps; see [Create a process](../process-design/process-basic.md) | **Assign**, **Hold**, **Move**, **Clone**, **Export**, **Import**, **Generate Google Form Link**. |
| **Step Logic** | A step's rules; see [Logic and automation](../process-design/step-logic-and-automation.md) | |
| **Categories**, **Sub Categories** | [Service catalog](../process-design/service-catalog.md) | |
| **Incidents Requests** | [Steps without an approver](../requests/incidents.md) | **Assign**: give a step an approver. |
| **Activities** | [Activity templates](../process-design/activity-templates.md) | |
| **Organizations**, **Regions**, **Sites**, **Departments** | [Organization structure](../administration/organization-structure.md) | **Sites**: **Assign**. |
| **Organization Roles** | [Organization roles](../administration/organization-roles.md) | **Assign**. |
| **Email**, **SMS** | [Email and SMS settings](../administration/email-and-sms.md) | |
| **Google Forms Settings** | Google Forms sign-in; see [Vaults, keys and Google Forms](../process-design/vaults-keys-and-google-forms.md) | **Authenticate**, **Save**. |
| **Developer Space** | [Integration factories](../process-design/integrations.md), vaults and keys | |
| **Activity Logs** | [Activity logs](../process-design/activity-logs.md) | **Resend**, **Update**: pause or resume Email and SMS sending. **Export**. |
| **Reports** | [Report builder](../administration/report-builder.md), [saved and scheduled reports](../administration/saved-and-scheduled-reports.md) and [built-in reports](../administration/built-in-reports.md) | **Export**, **Generate**, **Clone**, **Clean**. |
| **Knowledge Base** | [Manage the knowledge base](../administration/knowledge-base-management.md) | **Export**, **Generate**, **Clean**. |
| **Holidays**, **Working Hours** | [Holidays and working hours](../administration/working-time.md) | |
| **Announcements** | [Announcements](../requests/announcements.md) | |
| **Vendors** | [Vendors](../administration/vendors.md) | **Import**. |
| **Translations** | [Localization](../administration/localization.md) | **Publish**. |
| **License** | [License and version](../administration/system-information.md) | **Import**: load a new license. |

Changing anything inside a step, such as its form, approver, actions or SLA, needs **Process** > **Update**; step rules also need **Step Logic**.

## Related topics

- [Users](users.md)
- [Employees](users/employees.md)
- [Roles](../concepts/roles.md)
- [User groups](../process-design/user-groups.md)
