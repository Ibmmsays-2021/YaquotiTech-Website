import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../../core/seo';
import { Icon } from '../icon/icon';

export interface Crumb {
  readonly label: string;
  readonly link?: string;
}

@Component({
  selector: 'app-breadcrumbs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <nav [attr.aria-label]="label()">
      <ol role="list">
        @for (c of items(); track $index; let last = $last) {
          <li>
            @if (c.link && !last) {
              <a [routerLink]="c.link">{{ c.label }}</a>
              <app-icon class="sep" name="chevron" [size]="14" />
            } @else {
              <span aria-current="page">{{ c.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    ol {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px 10px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    li {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    a {
      color: var(--text-muted);
      text-decoration: none;
    }
    a:hover {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 4px;
    }
    /* The chevron points down; here it points the way. */
    .sep {
      color: var(--primary-400);
      rotate: -90deg;
    }
    :host-context([dir='rtl']) .sep {
      rotate: 90deg;
    }
    [aria-current] {
      padding: 3px 12px;
      border: 1px solid var(--primary-200);
      border-radius: 14px;
      background: var(--surface);
      color: var(--primary-800);
    }
  `,
})
export class Breadcrumbs {
  readonly items = input.required<readonly Crumb[]>();
  readonly label = input('Breadcrumb');

  constructor() {
    const seo = inject(Seo);
    effect(() => seo.breadcrumbs(this.items()));
    inject(DestroyRef).onDestroy(() => seo.clearBreadcrumbs());
  }
}
