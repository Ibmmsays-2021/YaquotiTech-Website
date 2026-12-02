import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { about, home } from '../../content/company';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CtaBand } from '../../shared/ui/cta-band';
import { Hero } from '../../shared/ui/hero/hero';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { ClientStrip } from './client-strip';
import { ProcessLine } from './process-line';
import { SaidBuilt } from './said-built';

/** The company: its mission and vision, what people told us and what came of it, values and strengths. */
@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Breadcrumbs,
    Button,
    ClientStrip,
    CtaBand,
    Hero,
    Icon,
    ProcessLine,
    SaidBuilt,
    SectionHeader,
  ],
  template: `
    <app-hero
      class="dotted compact"
      [heading]="i18n.t(about.heading)"
      [lead]="i18n.t(about.lead)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.about) },
        ]"
      />
      <ng-container ngProjectAs="[heroAction]">
        <button type="button" appButton="primary" (click)="contact.open()">
          {{ i18n.t(ui.nav.getInTouch) }}
        </button>
      </ng-container>
      <div class="mv" ngProjectAs="[heroAside]">
        @for (x of [about.mission, about.vision]; track $index) {
          <section [attr.aria-labelledby]="'h-mv-' + $index">
            <span class="ico"><app-icon [name]="x.icon" [size]="26" /></span>
            <h2 [id]="'h-mv-' + $index">{{ i18n.t(x.title) }}</h2>
            <p>{{ i18n.t(x.desc) }}</p>
          </section>
        }
      </div>
    </app-hero>

    <app-client-strip />

    <section class="section" aria-labelledby="h-said">
      <div class="container">
        <app-section-header
          headingId="h-said"
          [heading]="i18n.t(about.said.title)"
          [desc]="i18n.t(about.said.desc)"
        />
        <app-said-built />
      </div>
    </section>

    <section class="values" aria-labelledby="h-values">
      <div class="container">
        <h2 id="h-values">{{ i18n.t(about.beliefHead) }}</h2>
        <dl>
          @for (v of about.beliefs; track $index) {
            <div>
              <dt>
                <span class="ico"><app-icon [name]="v.icon" [size]="24" /></span
                >{{ i18n.t(v.title) }}
              </dt>
              <dd>{{ i18n.t(v.desc) }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>

    <section class="section top" aria-labelledby="h-exp">
      <div class="container">
        <app-section-header
          headingId="h-exp"
          [heading]="i18n.t(about.expertiseHead.title)"
          [desc]="i18n.t(about.expertiseHead.desc)"
        />
        <ul class="strong" role="list">
          @for (x of about.expertise; track $index) {
            <li>
              <span class="ico"><app-icon [name]="x.icon" [size]="24" /></span>
              <h3>{{ i18n.t(x.title) }}</h3>
              <p>{{ i18n.t(x.desc) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <section class="section band" aria-labelledby="h-process">
      <div class="container">
        <app-section-header
          headingId="h-process"
          [heading]="i18n.t(home.processHead.title)"
          [desc]="i18n.t(home.processHead.desc)"
        />
        <app-process-line />
      </div>
    </section>

    <app-cta-band
      class="dotted after"
      [heading]="i18n.t(home.cta.title)"
      [desc]="i18n.t(home.cta.desc)"
    />
  `,
  styles: `
    .mv {
      display: grid;
      gap: 20px;
    }
    .mv section {
      padding: 30px 32px;
      border: 1px solid var(--border-strong);
      border-radius: 24px;
      background: var(--surface);
      box-shadow: 0 28px 56px -28px rgb(30 26 74 / 0.28);
    }
    /* The second card steps to the side, so the two read as two thoughts. */
    .mv section:first-child {
      margin-inline-end: 36px;
      border-color: var(--color-navy);
      background: var(--color-navy);
      color: #fff;
    }
    .mv section:last-child {
      margin-inline-start: 36px;
    }
    .mv h2 {
      margin-block: 18px 6px;
      color: var(--primary-700);
      font-size: 1.125rem;
    }
    .mv section:first-child h2 {
      color: var(--primary-300);
    }
    .mv p {
      margin: 0;
      font-size: clamp(1.125rem, 1rem + 0.6vw, 1.4375rem);
      font-weight: 500;
      line-height: 1.35;
      letter-spacing: -0.01em;
      text-wrap: balance;
    }
    .mv section:last-child p {
      color: var(--text);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      border-radius: 17px;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    .mv section:first-child .ico,
    .values .ico {
      background: var(--color-primary);
      color: #fff;
    }

    .values {
      padding-block: clamp(64px, 7.5vw, 112px);
      background-color: var(--color-navy);
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-primary) 34%, transparent) 1.2px,
        transparent 1.6px
      );
      background-size: 26px 26px;
    }
    .values h2 {
      color: #fff;
    }
    dl {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 36px;
      margin: clamp(32px, 4vw, 52px) 0 0;
    }
    dt {
      display: grid;
      gap: 22px;
      color: #fff;
      font-size: 1.25rem;
      font-weight: 600;
    }
    dd {
      margin: 8px 0 0;
      color: color-mix(in srgb, var(--color-navy) 20%, white);
      text-wrap: pretty;
    }

    .section.top,
    .section.band {
      padding-block-start: var(--section-y);
    }
    .strong {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    .strong li {
      padding: 30px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: var(--surface);
    }
    .strong h3 {
      margin-block: 20px 4px;
      font-size: 1.25rem;
    }
    .strong p {
      margin: 0;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .band {
      border-block: 1px solid var(--border);
      background: var(--surface);
    }
    .after {
      padding-block-start: var(--section-y);
    }
    @media (max-width: 1080px) {
      dl,
      .strong {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 560px) {
      dl,
      .strong {
        grid-template-columns: minmax(0, 1fr);
      }
      .mv section:first-child,
      .mv section:last-child {
        margin-inline: 0;
      }
    }
  `,
})
export class AboutPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  private readonly seo = inject(Seo);
  protected readonly ui = ui;
  protected readonly about = about;
  protected readonly home = home;

  ngOnInit(): void {
    this.seo.set({
      title: this.i18n.t(about.title),
      description: this.i18n.t(about.lead),
      path: 'about',
    });
  }
}
