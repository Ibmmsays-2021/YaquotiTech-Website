import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { RequestHub } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

const BRANDS = [
  { name: 'Indigo', color: '#4f46e5', on: '#ffffff' },
  { name: 'Teal', color: '#0f766e', on: '#ffffff' },
  { name: 'Night', color: '#1e1a4a', on: '#ffffff' },
  { name: 'Amber', color: '#f59e0b', on: '#1e1a4a' },
] as const;

const PORTAL = {
  en: {
    company: 'Your company',
    search: 'Search any service…',
    tiles: ['IT', 'HR', 'Finance', 'Procure'],
    raise: 'Raise request',
  },
  ar: {
    company: 'شركتك',
    search: 'ابحث عن أي خدمة…',
    tiles: ['التقنية', 'الموارد البشرية', 'المالية', 'المشتريات'],
    raise: 'ارفع طلبًا',
  },
} as const;

/**
 * The systems of a company joined in one portal, whose colour and language the visitor chooses. The
 * portal is a picture made of text: nothing in it can be filled in or sent.
 */
@Component({
  selector: 'app-hub-kit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let w = words();
    <div
      class="kit"
      role="group"
      [attr.aria-label]="i18n.t(w.label)"
      [style.--brand]="brand().color"
      [style.--on]="brand().on"
    >
      <div class="map">
        <div class="systems">
          <p class="head">{{ i18n.t(w.systemsHead) }}</p>
          <ul role="list">
            @for (s of w.systems; track $index; let i = $index) {
              <li>
                <app-icon [name]="icons[i]" [size]="18" />
                <strong>{{ i18n.t(s.title) }}</strong>
                <span>{{ i18n.t(s.desc) }}</span>
              </li>
            }
          </ul>
        </div>
        <div class="wire in" aria-hidden="true">
          <svg viewBox="0 0 40 300" preserveAspectRatio="none">
            <path
              d="M0 37C26 37 14 150 40 150M0 112C26 112 14 150 40 150M0 188C26 188 14 150 40 150M0 263C26 263 14 150 40 150"
            />
          </svg>
        </div>
        <div class="hub">
          <strong>{{ i18n.t(w.hub) }}</strong>
          <span>{{ i18n.t(w.plug) }}</span>
          <em>{{ i18n.t(w.live) }}</em>
        </div>
        <div class="wire out" aria-hidden="true">
          <svg viewBox="0 0 40 300" preserveAspectRatio="none"><path d="M0 150H40" /></svg>
        </div>
        <div class="door">
          <p class="head">{{ i18n.t(w.portalHead) }}</p>
          <div
            class="portal"
            aria-hidden="true"
            [class.ar]="rtl()"
            [attr.dir]="rtl() ? 'rtl' : 'ltr'"
          >
            <p class="bar"><i></i>{{ t().company }}</p>
            <p class="search">{{ t().search }}</p>
            <p class="tiles">
              @for (x of t().tiles; track x) {
                <span>{{ x }}</span>
              }
            </p>
            <p class="raise">{{ t().raise }}</p>
          </div>
          <p class="foot">{{ i18n.t(w.foot) }}</p>
        </div>
      </div>
      <div class="controls">
        <div>
          <span class="label">{{ i18n.t(w.identity) }}</span>
          <span class="row">
            @for (b of brands; track b.name; let i = $index) {
              <button
                type="button"
                class="swatch"
                [style.--swatch]="b.color"
                [attr.aria-label]="b.name"
                [attr.aria-pressed]="i === index()"
                (click)="index.set(i)"
              ></button>
            }
          </span>
        </div>
        <div>
          <span class="label">{{ i18n.t(w.language) }}</span>
          <span class="row">
            <button
              type="button"
              class="lang"
              [attr.aria-pressed]="!rtl()"
              aria-label="English"
              (click)="rtl.set(false)"
            >
              EN
            </button>
            <button
              type="button"
              class="lang"
              lang="ar"
              [attr.aria-pressed]="rtl()"
              aria-label="العربية"
              (click)="rtl.set(true)"
            >
              ع
            </button>
          </span>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    p {
      margin: 0;
    }
    .kit {
      border: 1px solid var(--border-strong);
      border-radius: 20px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .map {
      display: grid;
      grid-template-columns: minmax(0, 1.3fr) 26px 96px 26px minmax(0, 1fr);
      padding: 22px;
      background: var(--color-navy);
      color: #fff;
    }
    .systems,
    .door {
      align-self: center;
      display: grid;
      grid-template-rows: auto 1fr;
    }
    .head {
      margin-block-end: 10px;
      color: var(--primary-300);
      font-size: 0.8125rem;
      font-weight: 600;
      text-align: center;
    }
    ul {
      display: grid;
      grid-auto-rows: 1fr;
      gap: 12px;
    }
    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 10px;
      align-content: center;
      padding: 10px 12px;
      border: 1px solid color-mix(in srgb, white 24%, transparent);
      border-radius: 12px;
      background: color-mix(in srgb, white 8%, var(--color-navy));
      line-height: 1.35;
    }
    li app-icon {
      grid-row: span 2;
      margin-block-start: 1px;
      color: var(--primary-300);
    }
    li strong {
      font-size: 0.9375rem;
      font-weight: 600;
    }
    li span {
      color: var(--navy-200, #c9c7de);
      font-size: 0.75rem;
    }
    .wire {
      padding-block-start: 30px;
    }
    .wire svg {
      display: block;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: var(--primary-300);
      stroke-width: 2;
      stroke-dasharray: 5 6;
      animation: flow 1.2s linear infinite;
    }
    .wire path {
      vector-effect: non-scaling-stroke;
    }
    @keyframes flow {
      to {
        stroke-dashoffset: -22;
      }
    }
    .hub {
      display: grid;
      place-content: center;
      justify-items: center;
      align-self: center;
      width: 96px;
      height: 96px;
      margin-block-start: 30px;
      border-radius: 50%;
      background: var(--color-primary);
      box-shadow: 0 0 0 8px color-mix(in srgb, var(--color-primary) 28%, transparent);
      line-height: 1.25;
      text-align: center;
    }
    .hub strong {
      max-width: 5em;
      font-size: 1rem;
      font-weight: 600;
    }
    .hub span {
      font-size: 0.75rem;
    }
    .hub em {
      margin-block-start: 5px;
      padding: 0 8px;
      border-radius: 99px;
      background: #fff;
      color: var(--primary-800);
      font-size: 0.6875rem;
      font-style: normal;
      font-weight: 600;
    }
    .portal {
      display: grid;
      grid-template-rows: auto auto 1fr auto;
      gap: 10px;
      padding-block-end: 12px;
      border-radius: 14px;
      background: var(--surface);
      color: var(--text);
      font-size: 0.75rem;
      overflow: hidden;
    }
    .portal > p:not(.bar) {
      margin-inline: 12px;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      background: var(--brand);
      color: var(--on);
      font-weight: 600;
      transition: background var(--dur);
    }
    .bar i {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: currentColor;
    }
    .search {
      padding: 4px 12px;
      border-radius: 99px;
      background: var(--navy-50);
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tiles {
      display: grid;
      grid-template-columns: 1fr 1fr;
      grid-auto-rows: 1fr;
      gap: 8px;
    }
    .tiles span {
      display: grid;
      place-items: center;
      min-height: 52px;
      max-height: 64px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--brand) 12%, white);
      color: color-mix(in srgb, var(--brand) 60%, #16123a);
      font-weight: 600;
      line-height: 1.3;
      text-align: center;
    }
    .raise {
      padding: 7px;
      border-radius: 99px;
      background: var(--brand);
      color: var(--on);
      font-weight: 600;
      text-align: center;
      transition: background var(--dur);
    }
    .ar {
      font-family: 'IBM Plex Sans Arabic Optional', var(--font-ar);
    }
    .foot {
      margin-block-start: 10px;
      color: var(--navy-200, #c9c7de);
      font-size: 0.75rem;
      text-align: center;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px 24px;
      padding: 14px 22px;
      background: var(--navy-50);
    }
    .controls > div,
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .row {
      gap: 8px;
    }
    .label {
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    .controls button {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      cursor: pointer;
    }
    .swatch {
      border: 3px solid var(--navy-50);
      background: var(--swatch);
      outline: 2px solid transparent;
    }
    .swatch[aria-pressed='true'] {
      outline-color: var(--swatch);
    }
    .lang {
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-body);
      font: inherit;
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .lang[aria-pressed='true'] {
      border-color: var(--color-navy);
      background: var(--color-navy);
      color: #fff;
    }
    .controls button:focus-visible {
      outline: 2px solid var(--focus);
      outline-offset: 2px;
    }
    @container (max-width: 500px) {
      .map {
        grid-template-columns: minmax(0, 1fr) 24px 92px 24px minmax(0, 1.1fr);
        padding: 18px;
      }
      .hub {
        width: 92px;
        height: 92px;
      }
      .hub strong {
        font-size: 0.9375rem;
      }
      li {
        padding: 10px;
      }
    }
    /* Too narrow for one line: the systems, the hub and the portal under each other. */
    @container (max-width: 420px) {
      .map {
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        padding: 18px 16px;
      }
      .systems,
      .door {
        width: 100%;
      }
      ul {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
      }
      li {
        align-content: start;
        padding: 10px;
        overflow-wrap: anywhere;
      }
      li strong {
        font-size: 0.8125rem;
      }
      li span {
        font-size: 0.6875rem;
      }
      .wire {
        width: 0;
        height: 26px;
        padding: 0;
        border-inline-start: 2px dashed var(--primary-300);
      }
      .wire svg {
        display: none;
      }
      .hub {
        width: 104px;
        height: 104px;
        margin: 4px 0;
      }
      .wire.in {
        margin-block-end: 8px;
      }
      .wire.out {
        margin-block: 8px 6px;
      }
      .door {
        max-width: 280px;
      }
      .controls {
        padding: 14px 16px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .wire svg {
        animation: none;
      }
    }
  `,
})
export class HubKit {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<RequestHub['kit']>();

  protected readonly brands = BRANDS;
  protected readonly icons = ['inbox', 'users', 'briefcase', 'plug'] as const;
  protected readonly index = signal(0);
  protected readonly rtl = signal(false);
  protected readonly brand = computed(() => BRANDS[this.index()]);
  protected readonly t = computed(() => PORTAL[this.rtl() ? 'ar' : 'en']);
}
