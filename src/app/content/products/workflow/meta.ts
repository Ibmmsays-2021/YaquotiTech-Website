// workflow: identity used by menus, footer, product rows and the contact dialog.
// Kept separate from product.ts so every page doesn't download the full docs content.
import type { ProductMeta } from '../../types';

export const workflowMeta: ProductMeta = {
  id: 'workflow',
  icon: 'workflow',
  name: {
    en: 'Yaquoti Workflow',
    ar: 'ياقوتي Workflow',
  },
  tagline: {
    en: 'Any process. Any field. No code.',
    ar: 'Any process. Any field. No code.',
  },
  summary: {
    en: 'A no-code workflow builder that fits every field of business, connects to your systems and runs the work by itself.',
    ar: 'A no-code workflow builder that fits every field of business, connects to your systems and runs the work by itself.',
  },
  logo: {
    src: 'assets/logos/yaquoti-workflow.png',
    src2x: 'assets/logos/yaquoti-workflow@2x.png',
    width: 132,
    height: 36,
  },
  tryUrl: 'https://workflow-qa.azurewebsites.net/',
};
