// The company's own words: the home page, the about page and the services page.
import type { Item, Screenshot, Step, Text, TextList } from './types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

/** A need, and the product or service that answers it. */
export interface Need {
  readonly id: string;
  readonly kind: 'product' | 'service';
  readonly need: Text;
}

export const home: {
  seoTitle: Text;
  title: Text;
  lead: Text;
  /** What the picture of the hero shows: the visitor's company, on our products, on our services. */
  picture: Text;
  kit: { label: Text; title: Text; desc: Text; product: Text; service: Text };
  needs: readonly Need[];
  productsHead: Step;
  /** One panel for each product: what it changes, in a line and three points. */
  panels: readonly { id: string; title: Text; points: TextList }[];
  workflowPicture: Screenshot;
  servicesHead: Step;
  whyHead: Text;
  why: readonly Item[];
  processHead: Step;
  process: readonly Step[];
  cta: Step;
} = {
  seoTitle: both('Yaquoti Tech — Workflow, request portal and ITSM services'),
  title: both('Products that work. Services that make them fit.'),
  lead: both(
    'Yaquoti is a technology company. Our three products carry your work, and our three services guide your team, connect your systems and make them yours.',
  ),
  picture: both('Your company, carried by our three products and shaped by our three services'),
  kit: {
    label: both('Choose what you need to see the answer'),
    title: both('What do you need?'),
    desc: both('Choose it, and see which product or service answers it.'),
    product: both('Product'),
    service: both('Service'),
  },
  needs: [
    { id: 'workflow', kind: 'product', need: both('Run a process without code') },
    { id: 'request-hub', kind: 'product', need: both('One door for every request') },
    { id: 'migration-tools', kind: 'product', need: both('Move to ServiceDesk Plus') },
    { id: 'integration', kind: 'service', need: both('Connect our systems') },
    { id: 'customization', kind: 'service', need: both('Make our portal ours') },
    { id: 'consultation', kind: 'service', need: both('Guide our team') },
  ],
  productsHead: {
    title: both('Products that carry the work for you'),
    desc: both(
      'Build any process, give your people one door to every service, and move your service desk history without losing a file.',
    ),
  },
  panels: [
    {
      id: 'workflow',
      title: both('One workflow builder for every business'),
      points: list(
        'Forms, steps, approvers and deadlines, without code',
        'Rules that call your ERP, HR or CRM',
        'Employees, customers and suppliers, on the web and the phone',
      ),
    },
    {
      id: 'request-hub',
      title: both('Stop sending your employees to five systems'),
      points: list(
        'Requests from service desk, HR and ERP in one portal',
        'Live from the settings you already have',
        'Your logo, your colours, one login',
      ),
    },
    {
      id: 'migration-tools',
      title: both('Move forward without leaving your history behind'),
      points: list(
        'Attachments, videos and conversations included',
        'A trial in your own ServiceDesk Plus first',
        'A report that proves nothing was lost',
      ),
    },
  ],
  workflowPicture: {
    src: 'assets/screenshots/workflow-dashboard.jpg',
    webp: [720, 1200, 1800],
    width: 2156,
    height: 1252,
    alt: both(
      'The dashboard of Yaquoti Workflow: requests waiting for you, open and closed requests by service, and an overview',
    ),
  },
  servicesHead: {
    title: both('Services that make it fit'),
    desc: both('With our products or the systems you already have.'),
  },
  whyHead: both('Why teams choose us'),
  why: [
    {
      icon: 'zap',
      title: both('We build what we deploy'),
      desc: both('So we fix the cause of a problem, not its symptoms.'),
    },
    {
      icon: 'plug',
      title: both('Your systems stay'),
      desc: both('We connect to what you run, and read what you have already set up.'),
    },
    {
      icon: 'shield',
      title: both('Every step on record'),
      desc: both('Access by role and a full history are built in, not added later.'),
    },
    {
      icon: 'globe',
      title: both('Arabic and English'),
      desc: both('Both languages from the start, with real right-to-left layouts.'),
    },
  ],
  processHead: {
    title: both('How we work with you'),
    desc: both('One team, from the first workshop to long-term support.'),
  },
  process: [
    {
      title: both('Discover'),
      desc: both('Workshops to understand your processes, systems and goals.'),
    },
    {
      title: both('Design'),
      desc: both('A clear solution, scope and roadmap that you approve.'),
    },
    {
      title: both('Deliver'),
      desc: both('Built in steps, with demos, testing and training.'),
    },
    {
      title: both('Support'),
      desc: both('Improvements, and a team that stays reachable.'),
    },
  ],
  cta: {
    title: both('What should work better?'),
    desc: both('Tell us about one process or system. We will reply with a concrete next step.'),
  },
};

export const about: {
  title: Text;
  heading: Text;
  lead: Text;
  mission: Item;
  vision: Item;
  said: {
    title: Text;
    desc: Text;
    you: Text;
    we: Text;
    /** What people told us, and the product or service that came of it. */
    items: readonly { quote: Text; id: string; kind: 'product' | 'service' }[];
  };
  beliefHead: Text;
  beliefs: readonly Item[];
  expertiseHead: Step;
  expertise: readonly Item[];
} = {
  title: both('About us: who we are and how we work'),
  heading: both('We listen first. Then we build.'),
  lead: both(
    'Yaquoti is a technology company with three products and three services. Each of them began with a sentence we heard from the people who do the work.',
  ),
  mission: {
    icon: 'target',
    title: both('Mission'),
    desc: both(
      'Give every organisation clear, reliable and connected systems, without the complexity.',
    ),
  },
  vision: {
    icon: 'eye',
    title: both('Vision'),
    desc: both('To be the regional partner organisations trust with the core of their operations.'),
  },
  said: {
    title: both('You said it. We built it.'),
    desc: both(
      'Most organisations run on spreadsheets, email threads and systems that do not meet. This is what they told us.',
    ),
    you: both('You said'),
    we: both('We built'),
    items: [
      { quote: both('Our work lives in spreadsheets and email.'), id: 'workflow', kind: 'product' },
      {
        quote: both('Our employees don’t know where to go.'),
        id: 'request-hub',
        kind: 'product',
      },
      {
        quote: both('We don’t want to leave years of history behind.'),
        id: 'migration-tools',
        kind: 'product',
      },
      { quote: both('Connect it to what we already have.'), id: 'integration', kind: 'service' },
      { quote: both('Our portal doesn’t look like us.'), id: 'customization', kind: 'service' },
      { quote: both('Help us decide what to build.'), id: 'consultation', kind: 'service' },
    ],
  },
  beliefHead: both('What we value'),
  beliefs: [
    {
      icon: 'check',
      title: both('Clarity'),
      desc: both('Plain language, honest scope, no surprises.'),
    },
    {
      icon: 'shield',
      title: both('Reliability'),
      desc: both('Systems that are tested, monitored and supported.'),
    },
    {
      icon: 'users',
      title: both('Partnership'),
      desc: both('We succeed when your team succeeds.'),
    },
    {
      icon: 'refresh',
      title: both('Continuous improvement'),
      desc: both('Every release is shaped by real feedback.'),
    },
  ],
  expertiseHead: {
    title: both('Where we are strongest'),
    desc: both('The work we do most, in our products and in our services.'),
  },
  expertise: [
    {
      icon: 'workflow',
      title: both('Process automation'),
      desc: both('Approvals, requests and services, built without code.'),
    },
    {
      icon: 'inbox',
      title: both('Service management'),
      desc: both('ServiceDesk Plus: its portals, its data and the move to it.'),
    },
    {
      icon: 'plug',
      title: both('Enterprise integration'),
      desc: both('APIs between ERP, HR, finance and service desks.'),
    },
    {
      icon: 'lock',
      title: both('Identity and audit'),
      desc: both('Single sign-on, access by role and a full history.'),
    },
    {
      icon: 'palette',
      title: both('Your identity'),
      desc: both('Portals that look like your company, not like a vendor.'),
    },
    {
      icon: 'globe',
      title: both('Arabic and English'),
      desc: both('Both languages, with right-to-left built in.'),
    },
  ],
};

interface Choose extends Step {
  readonly rows: readonly { readonly head: Text; readonly cells: TextList }[];
}

/** The page of all products. The cells follow the order of the product list. */
export const productsPage: { seoTitle: Text; choose: Choose } = {
  seoTitle: both('Workflow, request hub and migration products'),
  choose: {
    title: both('Which one do you need?'),
    desc: both('Three different jobs. Start from yours.'),
    rows: [
      {
        head: both('You want to'),
        cells: list(
          'Build and run a process of any kind, without code',
          'Give people one place for every request',
          'Bring your old tickets into ServiceDesk Plus',
        ),
      },
      {
        head: both('It is for'),
        cells: list(
          'Any team, and the customers and suppliers it serves',
          'Companies whose requests live in several systems',
          'Teams leaving another ITSM tool, or joining help desks',
        ),
      },
      {
        head: both('It works with'),
        cells: list(
          'Your ERP, HR or CRM, Active Directory and Google Forms',
          'ServiceDesk Plus, ServiceNow, Jisr, SAP, Oracle and more',
          'Your old ITSM platform and ServiceDesk Plus',
        ),
      },
      {
        head: both('You start with'),
        cells: list(
          'A live system to try, and the documentation',
          'A demo with your own services, in your identity',
          'A free assessment and a trial migration',
        ),
      },
    ],
  },
};

/** The page of all services. The cells follow the order of the service list. */
export const servicesPage: {
  seoTitle: Text;
  seoDescription: Text;
  title: Text;
  lead: Text;
  /** One line for each service, by its id. */
  lines: Readonly<Record<string, Text>>;
  choose: Choose;
  cross: Text;
} = {
  seoTitle: both('Consultation, integration and customization'),
  seoDescription: both(
    'Consultation, integration and customization: three services that help you choose the right solution, connect it and make it look like yours.',
  ),
  title: both('Services that make it fit'),
  lead: both(
    'Three services that help you choose the right solution, connect it to everything else, and make it look like yours. With our products, or the systems you already have.',
  ),
  lines: {
    consultation: both('We guide your team'),
    integration: both('We connect your systems'),
    customization: both('We make your portal yours'),
  },
  choose: {
    title: both('Which one do you need?'),
    desc: both('Find the sentence that sounds like you.'),
    rows: [
      {
        head: both('You say'),
        cells: list(
          '“Help us decide what to build, and how.”',
          '“Connect it to what we already have.”',
          '“Our portal doesn’t look like us.”',
        ),
      },
      {
        head: both('We do'),
        cells: list(
          'Sit with your team, design it together and review each step',
          'Study your systems, suggest the solution and connect them',
          'Work on what people see: login, home page, fonts and forms',
        ),
      },
      {
        head: both('You do'),
        cells: list(
          'Decide, build and learn',
          'Decide and approve',
          'Approve the design, and test it',
        ),
      },
      {
        head: both('You get'),
        cells: list(
          'A solution your own people built and can run',
          'Systems that pass the work on by themselves',
          'Your brand on every screen, in Arabic and English',
        ),
      },
    ],
  },
  cross: both('Our own products, ready to be guided, connected and shaped.'),
};

export const contact: { title: Text; lead: Text; email: string; hours: Text } = {
  title: {
    en: 'Let’s talk',
    ar: 'لنتحدث',
  },
  lead: {
    en: 'Tell us what you are trying to improve. We typically reply within one business day.',
    ar: 'أخبرنا بما تريد تحسينه. نردّ عادةً خلال يوم عمل واحد.',
  },
  email: 'hello@yaquotitech.com',
  hours: {
    en: 'Sun – Thu, 9:00 – 17:00',
    ar: 'الأحد – الخميس، 9:00 – 17:00',
  },
};
