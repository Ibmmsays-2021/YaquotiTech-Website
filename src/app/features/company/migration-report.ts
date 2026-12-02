import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ProductMigration } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** A sample of the report that a migration ends with. */
@Component({
  selector: 'app-migration-report',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let r = words();
    <div class="report">
      <p class="top">
        <strong id="h-report">{{ i18n.t(r.title) }}</strong>
        <span>{{ i18n.t(r.note) }}</span>
      </p>
      <table aria-labelledby="h-report">
        <thead>
          <tr>
            @for (h of i18n.t(r.head); track h) {
              <th scope="col">{{ h }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of r.rows; track $index) {
            <tr>
              @for (x of i18n.t(row); track $index; let i = $index; let last = $last) {
                @if (i === 0) {
                  <th scope="row">{{ x }}</th>
                } @else {
                  <td [class.zero]="last">{{ x }}</td>
                }
              }
            </tr>
          }
        </tbody>
      </table>
      <p class="done"><app-icon name="check" [size]="20" [stroke]="2.5" />{{ i18n.t(r.result) }}</p>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    p {
      margin: 0;
    }
    .report {
      border-radius: 20px;
      background: var(--surface);
      color: var(--text-body);
      box-shadow: 0 36px 72px -28px var(--report-shadow, rgb(0 0 0 / 0.6));
      overflow: hidden;
    }
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 26px;
      background: var(--navy-50);
    }
    .top strong {
      color: var(--text);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .top span {
      padding: 2px 12px;
      border: 1px solid var(--border-strong);
      border-radius: 99px;
      font-size: 0.8125rem;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      padding: 14px 8px;
      border-block-start: 1px solid var(--border);
      text-align: end;
      font-variant-numeric: tabular-nums;
      font-weight: 400;
    }
    th:first-child {
      padding-inline-start: 26px;
      text-align: start;
    }
    tr > :last-child {
      padding-inline-end: 26px;
    }
    thead th {
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    tbody th {
      color: var(--text);
      font-weight: 500;
    }
    .zero {
      color: var(--status-green-fg);
      font-weight: 700;
    }
    .done {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 18px 26px;
      background: var(--status-green-bg);
      color: var(--status-green-fg);
      font-weight: 600;
    }
    @media (max-width: 520px) {
      th,
      td {
        padding: 12px 5px;
        font-size: 0.8125rem;
      }
      thead th {
        font-size: 0.75rem;
      }
      th:first-child {
        padding-inline-start: 16px;
      }
      tr > :last-child {
        padding-inline-end: 16px;
      }
      .top,
      .done {
        padding-inline: 16px;
      }
    }
  `,
})
export class MigrationReport {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ProductMigration['solution']['report']>();
}
