# Report builder

> 📷 Screenshot needed: **Configuration** > **Reporting** > **Report Builder**, with **Module type** set to **Request**, one complete row under **Filter options**, **Add Chart** ticked with a column chart drawn, and the result table showing **Total records**

The report builder lets you make your own list of requests, processes or users: choose what to report on, filter it, pick the columns, add a chart, then export it or save it to run again later. If you know SQL, the Query Builder lets you write the query yourself.

To use reporting, your system role needs the **Reports** permissions. The Query Builder opens only for the **SuperAdmin** system role. See [System roles](system-roles.md).

To open it, go to **Configuration** > **Reporting** > **Report Builder**, or **Query Builder**.

## Build a report

1. Choose a **Module type**: **Request**, **Process** or **User**.
2. For a request or user report, choose a **User type**: **Base User**, **Employee**, **Vendor** or **Customer**.
3. Under **Filter options**, fill in each row: a **Selected Property**, a **Criteria** and a **Value**. The criteria you can choose depend on the property, for example *contains* for text or *greater than* for numbers and dates.
4. Optionally, select **Add Columns** and pick the properties to show.
5. Select **Run Query**.

The builder opens with two filter rows. Every row must be complete before the report runs or saves, so fill both or remove one with its minus sign. Use the plus sign to add rows, up to 14.

Until you add columns, the result shows the first four properties of the module. Changing the **Module type** or **User type** clears the filters, the result and the chart.

## Get the results you expect

- **Avoid mixing And & OR.** Select **And** between two rows to switch it to **OR**. The rows are read in order from top to bottom, so mixing the two can find more than you expect. For example, *status is Open* And *priority is High* OR *process is Leave* finds open high-priority requests, plus every Leave request, open or closed. Use only **And** or only **OR** in one report when you can.
- **Use a range to find a date.** A date filter also compares the time of day, so *equal* to a date finds almost nothing. To find one day, add two rows: *greater than or equal* to that day, And *less than* the next day.
- **User reports include deleted users.** They also include employees and vendors who haven't confirmed their email and phone yet, so totals can be higher than on the users list. To leave deleted users out, add a filter on **IsDeleted** set to false.

## Add a chart

1. Tick **Add Chart**.
2. Choose a **Chart Type**, such as a column, line or pie chart.
3. Under **Group by**, choose one of the report's columns. The chart puts records with the same value in that column together and shows one bar, line point or slice for each value. For example, grouping by status shows how many records have each status.
4. Select **Run Query**.

The chart counts every matching record in each group, not only the records on the current page.

> ℹ️ **A chart shows at most 10 groups.** If the column you group by has more than 10 different values, no chart is drawn. Group by a column with a few repeated values, such as a status, or narrow the filters.

Grouping by a column that holds several values per record, such as a request's steps, uses only the first value of each record.

## Export a report

1. Choose **PDF** or **Excel** next to **Export as**.
2. Select **Export as**.

The file holds every matching record, not just the page on screen. It's prepared in the background, so you can keep working. To follow its progress, select the notification bell at the top of the page. When the file is ready, download it from there. See [Notifications](../requests/notifications.md). A PDF of a report with a chart is the exception: it downloads straight away and includes the chart. You can run one export at a time.

## Save a report

1. Select **Save**.
2. Enter a **Name** that no other report in the folder uses.
3. Choose a folder under **Select Folder**, or select **New folder** to create one.
4. Under **Type**, choose **Public** to show the report to everyone who opens **Saved Reports**, or **Private** to keep it for yourself. Optionally, add a **Description**.
5. Select **Confirm**.

The report keeps its module, user type, filters, columns and chart. To run, export, schedule or delete it, see [Saved and scheduled reports](saved-and-scheduled-reports.md).

## Write a query

> ℹ️ **Use the report builder first.** The Query Builder is for reports the report builder can't make, such as ones that combine data in ways its filters and columns don't allow. It needs SQL knowledge, and only the **SuperAdmin** role can open it.

1. Open **Query Builder**.
2. Type a SQL query in the **Query** box.
3. Select **Run Query**.

> ⚠️ **Only queries that read data work.** A query that adds, changes or deletes anything, for example with `insert`, `update` or `delete`, is refused. Your data can't be changed from here.

> ⚠️ **Request variables are replaced with a request's values.** A query can use variables such as `{{Request.RequestID}}`. Before the query runs, each variable is replaced with a value from one request. When a [step activity](../process-design/step-activities.md) sends the report, the values come from the request at that step. If there are no requests yet, a query with variables can't run.

To add a chart, tick **Add Chart**, choose a **Chart Type**, and write a second query in the **TabularQuery** box. Its first column is the label and its second column is the number. The chart is drawn only if this query returns 10 rows or fewer.

Export works as in the report builder.

> ℹ️ **Large exports are cut short.** A PDF holds at most 20,000 rows and an Excel file at most 1,048,575 rows. Rows beyond that are left out, and the export's notification under the notification bell says so. A file over 200 MB isn't made at all, so select fewer columns or rows.

To keep the query and its chart, select **Save** and fill in the same form as above. **Public** and **Private** work the same way: a private query is shown only to you.

## Related topics

- [Saved and scheduled reports](saved-and-scheduled-reports.md)
- [Built-in reports](built-in-reports.md)
- [Notifications](../requests/notifications.md)
- [System roles](system-roles.md)
