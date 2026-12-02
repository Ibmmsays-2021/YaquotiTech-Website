import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ProductMigration } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';
import { MigrationReport } from './migration-report';

/** What the engine does, beside a sample of the report that proves it. */
@Component({
  selector: 'app-migration-engine',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, MigrationReport],
  template: `
    @let s = words();
    <section aria-labelledby="h-solution">
      <div class="container two">
        <div>
          <h2 id="h-solution">{{ i18n.t(s.title) }}</h2>
          <p class="intro">{{ i18n.t(s.desc) }}</p>
          <ol role="list">
            @for (x of s.steps; track $index) {
              <li>
                <span class="ico"><app-icon [name]="x.icon" [size]="22" /></span>
                <div>
                  <h3>{{ i18n.t(x.title) }}</h3>
                  <p>{{ i18n.t(x.desc) }}</p>
                </div>
              </li>
            }
          </ol>
        </div>
        <app-migration-report [words]="s.report" />
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      padding-block: clamp(64px, 7.5vw, 112px);
      background-color: var(--color-navy);
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--color-primary) 34%, transparent) 1.2px,
        transparent 1.6px
      );
      background-size: 26px 26px;
      color: color-mix(in srgb, var(--color-navy) 20%, white);
    }
    .two {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 48px clamp(40px, 5vw, 88px);
      align-items: center;
    }
    h2,
    h3 {
      color: #fff;
    }
    p {
      margin: 0;
      text-wrap: pretty;
    }
    .intro {
      margin-block: 16px 32px;
      font-size: 1.0625rem;
    }
    ol {
      display: grid;
    }
    li {
      position: relative;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 20px;
      padding-block-end: 26px;
    }
    li:last-child {
      padding-block-end: 0;
    }
    li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block: 52px 0;
      inset-inline-start: 25px;
      border-inline-start: 2px dashed color-mix(in srgb, var(--color-primary) 70%, transparent);
    }
    .ico {
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: var(--color-primary);
      color: #fff;
    }
    h3 {
      margin-block: 2px 3px;
      font-size: 1.1875rem;
    }
    @media (max-width: 980px) {
      .two {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class MigrationEngine {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ProductMigration['solution']>();
}
