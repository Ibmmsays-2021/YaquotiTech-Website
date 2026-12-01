// request-hub: identity used by menus, footer, product rows and the contact dialog. No logo yet.
import type { ProductMeta } from '../../types';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });

export const requestHubMeta: ProductMeta = {
  id: 'request-hub',
  icon: 'layout',
  name: both('Centralized Request Hub'),
  tagline: both('One door. Every service. Your brand.'),
  summary: both(
    'A plug-and-play portal that gathers the requests of all your systems, live, in your company’s identity.',
  ),
  onePage: true,
};
