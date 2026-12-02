// The Centralized Request Hub page. From the company's own sheet ("One Door for Every Service"), widened
// to every service desk, HR and ERP system.
import type { RequestHub } from '../../types';
import { requestHubMeta } from './meta';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

export const requestHub: RequestHub = {
  ...requestHubMeta,
  seoTitle: both('Centralized Request Hub: one portal for every request'),
  seoDescription: both(
    'One portal that gathers requests from ServiceDesk Plus, ServiceNow, Jisr, SAP and Oracle, live and in your company’s identity, in Arabic and English.',
  ),
  heading: both('Stop sending your employees to five systems.'),
  invite: both('Give them one door, in your company’s look.'),
  lead: both(
    'A finished, plug-and-play request hub that sits at the centre of your service desk, your ERP and your HR system, and turns them into one portal, fully in your company’s identity.',
  ),
  action: both('Get in touch'),
  chips: list(
    'Plug and play',
    'No development needed',
    'Live from your settings',
    'Your brand',
    'Arabic & English',
    'Single sign-on saves time',
  ),
  kit: {
    label: both('Your systems, joined in one portal: try it in your identity'),
    systemsHead: both('Your systems'),
    portalHead: both('One portal'),
    live: both('Live'),
    hub: both('Request hub'),
    plug: both('plug & play'),
    identity: both('In your identity'),
    language: both('Language'),
    foot: both('Every employee · one login'),
    systems: [
      { title: both('ITSM'), desc: both('ServiceDesk Plus, ServiceNow, Jira') },
      { title: both('HR'), desc: both('Jisr, SuccessFactors, Oracle HCM') },
      { title: both('ERP'), desc: both('SAP, Oracle, Dynamics 365') },
      { title: both('Third-party systems'), desc: both('Any other system, by API') },
    ],
  },
  problem: {
    title: both('Every company tells us the same two things.'),
    desc: both('We see these two gaps at company after company across the Saudi market.'),
    quotes: [
      {
        title: both('“Our service portal doesn’t look like us.”'),
        desc: both(
          'You spent years building your brand. Then your employees open a portal that looks the same as every other company’s, with a design you can barely change.',
        ),
      },
      {
        title: both('“Our employees don’t know where to go.”'),
        desc: both(
          'A laptop is in ServiceDesk Plus or ServiceNow. A salary certificate is in Jisr. A purchase approval is in SAP or Oracle. That’s three systems, three logins and three experiences. So employees email, call or walk over, and requests get lost on the way.',
        ),
      },
    ],
    today: {
      title: both('Today: many doors'),
      employee: both('Employee'),
      systems: [
        { title: both('ITSM'), desc: both('Login 1 · vendor look') },
        { title: both('HR system'), desc: both('Login 2 · another look') },
        { title: both('ERP'), desc: both('Login 3 · another look') },
      ],
      channels: list('Email', 'Phone'),
      lost: both('requests get lost'),
    },
    punch: [both('You don’t have a systems problem.'), both('You have a front-door problem.')],
  },
  solution: {
    title: both('One hub at the centre of everything you already own.'),
    desc: both(
      'Finished and working today. We plug it in. It reads everything you’ve already built and makes it dynamic, in your company’s identity.',
    ),
    door: {
      title: both('With the hub: one door'),
      employee: both('Employee'),
      login: both('one login'),
      hub: both('Request hub'),
      hubNote: both('your logo · your colours · Arabic & English'),
      lines: list(
        'One catalogue for every service',
        'Your forms & rules, as they are',
        'Track · reply · approve · attach',
        'Single sign-on, own permissions',
      ),
      live: both('Live'),
      systems: [
        { title: both('ITSM'), desc: both('IT services') },
        { title: both('HR system'), desc: both('HR services') },
        { title: both('ERP'), desc: both('Finance & procurement') },
      ],
    },
    items: [
      {
        icon: 'plug',
        title: both('Plug and play'),
        desc: both(
          'A finished product, not a project, with no development needed. Connected to your service desk, your ERP and your HR system, it reads your services, categories, forms, rules and approvals. Nothing is configured twice.',
        ),
      },
      {
        icon: 'activity',
        title: both('Dynamic and real-time'),
        desc: both(
          'Add a service, change a form or update a rule in your system, and it appears in the portal at once. Your existing settings drive everything.',
        ),
      },
      {
        icon: 'palette',
        title: both('Your identity, fully'),
        desc: both(
          'Your logo, colours, layout and tone, in Arabic and English with full right-to-left support. It looks like yours, not a vendor’s.',
        ),
      },
      {
        icon: 'grid',
        title: both('One hub for every service'),
        desc: both(
          'IT, HR, finance, procurement, facilities and several service desks in one catalogue. Employees choose what they need, never which system.',
        ),
      },
      {
        icon: 'users',
        title: both('Everything an employee needs'),
        desc: both(
          'Raise requests, track them live, reply, attach files, see approvals and find answers. Built for hundreds of employees at once.',
        ),
      },
      {
        icon: 'login',
        title: both('Single sign-on saves time'),
        desc: both(
          'Employees are already signed in with their company account (Microsoft Entra ID or Zoho). No new password and fewer password resets for your service desk.',
        ),
      },
    ],
  },
  sources: {
    title: both('Every request, from every system'),
    desc: both('The hub gathers them all in real time, wherever each one lives.'),
    items: [
      {
        icon: 'inbox',
        title: both('ITSM'),
        names: list(
          'ServiceDesk Plus',
          'ServiceNow',
          'Jira Service Management',
          'Freshservice',
          'Any other ITSM',
        ),
        desc: both('IT services'),
      },
      {
        icon: 'users',
        title: both('HR'),
        names: list('Jisr', 'SAP SuccessFactors', 'Oracle HCM', 'Workday', 'Any other HR system'),
        desc: both('HR services'),
      },
      {
        icon: 'briefcase',
        title: both('ERP'),
        names: list('SAP', 'Oracle', 'Microsoft Dynamics 365', 'Odoo', 'Any other ERP'),
        desc: both('Finance & procurement'),
      },
    ],
  },
  works: {
    title: both('Your settings in, your portal out, live.'),
    desc: both(
      'You keep managing your systems exactly as you do today. The hub follows every change.',
    ),
    steps: [
      {
        title: both('You set it up once, where you already do'),
        desc: both('Services, forms, rules, approvals in your systems'),
      },
      {
        title: both('The hub reads it live'),
        desc: both('No copy, no sync jobs, no second setup'),
      },
      {
        title: both('Employees see one portal in your identity'),
        desc: both('One login, one catalogue, Arabic & English'),
      },
      {
        title: both('The request reaches the right team'),
        desc: both('Tracked end to end, back to the employee'),
      },
    ],
    loop: both('Change anything in your systems: the portal follows at once'),
  },
  compare: {
    title: both('Before and after'),
    head: list('Before', 'With the request hub'),
    rows: [
      list('3 to 5 systems, 3 to 5 logins', 'One portal, one login'),
      list(
        'Passwords to remember, resets to handle',
        'Single sign-on: already signed in, no time lost',
      ),
      list('A generic vendor look', 'Your brand, fully'),
      list('“Where do I raise this?”', 'One catalogue for every service'),
      list('Every change configured twice', 'Your existing settings drive it, live'),
      list('Requests by email and phone', 'Every request tracked end to end'),
      list('HR, ERP and IT in separate worlds', 'Service desk, ERP and HR working as one'),
    ],
  },
  sentence: {
    title: both('Your systems stay. Your employees get one door.'),
    hooks: list(
      'One door. Every service. Your brand.',
      'Plug it in. Your systems become one portal.',
      'Your systems are fine. Your front door isn’t.',
      'Service desk, ERP and HR: one portal, your identity.',
      'Stop configuring twice. Your settings already run it.',
      'Your employees ask once. The right team answers.',
      'No new passwords. No extra logins. Just ask.',
      'Single sign-on: from need to request in seconds.',
    ),
    pitchHead: both('The 30-second pitch'),
    pitch: list(
      'Every company we meet has two problems. Their service portal doesn’t look like them, and their employees don’t know which system to use: ServiceDesk Plus or ServiceNow for IT, Jisr for HR, the ERP for finance.',
      'We built one request hub that sits at the centre of all of them. It reads everything you’ve already set up, so there’s nothing to configure twice, and it updates live when you change something. With single sign-on, employees are already signed in with their company account, so no time is lost on logins or password resets. They get one catalogue and one place to track every request, in your company’s own look, in Arabic and English.',
      'It’s finished and working today. We plug it in, and your company has one front door.',
    ),
    ask: both('Can I show you what yours would look like?'),
    pills: list('Finished', 'Proven', 'Plug and play', 'Your identity', 'Live'),
  },
  cta: {
    title: both('See your company’s portal in one session.'),
    desc: both(
      'Book a demo, and we’ll show you your services, your forms and your approvals, in your own identity.',
    ),
  },
  note: both(
    'ManageEngine and ServiceDesk Plus are trademarks of Zoho Corporation. ServiceNow, Jira Service Management, Freshservice, Jisr, SAP, SuccessFactors, Oracle, Workday, Odoo, Microsoft Dynamics 365 and Microsoft Entra are trademarks of their owners. Yaquoti Tech is independent and is not affiliated with or endorsed by them.',
  ),
};
