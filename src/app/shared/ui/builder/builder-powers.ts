import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ProductBuilder } from '../../../content/types';
import { ContactDialogService } from '../../../core/contact/contact-dialog';
import { I18n } from '../../../core/i18n';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';

/** What the builder can do, in three powers, each with a small sample of it; ends in "Get in touch". */
@Component({
  selector: 'app-builder-powers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Button, Icon],
  template: `
    @let p = powers();
    <section aria-labelledby="h-powers">
      <div class="container">
        <h2 id="h-powers">{{ i18n.t(p.title) }}</h2>
        <p class="intro">{{ i18n.t(p.desc) }}</p>
        <ul class="powers" role="list">
          @for (x of p.items; track x.id) {
            <li>
              <div class="sample" aria-hidden="true">
                @switch (x.id) {
                  @case ('fit') {
                    <span class="fields">
                      @for (f of i18n.t(p.sample.form); track f) {
                        <i>{{ f }}</i>
                      }
                    </span>
                    <span class="steps">
                      @for (s of i18n.t(p.sample.steps); track s; let last = $last) {
                        <b [class.end]="last">{{ s }}</b>
                      }
                    </span>
                  }
                  @case ('connect') {
                    <span class="hub">
                      <svg viewBox="0 0 260 110" preserveAspectRatio="none">
                        <path
                          d="M40 22C100 22 90 55 130 55M40 88C100 88 90 55 130 55M220 22C160 22 170 55 130 55M220 88C160 88 170 55 130 55"
                        />
                      </svg>
                      @for (s of i18n.t(p.sample.systems); track s) {
                        <i>{{ s }}</i>
                      }
                      <b><app-icon name="workflow" [size]="22" /></b>
                    </span>
                  }
                  @case ('automate') {
                    @for (r of [p.sample.rule, p.sample.rule2]; track $index) {
                      <span class="rule">
                        <em>{{ i18n.t(p.sample.when) }}</em> {{ i18n.t(r[0]) }}
                        <span class="then"
                          ><app-icon name="zap" [size]="14" /><em>{{ i18n.t(p.sample.then) }}</em>
                          {{ i18n.t(r[1]) }}</span
                        >
                      </span>
                    }
                  }
                }
              </div>
              <h3>{{ i18n.t(x.title) }}</h3>
              <p>{{ i18n.t(x.desc) }}</p>
              <ul class="points" role="list">
                @for (t of i18n.t(x.points); track t) {
                  <li><app-icon name="check" [size]="18" [stroke]="2.25" />{{ t }}</li>
                }
              </ul>
            </li>
          }
        </ul>
        <div class="ask">
          <p>{{ i18n.t(p.ask) }}</p>
          <button
            type="button"
            appButton="light"
            (click)="contact.open({ topic: topic(), intent: 'demo' })"
          >
            {{ i18n.t(p.action) }}
          </button>
        </div>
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
    h2 {
      color: #fff;
    }
    .intro {
      margin: 14px 0 0;
      font-size: 1.0625rem;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .powers {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin-block-start: clamp(32px, 4vw, 52px);
    }
    .powers > li {
      display: flex;
      flex-direction: column;
      padding: 28px;
      border: 1px solid color-mix(in srgb, white 16%, transparent);
      border-radius: 22px;
      background: color-mix(in srgb, white 7%, var(--color-navy));
    }
    h3 {
      margin-block: 26px 8px;
      color: #fff;
      font-size: 1.375rem;
    }
    .powers p {
      margin: 0;
      text-wrap: pretty;
    }
    .points {
      display: grid;
      gap: 12px;
      margin-block-start: 20px;
      padding-block-start: 20px;
      border-block-start: 1px solid color-mix(in srgb, white 16%, transparent);
    }
    .points li {
      display: flex;
      gap: 12px;
    }
    .points app-icon {
      margin-block-start: 4px;
      color: var(--primary-300);
    }

    /* Small samples, one for each power, all the same height. */
    .sample {
      display: flex;
      flex: none;
      flex-direction: column;
      justify-content: center;
      gap: 12px;
      height: 168px;
      padding: 20px;
      border-radius: 16px;
      background: var(--surface);
      color: var(--text-body);
      font-size: 0.875rem;
    }
    .fields {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
    }
    i,
    em {
      font-style: normal;
    }
    .fields i {
      padding: 9px 12px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .steps {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    .steps b {
      position: relative;
      padding: 9px 10px;
      border-radius: 10px;
      background: var(--primary-100);
      color: var(--primary-800);
      font-weight: 600;
      text-align: center;
    }
    .steps b:not(:last-child)::after {
      content: '';
      position: absolute;
      inset-block-start: 50%;
      inset-inline-start: 100%;
      width: 20px;
      border-block-start: 2px solid var(--primary-300);
    }
    .steps .end {
      background: var(--status-green-bg);
      color: var(--status-green-fg);
    }
    .hub {
      position: relative;
      display: grid;
      grid-template-columns: repeat(2, auto);
      justify-content: space-between;
      align-content: space-between;
      height: 100%;
    }
    .hub svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: var(--primary-300);
      stroke-width: 2;
    }
    .hub path {
      vector-effect: non-scaling-stroke;
    }
    .hub i {
      position: relative;
      min-width: 84px;
      padding: 8px 14px;
      border: 1px solid var(--border-strong);
      border-radius: 10px;
      background: var(--surface);
      color: var(--text);
      font-weight: 600;
      text-align: center;
    }
    .hub b {
      position: absolute;
      inset-block-start: 50%;
      left: 50%;
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: var(--primary-600);
      color: #fff;
      translate: -50% -50%;
    }
    .rule {
      padding: 6px 14px;
      line-height: 1.6;
      border: 1px dashed var(--primary-400);
      border-radius: 12px;
      background: var(--primary-50);
    }
    .rule em {
      color: var(--text-muted);
    }
    .then {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--text);
      font-weight: 600;
    }
    .then app-icon,
    .then em {
      color: var(--primary-700);
    }

    .ask {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 14px 24px;
      margin-block-start: clamp(32px, 4vw, 48px);
    }
    .ask p {
      margin: 0;
      color: #fff;
      font-size: 1.25rem;
      font-weight: 600;
    }
    @media (max-width: 1080px) {
      .powers {
        grid-template-columns: minmax(0, 1fr);
      }
      .sample {
        max-width: 460px;
        width: 100%;
      }
    }
    @media (max-width: 560px) {
      .powers > li {
        padding: 20px;
      }
      .sample {
        padding: 14px;
      }
      .steps {
        gap: 12px;
      }
      .steps b {
        padding-inline: 4px;
        font-size: 0.8125rem;
      }
      .steps b:not(:last-child)::after {
        width: 12px;
      }
    }
  `,
})
export class BuilderPowers {
  protected readonly i18n = inject(I18n);
  protected readonly contact = inject(ContactDialogService);
  readonly powers = input.required<ProductBuilder['powers']>();
  /** Preselected in the contact form. */
  readonly topic = input.required<string>();
}
