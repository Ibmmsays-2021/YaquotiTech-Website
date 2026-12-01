// The words of the Workflow page on the company site. Short on purpose: the product's own site has
// the rest. Every statement comes from the help articles in docs-src/workflow.
import type { ProductPitch } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });

export const pitch: ProductPitch = {
  seoTitle: both('Yaquoti Workflow, the no-code workflow builder'),
  seoDescription: both(
    'One no-code workflow builder that fits every field of business, connects to your systems and automates the work. Tell us your process.',
  ),
  heading: both('If you can describe it, you can build it.'),
  lead: both(
    'The workflow builder that fits every field of business: no code, connected to your systems, and automated from the first request to the last.',
  ),
  action: both('Get in touch'),
  picture: {
    src: 'assets/screenshots/workflow-dashboard.jpg',
    webp: [720, 1200, 1800],
    width: 2156,
    height: 1252,
    alt: both(
      'The dashboard of Yaquoti Workflow: requests waiting for you, open and closed requests by service, and an overview',
    ),
  },
  claim: {
    title: both('One builder. Every field of business.'),
    desc: both(
      'HR, finance, procurement, IT, sales, marketing, legal, customer service or public services: if it has a form and steps, it fits.',
    ),
  },
  questions: {
    title: both('Four questions you will stop hearing'),
    items: [
      {
        question: both('How long will it take?'),
        answer: both('You see every step, its approver and its time before you send the request.'),
        picture: {
          src: 'assets/screenshots/workflow-path.jpg',
          width: 1690,
          height: 940,
          alt: both(
            'A new purchase order: its approval path of three steps with time and approver, above the filled-in form',
          ),
        },
      },
      {
        question: both('Who has it now?'),
        answer: both(
          'Every request shows its approver and its clock. Set reminders once, and a late step moves to another group.',
        ),
        picture: {
          src: 'assets/screenshots/workflow-timing.jpg',
          width: 1440,
          height: 552,
          alt: both('A request with four days left, on track, and its current approver by name'),
        },
      },
      {
        question: both('Can IT build us a form?'),
        answer: both(
          'You build it. Drag the fields, put the steps in order and publish, without code.',
        ),
        picture: {
          src: 'assets/screenshots/workflow-builder.jpg',
          width: 1932,
          height: 840,
          alt: both('The form builder: field types on one side, a form with tabs on the other'),
        },
      },
      {
        question: both('Who approved this?'),
        answer: both('Every action is on record: who, when, and each rule that ran.'),
        picture: {
          src: 'assets/screenshots/workflow-history.jpg',
          width: 1688,
          height: 1256,
          alt: both(
            'The history of a request: approvals with names and times, and an automation rule that succeeded',
          ),
        },
      },
    ],
  },
  gains: {
    title: both('Everyone gets their time back'),
    items: [
      {
        icon: 'eye',
        who: both('People who ask'),
        title: both('Ask once, watch it move'),
        desc: both('No calls and no follow-up emails. Customers do the same on their own portal.'),
      },
      {
        icon: 'check',
        who: both('People who approve'),
        title: both('Decide on one screen'),
        desc: both(
          'The request, its history and a check list are there, right above the decision.',
        ),
      },
      {
        icon: 'chart',
        who: both('People who run the service'),
        title: both('See it slip, fix it today'),
        desc: both('Know what waits and what was escalated, then change the step yourself.'),
      },
    ],
  },
  inside: {
    title: both('Look around before you talk to us'),
    desc: both('The guides, the APIs and the plans for what comes next are open to read.'),
    docs: both('step-by-step guides, with pictures from the system'),
    useCases: both('use cases, step by step: HR, IT, customers, marketing and sales'),
    upcoming: both('features on the way, from AI to payment and meeting steps'),
    apis: both('endpoints to raise and read requests from your own systems'),
    pricing: both('plans, from a single team to the whole organization'),
  },
  cta: {
    title: both('What will you build first?'),
    desc: both(
      'Tell us one process you run today. We will show you how it runs in Yaquoti Workflow.',
    ),
  },
};
