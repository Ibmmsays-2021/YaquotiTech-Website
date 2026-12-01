// Turns the use case pages in docs-src/workflow/use-cases into
// src/app/content/products/workflow/use-cases.generated.ts.
//
// The pages are written outside this repo, as complete HTML documents, and copied in unchanged. Their
// words, diagrams and sample screens are published as they are; only their look is replaced: their
// styles and page chrome are dropped, every class gets the prefix "u-", and src/styles/use-case.scss
// styles those in the site's own colours and type.
//
// Run: node scripts/use-cases.mjs   (also runs before `npm start` and `npm run build`)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { flowPage } from './use-case-flow.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'docs-src', 'workflow', 'use-cases');
const out = join(root, 'src/app/content/products/workflow/use-cases.generated.ts');

/** In the order of the page and of "previous / next": the file name (and address), category. */
const PAGES = [
  ['hiring', 'hr'],
  ['onboarding', 'hr'],
  ['internal-mobility', 'hr'],
  ['new-laptop', 'it'],
  ['damaged-order', 'support'],
  ['campaign-brochure', 'marketing'],
  ['new-lead', 'sales'],
  ['quote-follow-up', 'sales'],
  ['passport', 'government'],
  ['business-licence', 'government'],
  ['pre-authorization', 'healthcare'],
  ['credentialing', 'healthcare'],
  ['procure-to-pay', 'supply'],
  ['supplier-registration', 'supply'],
];

/** The help article behind a step's feature label. The words of the label stay as they are. */
const FEATURE_DOCS = {
  'Service catalog and smart forms': 'service-catalog',
  'Smart routing': 'approval-groups',
  'Send back for correction': 'hold-for-correction',
  'Automation rules': 'step-logic-and-automation',
  'Automatic approval': 'step-logic-and-automation',
  'Team queues and tracking': 'pick-up-and-assign',
  'Team queues and pick up': 'pick-up-and-assign',
  'Team queues and customer notes': 'customer-portal-inquiry',
  'Assign and accept': 'pick-up-and-assign',
  'A form on every step': 'step-form-builder',
  'Linked requests': 'sub-requests',
  'Linked requests, raised by rule': 'sub-requests',
  'Linked requests and integrations': 'integrations',
  'Deadlines and escalation': 'step-sla',
  'Customer portal': 'customer-portal-new-request',
  'Request code and tracking': 'customer-portal-inquiry',
  'Reminders on your dates, and step notes': 'step-logic-and-automation',
  'Repeating reminders': 'step-logic-and-automation',
  'Alerts before a deadline': 'step-logic-and-automation',
  'Notifications, history and reports': 'request-history',
  'Rules and integrations': 'integrations',
  'Google Forms': 'vaults-keys-and-google-forms',
  'Backup approvers': 'backup-approvals',
  'Check-list': 'step-check-list',
  Announcements: 'announcements',
  'Rules on a date': 'step-logic-and-automation',
};

const one = (html, re, what) => {
  const m = re.exec(html);
  if (!m) throw new Error(`use case: ${what} not found`);
  return m[1];
};

const ENTITIES = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  ldquo: '“',
  rdquo: '”',
  lsquo: '‘',
  rsquo: '’',
  middot: '·',
};
const text = (html) =>
  html
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;/g, "'")
    .replace(/&(\w+);/g, (m, n) => ENTITIES[n] ?? m)
    .replace(/[ \t]+/g, ' ')
    .trim();

/** The page's own markup, without its look. */
function restyle(html) {
  return (
    html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<\/?main>/g, '')
      // A bar keeps its lengths; its colours become classes.
      .replace(
        /<i style="width:(\d+%);background:([^"]+)">/g,
        (_, w, c) =>
          `<i class="${c.startsWith('var') ? 'used' : c === '#E5B45C' ? 'soon' : 'late'}" style="width:${w}">`,
      )
      .replace(/ style="justify-content:flex-end"/g, '')
      .replace(
        /class="([^"]+)"/g,
        (_, c) =>
          `class="${c
            .split(/\s+/)
            .map((x) => `u-${x}`)
            .join(' ')}"`,
      )
      .replace(/class="([^"]*)\bu-wrap\b/g, 'class="container $1')
      .replace(/<span class="u-feature">(<svg[\s\S]*?<\/svg>)([^<]+)<\/span>/g, (m, svg, label) => {
        const doc = FEATURE_DOCS[text(label)];
        if (!doc) console.warn(`  ! no article for "${label}"`);
        return doc ? `<a class="u-feature" href="__ROOT__/docs/${doc}">${svg}${label}</a>` : m;
      })
      .replace(
        'The full story is in the Employee onboarding use case.',
        'The full story is in the <a href="__ROOT__/use-cases/onboarding">Employee onboarding use case</a>.',
      )
      .replace(/\n\s*/g, '\n')
      .trim()
  );
}

const pages = PAGES.map(([id, category]) => {
  const doc = readFileSync(join(src, `${id}.html`), 'utf8').replace(/\r\n/g, '\n');
  const body = doc.slice(doc.indexOf('<body')).replace(/<(script|style)[\s\S]*?<\/\1>/g, '');
  const title = text(one(doc, /<title>([\s\S]*?)<\/title>/, `${id}: title`)).split(/ [·|] /)[0];
  const cta = one(body, /<section class="cta"[^>]*>([\s\S]*?)<\/section>/, `${id}: cta`);
  const callToAction = {
    title: text(one(cta, /<h2>([\s\S]*?)<\/h2>/, `${id}: cta title`)),
    desc: text(one(cta, /<p>([\s\S]*?)<\/p>/, `${id}: cta text`)),
  };
  if (body.includes('class="step-title"')) {
    const flow = flowPage(id, body);
    const lead = text(flow.lead);
    return {
      id,
      category,
      title,
      // Two sentences, as these leads start with a short one.
      desc: lead
        .split(/(?<=\.)\s/)
        .slice(0, 2)
        .join(' '),
      kicker: text(flow.kicker),
      heading: text(one(body, /<h1>([\s\S]*?)<\/h1>/, `${id}: heading`)),
      lead,
      stages: flow.stages.map(text),
      extra: flow.extra,
      html: flow.html,
      cta: callToAction,
    };
  }
  const hero = one(body, /<header class="hero">([\s\S]*?)<\/header>/, `${id}: hero`);
  const inner = one(hero, /<div class="wrap">([\s\S]*)<\/div>\s*$/, `${id}: hero content`);
  const leadEnd = /<p class="intro">[\s\S]*?<\/p>/.exec(inner);
  const start = body.indexOf('</header>', body.indexOf('<header class="hero">')) + 9;
  const html = restyle(body.slice(start, body.indexOf('<section class="cta"')));
  const lead = text(leadEnd[0]);
  const footer = /<footer>([\s\S]*?)<\/footer>/.exec(body);
  return {
    id,
    category,
    title,
    // The first sentence of the lead, for the card.
    desc: lead.split(/(?<=\.)\s/)[0],
    kicker: text(one(inner, /class="kicker">([\s\S]*?)</, `${id}: kicker`)),
    heading: text(one(inner, /<h1>([\s\S]*?)<\/h1>/, `${id}: heading`)),
    lead,
    /** The stages of the example request, for the card. */
    stages: [...inner.matchAll(/<span class="dot">\d+<\/span>([^<]+)<\/li>/g)].map((m) =>
      text(m[1]),
    ),
    /** The tracker of the example request. */
    extra: restyle(inner.slice(leadEnd.index + leadEnd[0].length)),
    html,
    cta: callToAction,
    ...(footer && { note: text(footer[1]) }),
  };
});

writeFileSync(
  out,
  `// Generated by scripts/use-cases.mjs from docs-src/workflow/use-cases. Do not edit.\nimport type { UseCaseStory } from '../../types';\n\nexport const useCaseStories: readonly UseCaseStory[] = ${JSON.stringify(pages, null, 2)};\n`,
);
console.log(`${pages.length} use cases → use-cases.generated.ts`);
