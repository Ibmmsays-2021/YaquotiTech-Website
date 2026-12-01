// The words of the Workflow home page. Every statement comes from the help articles in docs-src/workflow.
import type { ProductHome } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });

const faq: readonly (readonly [string, string])[] = [
  [
    'What is Yaquoti Workflow?',
    'Yaquoti Workflow is a no-code workflow builder for organizations. You turn any service, such as leave, purchases, payments or support, into a form with steps, rules and deadlines. It then takes each request to the right person and records everything that happens.',
  ],
  [
    'Will it fit our field?',
    'If your work has a form and steps, it fits. The fields, the steps, the approvers, the rules and the deadlines are all yours to set, so the same builder runs HR, finance, IT, customer services or a process that only your company has.',
  ],
  [
    'Is it only for approvals?',
    'No. An approval is one part of a workflow. You can build a payment, purchase or onboarding process from start to finish, and let rules call your finance or ERP system, send messages and open the next request. Payment and meeting steps are coming next.',
  ],
  [
    'Do we need developers to build a service?',
    'No. You design the form by dragging fields, and set its steps, approvers, deadlines and rules on screen.',
  ],
  [
    'What happens when an approver is late or away?',
    'Reminders can go out before the deadline, and a late step can move to another approval group. Before planned leave, the approver’s manager can choose a colleague to cover the steps assigned to them by name.',
  ],
  [
    'Can customers and suppliers use it too?',
    'Yes. Customers ask for public services on the customer portal and track them there. Vendors register, and once accepted they can raise requests and approve steps.',
  ],
  [
    'Does it connect to the systems we already have?',
    'Yes. Employees can come from Active Directory or Microsoft accounts and sign in with the account they have. Rules can call your HR, ERP or other systems, and those systems can work in Yaquoti Workflow through its API.',
  ],
  [
    'How is sensitive information protected?',
    'You choose which fields each step can see, so a salary or a medical note stays with the people who need it. A step can also ask its approver for a one-time password before deciding.',
  ],
];

export const home: ProductHome = {
  seoTitle: both('The workflow builder for every business'),
  seoDescription: both(
    'One no-code workflow builder for every field of business: approvals, payments, HR, IT, sales and more, with integrations, automation and Arabic and English.',
  ),
  heading: both('One workflow builder for every business.'),
  lead: both(
    'Build any service without code, connect it to your systems, and let automation run it. From approvals and payments to HR, IT, sales and customer service.',
  ),
  screenshots: [
    {
      src: 'assets/screenshots/workflow-portal.jpg',
      webp: [720, 1200, 1800],
      width: 1888,
      height: 1152,
      alt: both('The customer portal of Yaquoti Workflow, where people submit and track requests'),
    },
    {
      src: 'assets/screenshots/workflow-request.jpg',
      webp: [720, 1200, 1800],
      width: 2100,
      height: 1358,
      alt: both(
        'A request in Yaquoti Workflow: its requester, status, time left and approvers, who approved each step, and the submitted form with its tabs and filled fields',
      ),
    },
  ],
  mobile: {
    picture: {
      src: 'assets/screenshots/workflow-mobile-home.jpg',
      webp: [360, 640],
      width: 720,
      height: 1562,
      alt: both('The home screen of the Yaquoti Workflow mobile app: requests waiting for you'),
    },
    platforms: [
      { name: both('Android'), status: both('Available now') },
      { name: both('iOS'), status: both('Coming soon'), soon: true },
    ],
  },
  capabilities: {
    title: both('It fits every field. It connects. It runs by itself.'),
    items: [
      {
        icon: 'layers',
        title: both('Fits every field of business'),
        desc: both(
          'HR, finance, procurement, IT, sales, marketing, legal, facilities, customer and public services. If it has a form and steps, you can build it.',
        ),
      },
      {
        icon: 'workflow',
        title: both('Built your way, without code'),
        desc: both(
          'Any fields, any steps, any approvers and deadlines. You shape the process, and nobody asks you to change how you do business.',
        ),
      },
      {
        icon: 'plug',
        title: both('Integrated with your systems'),
        desc: both(
          'Rules call your ERP, HR or CRM and decide by the answer. Active Directory, Google Forms and your own apps connect to it too.',
        ),
      },
      {
        icon: 'zap',
        title: both('Automated from end to end'),
        desc: both(
          'Simple cases are approved by rule, the next request is raised already filled in, and late work moves to another group.',
        ),
      },
      {
        icon: 'globe',
        title: both('Open to everyone you serve'),
        desc: both(
          'Employees, customers and suppliers share one system, in Arabic and English, on the web and on the phone. Each sees only their own part.',
        ),
      },
      {
        icon: 'chart',
        title: both('On time, and on record'),
        desc: both(
          'Deadlines follow your working hours. The history shows who did what and when, and your own reports arrive by email.',
        ),
      },
    ],
  },
  story: {
    title: both('One process of many: a purchase, from asking to ordering'),
    desc: both(
      'Yours could be a leave, a payment, a complaint or a contract. Here, Sara needs six laptops for the finance team.',
    ),
    steps: [
      {
        title: both('Sara asks'),
        desc: both(
          'She picks Purchase Order in the catalog. Beside the form she sees every step ahead, who approves it and how long it may take.',
        ),
      },
      {
        title: both('Her manager checks'),
        desc: both(
          'The request finds Khalid, her manager. The cost is missing, so he sends back that one field. Sara fixes it and he approves.',
        ),
      },
      {
        title: both('Finance decides on time'),
        desc: both(
          'Mona’s deadline skips the weekend, and a reminder reaches her before it passes. If she is late, the step moves to another group.',
        ),
      },
      {
        title: both('Procurement orders'),
        desc: both(
          'Huda approves, and a rule creates the order in the ERP system. Sara gets a message, and the whole story stays in the history.',
        ),
      },
    ],
  },
  connect: {
    title: both('Integration and automation, built in'),
    desc: both(
      'It connects to the systems you already run. People and requests come in from them, and as each step is decided, rules carry the result back out.',
    ),
    more: both('See the APIs'),
    inLabel: both('Comes in from'),
    incoming: [
      {
        icon: 'key',
        title: both('Active Directory'),
        desc: both(
          'Employees are imported, kept up to date, and sign in with the account they have.',
        ),
      },
      {
        icon: 'file',
        title: both('Google Forms'),
        desc: both('Each answer to a form becomes a request.'),
      },
      {
        icon: 'code',
        title: both('Your portals and apps'),
        desc: both('They browse services and raise requests through the REST API.'),
      },
    ],
    outLabel: both('Goes out to'),
    outgoing: [
      {
        icon: 'database',
        title: both('HR, ERP and other systems'),
        desc: both('A rule calls their API, and can decide by the answer.'),
      },
      {
        icon: 'mail',
        title: both('Email and SMS'),
        desc: both('The right people get your message at the right step.'),
      },
      {
        icon: 'chart',
        title: both('Scheduled reports'),
        desc: both('Your reports reach inboxes at the times you set.'),
      },
    ],
    rulesTitle: both('Rules that act on their own'),
    when: both('When'),
    then: both('Then'),
    rules: [
      {
        title: both('a purchase is under 1,000'),
        desc: both('approve the step automatically'),
      },
      {
        title: both('finance approves'),
        desc: both('create the order in the ERP system'),
      },
      {
        title: both('the HR system shows no leave left'),
        desc: both('do not approve the leave'),
      },
      {
        title: both('a deadline is near'),
        desc: both('remind the approver by email or SMS'),
      },
      {
        title: both('a contract’s end date arrives'),
        desc: both('raise the renewal request'),
      },
      {
        title: both('a new employee needs a laptop'),
        desc: both('open the purchase, and wait until it is finished'),
      },
    ],
  },
  topics: {
    title: both('Explore by topic'),
    desc: both('Step-by-step guides to every part of the system.'),
  },
  faq: {
    title: both('Frequently asked questions'),
    desc: both('Not sure it fits your field? Tell us your process.'),
    items: { en: faq, ar: faq },
  },
  cta: {
    title: both('What will you build first?'),
    desc: both(
      'Tell us one process you run today by email, paper or spreadsheet. We will show you how it runs in Yaquoti Workflow.',
    ),
  },
};
