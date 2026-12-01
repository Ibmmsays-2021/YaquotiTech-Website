import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { IconName, ServiceCustom } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

interface Brand {
  readonly name: string;
  readonly color: string;
  /** Readable on the colour. */
  readonly on: string;
}

const BRANDS: readonly Brand[] = [
  { name: 'Indigo', color: '#4f46e5', on: '#ffffff' },
  { name: 'Teal', color: '#0f766e', on: '#ffffff' },
  { name: 'Night', color: '#1e1a4a', on: '#ffffff' },
  { name: 'Amber', color: '#f59e0b', on: '#1e1a4a' },
];

const WORDS = {
  en: { logo: 'Your logo', hello: 'Welcome', user: 'User name', pass: 'Password', go: 'Sign in' },
  ar: {
    logo: 'شعارك',
    hello: 'أهلاً بك',
    user: 'اسم المستخدم',
    pass: 'كلمة المرور',
    go: 'تسجيل الدخول',
  },
} as const;

const ICONS: readonly IconName[] = ['inbox', 'grid', 'layers'];

/**
 * A sample portal that changes its colour and its language as the visitor chooses. The portal is a
 * picture made of text: nothing in it can be filled in or sent.
 */
@Component({
  selector: 'app-brand-kit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div
      class="kit"
      role="group"
      [attr.aria-label]="i18n.t(words().label)"
      [style.--brand]="brand().color"
      [style.--on]="brand().on"
    >
      <div class="portal" aria-hidden="true" [attr.dir]="rtl() ? 'rtl' : 'ltr'">
        <div class="side">
          <span class="logo">{{ t().logo }}</span>
          <span class="icons">
            @for (icon of icons; track icon) {
              <span><app-icon [name]="icon" [size]="18" /></span>
            }
          </span>
        </div>
        <div class="login" [class.ar]="rtl()">
          <strong>{{ t().hello }}</strong>
          <span class="field">{{ t().user }}</span>
          <span class="field">{{ t().pass }}</span>
          <span class="go">{{ t().go }}</span>
        </div>
      </div>

      <div class="controls">
        <div>
          <span class="label">{{ i18n.t(words().colours) }}</span>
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
          <span class="label">{{ i18n.t(words().type) }}</span>
          <span class="row">
            <button
              type="button"
              class="type"
              [attr.aria-pressed]="!rtl()"
              aria-label="English"
              (click)="rtl.set(false)"
            >
              Aa
            </button>
            <button
              type="button"
              class="type ar"
              lang="ar"
              [attr.aria-pressed]="rtl()"
              aria-label="العربية"
              (click)="rtl.set(true)"
            >
              أهلاً
            </button>
          </span>
        </div>
      </div>
    </div>
  `,
  styles: `
    .kit {
      border: 1px solid var(--border-strong);
      border-radius: 20px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .portal {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
      min-height: 320px;
    }
    .side {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 24px;
      padding: 28px;
      background-color: var(--brand);
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--on) 30%, transparent) 1.2px,
        transparent 1.6px
      );
      background-size: 18px 18px;
      color: var(--on);
      transition:
        background-color 260ms var(--ease),
        color 260ms var(--ease);
    }
    .logo {
      align-self: flex-start;
      padding: 8px 14px;
      border: 1.5px dashed color-mix(in srgb, var(--on) 60%, transparent);
      border-radius: 10px;
      background: var(--brand);
      font-size: 0.875rem;
      font-weight: 600;
      transition: background-color 260ms var(--ease);
    }
    .icons {
      display: flex;
      gap: 10px;
    }
    .icons span {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--on) 18%, var(--brand));
    }
    .login {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      padding: 28px;
      font-family: var(--font-sans);
    }
    .login.ar {
      font-family: var(--font-ar);
    }
    .login strong {
      margin-block-end: 6px;
      color: var(--text);
      font-size: 1.5rem;
      font-weight: 600;
      line-height: 1.3;
    }
    .field {
      padding: 11px 14px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .go {
      padding: 11px 14px;
      border-radius: 10px;
      background: var(--brand);
      color: var(--on);
      font-size: 0.875rem;
      font-weight: 600;
      text-align: center;
      transition:
        background-color 260ms var(--ease),
        color 260ms var(--ease);
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 14px 32px;
      padding: 16px 28px;
      border-block-start: 1px solid var(--border);
      background: var(--navy-50);
    }
    .controls > div,
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .label {
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .swatch {
      width: 32px;
      height: 32px;
      padding: 0;
      border: 3px solid var(--navy-50);
      border-radius: 50%;
      background: var(--swatch);
      cursor: pointer;
    }
    .swatch[aria-pressed='true'] {
      box-shadow: 0 0 0 2px var(--swatch);
    }
    .type {
      min-width: 52px;
      height: 36px;
      padding: 0 12px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      background: var(--surface);
      color: var(--text-body);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .type.ar {
      font-family: var(--font-ar);
    }
    .type[aria-pressed='true'] {
      border-color: var(--primary-600);
      background: var(--primary-100);
      color: var(--primary-800);
    }
    @media (max-width: 480px) {
      .portal {
        min-height: 280px;
      }
      .side,
      .login {
        padding: 20px 16px;
      }
      .controls {
        padding: 14px 16px;
      }
      .icons {
        gap: 6px;
      }
      .icons span {
        width: 34px;
        height: 34px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .side,
      .logo,
      .go {
        transition: none;
      }
    }
  `,
})
export class BrandKit {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ServiceCustom['kit']>();

  protected readonly brands = BRANDS;
  protected readonly icons = ICONS;
  protected readonly index = signal(0);
  protected readonly rtl = signal(false);
  protected readonly brand = computed(() => BRANDS[this.index()]);
  protected readonly t = computed(() => WORDS[this.rtl() ? 'ar' : 'en']);
}
