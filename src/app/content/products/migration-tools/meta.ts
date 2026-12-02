// migration-tools: identity used by menus, footer, product rows and the contact dialog.
// No logo yet (add `logo` here). The id stays "migration-tools", so its addresses do not change.
import type { ProductMeta } from '../../types';

export const migrationToolsMeta: ProductMeta = {
  id: 'migration-tools',
  icon: 'refresh',
  // Non-breaking spaces keep the product name on one line.
  name: { en: 'SDP Migration Tool', ar: 'SDP Migration Tool' },
  tagline: {
    en: 'All your data. Every file. Zero leakage.',
    ar: 'All your data. Every file. Zero leakage.',
  },
  summary: {
    en: 'A migration engine that moves all your ITSM data into ServiceDesk Plus: requests, problems, changes, assets and more, every file included.',
    ar: 'A migration engine that moves all your ITSM data into ServiceDesk Plus: requests, problems, changes, assets and more, every file included.',
  },
  // Its own site is off until its docs, pricing and other pages have real content.
  onePage: true,
};
