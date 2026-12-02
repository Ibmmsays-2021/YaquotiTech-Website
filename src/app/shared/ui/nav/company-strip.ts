import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../../core/i18n';
import { ui } from '../../../content/ui';
import { Icon } from '../icon/icon';

/**
 * The thin bar above a product site's header: the way back to Yaquoti Tech and its main pages.
 * It scrolls away with the page; the product header below it stays.
 */
@Component({
  selector: 'app-company-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <nav class="container strip" [attr.aria-label]="i18n.t(ui.nav.backToCompany)">
      <a class="back" [routerLink]="i18n.link()">
        <app-icon name="arrow-left" [size]="14" />
        <span
          >{{ i18n.t(ui.nav.partOf) }} <strong>{{ i18n.t(ui.nav.backToCompany) }}</strong></span
        >
      </a>
      <ul role="list">
        <li>
          <a [routerLink]="i18n.link('products')">{{ i18n.t(ui.nav.products) }}</a>
        </li>
        <li>
          <a [routerLink]="i18n.link('services')">{{ i18n.t(ui.nav.services) }}</a>
        </li>
        <li>
          <a [routerLink]="i18n.link('about')">{{ i18n.t(ui.nav.about) }}</a>
        </li>
      </ul>
    </nav>
  `,
  styles: `
    :host {
      display: block;
      background: var(--color-navy);
      color: var(--navy-200, #c9c7de);
      font-size: 0.8125rem;
    }
    .strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      min-height: 34px;
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 34px;
      color: inherit;
      text-decoration: none;
      transition: color var(--dur) var(--ease);
    }
    a:hover {
      color: #fff;
    }
    a:focus-visible {
      outline: 2px solid var(--primary-300);
      outline-offset: 2px;
    }
    .back strong {
      color: #fff;
      font-weight: 600;
    }
    :host-context([dir='rtl']) .back app-icon {
      transform: scaleX(-1);
    }
    ul {
      display: flex;
      gap: 20px;
      margin: 0;
      padding: 0;
    }
    /* On phones only the way back; the pages are in the menu. */
    @media (max-width: 640px) {
      ul {
        display: none;
      }
    }
  `,
})
export class CompanyStrip {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
}
