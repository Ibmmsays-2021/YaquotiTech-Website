// The extra words of the integration page. The use cases come from the company's own briefs. The
// clients are not named, and nothing here should point to them until they approve in writing.
import type { ServiceIntegration } from '../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

export const integrationPage: ServiceIntegration = {
  heading: both('Let your systems do the talking'),
  lead: both(
    'Tell us the problem. We study your systems, suggest the solution and connect them, so the work runs with as little human interaction as possible.',
  ),
  action: both('Tell us the problem'),
  kit: {
    label: both('Compare the same work with human interaction and connected'),
    from: both('Your first system'),
    to: both('Your second system'),
    byHand: both('Human interaction'),
    connected: both('Connected'),
    manual: list(
      'Export the list',
      'Match it in a spreadsheet',
      'Send it by email',
      'Type it in again',
    ),
    automatic: list('Collects what is new', 'Checks it', 'Sends it', 'Confirms it arrived'),
    count: both('Human interactions'),
  },
  what: {
    title: both('What is integration?'),
    desc: both(
      'Two systems often hold two halves of the same work, and people carry it between them. Integration lets the systems pass it on themselves, so people are left with the decisions.',
    ),
    changesHead: both('What people stop doing'),
    changes: list(
      'Exporting lists and matching them',
      'Typing the same data twice',
      'Chasing people by email',
      'Collecting evidence after the fact',
    ),
    staysHead: both('What people still do'),
    stays: list('Decide and approve', 'Sign', 'Handle what is out of the ordinary'),
  },
  method: {
    title: both('We start from the problem, not the tool'),
    items: [
      {
        icon: 'search',
        title: both('Understand the problem'),
        desc: both(
          'We meet the people who live with it and agree on what the result must contain.',
        ),
      },
      {
        icon: 'compass',
        title: both('Suggest the solution'),
        desc: both(
          'We work with the APIs of your systems to learn how each is built and how they connect. The design comes from that.',
        ),
      },
      {
        icon: 'zap',
        title: both('Minimize human interaction'),
        desc: both(
          'It runs on its own, checks what it sends and tries again when a system is unavailable.',
        ),
      },
    ],
  },
  cases: {
    title: both('Two problems, solved'),
    problem: both('The problem'),
    solution: both('The solution'),
    flow: both('How it runs'),
    system: both('Automatic'),
    people: both('Human interaction'),
    result: both('The result'),
    items: [
      {
        id: 'audit-trail',
        kind: both('Audit of production changes'),
        title: both('Audit evidence that collects itself'),
        problem: both(
          'Developers released from one system, and auditors reviewed in another. Who changed, reviewed and approved each release never crossed over, so evidence needed people to collect it, was often incomplete, and led to audit findings.',
        ),
        solution: both(
          'We agreed with the client on the evidence each release needs, then worked with the APIs of both systems. What we built gathers the evidence on a schedule and writes one complete record into the service management system.',
        ),
        steps: [
          { by: 'system', text: both('Finds every application in production, new ones included') },
          { by: 'system', text: both('Picks up the releases since its last run') },
          {
            by: 'system',
            text: both('Gathers who released, approved, wrote and reviewed, and the requirement'),
          },
          { by: 'system', text: both('Combines it into one audit record') },
          { by: 'system', text: both('Sends the record and confirms it was received') },
        ],
        results: list(
          'One complete audit record for every production release',
          'Any change can be traced from requirement to release',
          'A missed release is tried again in the next run, and each is recorded only once',
        ),
      },
      {
        id: 'licence-chargeback',
        kind: both('Software licence chargeback and e-signature'),
        title: both('From spreadsheets to signed'),
        problem: both(
          'A company with many sites buys software licences centrally, and each site must be charged for its own. The data sat in different screens, was matched manually in spreadsheets, and the forms travelled by email from signer to signer.',
        ),
        solution: both(
          'One web platform, in English and Arabic, reads licences live from ManageEngine ServiceDesk Plus MSP, builds the charge for each site by clear rules, and sends it for signature through Egnyte Sign.',
        ),
        steps: [
          { by: 'people', text: both('Pick a period and the sites') },
          { by: 'system', text: both('Reads licences, devices and owners, and builds each form') },
          { by: 'people', text: both('Review the form and choose the signers') },
          { by: 'system', text: both('Creates the PDF and sends it to each signer in order') },
          { by: 'people', text: both('Sign') },
          {
            by: 'system',
            text: both('Tracks each signature, files the signed PDF and updates reports'),
          },
        ],
        results: list(
          'A form for each site in one click, instead of being assembled manually',
          'Every billed line traces back to a licence, a device and an owner',
          'Overlapping periods are blocked, and every step has a history',
        ),
      },
    ],
  },
  cta: {
    title: both('What still needs human interaction?'),
    desc: both('Tell us about one task that lives in spreadsheets and email.'),
  },
  note: both(
    'ManageEngine and ServiceDesk Plus are trademarks of Zoho Corporation. Egnyte is a trademark of Egnyte, Inc. Yaquoti Tech is independent and is not affiliated with or endorsed by them.',
  ),
};
