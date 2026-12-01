// UI/UX customization. The areas, steps and care plan come from the company's
// "UI/UX Customization" sheet (v2).
import type { Service } from '../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });
const list = (...en: readonly string[]) => ({ en, ar: en });

export const customization: Service = {
  id: 'customization',
  seoTitle: both('ServiceDesk Plus customization and branding'),
  seoDescription: both(
    'We turn ManageEngine ServiceDesk Plus, or any other portal, into your own brand: login, colours, fonts, dashboards and print, in Arabic and English.',
  ),
  icon: 'palette',
  title: both('Customization'),
  summary: both('Your brand on ServiceDesk Plus, or any other portal your people use.'),
  lead: both(
    'We turn ServiceDesk Plus, or any other portal, into a branded experience that carries your identity from the first login screen to the last printed form, with Arabic and right-to-left layouts built in.',
  ),
  coverHead: both('Seven areas, tailored to your brand'),
  cover: [
    {
      icon: 'login',
      title: both('Login and logout'),
      desc: both('Your logo, background and layout.'),
    },
    {
      icon: 'droplet',
      title: both('Colours and styling'),
      desc: both('Your colour scheme across the interface.'),
    },
    {
      icon: 'type',
      title: both('Fonts and RTL'),
      desc: both('Corporate or Arabic fonts, and right-to-left layouts.'),
    },
    {
      icon: 'grid',
      title: both('Icon libraries'),
      desc: both('Branded icons for catalog, templates, assets and spaces, and chatbot avatars.'),
    },
    {
      icon: 'layout',
      title: both('Portal dashboards'),
      desc: both('A branded self-service home page with search and announcements.'),
    },
    {
      icon: 'printer',
      title: both('Print templates'),
      desc: both('Branded purchase-order and license-expiry documents.'),
    },
    {
      icon: 'layers',
      title: both('ESM portals'),
      desc: both('Banners and illustrations for IT, HR and Facilities.'),
    },
  ],
  phasesHead: both('Six steps, from brief to handover'),
  phases: [
    { title: both('Discovery'), desc: both('Brand assets, roles and pain points.') },
    { title: both('Design'), desc: both('Mockups for your approval.') },
    { title: both('Build'), desc: both('On a staging copy, never live first.') },
    { title: both('Review'), desc: both('You test, we fix what you flag.') },
    { title: both('Go-live'), desc: both('Deployed after a backup.') },
    { title: both('Handover'), desc: both('A guide and admin training.') },
  ],
  deliversHead: both('What you get'),
  delivers: list(
    'Your brand on every screen your users see',
    'Arabic fonts and right-to-left layouts',
    'Mockups to approve, and a staging copy to test',
    'A guide and admin training',
    'A care plan for upgrades',
  ),
  custom: {
    heading: both('Make your portal feel like yours'),
    action: both('Show us your portal'),
    kit: {
      label: both('Try it: a sample portal in different brands'),
      colours: both('Colours'),
      type: both('Type'),
    },
    what: {
      title: both('What is customization?'),
      desc: both(
        'A portal you buy looks like its maker. Customization makes it look like you. We work on the visual layer, what people see and touch, and leave the rest alone.',
      ),
      changesHead: both('What changes'),
      changes: list(
        'The login and logout pages',
        'Colours, fonts and icons',
        'The home page and dashboards',
        'Banners, illustrations and printed forms',
        'The direction of the layout, for Arabic',
      ),
      staysHead: both('What stays the same'),
      stays: list(
        'Your data and your users',
        'Your processes and settings',
        'The system itself, and its updates',
      ),
    },
    works: {
      title: both('ServiceDesk Plus, or the portal you have'),
      items: [
        {
          icon: 'inbox',
          title: both('ManageEngine ServiceDesk Plus'),
          desc: both(
            'From the login page and the requester portal to a portal for each department and the documents you print.',
          ),
        },
        {
          icon: 'globe',
          title: both('Any other portal'),
          desc: both(
            'Another service desk, an intranet, or a portal for employees, customers or suppliers. Show it to us, and we will tell you what can be changed.',
          ),
        },
      ],
    },
    care: {
      title: both('Built to survive upgrades'),
      desc: both(
        'Our work stays on the visual layer, so your branding holds up when ManageEngine releases an update. Our care plan covers:',
      ),
      items: list(
        'Backup and version history of every customized file',
        'A regression check after each upgrade',
        'Fast fixes and branding updates',
      ),
    },
    cta: {
      title: both('What should your portal look like?'),
      desc: both('Send us your brand guidelines and a link or a picture of the portal.'),
    },
    note: both(
      'ManageEngine and ServiceDesk Plus are trademarks of Zoho Corporation. Yaquoti Tech is an independent service provider and is not affiliated with or endorsed by ManageEngine or Zoho Corporation.',
    ),
  },
};
