# Organization structure

> 📷 Screenshot needed: **Configuration** > **Organization** > **Sites**, with a region chosen in **Select Region**, several sites listed, and one row's **Options** menu open showing **Details**, **Edit** and **Assign Department**

The organization structure records where people work. Every employee belongs to a site and a department, and each site belongs to a region:

- **Region**: a country where your organization works, such as *Saudi Arabia*. Create one region for each country.
- **Site**: an office or branch in that country, such as *Riyadh office*.
- **Department**: a team that works at one or more sites, such as *Finance*.

A region's time zone and a site's working hours and holidays decide how deadlines are counted; see [Holidays and working hours](working-time.md). Group rules can match people by region, site or department; see [User groups](../process-design/user-groups.md).

To manage the structure, your system role needs the **Organizations**, **Regions**, **Sites** and **Departments** permissions. See [System roles](system-roles.md).

To open it, go to **Configuration** > **Organization**, then select **Organization Details**, **Regions**, **Sites** or **Departments**.

## Update the organization details

1. Open **Organization Details**.
2. Change the fields you need.
3. Select **Save**.

The **Main Logo** and the **Fav Icon**, the small icon on the browser tab, can each be up to 1 MB.

> ℹ️ **Choosing a logo saves the whole page.** Under **Main Logo** or **Fav Icon**, select **Edit** and choose the image: it's saved straight away, together with any other changes on the page. If another field isn't valid, the image isn't saved either.

## Create a region

Create one region for each country where your organization has sites.

1. Open **Regions** and select **New**.
2. Enter a unique **Region Name**, such as the country's name, and optionally a **Region Description**.
3. Choose the country's **Time Zone**.
4. Select **Submit**.

> ⚠️ **The time zone affects working hours and request SLA.** See [Holidays and working hours](working-time.md) and [Step SLA](../process-design/step-sla.md).

## Create a site

1. Open **Sites**, choose the region in **Select Region**, and select **New**.
2. Enter a **Site Name**, and optionally a **Site Description**.
3. Check the **Region Name**.
4. Select **Submit**.

> ℹ️ **A site's region can't be changed after it's created.** Check that you chose the right region before you submit.

## Create a department

1. Open **Departments** and select **New**.
2. Enter a **Department Name**, and optionally a **Department Description**.
3. Select **Submit**.

To use a new department, assign it to the sites where it works.

## Assign departments to a site

A department exists at a site only once you assign it there. Each site's department can have a department head, whom approval groups can point at as the requester's department head; see [Approval groups](../process-design/approval-groups.md).

1. Open **Sites** and choose the region.
2. Open the site's **Options** menu and select **Assign Department**.
3. Tick each department that works at the site.
4. Optionally, choose its **Department Head**. Only people in that department at that site are listed.
5. Select **Submit**.

Clearing a tick removes the department from the site, together with its department head.

## Edit a region, site or department

Open the row's **Options** menu and select **Edit**, change the fields, and select **Submit**. An inactive item can't be edited. The edit panel also lists the item's regional, site or department roles, where you choose who holds each one; see [Organization roles](organization-roles.md). To see an item without changing it, select **Details** instead.

## Deactivate or activate a region, site or department

Use the switch on the row. While an item is inactive, group rules that name it stop counting; they count again when you activate it.

> ⚠️ **You can't deactivate a region, site or department that's still in use.** First move its users to another site or department; see [Users](users.md). A region also needs all its sites deactivated first.

> ⚠️ **Deactivating a department removes it from every site.** Activating it again doesn't put it back: assign it to each site again, with its department head.

You can't activate a site while another active site in the same region has its name.

## Related topics

- [Holidays and working hours](working-time.md)
- [Organization roles](organization-roles.md)
- [Users](users.md)
- [User groups](../process-design/user-groups.md)
- [Approval groups](../process-design/approval-groups.md)
