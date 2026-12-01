# Deployment

Yaquoti Workflow runs on your own servers or in the cloud. Choose the option that fits your data rules, your IT team and your budget: the product is the same in each.

| | On-premises | Dedicated cloud | Multi-tenant cloud |
|---|---|---|---|
| **Best for** | Data that must stay inside your network | Starting fast, with nothing to install | A ready-to-use service |
| **Where it runs** | Your servers | Your own instance on Microsoft Azure | One platform shared by several organizations |
| **Who looks after it** | Your IT team | Our team | Our team |
| **Availability** | Available | Available | Coming soon |

> ℹ️ **Every option has every feature.** The customer portal, the mobile app, integrations, and Arabic and English are the same wherever it runs.

## On-premises

For organizations whose data must stay inside their own network.

![Yaquoti, SQL Server and Active Directory inside your data center, behind your firewall](figures/on-premises.svg)

- It runs on your servers, with your own SQL Server.
- Your database stays inside your network.
- Staff sign in with [Active Directory](../administration/active-directory.md).
- Your IT team controls backups, updates and access.

## Dedicated cloud

For organizations that want to start fast, with nothing to install.

![Your own Yaquoti and database on Microsoft Azure, reached from the office, from home and by phone](figures/dedicated-cloud.svg)

- You have your own instance, hosted on Microsoft Azure.
- People reach it securely from anywhere.
- Our team handles hosting and updates.
- People can sign in with Microsoft Entra ID, if you use it.

## Multi-tenant cloud

For organizations that want Yaquoti Workflow as a ready-to-use service.

![One Yaquoti platform serving three organizations, each with its own data and users](figures/multi-tenant.svg)

- You subscribe and start, with no servers to set up.
- Each organization's data, users and processes are kept apart.
- New features reach every organization at once.
- Sharing one platform lowers the cost.

> ℹ️ **Coming soon.** The multi-tenant cloud is planned. Its availability and details will be announced.

## Run and monitor it

```cards
Health checks | A health endpoint reports the state of the database, background jobs and outside services, for your monitoring tools.
Updates in one step | Database changes are applied automatically when a new version starts.
Audit trail | Every action on a request is recorded, by person or by rule.
Open REST API | Connect your own systems with integration keys, and call theirs from any process.
```

## Related topics

- [Architecture](architecture.md)
- [Mobile app](mobile-app.md)
- [Active Directory](../administration/active-directory.md)
- [License and version](../administration/system-information.md)
- [Vaults, keys and Google Forms](../process-design/vaults-keys-and-google-forms.md)
