# Import users from Excel

> 📷 Screenshot needed: the downloaded template open in Excel, showing the **Region**, **Site** and **Department** dropdowns on a filled row, and an import report with one **Success** row in green and one **Failed** row in pink with its **Error Message**

When you have many employees to add, fill in an Excel template instead of creating them one by one. For a few users, **Bulk** lets you type them into a grid on screen. Both create full users, who are emailed their sign-in details; to create a user without an email address, see [Users](users.md).

Your system role needs the **Users** permissions: **Upload** for the Excel template, and **Create** for **Bulk**. See [System roles](system-roles.md).

To open them, go to **Configuration** > **User Management** > **Users** and select **Excel Template** or **Bulk** on the **Employee** tab.

Both need email settings to be set up first; see [Email and SMS settings](email-and-sms.md). Imported users start with the **Guest** system role, like users created on screen.

## Import users with the Excel template

1. Select **Excel Template**, then **Download Template**.
2. Fill in one row per user, choosing values from the dropdowns.
3. Back in the **Excel Template** window, drag the file in or select **browse**, then select **Upload File**.
4. Open the report that downloads and check each row's **Status**.

The template is built from your organization as it is when you download it: its lists of regions, sites, departments, positions, levels, managers and country codes, plus one column for each [additional field](additional-fields.md). Download a fresh template after you change any of these. Only the data cells can be edited, for up to 999 users.

Choose **Region**, **Site** and **Department** in that order: each dropdown offers only what belongs to the one before it. A blank additional field takes the field's default value.

> ℹ️ **Email, User Name and Mobile must be unique.** They can't repeat within the file or belong to another account. An email address that belongs to a customer or a deactivated user is refused too.

## Fix the rows that failed

Each row of the report shows **Success** in green or **Failed** in pink, with the reason in **Error Message**. **Total Success** and **Total Failed** count them.

1. Correct the failed rows in the report itself. Rows that succeeded are locked.
2. Upload the report again the same way.

Rows marked **Success** are skipped, so no one is created twice. The new users' welcome emails are sent a few moments after the import.

## Add users on screen with Bulk

1. Select **Bulk**.
2. Fill in the first row. The fields follow the same rules as when you [create a user](users.md).
3. Add a row with **User**, or press Ctrl + U. To start from an existing row, select its copy icon: everything except **User Name**, **EmailAddress** and **Mobile** is copied.
4. Select **Add Users**.

You can add up to 50 rows. The counters at the top show **Errors**, **Valid**, **Total** and **Imported**, and each row's number turns red while the row has an error. Only valid rows are sent.

After **Add Users**, the users that were created leave the grid. A row whose email address, user name or mobile already belongs to another account stays, with that field marked; change it and select **Add Users** again. A row created without its welcome email being sent stays locked, with a note.

> ⚠️ **Closing the window discards every row not yet added.** You're asked to confirm first.

## Related topics

- [Users](users.md)
- [Additional fields](additional-fields.md)
- [Organization structure](organization-structure.md)
- [Positions and position levels](positions.md)
- [Email and SMS settings](email-and-sms.md)
