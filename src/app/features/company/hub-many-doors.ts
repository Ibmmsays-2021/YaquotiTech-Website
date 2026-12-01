import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { RequestHub } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The day without the hub: one employee, three sign-in screens that look nothing alike. */
@Component({
  selector: 'app-hub-many-doors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let m = words();
    <figure>
      <figcaption>{{ i18n.t(m.title) }}</figcaption>
      <div class="scene">
        <div class="person">
          <span class="face" aria-hidden="true">
            <svg viewBox="0 0 96 96">
              <circle cx="48" cy="36" r="17" />
              <path d="M16 88C16 64 30 57 48 57C66 57 80 64 80 88Z" />
            </svg>
            <b>?</b>
          </span>
          <strong>{{ i18n.t(m.employee) }}</strong>
        </div>
        <div class="roads">
          <svg class="wide" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 150C110 -40 190 190 400 56" />
            <path d="M0 165C150 330 170 60 400 180" />
            <path d="M0 180C70 150 170 250 400 304" />
          </svg>
          <svg class="tall" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
            <path
              d="M150 0C40 20 220 50 50 80M150 0C260 30 60 40 150 80M150 0C120 40 280 30 250 80"
            />
          </svg>
          <div class="lost">
            @for (c of i18n.t(m.channels); track c; let i = $index) {
              <span><app-icon [name]="i ? 'phone' : 'mail'" [size]="16" />{{ c }}</span>
            }
            <em><app-icon name="x" [size]="16" [stroke]="2.5" />{{ i18n.t(m.lost) }}</em>
          </div>
        </div>
        <ul class="doors" role="list">
          @for (s of m.systems; track $index; let i = $index) {
            <li>
              <span [class]="'screen look-' + i" aria-hidden="true">
                <i class="top"></i><i class="mark"></i><i></i><i></i><i class="go"></i>
              </span>
              <span class="label">
                <strong>{{ i18n.t(s.title) }}</strong>
                <span>{{ i18n.t(s.desc) }}</span>
              </span>
              <app-icon class="lock" name="lock" [size]="18" />
            </li>
          }
        </ul>
      </div>
    </figure>
  `,
  styles: `
    :host {
      --tone: var(--status-red-fg);
      display: block;
    }
    figure {
      margin: 0;
      padding: clamp(20px, 2.8vw, 40px);
      border: 1px solid color-mix(in srgb, var(--tone) 22%, transparent);
      border-radius: 20px;
      background-color: color-mix(in srgb, var(--status-red-bg) 55%, var(--surface));
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--tone) 16%, transparent) 1.1px,
        transparent 1.5px
      );
      background-size: 22px 22px;
    }
    figcaption {
      margin-block-end: 20px;
      color: var(--tone);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .scene {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) minmax(320px, 0.85fr);
    }
    .person {
      display: grid;
      align-content: center;
      justify-items: center;
      gap: 12px;
      color: var(--text);
    }
    .face {
      position: relative;
    }
    .face svg {
      display: block;
      width: 112px;
      height: 112px;
      border: 1px solid color-mix(in srgb, var(--tone) 26%, transparent);
      border-radius: 50%;
      background: var(--surface);
      fill: var(--color-navy);
    }
    .face b {
      position: absolute;
      inset-block-start: -10px;
      inset-inline-end: -8px;
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border-radius: 50% 50% 50% 6px;
      background: var(--tone);
      color: #fff;
      font-size: 1.375rem;
    }
    .roads {
      position: relative;
      min-height: 360px;
    }
    .roads svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: var(--tone);
      stroke-width: 2;
      stroke-dasharray: 7 6;
      opacity: 0.75;
    }
    .roads path {
      vector-effect: non-scaling-stroke;
    }
    .tall {
      display: none;
    }
    .lost {
      position: absolute;
      inset-block-end: 0;
      inset-inline-start: 8%;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      color: var(--tone);
      font-size: 0.875rem;
    }
    .lost span,
    .lost em {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 13px;
      border: 1px solid color-mix(in srgb, var(--tone) 30%, transparent);
      border-radius: 99px;
      background: var(--surface);
    }
    .lost em {
      border: 0;
      padding-inline: 4px;
      background: none;
      font-style: normal;
      font-weight: 600;
    }
    .doors {
      display: grid;
      grid-auto-rows: 1fr;
      gap: 14px;
    }
    .doors li {
      position: relative;
      display: grid;
      grid-template-columns: 112px minmax(0, 1fr) auto;
      gap: 18px;
      align-items: center;
      padding: 12px 18px 12px 12px;
      border: 1px solid color-mix(in srgb, var(--tone) 26%, transparent);
      border-radius: 16px;
      background: var(--surface);
    }
    /* Where a road arrives. */
    .doors li::before {
      content: '';
      position: absolute;
      inset-block-start: calc(50% - 6px);
      inset-inline-start: -7px;
      width: 12px;
      height: 12px;
      border: 3px solid var(--surface);
      border-radius: 50%;
      background: var(--tone);
    }
    .label {
      display: grid;
      gap: 2px;
      line-height: 1.4;
    }
    .label strong {
      color: var(--text);
      font-size: 1.0625rem;
      font-weight: 600;
    }
    .label span {
      color: var(--tone);
      font-size: 0.9375rem;
    }
    .lock {
      color: var(--tone);
    }
    /* Three sign-in screens, each in a look of its own. */
    .screen {
      display: grid;
      align-content: center;
      justify-items: center;
      gap: 5px;
      position: relative;
      height: 84px;
      border: 1px solid var(--border-strong);
      border-radius: 8px;
      background: #f4f5f7;
      overflow: hidden;
    }
    .screen i {
      width: 58%;
      height: 8px;
      border-radius: 2px;
      background: #d4d8df;
    }
    .screen .top {
      position: absolute;
      inset: 0 0 auto;
      width: 100%;
      height: 12px;
      border-radius: 0;
      background: #8b93a3;
    }
    .screen .mark {
      width: 16px;
      height: 16px;
      margin-block-start: 8px;
      background: #8b93a3;
    }
    .screen .go {
      background: #6b7385;
    }
    .look-1 {
      justify-items: start;
      padding-inline-start: 46%;
      border-radius: 14px;
      background: #eaf6f1;
    }
    .look-1 .top {
      inset: 0 auto 0 0;
      width: 38%;
      height: 100%;
      background: #2f9d78;
    }
    .look-1 i {
      width: 86%;
      border-radius: 9px;
      background: #bfe3d5;
    }
    .look-1 .mark {
      margin: 0;
      border-radius: 50%;
      background: #2f9d78;
    }
    .look-1 .go {
      width: 50%;
      background: #2f9d78;
    }
    .look-2 {
      border-radius: 0;
      background: #24303f;
    }
    .look-2 .top {
      height: 4px;
      background: #e2a33a;
    }
    .look-2 i {
      border-radius: 0;
      background: #46566a;
    }
    .look-2 .mark {
      width: 42%;
      height: 6px;
      margin: 0 0 3px;
      background: #e2a33a;
    }
    .look-2 .go {
      width: 30%;
      background: #e2a33a;
    }
    @media (max-width: 900px) {
      .scene {
        grid-template-columns: minmax(0, 1fr);
      }
      .roads {
        display: grid;
        min-height: 0;
      }
      .wide {
        display: none;
      }
      .roads .tall {
        position: static;
        display: block;
        height: 80px;
        grid-row: 2;
      }
      .lost {
        position: static;
        justify-content: center;
        margin-block-start: 14px;
      }
      .doors {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }
      .doors li {
        grid-template-columns: minmax(0, 1fr);
        align-content: start;
        gap: 10px;
        padding: 10px;
        text-align: center;
      }
      .doors li::before {
        inset-block-start: -7px;
        inset-inline-start: calc(50% - 6px);
      }
      .lock {
        display: none;
      }
    }
    @media (max-width: 520px) {
      .label strong {
        font-size: 0.875rem;
      }
      .label span {
        font-size: 0.8125rem;
      }
      .screen {
        height: 72px;
      }
    }
  `,
})
export class HubManyDoors {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<RequestHub['problem']['today']>();
}
