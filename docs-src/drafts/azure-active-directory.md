# Azure Active Directory

> 📷 Screenshot needed: **Configuration** > **Active Directory Integration** > **Azure Active Directory**, showing **Connection Status** as **Connected**, the **Sync Settings** box and the **Tenant ID**, **Client ID**, **Scopes** and **Client Secret** fields

If your organization keeps its accounts in Microsoft's cloud directory, connect Yaquoti to it. Yaquoti then adds and updates your employees from the directory, and they can sign in with their Microsoft account.

This page covers Azure Active Directory, which Microsoft now calls Entra ID. For a domain controller on your own network, see [Active Directory](active-directory.md).

Your system role needs the **Active Directory** permissions: **View** to open the page, **Update** to save the connection, and **Sync** to synchronize. See [System roles](system-roles.md).

To open it, go to **Configuration** > **Active Directory Integration** > **Azure Active Directory**.

## Connect to Azure Active Directory

Your IT team first registers Yaquoti as an application in Microsoft's admin center, and gives you its details.

1. Enter the **Tenant ID** and the **Client ID**.
2. Enter the **Scopes**. Separate several with commas.
3. Enter the **Client Secret**.
4. Select **Submit**.

**Connection Status** shows **Connected** when Yaquoti can reach the directory. While it shows **Disconnected**, **Sync Settings** can't be used; check the details with your IT team.

> ℹ️ **Part of a saved Client Secret is hidden behind asterisks.** Leave it as it is to keep the secret, or replace all of it with a new one.

## Synchronize now

Under **Sync Settings**, select the button next to **Sync Now**. Yaquoti reads the directory, and **Azure AD Sync Results** lists every user with the outcome. **Export CSV** saves the list. You also get a [notification](../requests/notifications.md).

| Status | What happened |
|---|---|
| **Created** | The employee wasn't in Yaquoti, and was added. They're sent the registration email. |
| **Updated** | An employee with the same email or user name was already in Yaquoti, and was brought up to date. |
| **Failed** | Nothing was saved for this user. The message gives the reason. |

Yaquoti takes the name, email, mobile, department and manager from the directory. The directory's country becomes the employee's region, and the city becomes the site.

> ⚠️ **A user without an email address in the directory is skipped.** They aren't in the results at all.

> ⚠️ **A new employee needs a mobile number that nobody else has.** If it's missing in the directory, or another user already has it, the employee isn't added.

> ℹ️ **Missing regions, sites and departments are created for you.** Check the spelling of countries, cities and departments in the directory first, so you don't get two versions of the same place. See [Organization structure](organization-structure.md).

## Synchronize automatically

1. Under **Sync Settings**, turn on **Automatic Sync**.
2. In **Auto Sync every**, enter the **Hours**, **Days** or **Months**. At least one must be more than zero.
3. Select **Submit**.

## How employees sign in

Employees select the Microsoft logo on the sign-in page and use their Microsoft account. See [Sign in](sign-in.md). The first time, they may be asked for their work details; see [Complete your account](complete-your-data.md).

> ⚠️ **Passwords are managed by Microsoft.** An employee who signs in with a Microsoft account changes their password there, not in Yaquoti.

## Related topics

- [Active Directory](active-directory.md)
- [Employees](employees.md)
- [Sign in](sign-in.md)
- [Complete your account](complete-your-data.md)
- [Organization structure](organization-structure.md)
