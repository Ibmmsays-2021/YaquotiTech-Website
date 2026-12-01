import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { about } from '../../content/company';
import { PRODUCT_CATALOG } from '../../content/products/catalog';
import { SERVICES } from '../../content/services';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** What people told us, beside the product or the service that came of it. */
@Component({
  selector: 'app-said-built',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <div class="heads" aria-hidden="true">
      <span>{{ i18n.t(words.you) }}</span>
      <span></span>
      <span>{{ i18n.t(words.we) }}</span>
    </div>
    <ul role="list">
      @for (x of items; track x.path) {
        <li>
          <p class="quote">
            <span class="visually-hidden">{{ i18n.t(words.you) }}: </span>“{{ i18n.t(x.quote) }}”
          </p>
          <span class="road" aria-hidden="true"
            ><i><app-icon name="arrow" [size]="18" /></i
          ></span>
          <a [routerLink]="i18n.link(x.path)">
            <span class="ico"><app-icon [name]="x.icon" [size]="24" /></span>
            <span class="built">
              <span class="visually-hidden">{{ i18n.t(words.we) }}: </span>
              <strong translate="no">{{ i18n.t(x.name) }}</strong>
              <span>{{ i18n.t(x.summary) }}</span>
            </span>
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    .heads,
    li {
      display: grid;
      grid-template-columns: minmax(0, 0.85fr) 90px minmax(0, 1.15fr);
      align-items: center;
    }
    .heads {
      margin-block-end: 14px;
      color: var(--text-muted);
      font-size: 0.9375rem;
      font-weight: 600;
    }
    ul {
      display: grid;
      gap: 16px;
    }
    /* A speech bubble: its corner points to the person who said it. */
    .quote {
      margin: 0;
      padding: 22px 26px;
      border: 1px solid var(--border);
      border-radius: 22px 22px 22px 5px;
      background: var(--surface);
      color: var(--text);
      font-size: clamp(1.0625rem, 0.95rem + 0.5vw, 1.3125rem);
      font-weight: 500;
      line-height: 1.35;
      text-wrap: balance;
    }
    .road {
      position: relative;
      display: grid;
      place-items: center;
      height: 100%;
      color: var(--primary-700);
    }
    .road::before {
      content: '';
      position: absolute;
      inset-block-start: 50%;
      inset-inline: 0;
      border-block-start: 2px dashed var(--primary-300);
    }
    .road i {
      position: relative;
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--primary-100);
    }
    :host-context([dir='rtl']) .road i {
      scale: -1 1;
    }
    a {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 20px;
      align-items: center;
      height: 100%;
      padding: 20px 26px 20px 20px;
      border: 1px solid var(--primary-200);
      border-radius: 22px;
      background: var(--primary-50);
      color: var(--text-body);
      text-decoration: none;
      transition:
        border-color var(--dur),
        box-shadow var(--dur);
    }
    a:hover {
      border-color: var(--primary-400);
      box-shadow: 0 24px 48px -28px rgb(30 26 74 / 0.32);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 60px;
      height: 60px;
      border-radius: 18px;
      background: linear-gradient(140deg, var(--color-primary), var(--primary-800));
      color: #fff;
    }
    .built {
      display: grid;
      line-height: 1.5;
    }
    strong {
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 600;
    }
    @media (max-width: 860px) {
      .heads {
        display: none;
      }
      ul {
        gap: 28px;
      }
      li {
        grid-template-columns: minmax(0, 1fr);
      }
      .road {
        height: 34px;
      }
      .road::before {
        inset-block: 0;
        inset-inline: 50% auto;
        border-block-start: 0;
        border-inline-start: 2px dashed var(--primary-300);
      }
      .road i {
        width: 30px;
        height: 30px;
        rotate: 90deg;
      }
      a {
        gap: 16px;
        padding: 18px;
      }
      .ico {
        width: 52px;
        height: 52px;
        border-radius: 16px;
      }
    }
  `,
})
export class SaidBuilt {
  protected readonly i18n = inject(I18n);
  protected readonly words = about.said;

  protected readonly items = about.said.items.flatMap((x) => {
    if (x.kind === 'product') {
      const p = PRODUCT_CATALOG.find((m) => m.id === x.id);
      return p
        ? [
            {
              quote: x.quote,
              icon: p.icon,
              name: p.name,
              summary: p.summary,
              path: `products/${p.id}`,
            },
          ]
        : [];
    }
    const s = SERVICES.find((m) => m.id === x.id);
    return s
      ? [
          {
            quote: x.quote,
            icon: s.icon,
            name: s.title,
            summary: s.summary,
            path: `services/${s.id}`,
          },
        ]
      : [];
  });
}
