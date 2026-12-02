import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { Service, ServiceConsultation } from '../../content/types';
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
import { GuideKit } from './guide-kit';

/** The consultation service: what it is, how we guide a team, where, and from which start. */
@Component({
  selector: 'app-consultation-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Breadcrumbs, Button, CtaBand, FeatureList, GuideKit, Hero, Icon, SectionHeader],
  template: `
    @let s = service();
    @let c = words();
    <app-hero
      class="dotted"
      [name]="i18n.t(s.title)"
      [heading]="i18n.t(c.heading)"
      [lead]="i18n.t(s.lead)"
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
      <app-guide-kit
        ngProjectAs="[heroAside]"
        [words]="c.kit"
        [stages]="s.phases"
        [label]="s.phasesHead"
      />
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
            <app-feature-list [items]="i18n.t(c.what.changes)" />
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
        <ul class="works three" role="list">
          @for (m of c.method.items; track $index) {
            <li>
              <span class="badge"><app-icon [name]="m.icon" [size]="22" /></span>
              <h3>{{ i18n.t(m.title) }}</h3>
              <p>{{ i18n.t(m.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-cover">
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

    <section class="section" aria-labelledby="h-starts">
      <div class="container what">
        <app-section-header
          headingId="h-starts"
          [heading]="i18n.t(c.starts.title)"
          [desc]="i18n.t(c.starts.desc)"
        />
        <ul class="starts" role="list">
          @for (x of c.starts.items; track $index) {
            <li>
              <h3>{{ i18n.t(x.title) }}</h3>
              <p>{{ i18n.t(x.desc) }}</p>
            </li>
          }
        </ul>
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
  `,
  styleUrl: './service-sections.scss',
  styles: `
    .three {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .starts li {
      padding-block: 24px;
      border-block-start: 1px solid var(--border);
    }
    .starts li:last-child {
      border-block-end: 1px solid var(--border);
    }
    .starts h3 {
      font-size: 1.375rem;
    }
    .starts p {
      margin: 8px 0 0;
      max-width: 60ch;
      color: var(--text-body);
      text-wrap: pretty;
    }
    @media (max-width: 860px) {
      .three {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class ConsultationPage {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;

  readonly service = input.required<Service>();
  readonly words = input.required<ServiceConsultation>();
}
