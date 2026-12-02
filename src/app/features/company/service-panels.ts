import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICES } from '../../content/services';
import { ui } from '../../content/ui';
import { ContactDialogService } from '../../core/contact/contact-dialog';
import { I18n } from '../../core/i18n';
import { Button } from '../../shared/ui/button/button';
import { FeatureList } from '../../shared/ui/feature-list/feature-list';
import { Icon } from '../../shared/ui/icon/icon';
import { BrandKit } from './brand-kit';
import { FlowKit } from './flow-kit';
import { GuideKit } from './guide-kit';

/** The services, each with its words on one side and a piece of it to try on the other. */
@Component({
  selector: 'app-service-panels',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, BrandKit, Button, FeatureList, FlowKit, GuideKit, Icon],
  template: `
    @for (s of services; track s.id) {
      <article [id]="s.id">
        <div class="words">
          <p class="name">
            <span class="mark"><app-icon [name]="s.icon" [size]="24" /></span>{{ i18n.t(s.title) }}
          </p>
          <h2>
            {{
              i18n.t(
                s.consultation?.heading ?? s.integration?.heading ?? s.custom?.heading ?? s.summary
              )
            }}
          </h2>
          <p class="desc">{{ i18n.t(s.summary) }}</p>
          <h3>{{ i18n.t(s.deliversHead) }}</h3>
          <app-feature-list [items]="i18n.t(s.delivers).slice(0, 4)" />
          <div class="actions">
            <a
              appButton="primary"
              [routerLink]="i18n.link('services/' + s.id)"
              [attr.aria-label]="i18n.f(ui.common.learnMoreOf, i18n.t(s.title))"
              >{{ i18n.t(ui.common.learnMore) }}</a
            >
            <button
              type="button"
              appButton="secondary"
              (click)="contact.open({ topic: s.id, intent: 'project' })"
            >
              {{ i18n.t(ui.nav.getInTouch) }}
            </button>
          </div>
        </div>
        <div class="piece">
          @if (s.consultation; as c) {
            <app-guide-kit [words]="c.kit" [stages]="s.phases" [label]="s.phasesHead" />
          } @else if (s.integration; as c) {
            <app-flow-kit [words]="c.kit" />
          } @else if (s.custom; as c) {
            <app-brand-kit [words]="c.kit" />
          }
        </div>
      </article>
    }
  `,
  styleUrl: './panels.scss',
})
export class ServicePanels {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  protected readonly ui = ui;
  protected readonly services = SERVICES;
}
