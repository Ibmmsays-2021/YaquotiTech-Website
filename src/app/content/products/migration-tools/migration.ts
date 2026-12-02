// The SDP Migration Tool page: all the data of an old ITSM platform, moved into ServiceDesk Plus. The request and
// the report are samples and say so.
import type { ProductMigration } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });
const pairs = (...en: readonly (readonly [string, string])[]) => ({ en, ar: en });

export const migration: ProductMigration = {
  seoTitle: both('SDP Migration Tool for ServiceDesk Plus'),
  seoDescription: both(
    'Move all your ITSM data into ServiceDesk Plus: requests, problems, changes, assets, solutions and users, every file included, with proof nothing was lost.',
  ),
  // Non-breaking spaces keep each promise on one line.
  heading: both('All your data. Every file. Zero leakage.'),
  lead: both(
    'Move everything from your old ITSM platform into ManageEngine ServiceDesk Plus: requests, problems, changes, assets, contracts, solutions and users. Each arrives with its history, files and links, exactly as it was, with nothing left behind.',
  ),
  second: both('See the difference'),
  sample: {
    label: both('The same request after a standard import, and after the SDP Migration Tool'),
    note: both('A sample request, one of every record that moves'),
    number: both('Request 20418'),
    subject: both('VPN drops every morning'),
    fields: list('Closed', 'High', 'Network', 'Remote access'),
    dates: both('Created 12 Mar 2021 by Sara, closed by Khalid'),
    reset: both('Dates and owners often reset'),
    replies: list(
      'It disconnects at 8:00, I have to sign in again.',
      'Thanks for the recording. The profile is updated.',
    ),
    files: list('vpn-log.txt', 'approval.pdf'),
    video: both('screen-recording.mp4'),
    image: both('Screenshot in the description'),
    links: list('Problem 311', 'Change 87', 'Laptop LT-0092'),
  },
  claim: {
    title: both('You bought ServiceDesk Plus to move forward.'),
    desc: both('You should not have to leave any of your data behind to do it.'),
  },
  modules: {
    title: both('Everything moves, not only the tickets'),
    desc: both(
      'Every module of your old system comes across, with its history, its files and the links between them.',
    ),
    items: [
      {
        icon: 'inbox',
        title: both('Requests'),
        desc: both(
          'Incidents and service requests, with notes, conversations, worklogs and files.',
        ),
      },
      {
        icon: 'target',
        title: both('Problems'),
        desc: both('Root causes and workarounds, linked to their requests.'),
      },
      {
        icon: 'refresh',
        title: both('Changes and releases'),
        desc: both('Plans, approvals, stages and the records they touched.'),
      },
      {
        icon: 'hdd',
        title: both('Assets and CMDB'),
        desc: both('Hardware, software and configuration items, with their relationships.'),
      },
      {
        icon: 'file',
        title: both('Contracts and purchases'),
        desc: both('Contracts, vendors and purchase orders, with their documents.'),
      },
      {
        icon: 'book',
        title: both('Solutions'),
        desc: both('Knowledge base articles and topics, ready for technicians and requesters.'),
      },
      {
        icon: 'users',
        title: both('Users and technicians'),
        desc: both('Requesters, technicians, groups, departments and sites.'),
      },
      {
        icon: 'sliders',
        title: both('Your set-up'),
        desc: both('Categories, statuses, priorities and templates, mapped to your SDP.'),
      },
    ],
  },
  problem: {
    title: both('A standard import moves rows, not your whole system'),
    desc: both(
      'The built-in wizard loads CSV, XLS or XLSX files, one module at a time. A spreadsheet can carry a record’s fields, but not everything that surrounds it, or the links between modules.',
    ),
    sheet: {
      head: both('What a spreadsheet carries'),
      columns: list('ID', 'Subject', 'Status', 'Priority'),
      row: list('20418', 'VPN drops every morning', 'Closed', 'High'),
    },
    head: both('What gets lost or broken along the way'),
    items: [
      {
        icon: 'paperclip',
        title: both('Attachments'),
        desc: both(
          'Screenshots, log files, PDFs, signed forms and approval evidence stay behind in the old system.',
        ),
      },
      {
        icon: 'video',
        title: both('Videos and inline images'),
        desc: both('Recordings and images in descriptions do not come across.'),
      },
      {
        icon: 'message',
        title: both('Conversations and notes'),
        desc: both(
          'The back-and-forth between technicians and requesters is flattened or dropped.',
        ),
      },
      {
        icon: 'link',
        title: both('Relationships'),
        desc: both('Links between requests, problems, changes, assets and users can break.'),
      },
      {
        icon: 'target',
        title: both('Accuracy'),
        desc: both(
          'Dates, owners, statuses and custom fields shift or land in the wrong place during mapping.',
        ),
      },
    ],
    resultHead: both('And then'),
    results: list(
      'The new system starts with incomplete records',
      'The old tool keeps running, just to look things up',
      'Audit and compliance evidence is split across two places',
    ),
  },
  solution: {
    title: both('One engine, built for one outcome: zero migration leakage'),
    desc: both(
      'Every record and every file that leaves the old system is accounted for in the new one, and you get a report that proves it.',
    ),
    steps: [
      {
        icon: 'database',
        title: both('Reads'),
        desc: both('Directly from your old ITSM platform, not from a spreadsheet'),
      },
      {
        icon: 'layers',
        title: both('Writes'),
        desc: both('Module by module into SDP, with fields, history, conversations and files'),
      },
      {
        icon: 'check',
        title: both('Proves'),
        desc: both('Compares both sides after every run, count by count'),
      },
    ],
    report: {
      title: both('Migration report'),
      note: both('Sample'),
      head: list('What', 'Old system', 'SDP', 'Missing'),
      rows: [
        list('Requests', '42,318', '42,318', '0'),
        list('Problems and changes', '3,946', '3,946', '0'),
        list('Assets and CIs', '12,870', '12,870', '0'),
        list('Solutions', '865', '865', '0'),
        list('Users and technicians', '6,412', '6,412', '0'),
        list('Attachments and videos', '77,679', '77,679', '0'),
        list('Links between records', '11,260', '11,260', '0'),
      ],
      result: both('Every record and file accounted for'),
    },
  },
  capabilities: {
    title: both('Nothing left behind, nothing out of place'),
    groups: [
      { title: both('Everything moves'), desc: both('Every module, with its files and history') },
      { title: both('Everything stays true'), desc: both('The right place, date, owner and link') },
      { title: both('Everything is under control'), desc: both('Tested first, checked after') },
    ],
  },
  how: {
    title: both('Five steps, and a check before you go live'),
    desc: both('You see your own data in ServiceDesk Plus before the full move begins.'),
    gets: both('You get'),
    steps: [
      {
        icon: 'search',
        title: both('Assess'),
        desc: both(
          'We connect to your old ITSM, count records, modules and files, and agree on scope.',
        ),
        get: both('A free assessment'),
      },
      {
        icon: 'sliders',
        title: both('Map'),
        desc: both(
          'Modules, fields, statuses, categories, users and groups are mapped to your SDP configuration.',
        ),
        get: both('Your mapping, agreed'),
      },
      {
        icon: 'eye',
        title: both('Trial run'),
        desc: both('A sample migrates first, so your team can check records, files and videos.'),
        get: both('Your own data in SDP'),
      },
      {
        icon: 'layers',
        title: both('Full migration'),
        desc: both('All data moves, then a delta run catches anything created during cutover.'),
        get: both('Everything, up to date'),
      },
      {
        icon: 'check',
        title: both('Validate, go live'),
        desc: both('Both sides are compared count by count before you switch off the old system.'),
        get: both('The migration report'),
      },
    ],
  },
  compare: {
    title: both('Standard import vs SDP Migration Tool'),
    what: both('What moves'),
    standard: both('Standard CSV/XLS import'),
    tool: both('SDP Migration Tool'),
    rows: {
      fields: {
        what: both('Modules and fields'),
        standard: both('One module at a time, basic fields'),
        tool: both('Every module, standard and custom fields'),
      },
      files: {
        what: both('Attachments'),
        standard: both('Not included'),
        tool: both('Included, on the right record'),
      },
      videos: {
        what: both('Videos'),
        standard: both('Not included'),
        tool: both('Included'),
      },
      images: {
        what: both('Inline images'),
        standard: both('Lost'),
        tool: both('Preserved'),
      },
      talk: {
        what: both('Conversations and notes'),
        standard: both('Not included'),
        tool: both('Full history, in order'),
      },
      dates: {
        what: both('Original dates and owners'),
        standard: both('Often reset'),
        tool: both('Preserved'),
      },
      links: {
        what: both('Links between records'),
        standard: both('Broken'),
        tool: both('Kept intact'),
      },
      proof: {
        what: both('Proof of completeness'),
        standard: both('Manual checking'),
        tool: both('Validation report, zero leakage'),
      },
      cutover: {
        what: both('Cutover changes'),
        standard: both('Re-import by hand'),
        tool: both('Delta migration'),
      },
    },
  },
  who: {
    title: both('Who it is for'),
    items: [
      {
        icon: 'inbox',
        title: both('New to ServiceDesk Plus'),
        desc: both(
          'Organizations that just bought it and need all their data from the old ITSM tool.',
        ),
      },
      {
        icon: 'shield',
        title: both('Under audit or compliance'),
        desc: both('IT teams whose attachments and approvals are evidence that must be kept.'),
      },
      {
        icon: 'briefcase',
        title: both('Partners and resellers'),
        desc: both(
          'ManageEngine partners who want to deliver a clean, complete migration to their customers.',
        ),
      },
      {
        icon: 'layers',
        title: both('Several help desks, one SDP'),
        desc: both('Teams consolidating their help desks into one SDP instance.'),
      },
    ],
  },
  gain: {
    title: both('What you gain'),
    items: list(
      'Switch off the old system with confidence, with no second tool kept alive for lookups',
      'Technicians see every record’s full story on day one, so repeat issues are solved faster',
      'Audit evidence stays complete and in one place',
      'Less risk, less manual work and a shorter cutover window',
    ),
  },
  faq: {
    title: both('Questions before a move'),
    desc: both('Something else on your mind? Ask us.'),
    items: pairs(
      [
        'What can you move?',
        'All of it: requests, problems, changes and releases, assets and the CMDB, contracts and purchase orders, solutions, users and technicians, and your set-up, each with its files, history and links.',
      ],
      [
        'Can we see it before we decide?',
        'Yes. We run a free assessment and show you a trial migration in your own ServiceDesk Plus instance, so your team checks its own records, attachments and videos first.',
      ],
      [
        'What about records created during the move?',
        'After the full migration, a delta run catches up on the records created during cutover.',
      ],
      [
        'How do we know that nothing is missing?',
        'After every run, record counts, file counts and spot checks are compared between the old system and SDP. You receive a migration report before you switch off the old system.',
      ],
      ['Where does our data go?', 'It moves directly between your systems, under your control.'],
      [
        'Which platforms can you move us from?',
        'Tell us which ITSM platform you are leaving, and roughly how much data and how many files you have. The free assessment tells you what can be moved and how.',
      ],
    ),
  },
  cta: {
    title: both('Start your migration'),
    desc: both(
      'Tell us which ITSM platform you are leaving and roughly how much data and how many files you have. We will run a free assessment and show you a trial migration in your own ServiceDesk Plus instance.',
    ),
  },
  note: both(
    'ManageEngine and ServiceDesk Plus are trademarks of Zoho Corporation. Yaquoti Tech is independent and is not affiliated with or endorsed by ManageEngine or Zoho Corporation.',
  ),
};
