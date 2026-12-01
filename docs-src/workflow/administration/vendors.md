# Vendors

> 📷 Screenshot needed: **Configuration** > **Vendors** > **Vendor Categories**, showing several category cards, one with vendor photos and a vendor count, and the **New** button

Vendors are suppliers who register in Yaquoti themselves and, once accepted, can sign in, raise requests and act as approvers. You sort them into vendor categories, such as *IT Suppliers* or *Contractors*. Each category has its own registration form and its own admins, who accept or reject the vendors who register in it.

Your system role needs the **Vendors** permissions: **Explore** to see the categories and the vendors list, **View** to open them, and **Create**, **Update** and **Delete** to manage categories and vendors. See [System roles](system-roles.md).

To open them, go to **Configuration** > **Vendors**, then select **Vendor Categories** or **Vendors List**.

## Create a vendor category

1. On **Vendor Categories**, select **New**.
2. Enter a **Name** and a **Description**, and optionally upload an image.
3. Choose the **Administration Group**: the request admin group whose members accept or reject this category's vendors.
4. Under **Registration Form**, build the form vendors fill in when they register. It works like a step's form; see [Form builder](../process-design/step-form-builder.md).
5. Select **Save**.

Vendors choose the category when they [create their account](sign-up.md), and fill in its registration form.

A request admin group that a vendor category uses can't be deactivated. See [Request admin groups](../process-design/request-admin-groups.md).

## Edit or delete a vendor category

Open the category card's menu and select **Edit**, change it, and select **Save**. To see a category without changing it, select **Details** instead.

To delete it, open the card's menu, select **Delete** and confirm.

> ⚠️ **Only a category without vendors can be deleted, and deleting can't be undone.** Pending and deactivated vendors count too.

## Accept or reject a vendor registration

A new vendor waits for one of their category's admins to accept them. The admins are sent a [notification](../requests/notifications.md), and the vendor appears on their [home page](../requests/home.md) under **Pending Vendors**, where they accept or reject it.

When a registration is accepted, the vendor's account is activated and they're emailed a temporary password, which they must change the first time they sign in.

> ⚠️ **Rejecting permanently deletes the registration.** The vendor is emailed the reason you give, and must register again to be reconsidered.

## Find a vendor

On **Vendors List**, select **Filter** to search by name, category or status. Turn on **Pending** to see registrations still waiting to be accepted. Use **Choose columns** to show contact details such as **Contact Person**, **Mobile** or **Country**.

Select a vendor to open their details, with the **Overview**, **Groups** and **Requests** tabs. **Groups** lists the groups that match the vendor; see [User groups](../process-design/user-groups.md) for the **Vendor Category** filter.

## Deactivate or activate a vendor

Use the switch on the vendor's row. A deactivated vendor can't sign in until you activate them again. Pending vendors have no switch; accept or reject them instead.

## Related topics

- [Home page](../requests/home.md)
- [Create an account](sign-up.md)
- [Request admin groups](../process-design/request-admin-groups.md)
- [User groups](../process-design/user-groups.md)
- [Form builder](../process-design/step-form-builder.md)
- [Users](users.md)
