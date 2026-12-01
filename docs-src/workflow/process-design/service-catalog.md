# Service catalog

> 📷 Screenshot needed: **Configuration** > **Process Management** > **Service Catalog**, showing several category cards, one of them **Inactive**

The service catalog is the list of services that requesters choose from when they [raise a request](../requests/new-request-choose.md). You organize it in three levels:

| Level | Example |
|---|---|
| **Category** | Human Resources |
| **Sub category** | Leave |
| **Process** | Annual Leave Request |

To manage the catalog, your system role needs the **Categories** and **Sub Categories** permissions. See [System roles](../administration/system-roles.md).

To open it, go to **Configuration** > **Process Management** > **Service Catalog**.

## Create a category

1. Select **New**.
2. Enter a **Category Name**. The **Initials** fill in automatically.
3. Optionally, add a **Description** and an image.
4. Select **Submit**.

| Field | Details |
|---|---|
| **Category Name** | The name requesters see on the category's card, such as *Human Resources*. No two categories can share a name. |
| **Initials** | Up to three letters shown on the card in place of an image, such as *HR*. |
| **Description** | A short line under the name that tells requesters what the category covers. |
| Image | A picture for the card, shown instead of the initials. Use a PNG or JPG of 1 MB or less. |

## Create a sub category

1. Open the category.
2. Select **New**.
3. Enter a **Sub Category Name**, and optionally a description and an image.
4. Select **Submit**.

The fields mean the same as a category's. A sub category name only needs to be unique within its category, so two categories can each have a *General* sub category.

Next, [create the processes](process-basic.md) inside the sub category.

## Edit a category or sub category

Open the card's menu and select **Edit**. To see who created or last changed it, select **Details** instead.

## Deactivate or activate a category

Deactivate a category to take all its services out of use for a while, for example during a reorganization.

1. Open the category card's menu.
2. Select **Deactivate** or **Activate**.
3. Confirm.

> ⚠️ **Deactivating a category puts every process in it on hold.** Requesters can't raise requests for any of them until they're released. The card shows **Inactive** and can't be opened.

> ℹ️ **Activating a category doesn't release all its processes.** It releases at most two, from its first sub category. Release the others one by one. See [Hold or release a process](process-lifecycle.md).

If your license's limit on active categories has been reached, you can't activate another one. Contact your system administrator. See [License and version](../administration/system-information.md).

Sub categories can't be deactivated. To stop a sub category's services, hold its processes.

## Delete a category or sub category

1. Open the card's menu and select **Delete**.
2. Confirm.

> ⚠️ **Deleting can't be undone.** Deleting a category removes all its sub categories and processes; deleting a sub category removes its processes. If any of those processes has a request in progress, the delete is refused. Finish or cancel those requests first. To stop a category being used without losing it, deactivate it instead.

## Related topics

- [Create a process](process-basic.md)
- [Hold, release, move or copy a process](process-lifecycle.md)
- [Choose a service](../requests/new-request-choose.md)
