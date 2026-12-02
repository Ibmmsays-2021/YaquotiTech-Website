// The plans of Yaquoti Workflow. What is in them comes from the help articles (released) and from the
// Upcoming page (`planned`, not released yet). Prices and limits are agreed with each customer, so none are shown.
import type { Pricing } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });
const pairs = (...en: readonly (readonly [string, string])[]) => ({ en, ar: en });

const ESSENTIAL = 0;
const PROFESSIONAL = 1;
const ENTERPRISE = 2;

/** A feature, and the help article or the page that explains it. */
const done = (label: string, path: string) => ({ label: both(label), path: `docs/${path}` });
/** Not released yet: it leads to the page that says so. */
const planned = (label: string) => ({ label: both(label), path: 'upcoming' });

export const pricing: Pricing = {
  lead: both('Each plan includes everything in the plan before it. Or choose your own mix.'),
  plans: [],
  comparison: [],
  tiers: [
    {
      id: 'essential',
      icon: 'inbox',
      name: both('Essential'),
      line: both('Requests, approvals and services, from the form to the result.'),
      highlights: list(
        'Forms, steps and approvers, without code',
        'Deadlines by your working hours',
        'Customer portal and mobile app',
        'Dashboard and built-in reports',
        'Active Directory sign-in',
        'Arabic and English',
      ),
    },
    {
      id: 'professional',
      icon: 'zap',
      name: both('Professional'),
      line: both('Connected to your systems, automated, and reported your way.'),
      highlights: list(
        'Developer space: integrations and API',
        'Rule engine',
        'Dynamic reports',
        'Custom reports, saved and scheduled',
      ),
    },
    {
      id: 'enterprise',
      icon: 'workflow',
      name: both('Enterprise'),
      line: both('AI that builds, answers and explains, and everything you own in one place.'),
      highlights: list(
        'AI Process Builder',
        'AI Chat for Users',
        'AI Request Conclusions',
        'AI Report Builder',
        'Assets Module',
        'Request Tree, Step Types and Multi-Tenancy',
      ),
      featured: true,
    },
    {
      id: 'custom',
      icon: 'sliders',
      name: both('Custom'),
      line: both('Your own mix of features, with our team beside yours.'),
      highlights: list(
        'A mix of features from every plan',
        'Your systems connected by our team',
        'The portal shaped to your identity',
        'Your team guided from design to launch',
      ),
      custom: true,
    },
  ],
  groups: [
    {
      icon: 'inbox',
      title: both('Requests and approvals'),
      level: ESSENTIAL,
      items: [
        done('Raise and follow requests', 'requests-list'),
        done('Pick up, approve, return or reject', 'decide-on-a-step'),
        done('Conversations and attachments', 'conversations-and-activities'),
        done('Sub-requests', 'sub-requests'),
        done('Backup approvals', 'backup-approvals'),
        done('Full request history', 'request-history'),
        done('Print templates and export', 'print-and-export'),
      ],
    },
    {
      icon: 'workflow',
      title: both('Process design'),
      level: ESSENTIAL,
      items: [
        done('Service catalog', 'service-catalog'),
        done('Form builder', 'step-form-builder'),
        done('Steps and flow', 'steps-and-flow'),
        done('Approvers and approval groups', 'approval-groups'),
        done('Deadlines and SLA', 'step-sla'),
        done('Check lists', 'step-check-list'),
        done('Emails and notifications from a step', 'step-activities'),
      ],
    },
    {
      icon: 'users',
      title: both('People and access'),
      level: ESSENTIAL,
      items: [
        done('Organization structure', 'organization-structure'),
        done('Working time and holidays', 'working-time'),
        done('System roles and permissions', 'system-roles'),
        done('Active Directory', 'active-directory'),
        done('Import users', 'import-users'),
        done('Additional employee fields', 'additional-fields'),
      ],
    },
    {
      icon: 'globe',
      title: both('Portal, mobile and knowledge'),
      level: ESSENTIAL,
      items: [
        done('Customer portal', 'customer-portal-new-request'),
        done('Mobile app', 'mobile-app'),
        done('Announcements', 'announcements'),
        done('Knowledge base', 'knowledge-base-articles'),
      ],
    },
    {
      icon: 'hdd',
      title: both('Everyday reports and platform'),
      level: ESSENTIAL,
      items: [
        done('Dashboard', 'home'),
        done('Built-in reports', 'built-in-reports'),
        done('Arabic and English, every label', 'localization'),
        done('Email and SMS', 'email-and-sms'),
        done('On-premises or dedicated cloud', 'deployment'),
      ],
    },
    {
      icon: 'code',
      title: both('Developer space'),
      level: PROFESSIONAL,
      items: [
        done('Integrations with your ERP, HR or CRM', 'integrations'),
        done('Vaults for passwords and keys', 'vaults-keys-and-google-forms'),
        done('Integration keys for the REST API', 'vaults-keys-and-google-forms'),
        done('Google Forms that raise requests', 'vaults-keys-and-google-forms'),
      ],
    },
    {
      icon: 'zap',
      title: both('Rule engine'),
      level: PROFESSIONAL,
      items: [
        done('Approve automatically by rule', 'step-logic-and-automation'),
        done('Remind before the deadline', 'step-logic-and-automation'),
        done('Call another system, and decide by its answer', 'step-logic-and-automation'),
        done('Open the follow-up request', 'step-logic-and-automation'),
      ],
    },
    {
      icon: 'chart',
      title: both('Dynamic reports'),
      level: PROFESSIONAL,
      items: [
        done('Report builder: filters, columns and charts', 'report-builder'),
        done('SQL query builder', 'report-builder'),
      ],
    },
    {
      icon: 'file',
      title: both('Custom reports'),
      level: PROFESSIONAL,
      items: [
        done('Saved reports, in folders', 'saved-and-scheduled-reports'),
        done('Reports sent by email on a schedule', 'saved-and-scheduled-reports'),
        done('Reports attached to a step’s email', 'saved-and-scheduled-reports'),
      ],
    },
    {
      icon: 'compass',
      title: both('AI'),
      level: ENTERPRISE,
      items: [
        planned('AI Process Builder'),
        planned('AI Chat for Users'),
        planned('AI Request Conclusions'),
        planned('AI Report Builder'),
      ],
    },
    {
      icon: 'database',
      title: both('Assets Module'),
      level: ENTERPRISE,
      items: [
        planned('IT and non-IT assets'),
        planned('Scanner agents'),
        planned('Agreements and software licenses'),
      ],
    },
    {
      icon: 'layers',
      title: both('Advanced requests'),
      level: ENTERPRISE,
      items: [planned('Request Tree'), planned('Step Types'), planned('Multi-Tenancy')],
    },
  ],
  words: {
    seoTitle: both('Pricing and plans'),
    seoDescription: both(
      'Essential, Professional, Enterprise and Custom plans of Yaquoti Workflow. Compare every feature, and start with what you need.',
    ),
    heading: both('Start with what you need. Grow when you need more.'),
    price: both('Price on request'),
    all: both('Everything in {x}, plus'),
    has: both('You get'),
    custom: both('Any feature you need, plus'),
    see: both('See all features'),
    count: both('{x} features'),
    show: both('Show'),
    everything: both('Everything'),
    only: both('Only what it adds'),
    new: both('Added'),
    tag: both('Recommended'),
    choose: both('You choose'),
    compare: both('Every feature, plan by plan'),
    compareDesc: both('Select a feature to read how it works.'),
    cta: {
      title: both('Not sure which plan fits?'),
      desc: both(
        'Tell us your processes and systems. We will suggest the plan, and no more than you need.',
      ),
    },
  },
  faq: pairs(
    [
      'What does the license count?',
      'Processes, categories and approval groups, until a date that is written in it. We agree on the numbers with you.',
    ],
    [
      'Can we move to a higher plan later?',
      'Yes. You upload a new license file, and what it allows applies at once. Your processes and requests stay as they are.',
    ],
    [
      'Are all the features available today?',
      'Everything in Essential and Professional is. What Enterprise adds, AI, the Assets Module and the advanced requests, is planned and not released yet. Ask us for the dates.',
    ],
    [
      'Where can it run?',
      'On your own servers, or in a dedicated cloud that our team looks after. A cloud shared by several organizations is coming.',
    ],
    [
      'Can we see it before we decide?',
      'Yes. Try it live, or get in touch and we will show it to you on your own process.',
    ],
  ),
};
