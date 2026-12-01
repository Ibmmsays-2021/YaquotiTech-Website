# Saved and scheduled reports

> 📷 Screenshot needed: **Configuration** > **Reporting** > **Saved Reports**, **Folders** tab, showing several folder cards with one card's menu open at **Edit** and **Delete**

Saved reports keep the reports you build, in folders, so that you and others can run and export them again without rebuilding them. A schedule emails one or more saved reports at set times, and a step activity can attach them to its emails; see [Step activities](../process-design/step-activities.md).

> ℹ️ **A saved report always shows the latest data.** Saving a report keeps only its settings, such as the columns and filters you chose, not the results. Each time you run, export or schedule it, it fetches the current data again.

To use reporting, your system role needs the **Reports** permissions. See [System roles](system-roles.md).

To open saved reports, go to **Configuration** > **Reporting** > **Saved Reports**. To create a schedule, go to **Configuration** > **Reporting** > **Scheduled Reports**.

## Create or edit a folder

1. On the **Folders** tab, select **New**.
2. Enter a unique **Folder Name**, and optionally a **Description**.
3. Select **Create Folder**.

To change a folder, open its card's menu and select **Edit**. You can also create a folder while saving a report; see [Report builder](report-builder.md).

## Run or export a saved report

1. Open a folder.
2. Open the report's menu.
3. Select **Run** to see the results and chart, or **Export as Excel** or **Export as PDF** to download them.

A folder lists its public reports and your own private ones. **Search reports** looks through every folder by report or folder name and opens the folder with that report. An export holds every row, and a PDF includes the report's chart. It's prepared in the background: select the notification bell at the top of the page to follow its progress and to download the file when it's ready.

Saved reports can't be edited. To change one, build it again in the [report builder](report-builder.md), save it, and delete the old one.

## Delete a report or folder

1. Open the report's or the folder's menu and select **Delete**.
2. Confirm.

> ⚠️ **Deleting a folder deletes every report in it, and can't be undone.** That includes other people's private reports. A schedule that sends a deleted report still sends its other reports; one left with none fails, and its owner is notified.

## Schedule a report

A schedule runs saved reports at the times you choose and emails the results. Only saved reports can be scheduled, so [save the report](report-builder.md) first.

1. Under **Select Schedule Type**, choose how often it runs: **Generate Once**, **Daily Report**, **Weekly Report** or **Monthly Report**. Then set the date and the time, which is in UTC.
2. Enter a **Name** for the schedule.
3. Under **Report**, choose one or more saved reports, and choose a **Format**: **PDF** or **Excel**.
4. Under **Email**, enter the **Receiver Email**, a **Subject** and, optionally, a **Message**.
5. Select **Save**.

Each time the schedule runs, the results are emailed to the **Receiver Email**, one file per report. To follow each run, select the notification bell at the top of the page. Its [notification](../requests/notifications.md) shows the progress and has the files to download. If one report can't be produced, the others are still sent and the notification says what went wrong.

> ℹ️ **Configure location to save report (Coming Soon).** For now, scheduled reports are sent by email only.

## Run, edit or delete a schedule

On **Saved Reports**, open the **Schedules** tab. It lists every schedule, not only yours. Open a schedule's menu and select:

- **Run** to send it now. Follow its progress from the notification bell at the top of the page.
- **Edit** to change it, then select **Edit** at the bottom of the form to save.
- **Delete** to remove it. It won't run again.

## Related topics

- [Report builder](report-builder.md)
- [Built-in reports](built-in-reports.md)
- [Step activities](../process-design/step-activities.md)
- [Notifications](../requests/notifications.md)
