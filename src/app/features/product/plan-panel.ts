import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Pricing, PricingTier } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** Everything a plan includes, in groups: opened from the plan's card, across all of them. */
@Component({
  selector: 'app-plan-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    @let w = pricing().words!;
    <div class="fold">
      <section class="box" [id]="panelId()" [attr.aria-label]="i18n.t(plan().name)">
        <header>
          <span class="ico"><app-icon [name]="plan().icon" [size]="24" /></span>
          <div class="title">
            <h3>{{ i18n.t(plan().name) }}</h3>
            <p aria-live="polite">{{ i18n.f(w.count, count() + '') }}</p>
          </div>
          @if (canFilter()) {
            <div class="filter" role="group" [attr.aria-label]="i18n.t(w.show)">
              <button type="button" [attr.aria-pressed]="!onlyNew()" (click)="onlyNew.set(false)">
                {{ i18n.t(w.everything) }}
              </button>
              <button type="button" [attr.aria-pressed]="onlyNew()" (click)="onlyNew.set(true)">
                {{ i18n.t(w.only) }}
              </button>
            </div>
          }
          <button
            type="button"
            class="close"
            [attr.aria-label]="i18n.t(ui.nav.close)"
            (click)="closed.emit()"
          >
            <app-icon name="x" [size]="20" />
          </button>
        </header>
        <div class="groups">
          @for (g of groups(); track g.title.en; let i = $index) {
            <div class="group" [style.--i]="i">
              <h4>
                <app-icon [name]="g.icon" [size]="18" />{{ i18n.t(g.title) }}
                @if (g.isNew && canFilter()) {
                  <em>{{ i18n.t(w.new) }}</em>
                }
              </h4>
              <ul role="list">
                @for (x of g.items; track x.label.en) {
                  <li>
                    <app-icon
                      [name]="plan().custom ? 'sliders' : 'check'"
                      [size]="16"
                      [stroke]="2.25"
                    />
                    <a [routerLink]="base() + '/' + x.path">{{ i18n.t(x.label) }}</a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>
      </section>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    /* It opens by its own height. */
    .fold {
      display: grid;
      grid-template-rows: 1fr;
      animation: unfold 380ms var(--ease);
    }
    :host(.leaving) .fold {
      animation: unfold 240ms var(--ease) reverse both;
    }
    @keyframes unfold {
      from {
        grid-template-rows: 0fr;
        opacity: 0;
      }
    }
    .box {
      position: relative;
      min-height: 0;
      border: 1px solid var(--primary-300);
      border-radius: 24px;
      background: var(--surface);
      box-shadow: 0 32px 64px -36px rgb(30 26 74 / 0.4);
      overflow: hidden;
    }
    header {
      display: flex;
      flex-wrap: wrap;
      gap: 14px 18px;
      align-items: center;
      padding: 22px 28px;
      border-block-end: 1px solid var(--border);
      background: var(--primary-50);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 50px;
      height: 50px;
      border-radius: 16px;
      background: linear-gradient(140deg, var(--color-primary), var(--primary-800));
      color: #fff;
    }
    .title {
      margin-inline-end: auto;
    }
    h3 {
      font-size: 1.375rem;
      line-height: 1.2;
    }
    p {
      margin: 2px 0 0;
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    .filter {
      display: flex;
      gap: 4px;
      padding: 4px;
      border: 1px solid var(--border-strong);
      border-radius: 12px;
      background: var(--surface);
    }
    .filter button {
      padding: 7px 15px;
      border: 0;
      border-radius: 9px;
      background: none;
      color: var(--text-body);
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 600;
      cursor: pointer;
    }
    .filter button[aria-pressed='true'] {
      background: var(--primary-600);
      color: #fff;
    }
    .close {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 50%;
      background: none;
      color: var(--text-muted);
      cursor: pointer;
    }
    .close:hover {
      background: var(--primary-100);
      color: var(--text);
    }
    /* Columns that fill from the top, so groups of different lengths leave no holes. */
    .groups {
      columns: 4 240px;
      column-gap: 32px;
      padding: 28px 28px 4px;
    }
    .group {
      break-inside: avoid;
      padding-block-end: 26px;
      animation: rise 360ms var(--ease) both;
      animation-delay: calc(var(--i) * 28ms + 90ms);
    }
    @keyframes rise {
      from {
        opacity: 0;
        translate: 0 8px;
      }
    }
    h4 {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0 0 12px;
      color: var(--text);
      font-size: 1rem;
      font-weight: 600;
      line-height: 1.3;
    }
    h4 app-icon {
      flex: none;
      color: var(--primary-700);
    }
    em {
      padding: 1px 9px;
      border-radius: 99px;
      background: var(--status-green-bg);
      color: var(--status-green-fg);
      font-size: 0.75rem;
      font-style: normal;
      font-weight: 600;
      white-space: nowrap;
    }
    ul {
      display: grid;
      gap: 8px;
    }
    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 10px;
      font-size: 0.9375rem;
      line-height: 1.45;
    }
    li app-icon {
      margin-block-start: 3px;
      color: var(--status-green-fg);
    }
    a {
      color: var(--text-body);
      text-decoration: none;
    }
    a:hover {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    @media (max-width: 680px) {
      header {
        padding: 18px;
      }
      .filter {
        order: 1;
        width: 100%;
      }
      .filter button {
        flex: 1;
        padding-inline: 6px;
        font-size: 0.875rem;
      }
      .groups {
        padding: 22px 20px 0;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .fold,
      :host(.leaving) .fold,
      .group {
        animation: none;
      }
    }
  `,
})
export class PlanPanel {
  protected readonly i18n = inject(I18n);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly ui = ui;

  readonly plan = input.required<PricingTier>();
  /** Its place in the plans. */
  readonly level = input.required<number>();
  readonly pricing = input.required<Pricing>();
  readonly base = input.required<string>();
  readonly panelId = input.required<string>();
  readonly closed = output<void>();

  protected readonly onlyNew = signal(false);
  protected readonly canFilter = computed(() => this.level() > 0 && !this.plan().custom);

  protected readonly groups = computed(() =>
    (this.pricing().groups ?? [])
      .filter((g) => this.plan().custom || g.level <= this.level())
      .map((g) => ({ ...g, isNew: g.level === this.level() }))
      .filter((g) => g.isNew || !this.onlyNew())
      // What the plan adds comes first.
      .sort((a, b) => (this.canFilter() ? Number(b.isNew) - Number(a.isNew) : 0)),
  );
  protected readonly count = computed(() => this.groups().reduce((n, g) => n + g.items.length, 0));

  constructor() {
    // Opened below the fold of a small screen, it comes into view.
    afterNextRender(() => {
      const el = this.host.nativeElement;
      setTimeout(() => {
        const r = el.getBoundingClientRect();
        if (r.top > innerHeight - 260) {
          scrollBy({ top: r.top - innerHeight * 0.4, behavior: 'smooth' });
        }
      }, 120);
    });
  }
}
