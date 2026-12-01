import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { DocsStart as DocsStartContent } from '../../content/types';
import { Button } from '../../shared/ui/button/button';
import { Icon } from '../../shared/ui/icon/icon';
import { ProductPageBase } from './product-page-base';

/** The "Getting started" page of a product's docs: how it works, roles, setup, benefits, topics. */
@Component({
  selector: 'app-docs-start',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Button, Icon],
  template: `
    @let s = start();
    <div class="actions">
      @if (product().tryUrl; as url) {
        <a appButton="primary" [href]="url" target="_blank" rel="noopener">{{
          i18n.t(ui.nav.trySystem)
        }}</a>
      }
      <button
        type="button"
        appButton="secondary"
        (click)="contact.open({ topic: product().id, intent: 'demo' })"
      >
        {{ i18n.t(ui.common.requestDemo) }}
      </button>
    </div>

    <h2 class="doc-h" id="how-it-works">{{ i18n.t(s.how.title) }}</h2>
    <div class="how-box">
      <ol class="how" role="list">
        @for (st of s.how.steps; track $index; let i = $index) {
          <li>
            <span class="num" aria-hidden="true">{{ i + 1 }}</span>
            <h3>{{ i18n.t(st.title) }}</h3>
            <p>{{ i18n.t(st.desc) }}</p>
            <a [routerLink]="link(st.link.to)">{{ i18n.t(st.link.label) }}</a>
          </li>
        }
      </ol>
    </div>

    <h2 class="doc-h" id="roles">{{ i18n.t(s.roles.title) }}</h2>
    <p class="sub">{{ i18n.t(s.roles.lead) }}</p>
    <div class="cards">
      @for (r of s.roles.items; track $index) {
        <section class="card">
          <h3><app-icon [name]="r.icon" [size]="18" />{{ i18n.t(r.title) }}</h3>
          <p>{{ i18n.t(r.desc) }}</p>
          <ul role="list">
            @for (l of r.links; track l.to) {
              <li>
                <a [routerLink]="link(l.to)">{{ i18n.t(l.label) }}</a>
              </li>
            }
          </ul>
        </section>
      }
    </div>

    <h2 class="doc-h" id="setup">{{ i18n.t(s.setup.title) }}</h2>
    <p class="sub">{{ i18n.t(s.setup.lead) }}</p>
    <ol class="setup" role="list">
      @for (st of s.setup.steps; track $index; let i = $index) {
        <li>
          <span class="num" aria-hidden="true">{{ i + 1 }}</span>
          <div>
            <h3>{{ i18n.t(st.title) }}</h3>
            <p>{{ i18n.t(st.desc) }}</p>
            <p class="links">
              @for (l of st.links; track l.to) {
                <a [routerLink]="link(l.to)">{{ i18n.t(l.label) }}</a>
              }
            </p>
          </div>
        </li>
      }
    </ol>

    <h2 class="doc-h" id="benefits">{{ i18n.t(s.benefits.title) }}</h2>
    <ul class="benefits" role="list">
      @for (b of s.benefits.items; track b.to) {
        <li>
          <app-icon [name]="b.icon" [size]="18" />
          <div>
            <a [routerLink]="link(b.to)">{{ i18n.t(b.title) }}</a>
            <p>{{ i18n.t(b.desc) }}</p>
          </div>
        </li>
      }
    </ul>

    <h2 class="doc-h" id="topics">{{ i18n.t(s.topics) }}</h2>
    <ul class="topics" role="list">
      @for (t of topics(); track t.link) {
        <li>
          <a [routerLink]="t.link"
            ><app-icon [name]="t.icon" [size]="16" /><span>{{ t.label }}</span
            ><small>{{ t.count }}</small></a
          >
        </li>
      }
    </ul>
  `,
  styleUrl: './doc-prose.scss',
  styles: `
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-block-start: 20px;
    }
    .sub {
      margin-block-end: 18px;
      color: var(--text-muted);
    }
    h3 {
      font-size: 1rem;
      color: var(--text);
    }
    .num {
      display: inline-grid;
      place-items: center;
      flex: none;
      width: 28px;
      height: 28px;
      border: 1px solid var(--color-primary);
      border-radius: 50%;
      color: var(--primary-700);
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .how-box {
      container-type: inline-size;
      margin-block-start: 24px;
    }
    /* Four across: number, title, text and link each share a row, so they line up in every column. */
    .how {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      column-gap: 28px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .how li {
      position: relative;
      display: grid;
      grid-row: span 4;
      grid-template-rows: subgrid;
      row-gap: 0;
      align-items: start;
      justify-items: start;
      font-size: 0.875rem;
    }
    /* A line joins the steps: they are a real sequence. */
    .how li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 14px;
      inset-inline: 40px -16px;
      border-block-start: 1px solid var(--border-strong);
    }
    .how h3 {
      margin-block: 14px 6px;
    }
    .how p {
      color: var(--text-body);
    }
    .how a {
      margin-block-start: 10px;
      font-weight: 600;
    }
    /* Narrow: one below the other, with the numbers along the line. */
    @container (max-width: 720px) {
      .how {
        grid-template-columns: minmax(0, 1fr);
      }
      .how li {
        padding-inline-start: 44px;
        padding-block-end: 24px;
      }
      .how li:last-child {
        padding-block-end: 0;
      }
      .how .num {
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
      }
      .how h3 {
        margin-block: 2px 4px;
      }
      .how a {
        margin-block-start: 6px;
      }
      .how li:not(:last-child)::before {
        inset-block: 32px 4px;
        inset-inline: 14px auto;
        border-block-start: 0;
        border-inline-start: 1px solid var(--border-strong);
      }
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
      gap: 14px;
    }
    .card {
      display: grid;
      grid-row: span 3;
      grid-template-rows: subgrid;
      row-gap: 0;
      align-items: start;
      padding: 18px;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: var(--surface);
      font-size: 0.8125rem;
    }
    .card h3 {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .card h3 app-icon {
      color: var(--primary-700);
    }
    .card p {
      margin-block: 8px 12px;
      color: var(--text-muted);
    }
    .card ul {
      display: grid;
      gap: 6px;
      padding-block-start: 12px;
      border-block-start: 1px solid var(--border);
    }

    .setup {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .setup li {
      position: relative;
      display: flex;
      gap: 16px;
      padding-block-end: 24px;
    }
    .setup li:last-child {
      padding-block-end: 0;
    }
    /* A line joins the steps: they are a real sequence. */
    .setup li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block: 32px 4px;
      inset-inline-start: 14px;
      border-inline-start: 1px solid var(--border);
    }
    .setup li > div {
      min-width: 0;
    }
    .setup p {
      margin-block-start: 4px;
      color: var(--text-body);
      font-size: 0.875rem;
    }
    .setup .links {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 18px;
      font-weight: 600;
    }

    .benefits {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
      gap: 20px 32px;
    }
    .benefits li {
      display: flex;
      gap: 12px;
    }
    .benefits app-icon {
      flex: none;
      margin-block-start: 4px;
      color: var(--primary-700);
    }
    .benefits a {
      color: var(--text);
      font-weight: 600;
      text-decoration: none;
    }
    .benefits a:hover {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    .benefits p {
      margin-block-start: 2px;
      color: var(--text-muted);
      font-size: 0.875rem;
    }

    .topics {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
      gap: 4px 14px;
    }
    .topics a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 10px;
      border-radius: var(--radius-sm);
      color: var(--text-body);
      font-size: 0.875rem;
      text-decoration: none;
    }
    .topics a:hover {
      background: var(--primary-50);
      color: var(--text);
    }
    .topics app-icon {
      color: var(--primary-700);
    }
    .topics span {
      flex: 1;
    }
    .topics small {
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
    }
  `,
})
export class DocsStart extends ProductPageBase {
  readonly start = input.required<DocsStartContent>();

  /** Every sidebar group, opening on its first guide. */
  protected readonly topics = computed(() => {
    const docs = this.product().docs;
    const byId = new Map(docs.modules.map((m) => [m.id, m]));
    return docs.groups.map((g) => ({
      label: this.i18n.t(g.label),
      icon: byId.get(g.modules[0])?.icon ?? ('book' as const),
      count: g.modules.length,
      link: this.link(`docs/${g.modules[0]}`),
    }));
  });
}
