import { SITE_ORIGIN } from './config';

/** Schema.org descriptions of what a page is about, for search engines. */
const CONTEXT = 'https://schema.org';
const ID = `${SITE_ORIGIN}/#organization`;
const publisher = { '@id': ID };

export const organization = (name: string, description: string, email: string) => ({
  '@context': CONTEXT,
  '@type': 'Organization',
  '@id': ID,
  name,
  url: `${SITE_ORIGIN}/en`,
  logo: `${SITE_ORIGIN}/assets/logos/yaquoti-tech@2x.png`,
  description,
  email,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email,
    availableLanguage: ['en', 'ar'],
  },
});

export const website = (name: string) => ({
  '@context': CONTEXT,
  '@type': 'WebSite',
  name,
  url: `${SITE_ORIGIN}/en`,
  inLanguage: 'en',
  publisher,
});

export const software = (name: string, path: string, description: string, image?: string) => ({
  '@context': CONTEXT,
  '@type': 'SoftwareApplication',
  name,
  url: `${SITE_ORIGIN}${path}`,
  description,
  ...(image ? { image: `${SITE_ORIGIN}${image}` } : {}),
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  publisher,
});

export const service = (name: string, path: string, description: string) => ({
  '@context': CONTEXT,
  '@type': 'Service',
  name,
  serviceType: name,
  url: `${SITE_ORIGIN}${path}`,
  description,
  provider: publisher,
});

export const faqPage = (items: readonly (readonly [string, string])[]) => ({
  '@context': CONTEXT,
  '@type': 'FAQPage',
  mainEntity: items.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

/** The pages that a list page leads to. */
export const itemList = (items: readonly { readonly name: string; readonly path: string }[]) => ({
  '@context': CONTEXT,
  '@type': 'ItemList',
  itemListElement: items.map((x, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: x.name,
    url: `${SITE_ORIGIN}${x.path}`,
  })),
});
