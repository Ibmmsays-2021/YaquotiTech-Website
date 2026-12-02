import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { Pricing } from '../../content/types';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Button } from '../../shared/ui/button/button';
import { Icon } from '../../shared/ui/icon/icon';
import { PlanPanel } from './plan-panel';

/** The plans side by side. Each lists what it adds, and can open everything it includes. */
@Component({
  selector: 'app-plan-cards',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, Icon, PlanPanel],
  template: `
    @let w = pricing().words!;
    <ol role="list">
      @for (p of plans(); track p.id; let i = $index) {
        <li
          class="plan"
          [class.featured]="p.featured"
          [class.custom]="p.custom"
          [class.opened]="open() === i"
          [style.order]="i * 2"
        >
          <div class="head">
            <span class="ico"><app-icon [name]="p.icon" [size]="26" /></span>
            @if (p.featured) {
              <span class="tag">{{ i18n.t(w.tag) }}</span>
            }
          </div>
          <h2>{{ i18n.t(p.name) }}</h2>
          <p class="line">{{ i18n.t(p.line) }}</p>
          <p class="price">{{ i18n.t(w.price) }}</p>
          <button
            type="button"
            [appButton]="p.featured ? 'light' : 'secondary'"
            [attr.aria-label]="i18n.t(ui.nav.getInTouch) + ': ' + i18n.t(p.name)"
            (click)="contact.open({ topic: productId(), intent: 'pricing' })"
          >
            {{ i18n.t(ui.nav.getInTouch) }}
          </button>
          <p class="gets">
            @if (p.custom) {
              {{ i18n.t(w.custom) }}
            } @else if (p.before) {
              {{ i18n.f(w.all, i18n.t(p.before)) }}
            } @else {
              {{ i18n.t(w.has) }}
            }
          </p>
          <ul role="list">
            @for (x of i18n.t(p.highlights); track x) {
              <li>
                <app-icon name="check" [size]="18" [stroke]="2.25" />
                <span>{{ x }} </span>
              </li>
            }
          </ul>
          <button
            type="button"
            class="see"
            [attr.aria-expanded]="open() === i"
            [attr.aria-controls]="open() === i ? 'plan-' + p.id : null"
            (click)="toggle(i)"
          >
            <span
              >{{ i18n.t(w.see) }}<span class="visually-hidden">: {{ i18n.t(p.name) }}</span></span
            >
            <app-icon name="chevron" [size]="18" />
          </button>
        </li>
        @if (open() === i) {
          <li class="panel" [style.--o1]="i * 2 + 1" [style.--o2]="i < 2 ? 3 : 7">
            <app-plan-panel
              animate.leave="leaving"
              [plan]="p"
              [level]="i"
              [pricing]="pricing()"
              [base]="base()"
              [panelId]="'plan-' + p.id"
              (closed)="open.set(null)"
            />
          </li>
        }
      }
    </ol>
  `,
  styles: `
    p {
      margin: 0;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
    }
    /* Every part of a plan stands on the same line as that part of the plans beside it. */
    .plan {
      --accent: var(--primary-700);
      display: grid;
      grid-row: span 8;
      grid-template-rows: subgrid;
      row-gap: 0;
      align-content: start;
      padding: 28px 26px 30px;
      border: 1px solid var(--border);
      border-radius: 24px;
      background: var(--surface);
      color: var(--text-body);
    }
    /* The main plan: the dark one, a step above the others. */
    .plan.featured {
      --accent: var(--primary-300);
      border-color: var(--color-navy);
      background-color: var(--color-navy);
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-primary) 34%, transparent) 1.2px,
        transparent 1.6px
      );
      background-size: 24px 24px;
      box-shadow: 0 36px 72px -30px rgb(30 26 74 / 0.6);
      color: color-mix(in srgb, var(--color-navy) 18%, white);
    }
    .plan.custom {
      border-style: dashed;
      border-color: var(--primary-400);
      background: var(--primary-50);
    }
    .head {
      display: flex;
      align-items: center;
      min-height: 56px;
      justify-content: space-between;
      gap: 12px;
    }
    .ico {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 17px;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    .featured .ico {
      background: var(--color-primary);
      color: #fff;
    }
    .custom .ico {
      background: var(--surface);
    }
    .tag {
      padding: 4px 13px;
      border-radius: 99px;
      background: #fff;
      color: var(--primary-800);
      font-size: 0.8125rem;
      font-weight: 600;
    }
    h2 {
      margin-block: 20px 6px;
      font-size: 1.625rem;
    }
    .featured h2,
    .featured .price,
    .featured .gets {
      color: #fff;
    }
    .line {
      text-wrap: pretty;
    }
    .price {
      margin-block: 18px 16px;
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 600;
    }
    button {
      align-self: start;
      width: 100%;
    }
    .gets {
      margin-block: 24px 14px;
      color: var(--text);
      font-size: 0.9375rem;
      font-weight: 600;
    }
    ul {
      display: grid;
      gap: 11px;
      align-content: start;
    }
    ul li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 11px;
      line-height: 1.45;
    }
    ul app-icon {
      margin-block-start: 3px;
      color: var(--accent);
    }
    .plan {
      transition: box-shadow var(--dur);
    }
    .plan.opened {
      box-shadow: 0 0 0 3px var(--color-primary);
    }
    .see {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      align-self: end;
      margin-block-start: 20px;
      padding: 13px 16px;
      border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
      border-radius: 12px;
      background: color-mix(in srgb, var(--accent) 7%, transparent);
      color: var(--accent);
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 600;
      text-align: start;
      cursor: pointer;
      transition: background var(--dur);
    }
    .see:hover {
      background: color-mix(in srgb, var(--accent) 15%, transparent);
    }
    .see app-icon {
      flex: none;
      transition: rotate 240ms var(--ease);
    }
    .see[aria-expanded='true'] app-icon {
      rotate: 180deg;
    }
    /* Under the row of its plan, across all of it. */
    .panel {
      grid-column: 1 / -1;
      order: 7;
    }
    @media (max-width: 1180px) {
      ol {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .panel {
        order: var(--o2);
      }
    }
    @media (max-width: 680px) {
      ol {
        grid-template-columns: minmax(0, 1fr);
      }
      .panel {
        order: var(--o1);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .see app-icon {
        transition: none;
      }
    }
  `,
})
export class PlanCards {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;
  readonly pricing = input.required<Pricing>();
  readonly productId = input.required<string>();
  /** The address of the product's site, for the links of the features. */
  readonly base = input.required<string>();

  /** The plan whose features are open. */
  protected readonly open = signal<number | null>(null);

  /** Each plan with the plan before it. */
  protected readonly plans = computed(() => {
    const { tiers = [] } = this.pricing();
    return tiers.map((p, i) => ({
      ...p,
      before: i > 0 && !p.custom ? tiers[i - 1].name : null,
    }));
  });

  protected toggle(i: number): void {
    this.open.update((v) => (v === i ? null : i));
  }
}
