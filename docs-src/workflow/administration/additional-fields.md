# Additional fields

> 📷 Screenshot needed: **Configuration** > **User Management** > **Additional Fields** > **New**, with **Multi Select** chosen as the field type, three options entered, and the **Live Demo** showing the dropdown

Additional fields record details about employees that the standard employee form doesn't have, such as an employee number, a contract type or a hiring date. Once you add a field, it becomes part of every way employees are added and edited:

| Where | How the field appears |
|---|---|
| **New** and **Edit** employee | In the **Additional Fields** section of the form. |
| **Bulk** | As a column in the grid, with the same rules. |
| **Excel Template** | As a column in templates downloaded after the field was added. |
| Active Directory | As a field to map to a directory attribute when importing. |

See [Employees](users/employees.md) and [Active Directory](../administration/active-directory.md).

Your system role needs the **Additional Fields** permissions: **Explore** to see the list, **View** for a field's details, and **Create**, **Update** and **Delete** to change fields. See [System roles](system-roles.md).

To open it, go to **Configuration** > **User Management** > **Additional Fields**.

## Create an additional field

1. Select **New**.
2. Choose the **Field Types**.
3. Enter a **Name**, and optionally a **Placeholder**. For a **Multi Select** field, enter its options.
4. Set the **Field Necessity** and **Field Order**.
5. Optionally, enter a **Default Value** and a **Validation Expression**.
6. Check the field in **Live Demo**, then select **Create**.

| Field | Details |
|---|---|
| **Field Types** | **Text**, **Number**, **Multi Select** (a list to choose one value from), **Date Picker**, **Boolean** (a tick box) or **Multiple Text** (a longer text box). |
| **Name** | Must be unique. It's the field's label on the employee form and its column heading in **Bulk** and the Excel template. |
| **Placeholder** | A hint shown inside the empty field. |
| Options | For **Multi Select** only. At least one. |
| **Field Necessity** | **Required** or **Optional**. Not offered for **Boolean**. |
| **Field Order** | 0 to 100. Fields are shown from the lowest number up. |
| **Default Value** | Filled in for new employees, and used for blank cells in an Excel import. |
| **Validation Expression** | A pattern, written as a regular expression, that the value must match. Add a **Validation Expression Message** to tell people what's expected when it doesn't. |

**Live Demo** shows the field exactly as it will appear on the employee form, so you can check the type, placeholder and options before saving.

> ℹ️ **A new required field isn't filled in for existing employees.** They keep an empty value until someone edits them, and that edit can't be saved until the field is filled in. Give the field a **Default Value** to fill it for new employees.

> ⚠️ **Excel templates you already downloaded don't include the new field.** Download a fresh template before your next import. See [Import employees with the Excel template](users/employees.md#import-employees-with-the-excel-template).

## Edit an additional field

Open the field's **Options** menu and select **Edit**, make your changes, and select **Edit**. To look at a field without changing it, select **Details** instead.

## Delete an additional field

1. Open the field's **Options** menu and select **Delete**.
2. Confirm.

> ⚠️ **Deleting a field also deletes every employee's value for it, and can't be undone.** If you might need the data again, make the field **Optional** instead.

## Related topics

- [Employees](users/employees.md)
- [Active Directory](../administration/active-directory.md)
- [System roles](system-roles.md)
