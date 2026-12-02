import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { migration } from '../../content/products/migration-tools/migration';
import { migrationTools } from '../../content/products/migration-tools/product';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { faqPage, software } from '../../core/structured-data';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CompareTable } from '../../shared/ui/compare-table';
import { CtaBand } from '../../shared/ui/cta-band';
import { Faq } from '../../shared/ui/faq/faq';
import { FeatureList } from '../../shared/ui/feature-list/feature-list';
import { Hero } from '../../shared/ui/hero/hero';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { MigrationEngine } from './migration-engine';
import { MigrationSteps } from './migration-steps';
import { MigrationTicket } from './migration-ticket';

/** The SDP Migration Tool: the problem, the solution, how it works and how it compares. */
@Component({
  selector: 'app-migration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    Breadcrumbs,
    Button,
    CompareTable,
    CtaBand,
    Faq,
    FeatureList,
    Hero,
    Icon,
    MigrationEngine,
    MigrationSteps,
    MigrationTicket,
    SectionHeader,
  ],
  template: `
    @let p = product;
    @let c = words;
    <app-hero
      class="dotted compact big-name"
      [icon]="p.icon"
      [name]="i18n.t(p.name)"
      [heading]="i18n.t(c.heading)"
      [lead]="i18n.t(c.lead)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.products), link: i18n.link('products') },
          { label: i18n.t(p.name) },
        ]"
      />
      <ng-container ngProjectAs="[heroAction]">
        <button
          type="button"
          appButton="primary"
          (click)="contact.open({ topic: p.id, intent: 'demo' })"
        >
          {{ i18n.t(ui.nav.getInTouch) }}
        </button>
        <a appButton="secondary" [routerLink]="i18n.link('products/' + p.id)" fragment="compare">{{
          i18n.t(c.second)
        }}</a>
      </ng-container>
      <app-migration-ticket ngProjectAs="[heroAside]" [words]="c" />
    </app-hero>

    <section class="claim" aria-labelledby="h-claim">
      <div class="container">
        <h2 id="h-claim">
          {{ i18n.t(c.claim.title) }} <span>{{ i18n.t(c.claim.desc) }}</span>
        </h2>
      </div>
    </section>

    <section class="section top" aria-labelledby="h-modules">
      <div class="container">
        <app-section-header
          headingId="h-modules"
          [heading]="i18n.t(c.modules.title)"
          [desc]="i18n.t(c.modules.desc)"
        />
        <ul class="areas eight" role="list">
          @for (m of c.modules.items; track $index) {
            <li>
              <span class="badge small"><app-icon [name]="m.icon" [size]="20" /></span>
              <h3>{{ i18n.t(m.title) }}</h3>
              <p>{{ i18n.t(m.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section top" aria-labelledby="h-problem">
      <div class="container">
        <div class="split">
          <app-section-header
            headingId="h-problem"
            [heading]="i18n.t(c.problem.title)"
            [desc]="i18n.t(c.problem.desc)"
          />
          <div class="sheet">
            <p id="h-sheet">{{ i18n.t(c.problem.sheet.head) }}</p>
            <table aria-labelledby="h-sheet">
              <thead>
                <tr>
                  @for (x of i18n.t(c.problem.sheet.columns); track x) {
                    <th scope="col">{{ x }}</th>
                  }
                </tr>
              </thead>
              <tbody>
                <tr>
                  @for (x of i18n.t(c.problem.sheet.row); track x) {
                    <td>{{ x }}</td>
                  }
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <h3 class="lost-head">{{ i18n.t(c.problem.head) }}</h3>
        <ul class="lost" role="list">
          @for (x of c.problem.items; track $index) {
            <li>
              <span class="badge small"><app-icon [name]="x.icon" [size]="20" /></span>
              <h4>{{ i18n.t(x.title) }}</h4>
              <p>{{ i18n.t(x.desc) }}</p>
            </li>
          }
        </ul>
        <div class="then">
          <strong>{{ i18n.t(c.problem.resultHead) }}</strong>
          <ul role="list">
            @for (x of i18n.t(c.problem.results); track x) {
              <li><app-icon name="arrow" [size]="16" />{{ x }}</li>
            }
          </ul>
        </div>
      </div>
    </section>

    <app-migration-engine [words]="c.solution" />

    <section class="section top" aria-labelledby="h-cap">
      <div class="container">
        <app-section-header headingId="h-cap" [heading]="i18n.t(c.capabilities.title)" />
        <div class="groups">
          @for (g of c.capabilities.groups; track $index; let i = $index) {
            <section [attr.aria-labelledby]="'h-cap-' + i">
              <h3 [id]="'h-cap-' + i">{{ i18n.t(g.title) }}</h3>
              <p class="sub">{{ i18n.t(g.desc) }}</p>
              <ul role="list">
                @for (a of p.capabilities.slice(i * 3, i * 3 + 3); track $index) {
                  <li>
                    <span class="badge small"><app-icon [name]="a.icon" [size]="20" /></span>
                    <h4>{{ i18n.t(a.title) }}</h4>
                    <p>{{ i18n.t(a.desc) }}</p>
                  </li>
                }
              </ul>
            </section>
          }
        </div>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-how">
      <div class="container">
        <app-section-header
          headingId="h-how"
          [heading]="i18n.t(c.how.title)"
          [desc]="i18n.t(c.how.desc)"
        />
        <app-migration-steps [words]="c.how" />
      </div>
    </section>

    <section class="section" id="compare" aria-labelledby="h-compare">
      <div class="container">
        <app-section-header headingId="h-compare" [heading]="i18n.t(c.compare.title)" />
        <app-compare-table
          labelledBy="h-compare"
          [part]="0"
          [head]="[i18n.t(c.compare.what), i18n.t(c.compare.standard), i18n.t(c.compare.tool)]"
          [rows]="rows()"
        />
      </div>
    </section>

    <section class="section" aria-labelledby="h-who">
      <div class="container">
        <app-section-header headingId="h-who" [heading]="i18n.t(c.who.title)" />
        <ul class="works who" role="list">
          @for (w of c.who.items; track $index) {
            <li>
              <span class="badge"><app-icon [name]="w.icon" [size]="22" /></span>
              <h3>{{ i18n.t(w.title) }}</h3>
              <p>{{ i18n.t(w.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="h-gain">
      <div class="container">
        <div class="care">
          <h2 id="h-gain">{{ i18n.t(c.gain.title) }}</h2>
          <app-feature-list [items]="i18n.t(c.gain.items)" />
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="h-faq">
      <div class="container split">
        <app-section-header
          headingId="h-faq"
          [heading]="i18n.t(c.faq.title)"
          [desc]="i18n.t(c.faq.desc)"
        />
        <app-faq [items]="i18n.t(c.faq.items)" />
      </div>
    </section>

    <app-cta-band
      class="dotted"
      [heading]="i18n.t(c.cta.title)"
      [desc]="i18n.t(c.cta.desc)"
      [topic]="p.id"
      intent="demo"
    />
    <p class="container note">{{ i18n.t(c.note) }}</p>
  `,
  styleUrl: './service-sections.scss',
  styles: `
    .claim {
      padding-block: clamp(48px, 6vw, 80px);
      border-block-end: 1px solid var(--border);
      background: var(--surface);
    }
    .claim h2 {
      max-width: 26ch;
      font-size: clamp(1.75rem, 1.1rem + 2.4vw, 3rem);
      line-height: 1.15;
    }
    .claim span {
      color: var(--primary-700);
    }
    .section.top {
      padding-block-start: var(--section-y);
    }
    .areas.eight li:nth-child(n) {
      grid-column: span 3;
    }
    .split {
      display: grid;
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: 32px clamp(32px, 6vw, 96px);
      align-items: center;
    }
    #h-faq,
    .split:has(app-faq) {
      align-items: start;
    }
    .sheet {
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      background: var(--surface);
      overflow: hidden;
    }
    .sheet p {
      margin: 0;
      padding: 12px 18px;
      background: var(--navy-50);
      color: var(--text-body);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .sheet table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9375rem;
    }
    .sheet th,
    .sheet td {
      padding: 12px 18px;
      border: 1px solid var(--border);
      border-inline-start: 0;
      color: var(--text-body);
      text-align: start;
      font-weight: 400;
    }
    .sheet tr > :last-child {
      border-inline-end: 0;
    }
    .sheet tbody td {
      border-block-end: 0;
      color: var(--text);
    }
    .lost-head {
      margin-block: clamp(32px, 4vw, 52px) 18px;
      font-size: 1.25rem;
    }
    .lost {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 16px;
    }
    .lost li {
      padding: 22px 20px;
      border: 1px dashed color-mix(in srgb, var(--status-red-fg) 42%, transparent);
      border-radius: 18px;
      background: color-mix(in srgb, var(--status-red-bg) 42%, var(--surface));
    }
    .lost .badge {
      background: var(--status-red-bg);
      color: var(--status-red-fg);
    }
    h4 {
      margin: 0;
      color: var(--text);
      font-size: 1.0625rem;
      line-height: 1.35;
    }
    .lost h4 {
      margin-block-start: 16px;
    }
    .lost p,
    .groups li p {
      margin: 5px 0 0;
      color: var(--text-body);
      font-size: 0.9375rem;
      text-wrap: pretty;
    }
    .then {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 12px 28px;
      align-items: center;
      margin-block-start: 16px;
      padding: 20px 26px;
      border-radius: 18px;
      background: var(--status-red-bg);
      color: var(--status-red-fg);
    }
    .then ul {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px 24px;
    }
    .then li {
      display: flex;
      gap: 10px;
      align-items: center;
      color: var(--text);
      font-weight: 500;
      line-height: 1.4;
    }
    .then app-icon {
      flex: none;
      color: var(--status-red-fg);
    }

    .groups {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
    }
    .groups > section {
      padding: 30px 28px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: var(--surface);
    }
    .groups h3 {
      font-size: 1.4375rem;
    }
    .sub {
      margin: 4px 0 0;
      color: var(--primary-700);
      font-weight: 500;
    }
    .groups ul {
      display: grid;
      gap: 22px;
      margin-block-start: 24px;
      padding-block-start: 24px;
      border-block-start: 1px solid var(--border);
    }
    .groups li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      column-gap: 16px;
    }
    .groups .badge {
      grid-row: span 2;
      border: 0;
      background: var(--primary-100);
    }

    .who {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .who h3 {
      font-size: 1.1875rem;
    }
    .who li {
      padding: 28px 24px;
    }
    @media (max-width: 1080px) {
      .areas.eight li:nth-child(n) {
        grid-column: span 6;
      }
      .lost {
        grid-template-columns: repeat(6, minmax(0, 1fr));
      }
      .lost li {
        grid-column: span 2;
      }
      .lost li:nth-child(n + 4) {
        grid-column: span 3;
      }
      .groups {
        grid-template-columns: minmax(0, 1fr);
      }
      .who {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 860px) {
      .split,
      .then,
      .then ul {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    @media (max-width: 640px) {
      .areas.eight li:nth-child(n) {
        grid-column: 1 / -1;
      }
      .lost li:nth-child(n) {
        grid-column: 1 / -1;
      }
      .who {
        grid-template-columns: minmax(0, 1fr);
      }
      .sheet th,
      .sheet td {
        padding: 10px 9px;
        font-size: 0.8125rem;
      }
    }
  `,
})
export class MigrationPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;

  private readonly seo = inject(Seo);
  protected readonly product = migrationTools;
  protected readonly words = migration;
  protected readonly rows = computed(() =>
    Object.values(this.words.compare.rows).map((r) =>
      [r.what, r.standard, r.tool].map((x) => this.i18n.t(x)),
    ),
  );

  ngOnInit(): void {
    const t = this.i18n.t;
    const w = this.words;
    const path = `products/${this.product.id}`;
    const image = `/assets/share/${this.product.id}.jpg`;
    this.seo.set({
      title: t(w.seoTitle),
      description: t(w.seoDescription),
      path,
      image,
      jsonLd: [
        software(t(this.product.name), this.i18n.link(path), t(w.seoDescription), image),
        faqPage(t(w.faq.items)),
      ],
    });
  }
}
