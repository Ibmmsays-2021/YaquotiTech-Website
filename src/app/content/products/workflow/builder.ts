// The message of the Workflow page on the company site: one builder that fits every field of business, connects to
// the systems around it and runs by itself. What it can do comes from the help articles.
import type { ProductBuilder } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

export const builder: ProductBuilder = {
  powers: {
    title: both('It fits. It connects. It runs by itself.'),
    desc: both('Three powers in one system, and none of them needs code from you.'),
    items: [
      {
        id: 'fit',
        title: both('Fits the way you work'),
        desc: both('You shape the process. Nobody asks you to change how you do business.'),
        points: list(
          'Any form, with the fields you need',
          'Any path: steps, approvers, conditions and deadlines',
          'Employees, customers and suppliers in one system',
          'Arabic and English, on the web and on the phone',
        ),
      },
      {
        id: 'connect',
        title: both('Connects to your systems'),
        desc: both('It works with what you already run, in both directions.'),
        points: list(
          'Active Directory and Microsoft accounts bring your people in',
          'Rules call your ERP, HR or CRM, and decide by the answer',
          'Every Google Forms answer becomes a request',
          'A REST API for your own portals and apps',
        ),
      },
      {
        id: 'automate',
        title: both('Runs by itself'),
        desc: both('Rules do the routine work. People keep the decisions that need them.'),
        points: list(
          'Approves the simple ones by rule',
          'Raises the next request, already filled in',
          'Reminds, escalates and moves late work',
          'Acts on a date, such as a contract’s end',
        ),
      },
    ],
    sample: {
      form: list('Amount', 'Team', 'File'),
      steps: list('Manager', 'Finance', 'Done'),
      systems: list('ERP', 'HR', 'CRM', 'Email'),
      when: both('When'),
      then: both('Then'),
      rule: [both('a payment is under 1,000'), both('approve it')],
      rule2: [both('finance approves'), both('update the ERP')],
    },
    ask: both('Want to see it on your own process?'),
    action: both('Get in touch'),
  },
  /** Processes of every kind, moving in two lines. */
  wall: [
    list(
      'Leave request',
      'Purchase order',
      'Payment approval',
      'New employee',
      'Customer complaint',
      'Contract renewal',
      'Access request',
      'Expense claim',
      'Discount approval',
      'Vendor registration',
    ),
    list(
      'Campaign brief',
      'Maintenance request',
      'Permit application',
      'Budget transfer',
      'Job application',
      'Refund',
      'Legal review',
      'Business trip',
      'Laptop request',
      'Certificate request',
    ),
  ],
};
