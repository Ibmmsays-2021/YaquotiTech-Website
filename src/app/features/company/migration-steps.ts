import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ProductMigration } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The steps of a migration, each with what the customer gets from it. */
@Component({
  selector: 'app-migration-steps',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let w = words();
    <ol role="list">
      @for (s of w.steps; track $index; let i = $index) {
        <li>
          <span class="pin"><app-icon [name]="s.icon" [size]="24" /></span>
          <div class="card">
            <h3>
              <span>{{ i + 1 }}</span>{{ i18n.t(s.title) }}
            </h3>
            <p>{{ i18n.t(s.desc) }}</p>
            <p class="get">
              <span>{{ i18n.t(w.gets) }}</span> {{ i18n.t(s.get) }}
            </p>
          </div>
        </li>
      }
    </ol>
  `,
  styles: `
    ol {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 18px;
    }
    li {
      position: relative;
      display: grid;
      grid-template-rows: auto 1fr;
      gap: 22px;
    }
    /* The line through the steps. */
    li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 29px;
      inset-inline: 72px -6px;
      border-block-start: 2px dashed var(--primary-300);
    }
    .pin {
      display: grid;
      place-items: center;
      width: 60px;
      height: 60px;
      border-radius: 18px;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    li:last-child .pin {
      background: var(--status-green-bg);
      color: var(--status-green-fg);
    }
    .card {
      display: flex;
      flex-direction: column;
      padding: 22px 20px 20px;
      border: 1px solid var(--border);
      border-radius: 18px;
      background: var(--bg);
    }
    h3 {
      display: flex;
      align-items: baseline;
      gap: 10px;
      font-size: 1.125rem;
      line-height: 1.3;
    }
    h3 span {
      color: var(--primary-700);
    }
    p {
      margin: 10px 0 0;
      color: var(--text-body);
      font-size: 0.9375rem;
      text-wrap: pretty;
    }
    .get {
      margin-block-start: auto;
      padding-block-start: 18px;
      color: var(--text);
      font-weight: 600;
    }
    .get span {
      display: block;
      color: var(--text-muted);
      font-size: 0.8125rem;
      font-weight: 400;
    }
    @media (max-width: 1080px) {
      ol {
        grid-template-columns: minmax(0, 1fr);
        gap: 14px;
      }
      li {
        grid-template-columns: 60px minmax(0, 1fr);
        grid-template-rows: auto;
        gap: 20px;
      }
      li:not(:last-child)::before {
        inset-block: 66px -12px;
        inset-inline: 29px auto;
        border-block-start: 0;
        border-inline-start: 2px dashed var(--primary-300);
      }
      .get {
        padding-block-start: 12px;
      }
    }
    @media (max-width: 520px) {
      li {
        grid-template-columns: 46px minmax(0, 1fr);
        gap: 14px;
      }
      .pin {
        width: 46px;
        height: 46px;
        border-radius: 14px;
      }
      li:not(:last-child)::before {
        inset-block-start: 52px;
        inset-inline-start: 22px;
      }
    }
  `,
})
export class MigrationSteps {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ProductMigration['how']>();
}
