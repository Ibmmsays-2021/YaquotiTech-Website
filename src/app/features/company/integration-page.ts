import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { Service, ServiceIntegration } from '../../content/types';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CtaBand } from '../../shared/ui/cta-band';
import { FeatureList } from '../../shared/ui/feature-list/feature-list';
import { Hero } from '../../shared/ui/hero/hero';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { FlowKit } from './flow-kit';

/** The integration service: what it is, how we work, two use cases, its types and its approach. */
@Component({
  selector: 'app-integration-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, Button, CtaBand, FeatureList, FlowKit, Hero, Icon, SectionHeader],
  template: `
    @let s = service();
    @let c = words();
    <app-hero
      class="dotted"
      [name]="i18n.t(s.title)"
      [heading]="i18n.t(c.heading)"
      [lead]="i18n.t(c.lead)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.services), link: i18n.link('services') },
          { label: i18n.t(s.title) },
        ]"
      />
      <ng-container ngProjectAs="[heroAction]">
        <button
          type="button"
          appButton="primary"
          (click)="contact.open({ topic: s.id, intent: 'project' })"
        >
          {{ i18n.t(c.action) }}
        </button>
      </ng-container>
      <app-flow-kit ngProjectAs="[heroAside]" [words]="c.kit" />
    </app-hero>

    <section class="section" aria-labelledby="h-what">
      <div class="container what">
        <app-section-header
          headingId="h-what"
          [heading]="i18n.t(c.what.title)"
          [desc]="i18n.t(c.what.desc)"
        />
        <div class="sides">
          <div>
            <h3>{{ i18n.t(c.what.changesHead) }}</h3>
            <ul class="stays stops" role="list">
              @for (x of i18n.t(c.what.changes); track $index) {
                <li><app-icon name="x" [size]="16" />{{ x }}</li>
              }
            </ul>
          </div>
          <div>
            <h3>{{ i18n.t(c.what.staysHead) }}</h3>
            <ul class="stays" role="list">
              @for (x of i18n.t(c.what.stays); track $index) {
                <li><app-icon name="users" [size]="16" />{{ x }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="h-method">
      <div class="container">
        <app-section-header headingId="h-method" [heading]="i18n.t(c.method.title)" />
        <ol class="works three" role="list">
          @for (m of c.method.items; track $index) {
            <li>
              <span class="badge"><app-icon [name]="m.icon" [size]="22" /></span>
              <h3>{{ i18n.t(m.title) }}</h3>
              <p>{{ i18n.t(m.desc) }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-cases">
      <div class="container">
        <app-section-header headingId="h-cases" [heading]="i18n.t(c.cases.title)" />
        <div class="cases">
          @for (u of c.cases.items; track u.id) {
            <article [id]="u.id">
              <header>
                <p class="kind">{{ i18n.t(u.kind) }}</p>
                <h3>{{ i18n.t(u.title) }}</h3>
              </header>
              <div class="pair">
                <div>
                  <h4>{{ i18n.t(c.cases.problem) }}</h4>
                  <p>{{ i18n.t(u.problem) }}</p>
                </div>
                <div>
                  <h4>{{ i18n.t(c.cases.solution) }}</h4>
                  <p>{{ i18n.t(u.solution) }}</p>
                </div>
              </div>
              <div class="run">
                <div class="run-head">
                  <h4>{{ i18n.t(c.cases.flow) }}</h4>
                  <p class="legend">
                    <span class="key"
                      ><app-icon name="zap" [size]="14" />{{ i18n.t(c.cases.system) }}
                      <strong>{{ count(u, 'system') }}</strong></span
                    >
                    <span class="key person"
                      ><app-icon name="users" [size]="14" />{{ i18n.t(c.cases.people) }}
                      <strong>{{ count(u, 'people') }}</strong></span
                    >
                  </p>
                </div>
                <ol class="line" role="list" [style.--n]="u.steps.length">
                  @for (st of u.steps; track $index) {
                    <li [class.person]="st.by === 'people'">
                      <span class="dot"
                        ><app-icon [name]="st.by === 'people' ? 'users' : 'zap'" [size]="16"
                      /></span>
                      <span class="visually-hidden">{{
                        i18n.t(st.by === 'people' ? c.cases.people : c.cases.system) + ': '
                      }}</span>
                      <span>{{ i18n.t(st.text) }}</span>
                    </li>
                  }
                </ol>
              </div>
              <div class="result">
                <h4>{{ i18n.t(c.cases.result) }}</h4>
                <app-feature-list [items]="i18n.t(u.results)" />
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="h-cover">
      <div class="container">
        <app-section-header headingId="h-cover" [heading]="i18n.t(s.coverHead)" />
        <ul class="areas six" role="list">
          @for (a of s.cover; track $index) {
            <li>
              <span class="badge small"><app-icon [name]="a.icon" [size]="20" /></span>
              <h3>{{ i18n.t(a.title) }}</h3>
              <p>{{ i18n.t(a.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section" aria-labelledby="h-phases">
      <div class="container">
        <app-section-header headingId="h-phases" [heading]="i18n.t(s.phasesHead)" />
        <ol class="steps" role="list" [style.--n]="s.phases.length">
          @for (ph of s.phases; track $index; let i = $index) {
            <li>
              <span class="n">{{ i + 1 }}</span>
              <h3>{{ i18n.t(ph.title) }}</h3>
              <p>{{ i18n.t(ph.desc) }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section" aria-labelledby="h-deliver">
      <div class="container">
        <div class="care">
          <div>
            <h2 id="h-deliver">{{ i18n.t(s.deliversHead) }}</h2>
            <p>{{ i18n.t(s.summary) }}</p>
          </div>
          <app-feature-list [items]="i18n.t(s.delivers)" />
        </div>
      </div>
    </section>

    <app-cta-band
      class="dotted"
      [heading]="i18n.t(c.cta.title)"
      [desc]="i18n.t(c.cta.desc)"
      [topic]="s.id"
      intent="project"
    />
    <p class="container note">{{ i18n.t(c.note) }}</p>
  `,
  styleUrl: './service-sections.scss',
  styles: `
    .stops app-icon {
      color: var(--status-red-fg);
    }
    .three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .cases {
      display: grid;
      gap: 32px;
    }
    .cases article {
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--bg);
      scroll-margin-block-start: calc(var(--header-h) + 24px);
      overflow: hidden;
    }
    .cases header,
    .pair > div,
    .run,
    .result {
      padding: clamp(24px, 2.6vw, 36px) clamp(20px, 2.8vw, 40px);
    }
    .cases header {
      padding-block-end: 0;
    }
    .kind {
      margin: 0 0 6px;
      color: var(--primary-700);
      font-size: 0.9375rem;
      font-weight: 600;
    }
    .cases h3 {
      font-size: clamp(1.375rem, 1.1rem + 1vw, 1.875rem);
    }
    h4 {
      margin: 0 0 8px;
      color: var(--text);
      font-size: 1rem;
    }
    .pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .pair p {
      margin: 0;
      max-width: 58ch;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .run {
      border-block: 1px solid var(--border);
      background: var(--surface);
    }
    .run-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 24px;
      margin-block-end: 24px;
    }
    .run-head h4 {
      margin: 0;
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 20px;
      margin: 0;
      color: var(--text-body);
      font-size: 0.875rem;
    }
    .key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      --tone: var(--primary-700);
    }
    .key.person {
      --tone: var(--status-yellow-fg);
    }
    .key strong {
      color: var(--text);
    }
    .key app-icon {
      color: var(--tone);
    }
    .line {
      display: grid;
      grid-template-columns: repeat(var(--n), minmax(0, 1fr));
      gap: 20px;
    }
    .line li {
      position: relative;
      color: var(--text-body);
      font-size: 0.9375rem;
      line-height: 1.5;
    }
    .line li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 19px;
      inset-inline: 50px -10px;
      border-block-start: 1px solid var(--border-strong);
    }
    .dot {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      margin-block-end: 14px;
      border-radius: 50%;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    .line .person .dot {
      background: var(--status-yellow-bg);
      color: var(--status-yellow-fg);
    }
    .result app-feature-list {
      display: block;
      margin-block-start: 14px;
    }

    @media (max-width: 1080px) {
      .line {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }
      .line li {
        display: grid;
        grid-template-columns: 40px minmax(0, 1fr);
        gap: 14px;
        align-items: center;
      }
      .line li:not(:last-child)::before {
        inset-block: 44px -14px;
        inset-inline: 19px auto;
        border-block-start: 0;
        border-inline-start: 1px solid var(--border-strong);
      }
      .dot {
        margin: 0;
      }
    }
    @media (max-width: 860px) {
      .three,
      .pair {
        grid-template-columns: minmax(0, 1fr);
      }
      .pair > div + div {
        padding-block-start: 0;
      }
    }
  `,
})
export class IntegrationPage {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;

  readonly service = input.required<Service>();
  readonly words = input.required<ServiceIntegration>();

  protected count(
    u: ServiceIntegration['cases']['items'][number],
    by: 'system' | 'people',
  ): number {
    return u.steps.filter((s) => s.by === by).length;
  }
}
