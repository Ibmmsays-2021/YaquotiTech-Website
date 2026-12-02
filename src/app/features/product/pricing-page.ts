import { ChangeDetectionStrategy, Component, OnInit, computed } from '@angular/core';
import { faqPage } from '../../core/structured-data';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { ComparisonTable } from '../../shared/ui/comparison-table/comparison-table';
import { CtaBand } from '../../shared/ui/cta-band';
import { Faq } from '../../shared/ui/faq/faq';
import { Hero } from '../../shared/ui/hero/hero';
import { PricingCard } from '../../shared/ui/pricing-card/pricing-card';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { PlanCards } from './plan-cards';
import { PlanTable } from './plan-table';
import { ProductPageBase } from './product-page-base';

/** The plans of a product. With tiers, they build on each other and every feature is listed. */
@Component({
  selector: 'app-pricing-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Breadcrumbs,
    ComparisonTable,
    CtaBand,
    Faq,
    Hero,
    PlanCards,
    PlanTable,
    PricingCard,
    SectionHeader,
  ],
  template: `
    @let p = product();
    <app-hero
      class="compact"
      [class.dotted]="!!p.pricing.tiers"
      [heading]="i18n.t(p.pricing.words?.heading ?? ui.productNav.pricing)"
      [lead]="i18n.t(p.pricing.lead)"
    >
      <app-breadcrumbs
        [items]="[
          { label: i18n.t(p.name), link: link() },
          { label: i18n.t(ui.productNav.pricing) },
        ]"
      />
    </app-hero>

    @if (p.pricing.words; as w) {
      <section class="section plans-top" [attr.aria-label]="i18n.t(ui.productNav.pricing)">
        <div class="container">
          <app-plan-cards [pricing]="p.pricing" [productId]="p.id" [base]="link()" />
        </div>
      </section>

      <section class="section" aria-labelledby="h-compare">
        <div class="container">
          <app-section-header
            headingId="h-compare"
            [heading]="i18n.t(w.compare)"
            [desc]="i18n.t(w.compareDesc)"
          />
          <app-plan-table labelledBy="h-compare" [pricing]="p.pricing" [base]="link()" />
        </div>
      </section>
    } @else {
      <section class="section section--tight" [attr.aria-label]="i18n.t(ui.productNav.pricing)">
        <div class="container plans">
          @for (plan of p.pricing.plans; track plan.id) {
            <app-pricing-card [plan]="plan" [productId]="p.id" />
          }
        </div>
      </section>

      <section class="section section--tight" aria-labelledby="h-compare">
        <div class="container">
          <app-section-header headingId="h-compare" [heading]="i18n.t(ui.common.compare)" />
          <app-comparison-table
            [plans]="planNames()"
            [rows]="p.pricing.comparison"
            [caption]="i18n.t(ui.common.compare)"
          />
        </div>
      </section>
    }

    <section class="section" aria-labelledby="h-faq">
      <div class="container faq">
        <app-section-header headingId="h-faq" [heading]="i18n.t(ui.common.faq)" />
        <app-faq [items]="i18n.t(p.pricing.faq)" />
      </div>
    </section>

    @if (p.pricing.words; as w) {
      <app-cta-band
        button="primary"
        class="dotted"
        [heading]="i18n.t(w.cta.title)"
        [desc]="i18n.t(w.cta.desc)"
        [topic]="p.id"
        intent="pricing"
      />
    }
  `,
  styles: `
    .section.plans-top {
      padding-block-start: clamp(36px, 4vw, 60px);
    }
    .plans {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
      gap: 20px;
      align-items: stretch;
    }
    .faq {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      gap: 16px clamp(32px, 6vw, 96px);
      align-items: start;
    }
    @media (max-width: 860px) {
      .faq {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class PricingPage extends ProductPageBase implements OnInit {
  protected readonly planNames = computed(() => this.product().pricing.plans.map((pl) => pl.name));

  ngOnInit(): void {
    const { words, lead, faq } = this.product().pricing;
    this.setSeo(
      this.i18n.t(words?.seoTitle ?? this.ui.productNav.pricing),
      this.i18n.t(words?.seoDescription ?? lead),
      'pricing',
      [faqPage(this.i18n.t(faq))],
    );
  }
}
