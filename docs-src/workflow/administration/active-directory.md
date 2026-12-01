# Active Directory

> 📷 Screenshot needed: **Configuration** > **Active Directory Integration** > **Active Directory**, **Servers** tab, showing one domain controller card with **Test Connection** and **Import**, and the **Schedules** and **Tracking** tabs visible

Most organizations already keep an account for every employee in their Active Directory. Instead of creating those employees again in Yaquoti, connect Yaquoti to your organization's domain controller: it imports the employees, keeps them up to date on a schedule, deactivates the ones who leave, and lets them sign in with their directory user name and password.

This page covers an on-premises domain controller.

Your system role needs the **Active Directory** permissions: **View** to open the page, **Create**, **Update** and **Delete** to manage domain controllers, **Import** to import users, and **Sync** to manage schedules. See [System roles](system-roles.md).

To open it, go to **Configuration** > **Active Directory Integration** > **Active Directory**. The page has three tabs: **Servers**, **Schedules** and **Tracking**.

## Add a domain controller

1. On the **Servers** tab, select **New**.
2. Enter the **Server Name**, **Domain Controller Name**, **Domain User Name** and **Domain Password**.
3. To connect over SSL, tick **Use-SSL** and enter the **Server Port**.
4. Select **Test Connection** to check the details, then select **Create**.

Your IT team can give you all of these.

| Field | Details |
|---|---|
| **Server Name** | The address of your domain controller on the network: its host name, such as *dc01.company.local*, or its IP address. Yaquoti connects to this address to read the directory. |
| **Domain Controller Name** | Your organization's domain: the part after the *@* in employees' sign-in names, such as *company.local*. When someone signs in, Yaquoti uses it to find the domain controller that checks their password. |
| **Domain User Name**, **Domain Password** | A service account in your directory that Yaquoti signs in with to read users and organization units. It only needs read access; ask IT for an account made for this purpose rather than a person's account. |
| **Use-SSL** | Encrypts the connection between Yaquoti and the domain controller. Turn it on if your server accepts only secure connections. |
| **Server Port** | The port Yaquoti connects on. Without SSL it's the standard port 389, filled in for you. With SSL, enter your server's secure port, usually 636. |

The domain controller appears as a card. **Test Connection** on the card checks it again at any time. To change it, open the card's menu and select **Edit**.

## Import users

Importing reads the employees in the organization units you choose and creates or updates them in Yaquoti.

1. On the domain controller's card, select **Import**.
2. On **Fields Mapping**, check which directory attribute fills each Yaquoti field under **AD Variable**. Optionally, enter a **Default Value** to use when the attribute is empty. Select **Next**.
3. On **Organization Units**, tick the units to import. Ticking a unit also ticks the units inside it. Select **Review**.
4. Check the summary and select **Confirm Import**.

Only users placed directly in a ticked unit are imported. Required [additional fields](additional-fields.md) need an **AD Variable** or a **Default Value**.

The result lists every user with their status, the reason if they failed, and who they report to. You also get a [notification](../requests/notifications.md) with the outcome.

| Status | What happened |
|---|---|
| **Created** | The employee wasn't in Yaquoti. A new user was created. |
| **Updated** | An employee with the same email or user name was already in Yaquoti and was brought up to date from the directory. |
| **Failed** | Nothing was saved for this user. The **Message** column gives the reason, for example a missing mobile number, or a mobile number another user already has. |

The totals at the top count created and updated users together as successful.

> ⚠️ **An import overwrites your users' details.** An updated user's name, email, mobile, site and department are replaced from the directory, and their position and position level are reset to *Default*. Regions, sites and departments that don't exist yet are created. A user with no manager in the directory gets the system administrator as manager.

A new user is created only if their mobile number is filled in the directory and isn't used by anyone else in Yaquoti. Every created and updated user is sent the registration email, so importing the same unit again emails its users again.

## Users removed from the directory

After every import, manual or scheduled, Yaquoti checks the users it imported from that domain controller. Anyone no longer in the directory is deactivated in Yaquoti and can't sign in. See [Users](users.md).

If Yaquoti can't read the directory at all, for example because the domain name is wrong, nobody is deactivated.

## Schedule a regular import

Schedule an import to keep Yaquoti up to date without importing by hand.

1. Open the domain controller card's menu and select **Schedules**.
2. Map the fields as for an import, and select **Next**.
3. Enter a **Schedule Name**, choose the **Selected Frequency** and tick the organization units. Select **Review**.
4. Select **Save Schedule**.

You choose how often the import runs, not the time of day:

| Frequency | When it runs |
|---|---|
| **Daily** | Every day at midnight (UTC). |
| **Weekly** | Every week at midnight (UTC), on the weekday the schedule was created. |
| **Monthly** | On the 1st of every month at midnight (UTC). |
| **Yearly** | On 1 January at midnight (UTC). |

Each run imports the units with the field mapping saved in the schedule, then deactivates users removed from the directory. The person who created the schedule and everyone with the **Sync** permission are notified of the result.

The **Schedules** tab lists every schedule with its domain controller, frequency, creator and status. A schedule is **Running** until it's stopped.

> ⚠️ **Stopping a schedule can't be undone.** Select **Stop** on its row; it stops at once and can't be restarted. To import again on a schedule, create a new one.

## Track scheduled imports

The **Tracking** tab shows every scheduled run, one row per organization unit: the unit, the domain controller, the status, the number of users read and when it ran (**Fired at**). Filter by domain controller, unit or status.

| Status | What it means |
|---|---|
| **Succeeded** | The unit was read and its users processed. Individual users can still have failed; they're listed in the run's notification. |
| **Failed** | The unit couldn't be read, so none of its users were imported. |

## Delete a domain controller

Open the card's menu, select **Delete** and confirm.

> ⚠️ **Deleting a domain controller stops every schedule linked to it, and can't be undone.** Its schedules show as stopped and never run again. Users imported from it can't sign in while no domain controller matches their domain.

## How imported users sign in

Imported users sign in on the usual sign-in page with their directory user name and password; the domain controller checks the password, so they keep using their directory password. See [Sign in](sign-in.md).

> ⚠️ **Users imported from Active Directory can't reset or change their password here.** Their passwords are managed by the domain controller, so the Forgot Password and Change Password options don't work for them. To update a password, they need to contact their IT administrator or change it in Active Directory.

## Related topics

- [Users](users.md)
- [Sign in](sign-in.md)
- [Organization structure](organization-structure.md)
- [Additional fields](additional-fields.md)
- [System roles](system-roles.md)
