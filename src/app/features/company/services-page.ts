import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { home, servicesPage } from '../../content/company';
import { PRODUCT_CATALOG } from '../../content/products/catalog';
import { SERVICES } from '../../content/services';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { itemList } from '../../core/structured-data';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CtaBand } from '../../shared/ui/cta-band';
import { Hero } from '../../shared/ui/hero/hero';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { ChooseTable } from './choose-table';
import { CrossLinks } from './cross-links';
import { IndexDeck } from './index-deck';
import { ProcessLine } from './process-line';
import { ServicePanels } from './service-panels';

/** All services: what each one does, which one to choose, and how we work. */
@Component({
  selector: 'app-services-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Breadcrumbs,
    Button,
    ChooseTable,
    CrossLinks,
    CtaBand,
    Hero,
    IndexDeck,
    ProcessLine,
    SectionHeader,
    ServicePanels,
  ],
  template: `
    <app-hero
      class="dotted compact"
      [heading]="i18n.t(words.title)"
      [lead]="i18n.t(words.lead)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.services) },
        ]"
      />
      <ng-container ngProjectAs="[heroAction]">
        <button type="button" appButton="primary" (click)="contact.open({ intent: 'project' })">
          {{ i18n.t(ui.nav.getInTouch) }}
        </button>
      </ng-container>
      <app-index-deck
        ngProjectAs="[heroAside]"
        page="services"
        [items]="deck"
        [label]="i18n.t(ui.nav.services)"
      />
    </app-hero>

    <section class="section panels" [attr.aria-label]="i18n.t(ui.nav.services)">
      <div class="container">
        <app-service-panels />
      </div>
    </section>

    <section class="section" aria-labelledby="h-choose">
      <div class="container">
        <app-section-header
          headingId="h-choose"
          [heading]="i18n.t(words.choose.title)"
          [desc]="i18n.t(words.choose.desc)"
        />
        <app-choose-table labelledBy="h-choose" [columns]="columns" [rows]="words.choose.rows" />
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

    <section class="section top" aria-labelledby="h-cross">
      <div class="container">
        <app-section-header
          headingId="h-cross"
          [heading]="i18n.t(home.productsHead.title)"
          [desc]="i18n.t(words.cross)"
        />
        <app-cross-links class="plain" [items]="products" />
      </div>
    </section>

    <app-cta-band
      class="dotted"
      [heading]="i18n.t(home.cta.title)"
      [desc]="i18n.t(home.cta.desc)"
    />
  `,
  styleUrl: './index-page.scss',
})
export class ServicesPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  private readonly seo = inject(Seo);
  protected readonly ui = ui;
  protected readonly home = home;
  protected readonly words = servicesPage;
  protected readonly deck = SERVICES.map((s) => ({
    id: s.id,
    icon: s.icon,
    name: s.title,
    line: servicesPage.lines[s.id] ?? s.summary,
  }));
  protected readonly columns = SERVICES.map((s) => ({
    icon: s.icon,
    name: s.title,
    path: `services/${s.id}`,
  }));
  protected readonly products = PRODUCT_CATALOG.map((p) => ({
    icon: p.icon,
    name: p.name,
    desc: p.tagline,
    path: `products/${p.id}`,
  }));

  ngOnInit(): void {
    const t = this.i18n.t;
    this.seo.set({
      title: t(servicesPage.seoTitle),
      description: t(servicesPage.seoDescription),
      path: 'services',
      jsonLd: [
        itemList(
          SERVICES.map((s) => ({ name: t(s.title), path: this.i18n.link(`services/${s.id}`) })),
        ),
      ],
    });
  }
}
