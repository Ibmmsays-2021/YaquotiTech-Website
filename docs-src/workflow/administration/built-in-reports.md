# Built-in reports

> 📷 Screenshot needed: **Configuration** > **Reporting** > **Built-in Reports**, **Dashboard** tab showing the **By Duration** counts, the **Results Comparison** charts and **By Category**

Built-in reports are ready-made views of your organization's requests, by date, status, process and person, with nothing to set up. Use them for a quick count or list; to choose your own columns and filters, use the [report builder](report-builder.md).

To open them, your system role needs the **Reports** permissions; to export, it also needs the export permission. See [System roles](system-roles.md). Go to **Configuration** > **Reporting** > **Built-in Reports**.

> ℹ️ **Built-in reports cover every request in the organization.** They aren't limited to the requests you're involved in.

## Dashboard

The **Dashboard** tab opens first. **By Duration** counts total, in-progress, completed, escalated and cancelled requests, for all time or for the requests created today, in the last 7 days or in the last month. **Results Comparison** sets the in-progress, escalated and completed requests each against all the others. **By Category** counts requests per process, administrator, approver or requester; choose which under **Select**.

## Report tabs

Each tab lists requests with their **Process Name**, **Priority**, **Category**, **Requester**, creation date and **Status**. For what each status means, see [Request and step statuses](../concepts/statuses.md).

| Tab | What it lists |
|---|---|
| **Flash Report** | All requests, narrowed by **Process**, **Status**, **Administrated By**, **Approved By** and a **From** and **To** creation date. Select **Search** to apply. |
| **All Requests** | Every request. |
| **By Request Code** | Requests whose code contains the text you enter. |
| **By Duration** | **Daily**: created today. **Weekly**: created in the last 7 days. **Monthly**: created in the last month. |
| **By Status** | **Completed**, **In Progress** or **Escalated** requests. |
| **Cancelled** | **By Requester**: cancelled by the requester. **During Process**: cancelled while being processed. |
| **By Category** | **By Process**, **By Administrator**, **By Approver** or **By Requester**: the requests of the process or person you choose. |

## Request summary

Select **View** on a row to see the request's summary: its process, status, priority, requester, creation and due dates, the data submitted, and a timeline of its steps with each step's status and approver. **Print** opens a printable copy in a new tab. The summary is read-only; to act on a request, open it from the [requests list](../requests/requests-list.md).

## Export a report tab

Select **Export** at the top of a tab to download its requests as a CSV file. **Export** is unavailable while the tab shows no requests. The file follows the tab's process, status, administrator, approver and date filters; on **By Request Code** and **By Requester**, it isn't narrowed to the code or requester you chose.

## Related topics

- [Report builder](report-builder.md)
- [Saved and scheduled reports](saved-and-scheduled-reports.md)
- [Request and step statuses](../concepts/statuses.md)
- [Requests list](../requests/requests-list.md)
