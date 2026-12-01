import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { Service, ServiceCustom } from '../../content/types';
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
import { BrandKit } from './brand-kit';

/** The customization service: what it is, what it works with, its areas, steps and care. */
@Component({
  selector: 'app-customization-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrandKit, Breadcrumbs, Button, CtaBand, FeatureList, Hero, Icon, SectionHeader],
  template: `
    @let s = service();
    @let c = custom();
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
      <app-brand-kit ngProjectAs="[heroAside]" [words]="c.kit" />
    </app-hero>

    <section class="section" aria-labelledby="h-what">
      <div class="container what">
        <app-section-header
          headingId="h-what"
          [heading]="i18n.t(c.what.title)"
          [desc]="i18n.t(c.what.desc)"
        />
        <div class="sides">
          <div class="changes">
            <h3>{{ i18n.t(c.what.changesHead) }}</h3>
            <app-feature-list [items]="i18n.t(c.what.changes)" />
          </div>
          <div>
            <h3>{{ i18n.t(c.what.staysHead) }}</h3>
            <ul class="stays" role="list">
              @for (x of i18n.t(c.what.stays); track $index) {
                <li><app-icon name="lock" [size]="16" />{{ x }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="h-works">
      <div class="container">
        <app-section-header headingId="h-works" [heading]="i18n.t(c.works.title)" />
        <div class="works">
          @for (w of c.works.items; track $index) {
            <article>
              <span class="badge"><app-icon [name]="w.icon" [size]="22" /></span>
              <h3>{{ i18n.t(w.title) }}</h3>
              <p>{{ i18n.t(w.desc) }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-cover">
      <div class="container">
        <app-section-header headingId="h-cover" [heading]="i18n.t(s.coverHead)" />
        <ul class="areas" role="list">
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

    <section class="section" aria-labelledby="h-care">
      <div class="container">
        <div class="care">
          <div>
            <h2 id="h-care">{{ i18n.t(c.care.title) }}</h2>
            <p>{{ i18n.t(c.care.desc) }}</p>
          </div>
          <app-feature-list [items]="i18n.t(c.care.items)" />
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
})
export class CustomizationPage {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;

  readonly service = input.required<Service>();
  readonly custom = input.required<ServiceCustom>();
}
