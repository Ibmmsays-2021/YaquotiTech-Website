import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { IconName, Text } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

export interface CrossLink {
  readonly icon: IconName;
  readonly name: Text;
  readonly desc: Text;
  readonly path: string;
}

/** Three cards that lead from the products to the services, and back. */
@Component({
  selector: 'app-cross-links',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <ul role="list">
      @for (x of items(); track x.path) {
        <li>
          <span class="ico"><app-icon [name]="x.icon" [size]="24" /></span>
          <h3>
            <a [routerLink]="i18n.link(x.path)" translate="no">{{ i18n.t(x.name) }}</a>
          </h3>
          <p>{{ i18n.t(x.desc) }}</p>
          <span class="more" aria-hidden="true"
            >{{ i18n.t(ui.common.learnMore) }} <app-icon name="arrow" [size]="16"
          /></span>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    li {
      position: relative;
      display: flex;
      flex-direction: column;
      padding: 28px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: var(--bg);
      transition: border-color var(--dur);
    }
    :host(.plain) li {
      background: var(--surface);
    }
    li:hover {
      border-color: var(--primary-400);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 54px;
      height: 54px;
      border-radius: 17px;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    h3 {
      margin-block: 18px 4px;
      font-size: 1.25rem;
    }
    a {
      color: var(--text);
      text-decoration: none;
    }
    a::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 22px;
    }
    a:focus-visible {
      outline: none;
    }
    a:focus-visible::after {
      outline: 2px solid var(--focus);
      outline-offset: -3px;
    }
    p {
      margin: 0 0 20px;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .more {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-block-start: auto;
      color: var(--link);
      font-weight: 600;
    }
    @media (max-width: 900px) {
      ul {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class CrossLinks {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  readonly items = input.required<readonly CrossLink[]>();
}
