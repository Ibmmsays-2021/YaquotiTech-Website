import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Pricing } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** Every feature in groups, and the plans that have it. */
@Component({
  selector: 'app-plan-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    @let p = pricing();
    @let w = p.words!;
    <div class="wrap" tabindex="0" role="region" [attr.aria-labelledby]="labelledBy()">
      <table [attr.aria-labelledby]="labelledBy()">
        <thead>
          <tr>
            <th scope="col">{{ i18n.t(ui.common.feature) }}</th>
            @for (t of p.tiers; track t.id) {
              <th scope="col" [class.main]="t.featured">{{ i18n.t(t.name) }}</th>
            }
          </tr>
        </thead>
        @for (g of p.groups; track $index) {
          <tbody>
            <tr class="group">
              <th scope="rowgroup" [attr.colspan]="1">
                <span><app-icon [name]="g.icon" [size]="18" />{{ i18n.t(g.title) }}</span>
              </th>
              @for (t of p.tiers; track t.id) {
                <td [class.main]="t.featured"></td>
              }
            </tr>
            @for (x of g.items; track $index) {
              <tr>
                <th scope="row">
                  <a [routerLink]="base() + '/' + x.path">{{ i18n.t(x.label) }}</a>
                </th>
                @for (t of p.tiers; track t.id; let i = $index) {
                  <td [class.main]="t.featured">
                    @if (t.custom) {
                      <app-icon class="choose" name="sliders" [size]="17" />
                      <span class="visually-hidden">{{ i18n.t(w.choose) }}</span>
                    } @else if (i >= g.level) {
                      <app-icon name="check" [size]="19" [stroke]="2.25" />
                      <span class="visually-hidden">{{ i18n.t(ui.common.included) }}</span>
                    } @else {
                      <span class="no" aria-hidden="true"></span>
                      <span class="visually-hidden">{{ i18n.t(ui.common.notIncluded) }}</span>
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        }
      </table>
    </div>
    <ul class="legend" role="list">
      <li><app-icon name="check" [size]="18" [stroke]="2.25" />{{ i18n.t(ui.common.included) }}</li>
      <li><app-icon class="choose" name="sliders" [size]="17" />{{ i18n.t(w.choose) }}</li>
    </ul>
  `,
  styles: `
    .wrap {
      border: 1px solid var(--border);
      border-radius: 24px;
      background: var(--surface);
      overflow-x: auto;
    }
    table {
      width: 100%;
      min-width: 720px;
      border-collapse: separate;
      border-spacing: 0;
      table-layout: fixed;
    }
    th,
    td {
      padding: 13px 20px;
      border-block-end: 1px solid var(--border);
      color: var(--text-body);
      font-weight: 400;
      text-align: center;
    }
    th:first-child {
      width: 36%;
      padding-inline-start: 28px;
      text-align: start;
    }
    tbody:last-child tr:last-child > * {
      border-block-end: 0;
    }
    thead th {
      padding-block: 20px;
      background: var(--navy-50);
      color: var(--text);
      font-size: 1.0625rem;
      font-weight: 600;
    }
    thead .main {
      background: var(--color-navy);
      color: #fff;
    }
    tbody .main {
      background: var(--primary-50);
    }
    .group > * {
      padding-block: 24px 12px;
    }
    .group th span {
      display: flex;
      align-items: center;
      gap: 12px;
      color: var(--text);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .group app-icon {
      color: var(--primary-700);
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
    td app-icon,
    .legend app-icon {
      color: var(--status-green-fg);
    }
    td .choose,
    .legend .choose {
      color: var(--primary-700);
    }
    .no {
      display: inline-block;
      width: 12px;
      border-block-start: 2px solid var(--border-strong);
      vertical-align: middle;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 26px;
      margin-block-start: 20px;
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    .legend li {
      display: inline-flex;
      align-items: center;
      gap: 9px;
    }
    /* The names of the features stay while the plans scroll past. */
    @media (max-width: 780px) {
      th,
      td {
        padding: 12px 10px;
      }
      th:first-child {
        position: sticky;
        inset-inline-start: 0;
        z-index: 1;
        width: 190px;
        padding-inline-start: 18px;
        border-inline-end: 1px solid var(--border);
        background: var(--surface);
      }
      thead th:first-child {
        background: var(--navy-50);
      }
      table {
        min-width: 640px;
      }
    }
  `,
})
export class PlanTable {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  readonly pricing = input.required<Pricing>();
  /** The address of the product's site, for the links of the features. */
  readonly base = input.required<string>();
  /** The id of its heading. */
  readonly labelledBy = input.required<string>();
}
