import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icon } from './icon/icon';

/** A comparison whose last column is ours. With three columns or more, the first one names the row. */
@Component({
  selector: 'app-compare-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="table">
      <table [attr.aria-labelledby]="labelledBy()">
        <thead>
          <tr>
            @for (h of head(); track $index; let last = $last) {
              <th scope="col" [class.ours]="last">{{ h }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (r of rows(); track $index; let row = $index) {
            <tr>
              @for (x of r; track $index; let i = $index; let last = $last) {
                @if (i === 0 && r.length > 2) {
                  <th scope="row">{{ x }}</th>
                } @else if (last) {
                  <td class="ours" [attr.data-label]="head()[i]">
                    <app-icon name="check" [size]="18" [stroke]="2.25" /><span>{{ x }}</span>
                  </td>
                } @else {
                  <td [attr.data-label]="head()[i]">
                    @if (row !== part()) {
                      <app-icon class="no" name="x" [size]="18" [stroke]="2.25" />
                    }
                    <span>{{ x }}</span>
                  </td>
                }
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .table {
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      overflow: hidden;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }
    th,
    td {
      padding: 16px 24px;
      border-block-start: 1px solid var(--border);
      color: var(--text-body);
      text-align: start;
      font-weight: 400;
    }
    thead th {
      border-block-start: 0;
      background: var(--navy-50);
      color: var(--text);
      font-weight: 600;
    }
    tbody th {
      color: var(--text);
      font-weight: 600;
    }
    td.ours {
      background: var(--primary-50);
      color: var(--text);
    }
    thead th.ours {
      background: var(--primary-600);
      color: #fff;
    }
    td app-icon {
      margin-inline-end: 10px;
      color: var(--status-green-fg);
      vertical-align: -3px;
    }
    td .no {
      color: var(--status-red-fg);
    }
    /* One row after another, each value with the name of its column. */
    @media (max-width: 640px) {
      thead {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
      table,
      tbody,
      tr,
      tbody th,
      td {
        display: block;
      }
      tr + tr {
        border-block-start: 1px solid var(--border);
      }
      tbody th {
        padding: 18px 20px 6px;
        border: 0;
      }
      td {
        padding: 10px 20px;
        border: 0;
      }
      td::before {
        content: attr(data-label);
        display: block;
        color: var(--text-muted);
        font-size: 0.8125rem;
      }
    }
  `,
})
export class CompareTable {
  readonly head = input.required<readonly string[]>();
  readonly rows = input.required<readonly (readonly string[])[]>();
  /** A row that the other side does in part, so it carries no cross. */
  readonly part = input(-1);
  /** The id of its heading. */
  readonly labelledBy = input.required<string>();
}
