# License and version

> 📷 Screenshot needed: **Configuration** > **System Information** > **License**, showing **Client Information**, **Product Information**, **License Term** and **Product Remain Usage**, with the **Upload License File** card below

Your organization's license decides how much of Yaquoti Workflow can be in use at once, and until when. **License** shows what your license allows and how much is left, and is where you upload a new license file; **About** shows which version you're running.

Your system role needs the **License** permissions: **View** to see the license, and **Import** to upload one. See [System roles](system-roles.md). Anyone who can open **Configuration** can see **About**. Go to **Configuration** > **System Information** > **License** or **About**.

## License details

**Client Information** shows who the license was issued to, and **License Term** when it started and when it expires. **Product Remain Usage** shows, for **Processes**, **Categories Number** and **Approval Groups**, how many are left out of the number allowed.

## What the license limits

| Limit | What counts towards it |
|---|---|
| Active categories | Categories with at least one released process that isn't used as a sub-request only. A category with no processes yet also counts. Checked when a category is created or activated; see [Service catalog](../process-design/service-catalog.md). |
| Processes | Released processes, not counting held ones or those used as a sub-request only. Checked when a process is created, released, copied or imported; see [Create a process](../process-design/process-basic.md). |
| Approval groups | Active approval groups. Checked when a group is created or activated; see [Approval groups](../process-design/approval-groups.md). |
| Expiry date | After this date, nothing that a limit applies to can be created, released or activated. |

When a limit has been reached, the action is refused and nothing changes. Hold or deactivate something you no longer need, or ask whoever manages your license for a larger one. When creating a category leaves two or fewer, you're told how many remain.

> ⚠️ **When the license expires, every process is put on hold.** Every approval group except the built-in one is deactivated too, so requesters can't raise any request. After you upload a new license, release the processes and activate the groups again; see [Hold, release, move or copy a process](../process-design/process-lifecycle.md).

## Version

**About** shows the **Current Build Number:** of your installation. Give it to your support contact when you report a problem.

## Upload a new license

1. Under **Upload License File**, select **Choose a file**, or drag the file onto the box.
2. Select **Upload**.

Upload the XML license file exactly as you received it, without renaming it. A file issued for another system, or already expired, is refused. The new license replaces the old one at once.

> ⚠️ **A smaller license applies straight away.** If more is in use than it allows, processes over the limit are put on hold, categories over the limit have their processes held, and the most recently created approval groups are deactivated.

## Related topics

- [Service catalog](../process-design/service-catalog.md)
- [Create a process](../process-design/process-basic.md)
- [Hold, release, move or copy a process](../process-design/process-lifecycle.md)
- [Approval groups](../process-design/approval-groups.md)
- [Home page](../requests/home.md)
