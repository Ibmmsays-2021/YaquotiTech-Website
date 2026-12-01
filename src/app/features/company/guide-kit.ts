import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import type { ServiceConsultation, Step } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The way from the problem to the solution: who does what at each stage, as the visitor chooses. */
@Component({
  selector: 'app-guide-kit',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let w = words();
    @let s = stage();
    <div class="kit" role="group" [attr.aria-label]="i18n.t(label())">
      <ol class="path" role="list" [style.--done]="active() / (stages().length - 1)">
        @for (p of stages(); track $index; let i = $index) {
          <li>
            <button
              type="button"
              [class.past]="i < active()"
              [attr.aria-pressed]="i === active()"
              (click)="active.set(i)"
            >
              <span class="dot" aria-hidden="true">{{ i + 1 }}</span>
              {{ i18n.t(p.title) }}
            </button>
          </li>
        }
      </ol>
      <!-- All stages take the same place, so the box keeps its height. -->
      <div class="body" aria-live="polite">
        @for (x of w.stages; track $index; let i = $index) {
          <div class="stage" [class.shown]="i === active()">
            <p class="desc">{{ i18n.t(stages()[i].desc) }}</p>
            <div class="who">
              <div>
                <p class="name"><app-icon name="users" [size]="18" />{{ i18n.t(w.theirs) }}</p>
                <p>{{ i18n.t(x.theirs) }}</p>
              </div>
              <div class="ours">
                <p class="name"><app-icon name="compass" [size]="18" />{{ i18n.t(w.ours) }}</p>
                <p>{{ i18n.t(x.ours) }}</p>
              </div>
            </div>
          </div>
        }
      </div>
      <!-- Our part gives way to theirs. -->
      <div class="bar" aria-hidden="true"><span [style.inline-size.%]="s.share"></span></div>
      <p class="leads">
        {{ i18n.t(w.leads)
        }}<strong [class.theirs]="s.lead === 'theirs'">{{ i18n.t(w[s.lead]) }}</strong>
      </p>
    </div>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    p {
      margin: 0;
    }
    .kit {
      border: 1px solid var(--border-strong);
      border-radius: 20px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .path {
      position: relative;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      padding: 20px 12px 14px;
      border-block-end: 1px solid var(--border);
      background: var(--navy-50);
    }
    /* From the middle of the first stage to the middle of the last; the part walked is filled. */
    .path::before,
    .path::after {
      content: '';
      position: absolute;
      inset-block-start: 40px;
      inset-inline-start: calc(12px + (100% - 24px) / 10);
      inline-size: calc((100% - 24px) * 0.8);
      border-block-start: 2px dashed var(--border-strong);
    }
    .path::after {
      inline-size: calc((100% - 24px) * 0.8 * var(--done));
      border-block-start: 2px solid var(--color-primary);
      transition: inline-size 320ms var(--ease);
    }
    .path li {
      position: relative;
      z-index: 1;
    }
    .path button {
      display: grid;
      justify-items: center;
      gap: 8px;
      width: 100%;
      padding: 2px 0 6px;
      border: 0;
      border-radius: 10px;
      background: none;
      color: var(--text-body);
      font: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
    }
    .dot {
      display: grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border: 1px solid var(--border-strong);
      border-radius: 50%;
      background: var(--surface);
      color: var(--text-body);
      font-weight: 600;
      transition:
        background var(--dur),
        border-color var(--dur);
    }
    .path button:hover .dot {
      border-color: var(--color-primary);
    }
    .past .dot {
      border-color: var(--color-primary);
      color: var(--primary-700);
    }
    .path button[aria-pressed='true'] {
      color: var(--text);
      font-weight: 600;
    }
    .path button[aria-pressed='true'] .dot {
      border-color: var(--primary-600);
      background: var(--primary-600);
      color: #fff;
    }
    .body {
      display: grid;
      padding: 24px 28px 26px;
    }
    .stage {
      display: grid;
      grid-area: 1 / 1;
      grid-template-rows: auto 1fr;
      visibility: hidden;
    }
    .stage.shown {
      visibility: visible;
    }
    .desc {
      color: var(--text);
      font-size: 1.125rem;
      font-weight: 600;
      line-height: 1.45;
      text-wrap: balance;
    }
    .who {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      margin-block-start: 16px;
    }
    .who > div {
      padding: 16px 18px;
      border: 1px solid var(--primary-200);
      border-radius: 14px;
      background: var(--primary-50);
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    .who .ours {
      border-color: var(--border);
      background: var(--navy-50);
    }
    .name {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-block-end: 6px;
      color: var(--text);
      font-weight: 600;
    }
    .name app-icon {
      color: var(--primary-700);
    }
    .bar {
      display: flex;
      block-size: 8px;
      background: var(--color-navy);
    }
    .bar span {
      background: var(--color-primary);
      transition: inline-size 320ms var(--ease);
    }
    .leads {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 28px;
      background: var(--navy-50);
      color: var(--text-body);
    }
    .leads strong {
      color: var(--text);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .leads .theirs {
      color: var(--primary-700);
    }
    @container (max-width: 440px) {
      .path {
        padding-inline: 4px;
      }
      .path::before,
      .path::after {
        inset-inline-start: calc(4px + (100% - 8px) / 10);
      }
      .path button {
        font-size: 0.75rem;
      }
      .body {
        padding: 20px 16px;
      }
      .who {
        grid-template-columns: minmax(0, 1fr);
      }
      .leads {
        padding-inline: 16px;
      }
    }
    @container (max-width: 330px) {
      .path button {
        font-size: 0.6875rem;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .path::after,
      .bar span {
        transition: none;
      }
    }
  `,
})
export class GuideKit {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ServiceConsultation['kit']>();
  readonly stages = input.required<readonly Step[]>();
  readonly label = input.required<Step['title']>();

  /** Opens at "Build", where the idea of the service shows best. */
  protected readonly active = signal(2);
  protected readonly stage = computed(() => this.words().stages[this.active()]);
}
