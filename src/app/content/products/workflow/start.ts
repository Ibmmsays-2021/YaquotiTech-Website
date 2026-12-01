// The Workflow "Getting started" page. Every statement comes from the help articles in
// docs-src/workflow; `to` is a path inside the product's site (docs/<article> or apis).
import type { DocsStart } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const link = (label: string, to: string) => ({ label: both(label), to });

export const start: DocsStart = {
  title: both('Get started with Yaquoti Workflow'),
  lead: both(
    'Turn the way your organization works into services people can request, approve and track. See how it works in four steps, then start with the guides for your role.',
  ),
  how: {
    title: both('From request to result in four steps'),
    steps: [
      {
        title: both('Build the service'),
        desc: both('Create a process, design its form and choose who approves each step.'),
        link: link('Create a process', 'docs/process-basic'),
      },
      {
        title: both('Raise the request'),
        desc: both(
          'People pick a service, see the approval path before they submit, and follow it.',
        ),
        link: link('Submit a request', 'docs/new-request-submit'),
      },
      {
        title: both('Decide on time'),
        desc: both(
          'Approvers approve, decline or send back for correction, with a deadline on each step.',
        ),
        link: link('Approve a step', 'docs/decide-on-a-step'),
      },
      {
        title: both('See what happened'),
        desc: both('Every action is in the history, and reports turn requests into answers.'),
        link: link('Build a report', 'docs/report-builder'),
      },
    ],
  },
  roles: {
    title: both('Start from your role'),
    lead: both('Pick what you do. These are the guides you need first.'),
    items: [
      {
        icon: 'inbox',
        title: both('I raise requests'),
        desc: both('Ask for a service and always know where your request stands.'),
        links: [
          link('Choose a service', 'docs/new-request-choose'),
          link('Submit a request', 'docs/new-request-submit'),
          link('Follow your requests', 'docs/requests-list'),
        ],
      },
      {
        icon: 'check',
        title: both('I approve requests'),
        desc: both('See what waits for you, decide, and stay covered while you’re away.'),
        links: [
          link('Pick up a step', 'docs/pick-up-and-assign'),
          link('Approve or decline', 'docs/decide-on-a-step'),
          link('Set a backup approver', 'docs/backup-approvals'),
        ],
      },
      {
        icon: 'workflow',
        title: both('I design services'),
        desc: both('Turn the way you work into forms, steps and rules.'),
        links: [
          link('Create a process', 'docs/process-basic'),
          link('Build the form', 'docs/step-form-builder'),
          link('Automate with rules', 'docs/step-logic-and-automation'),
        ],
      },
      {
        icon: 'sliders',
        title: both('I run the system'),
        desc: both('Set up your organization, its people and what they may do.'),
        links: [
          link('Set up the organization', 'docs/organization-structure'),
          link('Add employees', 'docs/employees'),
          link('Give system roles', 'docs/system-roles'),
        ],
      },
      {
        icon: 'code',
        title: both('I connect systems'),
        desc: both('Link Yaquoti with the systems you already use.'),
        links: [
          link('Call another system', 'docs/integrations'),
          link('Create an integration key', 'docs/vaults-keys-and-google-forms'),
          link('Read the API reference', 'apis'),
        ],
      },
      {
        icon: 'globe',
        title: both('I’m a customer'),
        desc: both('Ask for public services on the customer portal and track them.'),
        links: [
          link('Create an account', 'docs/sign-up'),
          link('Submit a request', 'docs/customer-portal-new-request'),
          link('Track a request', 'docs/customer-portal-inquiry'),
        ],
      },
    ],
  },
  setup: {
    title: both('Set up a new system'),
    lead: both('Follow this order: each step prepares the next one.'),
    steps: [
      {
        title: both('Describe your organization'),
        desc: both(
          'Add regions, sites and departments, then working hours and holidays. Deadlines and group rules rely on them.',
        ),
        links: [
          link('Organization structure', 'docs/organization-structure'),
          link('Holidays and working hours', 'docs/working-time'),
        ],
      },
      {
        title: both('Connect email and SMS'),
        desc: both('Do this before you add people, so they receive their sign-in details.'),
        links: [link('Email and SMS settings', 'docs/email-and-sms')],
      },
      {
        title: both('Bring in your people'),
        desc: both('Add employees one by one, in bulk, from Excel, or from Active Directory.'),
        links: [
          link('Employees', 'docs/employees'),
          link('Active Directory', 'docs/active-directory'),
        ],
      },
      {
        title: both('Give the right access'),
        desc: both(
          'New employees start without configuration screens. Give system roles to those who need them.',
        ),
        links: [link('System roles', 'docs/system-roles')],
      },
      {
        title: both('Build your first service'),
        desc: both(
          'Create its category and process, keep it on hold while you set its groups and steps, then release it.',
        ),
        links: [
          link('Service catalog', 'docs/service-catalog'),
          link('Create a process', 'docs/process-basic'),
          link('Process steps', 'docs/steps-and-flow'),
        ],
      },
      {
        title: both('Test it from start to finish'),
        desc: both('Submit a request yourself, approve it, and read its history.'),
        links: [
          link('Submit a request', 'docs/new-request-submit'),
          link('Request history', 'docs/request-history'),
        ],
      },
    ],
  },
  benefits: {
    title: both('What you get from it'),
    items: [
      {
        icon: 'users',
        title: both('The right approver, every time'),
        desc: both(
          'Approval groups follow rules, such as the requester’s manager or department head.',
        ),
        to: 'docs/approval-groups',
      },
      {
        icon: 'clock',
        title: both('Deadlines that are fair'),
        desc: both('Time counts only while the site is open, and late steps can be escalated.'),
        to: 'docs/step-sla',
      },
      {
        icon: 'zap',
        title: both('Less work by hand'),
        desc: both(
          'Rules can remind approvers, approve small amounts and open follow-up requests.',
        ),
        to: 'docs/step-logic-and-automation',
      },
      {
        icon: 'lock',
        title: both('Private data stays private'),
        desc: both('Choose which fields each step may see, such as salary or medical details.'),
        to: 'docs/step-allowed-fields',
      },
      {
        icon: 'activity',
        title: both('A full record'),
        desc: both('Who did what and when, every rule that ran and every message that was sent.'),
        to: 'docs/request-history',
      },
      {
        icon: 'globe',
        title: both('Arabic and English'),
        desc: both('Reword or translate the labels people see, in both languages.'),
        to: 'docs/localization',
      },
    ],
  },
  topics: both('Browse by topic'),
};
