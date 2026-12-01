# Holidays and working hours

> 📷 Screenshot needed: **Configuration** > **Time** > **Working Hours**, with a region and a site chosen in **Select Region** and **Select Site**, and the **New Working Hours** panel open showing a shift from 8:00 AM to 4:00 PM with Sunday to Thursday ticked

Each site has working hours and holidays, and deadlines are counted on them: a step's SLA runs only while the site is open and skips its holidays. A process counts on the working hours of its own site, and a process with no site uses the *Default* site. See [Step SLA](../process-design/step-sla.md) and [Create a process](../process-design/process-basic.md).

To manage them, your system role needs the **Working Hours** and **Holidays** permissions. See [System roles](system-roles.md).

To open them, go to **Configuration** > **Time**, then select **Working Hours** or **Holidays & Vacations**. Choose a region in **Select Region** and a site in **Select Site** to see that site's entries.

## Set a site's working hours

1. Open **Working Hours** and select **New**.
2. Optionally, enter a **Shift name**.
3. Enter the **Start Time** and **End Time**.
4. Choose the **Region**, then one or more sites in **Site**.
5. Tick the working days.
6. Select **Submit**.

An **End Time** earlier than the **Start Time** runs overnight into the next day, for example 10:00 PM to 6:00 AM.

The times are read on the clock of the site's region, set in the region's **Time Zone**. See [Organization structure](organization-structure.md).

> ℹ️ **A site without working hours uses a standard week.** Until you set them, or after you deactivate them, the site is open Sunday to Thursday, 9:00 AM to 5:00 PM.

## Edit or deactivate working hours

To change the hours, days or sites, open the row's **Options** menu and select **Edit**, change the fields, and select **Submit**. To stop using them, use the switch on the row. The site's calendar follows the change from then on.

> ℹ️ **A site can have only one active set of working hours.** To turn working hours back on, first deactivate any other working hours that are active for any of their sites. Otherwise the switch is refused.

## Add a holiday

A holiday closes the site for whole days, so no SLA time is used on them.

1. Open **Holidays & Vacations** and select **New**.
2. Enter a **Name**.
3. Under **Vacation Type**, choose **Single Day** and enter the **Vacation Date**, or choose **Date Range** and enter the **Start Date** and **End Date**.
4. Choose the **Region**, then one or more sites in **Site**.
5. Optionally, add a **Description**.
6. Select **Submit**.

A holiday's dates must be today or later, and its name must be unique within the region.

## Edit or deactivate a holiday

To change a holiday, open the row's **Options** menu and select **Edit**, change the fields, and select **Submit**. To stop using it, use the switch on the row.

> ℹ️ **Past holidays are locked.** Once a holiday's last day has passed, you can't edit or deactivate it. If a holiday has already started, you can still edit it, for example to end it early. The new last day must be today or later.

## Related topics

- [Step SLA](../process-design/step-sla.md)
- [Request deadlines and escalation](../requests/request-sla.md)
- [Create a process](../process-design/process-basic.md)
- [Organization structure](organization-structure.md)
