import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { home } from '../../content/company';
import { PRODUCT_CATALOG } from '../../content/products/catalog';
import { SERVICES } from '../../content/services';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** "What do you need?": each need leads to the product or the service that answers it. */
@Component({
  selector: 'app-need-kit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <div class="kit" role="group" [attr.aria-label]="i18n.t(kit.label)">
      <div class="needs">
        @for (a of answers; track a.id; let i = $index) {
          <button type="button" [attr.aria-pressed]="i === active()" (click)="active.set(i)">
            <app-icon [name]="a.icon" [size]="18" />{{ i18n.t(a.need) }}
          </button>
        }
      </div>
      <!-- All answers take the same place, so the box keeps its height. -->
      <div class="answers" aria-live="polite">
        @for (a of answers; track a.id; let i = $index) {
          <div class="answer" [class.shown]="i === active()">
            <span class="ico"><app-icon [name]="a.icon" [size]="30" /></span>
            <div>
              <p class="kind">{{ i18n.t(a.kind === 'product' ? kit.product : kit.service) }}</p>
              <p class="name" translate="no">{{ i18n.t(a.name) }}</p>
              <p class="summary">{{ i18n.t(a.summary) }}</p>
              <a [routerLink]="i18n.link(a.path)"
                >{{ i18n.t(ui.common.learnMore)
                }}<span class="visually-hidden">: {{ i18n.t(a.name) }}</span>
                <app-icon name="arrow" [size]="16"
              /></a>
            </div>
          </div>
        }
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
      border-radius: 24px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .needs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      padding: 26px;
    }
    .needs button {
      display: flex;
      align-items: center;
      gap: 11px;
      min-height: 54px;
      padding: 8px 14px;
      border: 1px solid var(--border-strong);
      border-radius: 13px;
      background: var(--surface);
      color: var(--text-body);
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.3;
      text-align: start;
      cursor: pointer;
      transition:
        background var(--dur),
        border-color var(--dur);
    }
    .needs app-icon {
      flex: none;
      color: var(--primary-700);
    }
    .needs button:hover {
      border-color: var(--primary-400);
    }
    .needs button[aria-pressed='true'] {
      border-color: var(--primary-600);
      background: var(--primary-600);
      color: #fff;
    }
    .needs button[aria-pressed='true'] app-icon {
      color: #fff;
    }
    .answers {
      display: grid;
      background-color: var(--color-navy);
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-primary) 36%, transparent) 1.2px,
        transparent 1.6px
      );
      background-size: 22px 22px;
    }
    .answer {
      display: grid;
      grid-area: 1 / 1;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 20px;
      align-items: start;
      padding: 28px 26px 30px;
      color: color-mix(in srgb, var(--color-navy) 20%, white);
      visibility: hidden;
      opacity: 0;
      translate: 0 6px;
    }
    .answer.shown {
      visibility: visible;
      opacity: 1;
      translate: none;
      transition:
        opacity 240ms var(--ease),
        translate 240ms var(--ease);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      border-radius: 19px;
      background: var(--color-primary);
      color: #fff;
    }
    .kind {
      color: var(--primary-300);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .name {
      color: #fff;
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      line-height: 1.25;
    }
    .summary {
      margin-block: 8px 16px;
      text-wrap: pretty;
    }
    .answer a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 18px;
      border-radius: 10px;
      background: #fff;
      color: var(--primary-800);
      font-weight: 600;
      text-decoration: none;
    }
    .answer a:hover {
      background: var(--primary-100);
    }
    @container (max-width: 430px) {
      .needs {
        gap: 8px;
        padding: 16px;
      }
      .needs button {
        padding: 8px 10px;
        font-size: 0.8125rem;
      }
      .answer {
        gap: 14px;
        padding: 22px 16px 24px;
      }
      .ico {
        width: 48px;
        height: 48px;
        border-radius: 14px;
      }
      .name {
        font-size: 1.25rem;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .answer.shown {
        transition: none;
      }
    }
  `,
})
export class NeedKit {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly kit = home.kit;
  protected readonly active = signal(0);

  protected readonly answers = home.needs.flatMap((n) => {
    if (n.kind === 'product') {
      const p = PRODUCT_CATALOG.find((x) => x.id === n.id);
      return p
        ? [{ ...n, icon: p.icon, name: p.name, summary: p.summary, path: `products/${p.id}` }]
        : [];
    }
    const s = SERVICES.find((x) => x.id === n.id);
    return s
      ? [{ ...n, icon: s.icon, name: s.title, summary: s.summary, path: `services/${s.id}` }]
      : [];
  });
}
