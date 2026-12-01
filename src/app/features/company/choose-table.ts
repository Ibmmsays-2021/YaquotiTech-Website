import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { IconName, Text, TextList } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

export interface ChooseColumn {
  readonly icon: IconName;
  readonly name: Text;
  readonly path: string;
}

/** "Which one do you need?": the items side by side, a question to a row. */
@Component({
  selector: 'app-choose-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <div class="table">
      <table [attr.aria-labelledby]="labelledBy()">
        <thead>
          <tr>
            <td></td>
            @for (c of columns(); track c.path) {
              <th scope="col">
                <span class="ico"><app-icon [name]="c.icon" [size]="20" /></span>
                <span translate="no">{{ i18n.t(c.name) }}</span>
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (r of rows(); track $index) {
            <tr>
              <th scope="row">{{ i18n.t(r.head) }}</th>
              @for (x of i18n.t(r.cells); track $index; let i = $index) {
                <td [attr.data-label]="i18n.t(columns()[i].name)">{{ x }}</td>
              }
            </tr>
          }
          <tr class="more">
            <td></td>
            @for (c of columns(); track c.path) {
              <td>
                <a
                  [routerLink]="i18n.link(c.path)"
                  [attr.aria-label]="i18n.f(ui.common.learnMoreOf, i18n.t(c.name))"
                  >{{ i18n.t(ui.common.learnMore) }} <app-icon name="arrow" [size]="16"
                /></a>
              </td>
            }
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .table {
      border: 1px solid var(--border);
      border-radius: 24px;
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
      padding: 20px 26px;
      border-block-start: 1px solid var(--border);
      color: var(--text-body);
      font-weight: 400;
      text-align: start;
      vertical-align: top;
      text-wrap: pretty;
    }
    thead > tr > * {
      padding-block: 24px;
      border-block-start: 0;
      background: var(--primary-50);
    }
    tr > :first-child {
      width: 19%;
    }
    thead th {
      color: var(--text);
      font-size: 1.125rem;
      font-weight: 600;
      vertical-align: middle;
    }
    .ico {
      display: grid;
      place-items: center;
      width: 42px;
      height: 42px;
      margin-block-end: 12px;
      border-radius: 13px;
      background: linear-gradient(140deg, var(--color-primary), var(--primary-800));
      color: #fff;
    }
    tbody th {
      color: var(--text);
      font-weight: 600;
    }
    a {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--link);
      font-weight: 600;
      text-decoration: none;
    }
    a:hover {
      color: var(--link-hover);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    /* One question after another, each answer with the name of its column. */
    @media (max-width: 860px) {
      thead,
      .more {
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
      tr > :first-child {
        width: auto;
      }
      tr + tr {
        border-block-start: 1px solid var(--border);
      }
      tbody th {
        padding: 20px 22px 4px;
        border: 0;
        font-size: 1.125rem;
      }
      td {
        padding: 10px 22px;
        border: 0;
      }
      td:last-child {
        padding-block-end: 20px;
      }
      td[data-label]::before {
        content: attr(data-label);
        display: block;
        color: var(--primary-700);
        font-size: 0.875rem;
        font-weight: 600;
      }
    }
  `,
})
export class ChooseTable {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  readonly columns = input.required<readonly ChooseColumn[]>();
  readonly rows = input.required<readonly { readonly head: Text; readonly cells: TextList }[]>();
  /** The id of its heading. */
  readonly labelledBy = input.required<string>();
}
