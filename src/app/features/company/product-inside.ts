import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { IconName, Product, ProductPitch, Text } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';

interface Door {
  readonly path: string;
  readonly icon: IconName;
  readonly label: Text;
  /** Counted from the content, so it is never out of date. */
  readonly fact: string;
  readonly desc: Text;
}

/** The parts of the product's own site, each with one fact about it, for a product with a pitch. */
@Component({
  selector: 'app-product-inside',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SectionHeader],
  template: `
    <section class="section" aria-labelledby="h-inside">
      <div class="container">
        <app-section-header
          headingId="h-inside"
          [heading]="i18n.t(words().title)"
          [desc]="i18n.t(words().desc)"
        />
        <ul role="list">
          @for (d of doors(); track d.path) {
            <li>
              <p class="top">
                <app-icon [name]="d.icon" [size]="18" />
                <a [routerLink]="i18n.link('systems/' + product().id + '/' + d.path)">{{
                  i18n.t(d.label)
                }}</a>
                <app-icon class="go flip-rtl" name="arrow" [size]="18" />
              </p>
              <p class="fact">{{ d.fact }}</p>
              <p class="desc">{{ i18n.t(d.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    /* One panel; the hairlines between its cells are the gaps. */
    ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1px;
      margin: 0;
      padding: 0;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--border);
      list-style: none;
      overflow: hidden;
    }
    li {
      position: relative;
      padding: 28px 32px 32px;
      background: var(--surface);
      transition: background var(--dur);
    }
    li:hover {
      background: var(--primary-50);
    }
    .top {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0;
      color: var(--primary-700);
    }
    a {
      color: var(--text);
      font-weight: 600;
      text-decoration: none;
    }
    /* The whole cell is the link. */
    a::after {
      content: '';
      position: absolute;
      inset: 0;
    }
    a:focus-visible {
      outline: none;
    }
    a:focus-visible::after {
      outline: 2px solid var(--focus);
      outline-offset: -4px;
      border-radius: 16px;
    }
    .go {
      margin-inline-start: auto;
      color: var(--text-muted);
      transition:
        translate var(--dur) var(--ease),
        color var(--dur);
    }
    li:hover .go {
      translate: 4px 0;
      color: var(--primary-700);
    }
    :host-context([dir='rtl']) li:hover .go {
      translate: -4px 0;
    }
    .fact {
      margin: 24px 0 0;
      color: var(--text);
      font-size: clamp(2rem, 1.5rem + 1.6vw, 2.75rem);
      font-weight: 600;
      letter-spacing: -0.03em;
      line-height: 1.1;
    }
    .desc {
      margin: 8px 0 0;
      max-width: 34ch;
      color: var(--text-body);
      text-wrap: pretty;
    }
    @media (max-width: 900px) {
      ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      li {
        padding: 22px 20px 24px;
      }
    }
    @media (max-width: 560px) {
      ul {
        grid-template-columns: minmax(0, 1fr);
      }
      .fact {
        margin-block-start: 12px;
      }
    }
  `,
})
export class ProductInside {
  protected readonly i18n = inject(I18n);

  readonly product = input.required<Product>();
  readonly words = input.required<ProductPitch['inside']>();

  protected readonly doors = computed<readonly Door[]>(() => {
    const p = this.product();
    const w = this.words();
    const endpoints = p.api.groups.reduce((n, g) => n + g.endpoints.length, 0);
    return [
      {
        path: 'docs',
        icon: 'book',
        label: ui.productNav.docs,
        fact: `${p.docs.modules.length}`,
        desc: w.docs,
      },
      {
        path: 'use-cases',
        icon: 'target',
        label: ui.productNav.useCases,
        fact: `${p.useCases.stories?.length ?? p.useCases.items.length}`,
        desc: w.useCases,
      },
      {
        path: 'upcoming',
        icon: 'zap',
        label: ui.productNav.upcoming,
        fact: `${p.upcoming.items.length}`,
        desc: w.upcoming,
      },
      {
        path: 'apis',
        icon: 'code',
        label: ui.productNav.apis,
        fact: `${endpoints}`,
        desc: w.apis,
      },
      {
        path: 'pricing',
        icon: 'tag',
        label: ui.productNav.pricing,
        fact: `${(p.pricing.tiers ?? p.pricing.plans).length}`,
        desc: w.pricing,
      },
      {
        path: 'release-notes',
        icon: 'file',
        label: ui.productNav.releaseNotes,
        fact: p.releases[0] ? `v${p.releases[0].version}` : '',
        desc: p.releases[0]?.title ?? w.docs,
      },
    ];
  });
}
