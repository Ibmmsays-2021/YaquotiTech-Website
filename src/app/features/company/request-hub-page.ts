import { ChangeDetectionStrategy, Component, OnInit, computed, inject } from '@angular/core';
import { requestHub } from '../../content/products/request-hub/hub';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { software } from '../../core/structured-data';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CompareTable } from '../../shared/ui/compare-table';
import { CtaBand } from '../../shared/ui/cta-band';
import { Hero } from '../../shared/ui/hero/hero';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { HubKit } from './hub-kit';
import { HubLoop } from './hub-loop';
import { HubManyDoors } from './hub-many-doors';
import { HubOneDoor } from './hub-one-door';

/** The Centralized Request Hub: the problem, the one door, the systems behind it and how it works. */
@Component({
  selector: 'app-request-hub-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Breadcrumbs,
    Button,
    CompareTable,
    CtaBand,
    Hero,
    HubLoop,
    HubManyDoors,
    HubOneDoor,
    HubKit,
    Icon,
    SectionHeader,
  ],
  template: `
    @let c = hub;
    <app-hero
      class="dotted compact big-name"
      [icon]="c.icon"
      [name]="i18n.t(c.name)"
      [heading]="i18n.t(c.heading)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.products), link: i18n.link('products') },
          { label: i18n.t(c.name) },
        ]"
      />
      <p class="invite">{{ i18n.t(c.invite) }}</p>
      <p class="lead">{{ i18n.t(c.lead) }}</p>
      <ul class="chips" role="list">
        @for (x of i18n.t(c.chips); track x) {
          <li>{{ x }}</li>
        }
      </ul>
      <ng-container ngProjectAs="[heroAction]">
        <button
          type="button"
          appButton="primary"
          (click)="contact.open({ topic: c.id, intent: 'demo' })"
        >
          {{ i18n.t(c.action) }}
        </button>
      </ng-container>
      <app-hub-kit ngProjectAs="[heroAside]" [words]="c.kit" />
    </app-hero>

    <section class="section" aria-labelledby="h-problem">
      <div class="container">
        <app-section-header
          headingId="h-problem"
          [heading]="i18n.t(c.problem.title)"
          [desc]="i18n.t(c.problem.desc)"
        />
        <ol class="quotes" role="list">
          @for (q of c.problem.quotes; track $index; let i = $index) {
            <li>
              <span class="n">{{ i + 1 }}</span>
              <h3>{{ i18n.t(q.title) }}</h3>
              <p>{{ i18n.t(q.desc) }}</p>
            </li>
          }
        </ol>
        <app-hub-many-doors [words]="c.problem.today" />
        <p class="punch">
          {{ i18n.t(c.problem.punch[0]) }} <strong>{{ i18n.t(c.problem.punch[1]) }}</strong>
        </p>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-solution">
      <div class="container">
        <app-section-header
          headingId="h-solution"
          [heading]="i18n.t(c.solution.title)"
          [desc]="i18n.t(c.solution.desc)"
        />
        <app-hub-one-door [words]="c.solution.door" />
        <ul class="areas six" role="list">
          @for (a of c.solution.items; track $index) {
            <li>
              <span class="badge small"><app-icon [name]="a.icon" [size]="20" /></span>
              <h3>{{ i18n.t(a.title) }}</h3>
              <p>{{ i18n.t(a.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="h-sources">
      <div class="container">
        <app-section-header
          headingId="h-sources"
          [heading]="i18n.t(c.sources.title)"
          [desc]="i18n.t(c.sources.desc)"
        />
        <ul class="works three" role="list">
          @for (s of c.sources.items; track $index) {
            <li>
              <span class="badge"><app-icon [name]="s.icon" [size]="22" /></span>
              <h3>{{ i18n.t(s.title) }}</h3>
              <p>{{ i18n.t(s.desc) }}</p>
              <ul class="names" role="list">
                @for (n of i18n.t(s.names); track n) {
                  <li>{{ n }}</li>
                }
              </ul>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-works">
      <div class="container">
        <app-section-header
          headingId="h-works"
          [heading]="i18n.t(c.works.title)"
          [desc]="i18n.t(c.works.desc)"
        />
        <app-hub-loop [words]="c.works" />
      </div>
    </section>

    <section class="section" aria-labelledby="h-compare">
      <div class="container">
        <app-section-header headingId="h-compare" [heading]="i18n.t(c.compare.title)" />
        <app-compare-table labelledBy="h-compare" [head]="i18n.t(c.compare.head)" [rows]="rows()" />
      </div>
    </section>

    <section class="section" aria-labelledby="h-sentence">
      <div class="container">
        <app-section-header headingId="h-sentence" [heading]="i18n.t(c.sentence.title)" />
        <ul class="hooks" role="list">
          @for (h of i18n.t(c.sentence.hooks); track h) {
            <li>{{ h }}</li>
          }
        </ul>
        <div class="pitch">
          <h3>{{ i18n.t(c.sentence.pitchHead) }}</h3>
          <div>
            @for (x of i18n.t(c.sentence.pitch); track $index) {
              <p>{{ x }}</p>
            }
            <p class="ask">{{ i18n.t(c.sentence.ask) }}</p>
            <ul class="chips" role="list">
              @for (x of i18n.t(c.sentence.pills); track x) {
                <li>{{ x }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <app-cta-band
      class="dotted"
      [heading]="i18n.t(c.cta.title)"
      [desc]="i18n.t(c.cta.desc)"
      [topic]="c.id"
      intent="demo"
      [label]="i18n.t(c.action)"
    />
    <p class="container note">{{ i18n.t(c.note) }}</p>
  `,
  styleUrl: './service-sections.scss',
  styles: `
    .invite {
      margin: 0;
      color: var(--primary-700);
      font-size: 1.375rem;
      font-weight: 600;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .chips li {
      padding: 4px 14px;
      border: 1px solid var(--primary-200);
      border-radius: 99px;
      background: var(--surface);
      color: var(--primary-800);
      font-size: 0.875rem;
      font-weight: 500;
    }
    .quotes {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 24px;
      margin-block-end: 24px;
    }
    .quotes li {
      padding: 28px 32px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
    }
    .quotes h3 {
      margin-block-start: 16px;
      font-size: 1.375rem;
    }
    .quotes p {
      margin: 8px 0 0;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .punch {
      margin: clamp(32px, 4vw, 52px) 0 0;
      color: var(--text);
      font-size: clamp(1.375rem, 1rem + 1.6vw, 2.25rem);
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: -0.02em;
      text-align: center;
      text-wrap: balance;
    }
    .punch strong {
      color: var(--primary-700);
      font-weight: 600;
    }
    .areas {
      margin-block-start: clamp(36px, 4vw, 56px);
    }
    .three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .names {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-block-start: 20px;
    }
    .names li {
      padding: 5px 14px;
      border-radius: 99px;
      background: var(--primary-50);
      color: var(--primary-800);
      font-size: 0.9375rem;
      font-weight: 600;
    }
    .hooks {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }
    .hooks li {
      padding: 24px;
      border: 1px solid var(--primary-200);
      border-radius: 18px;
      background: var(--primary-50);
      color: var(--primary-900, var(--text));
      font-size: 1.125rem;
      font-weight: 600;
      line-height: 1.35;
      text-wrap: balance;
    }
    .pitch {
      display: grid;
      grid-template-columns: minmax(0, 0.5fr) minmax(0, 1fr);
      gap: 20px clamp(32px, 5vw, 80px);
      margin-block-start: 24px;
      padding: clamp(24px, 3.4vw, 44px);
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
    }
    .pitch h3 {
      font-size: 1.5rem;
    }
    .pitch p {
      margin: 0 0 14px;
      max-width: 70ch;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .pitch .ask {
      margin-block-end: 22px;
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 600;
    }
    @media (max-width: 1080px) {
      .hooks {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 860px) {
      .quotes,
      .three,
      .pitch {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    @media (max-width: 600px) {
      .quotes li {
        padding: 24px;
      }
      .hooks {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class RequestHubPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;

  private readonly seo = inject(Seo);
  protected readonly hub = requestHub;
  protected readonly rows = computed(() => this.hub.compare.rows.map((r) => this.i18n.t(r)));

  ngOnInit(): void {
    const t = this.i18n.t;
    const h = this.hub;
    const path = `products/${h.id}`;
    const image = `/assets/share/${h.id}.jpg`;
    this.seo.set({
      title: t(h.seoTitle),
      description: t(h.seoDescription),
      path,
      image,
      jsonLd: [software(t(h.name), this.i18n.link(path), t(h.seoDescription), image)],
    });
  }
}
