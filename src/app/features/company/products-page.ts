import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { home, productsPage } from '../../content/company';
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
import { ProductPanels } from './product-panels';

/** All products: what each one does, and which one to choose. */
@Component({
  selector: 'app-products-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Breadcrumbs,
    Button,
    ChooseTable,
    CrossLinks,
    CtaBand,
    Hero,
    IndexDeck,
    ProductPanels,
    SectionHeader,
  ],
  template: `
    <app-hero
      class="dotted compact"
      [heading]="i18n.t(home.productsHead.title)"
      [lead]="i18n.t(home.productsHead.desc)"
      [aside]="true"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(ui.nav.home), link: i18n.link() },
          { label: i18n.t(ui.nav.products) },
        ]"
      />
      <ng-container ngProjectAs="[heroAction]">
        <button type="button" appButton="primary" (click)="contact.open({ intent: 'demo' })">
          {{ i18n.t(ui.nav.getInTouch) }}
        </button>
      </ng-container>
      <app-index-deck
        ngProjectAs="[heroAside]"
        page="products"
        [items]="deck"
        [label]="i18n.t(ui.nav.products)"
      />
    </app-hero>

    <section class="section panels" aria-labelledby="h-panels">
      <div class="container">
        <h2 id="h-panels" class="visually-hidden">{{ i18n.t(ui.nav.products) }}</h2>
        <app-product-panels />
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

    <section class="section band" aria-labelledby="h-cross">
      <div class="container">
        <app-section-header
          headingId="h-cross"
          [heading]="i18n.t(home.servicesHead.title)"
          [desc]="i18n.t(home.servicesHead.desc)"
        />
        <app-cross-links [items]="services" />
      </div>
    </section>

    <app-cta-band
      class="dotted after"
      [heading]="i18n.t(home.cta.title)"
      [desc]="i18n.t(home.cta.desc)"
    />
  `,
  styleUrl: './index-page.scss',
})
export class ProductsPage implements OnInit {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  private readonly seo = inject(Seo);
  protected readonly ui = ui;
  protected readonly home = home;
  protected readonly words = productsPage;
  protected readonly deck = PRODUCT_CATALOG.map((p) => ({
    id: p.id,
    icon: p.icon,
    name: p.name,
    line: p.tagline,
  }));
  protected readonly columns = PRODUCT_CATALOG.map((p) => ({
    icon: p.icon,
    name: p.name,
    path: `products/${p.id}`,
  }));
  protected readonly services = SERVICES.map((s) => ({
    icon: s.icon,
    name: s.title,
    desc: s.summary,
    path: `services/${s.id}`,
  }));

  ngOnInit(): void {
    const t = this.i18n.t;
    this.seo.set({
      title: t(productsPage.seoTitle),
      description: t(home.productsHead.desc),
      path: 'products',
      jsonLd: [
        itemList(
          PRODUCT_CATALOG.map((p) => ({
            name: t(p.name),
            path: this.i18n.link(`products/${p.id}`),
          })),
        ),
      ],
    });
  }
}
