import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  type IsActiveMatchOptions,
} from '@angular/router';
import { filter, map } from 'rxjs';
import type { Product } from '../../../content/types';
import { ui } from '../../../content/ui';
import { I18n } from '../../../core/i18n';
import { METHOD_TONE } from '../api-endpoint/api-endpoint';
import { Icon } from '../icon/icon';

/**
 * The API reference tree: the start page's sections, then one branch per module with its endpoints.
 * Branches are open, and can be closed. Looks like the docs sidebar.
 */
@Component({
  selector: 'app-api-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, Icon],
  template: `
    <button
      type="button"
      class="toggle"
      [attr.aria-expanded]="openMobile()"
      aria-controls="api-nav"
      (click)="openMobile.set(!openMobile())"
    >
      <app-icon name="menu" [size]="18" /> {{ i18n.t(ui.ref.browseReference) }}
    </button>
    <div id="api-nav" class="panel" [class.open]="openMobile()">
      <nav [attr.aria-label]="i18n.t(ui.ref.referenceNav)">
        <ul class="tree" role="list">
          @for (s of sections; track s.label) {
            <li>
              <a
                class="link top"
                [routerLink]="base()"
                [fragment]="s.fragment"
                routerLinkActive="active"
                [routerLinkActiveOptions]="exact"
                ariaCurrentWhenActive="page"
                (click)="openMobile.set(false)"
                ><app-icon [name]="s.icon" [size]="16" /><span>{{ i18n.t(s.label) }}</span></a
              >
            </li>
          }
          @for (g of groups(); track g.id) {
            <li>
              <button
                type="button"
                class="group"
                [attr.aria-expanded]="g.open"
                [attr.aria-controls]="g.open ? 'api-nav-' + g.id : null"
                (click)="toggle(g.id, g.open)"
              >
                <app-icon class="g-ico" [name]="g.icon" [size]="16" />
                <span>{{ i18n.t(g.title) }}</span>
                <app-icon class="chev" [class.open]="g.open" name="chevron" [size]="14" />
              </button>
              @if (g.open) {
                <ul class="leaves" role="list" [id]="'api-nav-' + g.id">
                  @for (e of g.endpoints; track e.id) {
                    <li>
                      <a
                        class="link"
                        [routerLink]="base() + '/' + e.id"
                        routerLinkActive="active"
                        ariaCurrentWhenActive="page"
                        (click)="openMobile.set(false)"
                        ><span>{{ i18n.t(e.title) }}</span
                        ><span [class]="'method tone-' + tone[e.method]" dir="ltr">{{
                          e.method
                        }}</span></a
                      >
                    </li>
                  }
                </ul>
              }
            </li>
          }
        </ul>
      </nav>
    </div>
  `,
  styles: `
    /* Same rhythm as the docs sidebar: a 16px icon, an 8px gap, then the text. */
    :host {
      --row-pad: 10px;
      --row-ico: 16px;
      --row-gap: 8px;
      --row-lh: 1.4;
      display: block;
    }
    .toggle {
      display: none;
    }
    .tree,
    .leaves {
      display: grid;
      gap: 4px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .group,
    .link {
      display: flex;
      align-items: flex-start;
      gap: var(--row-gap);
      width: 100%;
      padding: 8px var(--row-pad);
      border: 0;
      border-radius: var(--radius-sm);
      background: transparent;
      font: inherit;
      font-size: 0.8125rem;
      line-height: var(--row-lh);
      text-align: start;
      text-decoration: none;
    }
    .group > span,
    .link > span:first-of-type {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
      text-wrap: pretty;
    }
    .group > app-icon,
    .link > app-icon {
      flex: none;
      margin-block-start: calc((var(--row-lh) * 1em - var(--row-ico)) / 2);
      color: var(--text-muted);
    }
    .group > .chev {
      margin-block-start: calc((var(--row-lh) * 1em - 14px) / 2);
    }
    .group,
    .top {
      color: var(--text-body);
      font-weight: 500;
    }
    .group {
      cursor: pointer;
    }
    .group:hover,
    .link:hover {
      background: var(--navy-100);
      color: var(--text);
    }
    .group[aria-expanded='true'] {
      color: var(--text);
    }
    .group[aria-expanded='true'] .g-ico {
      color: var(--primary-700);
    }
    .leaves {
      margin: 1px 0 6px;
      margin-inline-start: calc(var(--row-pad) + var(--row-ico) / 2);
      padding-inline-start: calc(var(--row-ico) / 2 + var(--row-gap) - var(--row-pad) - 1px);
      border-inline-start: 1px solid var(--border);
    }
    .leaves .link {
      color: var(--text-muted);
    }
    .link.active,
    .leaves .link.active {
      background: color-mix(in srgb, var(--color-primary) 10%, var(--surface));
      color: var(--primary-800);
      font-weight: 500;
    }
    .link.active > app-icon {
      color: var(--primary-700);
    }
    .method {
      flex: none;
      padding: 1px 6px;
      border-radius: 5px;
      font-family: var(--font-mono);
      font-size: 0.625rem;
      font-weight: 700;
      line-height: 1.6;
    }
    .tone-sky {
      background: var(--status-sky-bg);
      color: var(--status-sky-fg);
    }
    .tone-green {
      background: var(--status-green-bg);
      color: var(--status-green-fg);
    }
    .tone-yellow {
      background: var(--status-yellow-bg);
      color: var(--status-yellow-fg);
    }
    .tone-red {
      background: var(--status-red-bg);
      color: var(--status-red-fg);
    }
    /* The chevron icon points down: turned to the reading direction while closed. */
    .chev {
      flex: none;
      transform: rotate(-90deg);
      transition: transform var(--dur) var(--ease);
    }
    :host-context([dir='rtl']) .chev {
      transform: rotate(90deg);
    }
    .chev.open,
    :host-context([dir='rtl']) .chev.open {
      transform: none;
    }
    @media (max-width: 960px) {
      .toggle {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 0 14px;
        border: 1px solid var(--border-strong);
        border-radius: var(--radius);
        background: var(--surface);
        font-weight: 600;
        font-size: 0.875rem;
        color: var(--text);
        cursor: pointer;
      }
      .panel {
        display: none;
        margin-block-start: 12px;
        padding: 16px;
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        background: var(--surface);
      }
      .panel.open {
        display: block;
      }
    }
  `,
})
export class ApiSidebar {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly tone = METHOD_TONE;
  readonly product = input.required<Product>();
  protected readonly openMobile = signal(false);

  protected readonly base = computed(() => this.i18n.link(`systems/${this.product().id}/apis`));

  /** The start page's sections. */
  protected readonly sections = [
    { label: ui.common.overview, icon: 'book', fragment: undefined },
    { label: ui.common.authentication, icon: 'lock', fragment: 'authentication' },
    { label: ui.ref.errors, icon: 'shield', fragment: 'errors' },
  ] as const;
  protected readonly exact: IsActiveMatchOptions = {
    paths: 'exact',
    fragment: 'exact',
    queryParams: 'ignored',
    matrixParams: 'ignored',
  };

  private readonly router = inject(Router);
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects.split(/[?#]/)[0]),
    ),
    { initialValue: this.router.url.split(/[?#]/)[0] },
  );

  /** Every branch is open. One closed by hand stays closed until you go into it. */
  private readonly closed = linkedSignal<string, ReadonlySet<string>>({
    source: this.path,
    computation: (path, prev) => {
      const here = this.product().api.groups.find((g) =>
        g.endpoints.some((e) => path === `${this.base()}/${e.id}`),
      );
      return new Set([...(prev?.value ?? [])].filter((id) => id !== here?.id));
    },
  });

  constructor() {
    // The tree is longer than the screen: bring the endpoint being read into view.
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterRenderEffect(() => {
      // By its address: the router marks the link as active only later.
      const active = host.querySelector<HTMLElement>(`.leaves a[href="${this.path()}"]`);
      if (!active || host.scrollHeight <= host.clientHeight) return;
      const a = active.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      if (a.top < h.top || a.bottom > h.bottom)
        host.scrollTop += a.top - h.top - (h.height - a.height) / 2;
    });
  }

  protected toggle(id: string, open: boolean): void {
    this.closed.update((c) => {
      const next = new Set(c);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  protected readonly groups = computed(() => {
    const closed = this.closed();
    return this.product().api.groups.map((g) => ({
      ...g,
      icon: g.icon ?? ('code' as const),
      open: !closed.has(g.id),
    }));
  });
}
