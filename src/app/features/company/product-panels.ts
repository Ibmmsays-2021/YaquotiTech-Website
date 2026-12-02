import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { home } from '../../content/company';
import { PRODUCT_CATALOG } from '../../content/products/catalog';
import { migration } from '../../content/products/migration-tools/migration';
import { requestHub } from '../../content/products/request-hub/hub';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { BrowserFrame } from '../../shared/ui/browser-frame/browser-frame';
import { Button } from '../../shared/ui/button/button';
import { FeatureList } from '../../shared/ui/feature-list/feature-list';
import { Icon } from '../../shared/ui/icon/icon';
import { HubKit } from './hub-kit';
import { MigrationReport } from './migration-report';

/** The products on the home page, each with its words on one side and a piece of it on the other. */
@Component({
  selector: 'app-product-panels',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BrowserFrame, Button, FeatureList, HubKit, Icon, MigrationReport],
  template: `
    @for (p of panels; track p.id) {
      <article [id]="p.id">
        <div class="words">
          <p class="name">
            <span class="mark"><app-icon [name]="p.meta.icon" [size]="24" /></span>
            <span translate="no">{{ i18n.t(p.meta.name) }}</span>
          </p>
          <h3 class="title">{{ i18n.t(p.title) }}</h3>
          <app-feature-list [items]="i18n.t(p.points)" />
          <div class="actions">
            <a
              appButton="primary"
              [routerLink]="i18n.link('products/' + p.id)"
              [attr.aria-label]="i18n.f(ui.common.learnMoreOf, i18n.t(p.meta.name))"
              >{{ i18n.t(ui.common.learnMore) }}</a
            >
            @if (p.meta.onePage) {
              <button type="button" appButton="secondary" (click)="contact.open({ topic: p.id })">
                {{ i18n.t(ui.nav.getInTouch) }}
              </button>
            } @else {
              <a appButton="secondary" [routerLink]="i18n.link('systems/' + p.id)">{{
                i18n.t(ui.common.productSite)
              }}</a>
            }
          </div>
        </div>
        <div class="piece">
          @switch (p.id) {
            @case ('workflow') {
              <app-browser-frame
                [image]="picture"
                [alt]="i18n.t(picture.alt)"
                [address]="i18n.t(p.meta.name)"
                [lazy]="true"
              />
            }
            @case ('request-hub') {
              <app-hub-kit [words]="hub.kit" />
            }
            @case ('migration-tools') {
              <app-migration-report [words]="report" />
            }
          }
        </div>
      </article>
    }
  `,
  styleUrl: './panels.scss',
})
export class ProductPanels {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;
  protected readonly picture = home.workflowPicture;
  protected readonly hub = requestHub;
  protected readonly report = migration.solution.report;

  protected readonly panels = home.panels.flatMap((p) => {
    const meta = PRODUCT_CATALOG.find((x) => x.id === p.id);
    return meta ? [{ ...p, meta }] : [];
  });
}
