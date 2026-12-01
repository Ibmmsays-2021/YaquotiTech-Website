# Architecture

Yaquoti Workflow is built on onion architecture: your processes, requests and rules sit at the center, and data storage, screens and outside services are arranged around them in layers. A new channel or a new system is added at the edge, so the way your work flows stays the same.

## The layers

![The four layers of Yaquoti Workflow, from the domain model at the center to presentation at the edge](figures/layers.svg)

| Layer | What it does | What it holds |
|---|---|---|
| **Domain model** | What the business is made of | Processes, steps and requests; users, groups and roles; statuses and business rules |
| **Application** | What the system does | The workflow engine; rules and automation; deadlines, escalation and permissions |
| **Infrastructure** | How it stores and connects | SQL Server data access; background jobs; email, SMS, push and directories |
| **Presentation** | How people and systems reach it | The REST API; the web app; the mobile app |

```cards
Changes stay contained | New screens and integrations are added at the edge, without touching the core.
Easier to test and trust | Business logic can be tested on its own, apart from the screens.
One engine, every channel | Web, mobile, the customer portal and other systems share the same rules.
```

## How it fits together

Every channel uses the same API. The engine applies the rules, background jobs keep the clock running, and outside services carry messages and sign-ins.

![The web app, mobile app, customer portal and other systems connect to the API; the workflow engine and background jobs use SQL Server and outside services](figures/system.svg)

| Part | What it does |
|---|---|
| **API** | Serves every channel, checks who is signed in, and updates open screens as things change. |
| **Workflow engine** | Runs processes, routing, rules and automation, deadlines, escalation, permissions and history. |
| **Background jobs** | Check deadlines, escalate, send scheduled reports and sync directories. |
| **SQL Server** | Keeps all data and history. |
| **Outside services** | Email, SMS, push, Active Directory, Microsoft Entra ID and your own systems. |

## Technology

Widely used platforms from Microsoft, Google and the open-source community, which your IT team already knows. The versions are those in use today.

| Server | |
|---|---|
| **Platform** | .NET 10, long-term support |
| **Web API** | ASP.NET Core 10 |
| **Data access** | Entity Framework Core 10 |
| **Background jobs** | Hangfire |
| **Live updates** | SignalR |
| **Logging** | Serilog |

| Web app | |
|---|---|
| **Framework** | Angular 21 |
| **Language** | TypeScript 5.9 |
| **Interface** | Angular Material, Tailwind CSS |
| **Form builder** | Form.io |
| **Languages** | Arabic and English |

| Data and mobile | |
|---|---|
| **Database** | Microsoft SQL Server |
| **Mobile app** | Flutter: Android, with iOS coming soon |
| **Push** | Firebase Cloud Messaging |
| **Sign-in** | Tokens, Active Directory, Microsoft Entra ID |
| **Email and SMS** | Your mail server, Twilio |

## Related topics

- [Deployment](deployment.md)
- [Mobile app](mobile-app.md)
- [Integrations](../process-design/integrations.md)
- [Email and SMS](../administration/email-and-sms.md)
