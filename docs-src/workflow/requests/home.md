# Home page

> 📷 Screenshot needed: the **Home** page of a request admin, showing the welcome banner with photo, email and mobile, the **Dashboard** tab with the date buttons set to **All**, the four request count cards, the **Open Requests vs. Closed Requests** chart and the **Overview** chart

The home page is where you land after signing in. It shows how much work is waiting for you, how your requests are moving and your newest requests, so you can see at a glance where to start. Employees and vendors have a home page; customers use the [customer portal](customer-portal-new-request.md) instead.

To open it, select **Home** in the main menu.

## Profile banner

The top of the page welcomes you by name and shows your position, photo, email and mobile number. Select your photo to change it (JPG or PNG, 1 MB at most). To change your other details, see [Profile and settings](../administration/profile-and-settings.md).

## Dashboard

The **Dashboard** tab counts requests for you personally, not for the whole organization. The buttons at the top limit every count to requests created **This Day**, in the **Last Week** or in the **Last Month**; **All** counts every request.

> 📷 Screenshot needed: the lower half of the **Dashboard** tab, showing **Processes Number**, the six **Overview** counts, the **Requests** bar chart and the latest requests

| Part | What it shows |
|---|---|
| Request count cards | Four counts of work waiting for you as a [request admin](../concepts/roles.md) or approver: **Pick**, **Assigned To You**, **Make An Action** and **Escalation**. The **Requests** bar chart shows the same four counts. |
| **Open Requests vs. Closed Requests** | For up to seven of the processes you can submit, those with the most requests: all their requests against the closed ones. |
| **Overview** | Six counts, shown both as a ring chart and as numbered cards: **Pending**, **Closed**, **Open Task**, **On Hold**, **Updated** and **Make An Update**. |
| **Processes Number** | How many processes are in use, out of the number your license allows. See [License and version](../administration/system-information.md). |
| Latest requests | Your three newest requests, with priority, [status](../concepts/statuses.md) and due date. Select one to open it. |

Most counts match the list of the same name on the [Requests list](requests-list.md#side-lists), where you can open the requests themselves; **Escalation** matches **From Escalation**. Three counts have no list of their own:

| Count | Requests it includes |
|---|---|
| **Pending** | Escalated and still waiting at a step you approve for someone to pick up. |
| **Open Task** | Picked up by you and waiting for their tasks to be done. |
| **On Hold** | Held for correction back to a step you approve. See [Hold a request for correction](hold-for-correction.md). |

> ℹ️ **The request count cards and latest requests appear only for request admins.** If you aren't a request admin of any request still in progress, these parts show no data, even when requests are waiting for you as an approver. The other counts and the requests list still show that work.

> ℹ️ **The figures can be up to two minutes old.** The dashboard is refreshed every two minutes, so an action you just took may not be counted yet. The requests list is always current.

## Pending vendors

If you administer a vendor category, a **Pending Vendors** tab lists the vendors who registered in it and are waiting for approval. Each card shows the vendor's category, name, description and contact details. You're also sent a [notification](notifications.md) when a vendor registers. Vendor categories are set up on the [Vendors](../administration/vendors.md) page.

## Accept or reject a vendor registration

1. On the **Pending Vendors** tab, select **Registration Details** to read everything the vendor entered, including attached files.
2. Select **Accept** or **Reject**.
3. To reject, enter the reason, then select **Reject** again.

When you accept, the vendor's account is activated and they're emailed a temporary password, which they must change the first time they sign in.

> ⚠️ **Rejecting deletes the registration and can't be undone.** The vendor is emailed your reason and must register again to be reconsidered.

## Related topics

- [Requests list](requests-list.md)
- [Notifications](notifications.md)
- [Backup approvals](backup-approvals.md)
- [Roles](../concepts/roles.md)
- [Vendors](../administration/vendors.md)
- [Profile and settings](../administration/profile-and-settings.md)
