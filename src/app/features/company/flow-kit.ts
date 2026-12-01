import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { ServiceIntegration } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The same work between two systems, with human interaction or connected, as the visitor chooses. */
@Component({
  selector: 'app-flow-kit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let w = words();
    <div class="kit" role="group" [attr.aria-label]="i18n.t(w.label)" [class.on]="connected()">
      <div class="tabs">
        <button type="button" [attr.aria-pressed]="!connected()" (click)="connected.set(false)">
          {{ i18n.t(w.byHand) }}
        </button>
        <button type="button" [attr.aria-pressed]="connected()" (click)="connected.set(true)">
          {{ i18n.t(w.connected) }}
        </button>
      </div>
      <div class="flow">
        <p class="system"><app-icon name="database" [size]="18" />{{ i18n.t(w.from) }}</p>
        <ol role="list">
          @for (s of steps(); track s) {
            <li><app-icon [name]="connected() ? 'zap' : 'users'" [size]="16" />{{ s }}</li>
          }
        </ol>
        <p class="system"><app-icon name="database" [size]="18" />{{ i18n.t(w.to) }}</p>
      </div>
      <p class="count" aria-live="polite">
        {{ i18n.t(w.count) }}<strong>{{ connected() ? 0 : steps().length }}</strong>
      </p>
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
    .tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      padding: 14px;
      border-block-end: 1px solid var(--border);
      background: var(--navy-50);
    }
    .tabs button {
      padding: 10px;
      border: 1px solid transparent;
      border-radius: 10px;
      background: transparent;
      color: var(--text-body);
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .tabs button[aria-pressed='true'] {
      border-color: var(--border-strong);
      background: var(--surface);
      color: var(--text);
    }
    .flow {
      padding: 24px 28px;
    }
    .system {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0;
      padding: 12px 16px;
      border-radius: 12px;
      background: var(--color-navy);
      color: #fff;
      font-weight: 600;
    }
    ol {
      position: relative;
      display: grid;
      gap: 8px;
      padding-block: 14px;
      padding-inline-start: 44px;
    }
    /* The road between the two systems: broken while people carry the work, whole when connected. */
    ol::before {
      content: '';
      position: absolute;
      inset-block: 0;
      inset-inline-start: 22px;
      border-inline-start: 2px dashed var(--border-strong);
    }
    .on ol::before {
      border-inline-start: 2px solid var(--color-primary);
    }
    .on ol::after {
      content: '';
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 18px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--color-primary);
      box-shadow: 0 0 0 4px var(--primary-100);
      animation: travel 2.4s var(--ease) infinite;
    }
    @keyframes travel {
      from {
        inset-block-start: 0;
      }
      to {
        inset-block-start: calc(100% - 10px);
      }
    }
    li {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 14px;
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    li app-icon {
      color: var(--text-muted);
    }
    .on li {
      border-color: var(--primary-200);
      background: var(--primary-50);
    }
    .on li app-icon {
      color: var(--primary-700);
    }
    .count {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 0;
      padding: 14px 28px;
      border-block-start: 1px solid var(--border);
      background: var(--navy-50);
      color: var(--text-body);
    }
    .count strong {
      color: var(--text);
      font-size: 1.75rem;
      font-weight: 600;
      line-height: 1.2;
    }
    .on .count strong {
      color: var(--status-green-fg);
    }
    @media (max-width: 480px) {
      .flow {
        padding: 18px 16px;
      }
      .count {
        padding-inline: 16px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .on ol::after {
        display: none;
      }
    }
  `,
})
export class FlowKit {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ServiceIntegration['kit']>();

  protected readonly connected = signal(false);
  protected readonly steps = computed(() =>
    this.i18n.t(this.connected() ? this.words().automatic : this.words().manual),
  );
}
