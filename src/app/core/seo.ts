import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { brand } from '../content/ui';
import { DEFAULT_OG_IMAGE, SITE_ORIGIN } from './config';
import { I18n } from './i18n';

export interface PageSeo {
  /** Page title without the brand suffix. Omit on the home page. */
  readonly title?: string;
  readonly description: string;
  /** Path after the language segment: '' for home, 'products/workflow', … */
  readonly path: string;
  readonly noindex?: boolean;
  /** Structured data (schema.org) describing the page. */
  readonly jsonLd?: readonly object[];
  /** The share image, from the site's root; the company's without it. */
  readonly image?: string;
}

/** Longer titles are cut in search results, so they go without the brand suffix. */
const MAX_TITLE = 62;
const MAX_DESCRIPTION = 160;

/** Plain spaces: the text on the page may keep words together with other ones. */
const plain = (s: string) => s.replace(/\u00a0/g, ' ').trim();

/** Whole words, up to the length search results show. */
function summary(s: string): string {
  const text = plain(s);
  if (text.length <= MAX_DESCRIPTION) return text;
  return `${text
    .slice(0, MAX_DESCRIPTION - 1)
    .replace(/\s+\S*$/, '')
    .replace(/[,;:.]$/, '')}…`;
}

/** Title, description, canonical, hreflang alternates and Open Graph for each page. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly titleService = inject(Title);
  private readonly i18n = inject(I18n);

  set(page: PageSeo): void {
    const lang = this.i18n.lang();
    const name = plain(this.i18n.t(brand.name));
    const own = page.title ? plain(page.title) : '';
    const full = own ? `${own} · ${name}` : `${name} — ${this.i18n.t(brand.tagline)}`;
    const title = own && (full.length > MAX_TITLE || own.includes(name)) ? own : full;
    const description = summary(page.description);
    const image = `${SITE_ORIGIN}${page.image ?? DEFAULT_OG_IMAGE}`;
    const url = `${SITE_ORIGIN}/${page.path}`;

    this.titleService.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: page.noindex ? 'noindex' : 'index, follow' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:site_name', content: name });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'ar' ? 'ar_AR' : 'en_US' });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:image:secure_url', content: image });
    this.meta.updateTag({
      property: 'og:image:type',
      content: image.endsWith('.png') ? 'image/png' : 'image/jpeg',
    });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: title });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    this.doc.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
    for (const data of page.jsonLd ?? []) this.addData(data, 'data-seo');
    this.addLink({ rel: 'canonical', href: url });
    if (!page.noindex) {
      // One English site: every visitor gets the same page.
      this.addLink({ rel: 'alternate', hreflang: 'en', href: url });
      this.addLink({ rel: 'alternate', hreflang: 'x-default', href: url });
    }
  }

  /** The path to the page, as search results show it. Called by the breadcrumbs of a page. */
  breadcrumbs(items: readonly { readonly label: string; readonly link?: string }[]): void {
    this.clearBreadcrumbs();
    this.addData(
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((x, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: plain(x.label),
          ...(x.link ? { item: `${SITE_ORIGIN}${x.link}` } : {}),
        })),
      },
      'data-crumbs',
    );
  }

  clearBreadcrumbs(): void {
    this.doc.head.querySelectorAll('[data-crumbs]').forEach((el) => el.remove());
  }

  private addData(data: object, mark: string): void {
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute(mark, '');
    // "<" is escaped so the text can never close the script element.
    script.textContent = JSON.stringify(data)
      .replace(/</g, '\\u003c')
      .replace(/\u00a0/g, ' ');
    this.doc.head.appendChild(script);
  }

  private addLink(attrs: Record<string, string>): void {
    const link = this.doc.createElement('link');
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
    link.setAttribute('data-seo', '');
    this.doc.head.appendChild(link);
  }
}
