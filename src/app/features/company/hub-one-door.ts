import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { IconName, RequestHub } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The day with the hub: one employee, one portal in the company's look, every system behind it. */
@Component({
  selector: 'app-hub-one-door',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let o = words();
    <figure>
      <figcaption>{{ i18n.t(o.title) }}</figcaption>
      <div class="scene">
        <div class="person">
          <svg viewBox="0 0 96 96" aria-hidden="true">
            <circle cx="48" cy="36" r="17" />
            <path d="M16 88C16 64 30 57 48 57C66 57 80 64 80 88Z" />
          </svg>
          <strong>{{ i18n.t(o.employee) }}</strong>
          <span class="login"><app-icon name="key" [size]="15" />{{ i18n.t(o.login) }}</span>
        </div>
        <div class="road" aria-hidden="true"><i></i></div>
        <div class="portal">
          <div class="bar">
            <b aria-hidden="true"></b>
            <div>
              <strong>{{ i18n.t(o.hub) }}</strong>
              <span>{{ i18n.t(o.hubNote) }}</span>
            </div>
          </div>
          <ul role="list">
            @for (l of i18n.t(o.lines); track l; let i = $index) {
              <li><app-icon [name]="lineIcons[i]" [size]="20" />{{ l }}</li>
            }
          </ul>
        </div>
        <div class="links">
          <svg class="wide" viewBox="0 0 160 360" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 180C80 180 80 56 160 56M0 180H160M0 180C80 180 80 304 160 304" />
          </svg>
          <svg class="tall" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
            <path d="M150 0C150 40 50 30 50 70M150 0V70M150 0C150 40 250 30 250 70" />
          </svg>
          <span>{{ i18n.t(o.live) }}</span>
        </div>
        <ul class="systems" role="list">
          @for (s of o.systems; track $index; let i = $index) {
            <li>
              <span class="ico"><app-icon [name]="systemIcons[i]" [size]="22" /></span>
              <span class="label">
                <strong>{{ i18n.t(s.title) }}</strong>
                <span>{{ i18n.t(s.desc) }}</span>
              </span>
            </li>
          }
        </ul>
      </div>
    </figure>
  `,
  styles: `
    :host {
      display: block;
    }
    figure {
      margin: 0;
      padding: clamp(20px, 2.8vw, 40px);
      border: 1px solid var(--primary-200);
      border-radius: 20px;
      background-color: var(--primary-50);
      background-image: radial-gradient(circle, var(--primary-200) 1.1px, transparent 1.5px);
      background-size: 22px 22px;
    }
    figcaption {
      margin-block-end: 20px;
      color: var(--primary-700);
      font-size: 1.125rem;
      font-weight: 600;
    }
    .scene {
      display: grid;
      grid-template-columns: auto minmax(56px, 0.5fr) minmax(0, 400px) minmax(80px, 0.7fr) minmax(
          0,
          270px
        );
      min-height: 360px;
    }
    .person {
      display: grid;
      align-content: center;
      justify-items: center;
      gap: 8px;
      color: var(--text);
    }
    .person svg {
      width: 112px;
      height: 112px;
      margin-block-end: 4px;
      border: 1px solid var(--primary-200);
      border-radius: 50%;
      background: var(--surface);
      fill: var(--color-navy);
    }
    .login {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 3px 13px;
      border-radius: 99px;
      background: var(--status-green-bg);
      color: var(--status-green-fg);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .road {
      align-self: center;
      position: relative;
      margin-inline: 10px 0;
      border-block-start: 3px solid var(--primary-600);
    }
    .road i {
      position: absolute;
      inset-block-start: -8px;
      inset-inline-start: 0;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: var(--primary-600);
      box-shadow: 0 0 0 4px var(--primary-100);
      animation: enter 2.6s var(--ease) infinite;
    }
    @keyframes enter {
      to {
        inset-inline-start: calc(100% - 13px);
      }
    }
    .portal {
      align-self: center;
      border: 1px solid var(--border-strong);
      border-radius: 18px;
      background: var(--surface);
      box-shadow: 0 28px 56px -24px rgb(30 26 74 / 0.34);
      overflow: hidden;
    }
    .bar {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 18px 22px;
      background: var(--color-navy);
      color: #fff;
    }
    .bar b {
      flex: none;
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: linear-gradient(135deg, var(--primary-300), var(--color-primary));
    }
    .bar div {
      display: grid;
      line-height: 1.4;
    }
    .bar strong {
      font-size: 1.1875rem;
      font-weight: 600;
    }
    .bar span {
      color: var(--primary-200);
      font-size: 0.8125rem;
    }
    .portal ul {
      display: grid;
      gap: 10px;
      padding: 18px;
    }
    .portal li {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 16px;
      border-radius: 12px;
      background: var(--primary-50);
      color: var(--text);
      font-weight: 500;
    }
    .portal app-icon,
    .ico {
      color: var(--primary-700);
    }
    .links {
      position: relative;
    }
    .links svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      fill: none;
      stroke: var(--primary-600);
      stroke-width: 2.5;
      stroke-dasharray: 6 6;
      animation: live 1.1s linear infinite;
    }
    .links path {
      vector-effect: non-scaling-stroke;
    }
    @keyframes live {
      to {
        stroke-dashoffset: -24;
      }
    }
    .tall {
      display: none;
    }
    .links span {
      position: absolute;
      inset-block-start: 50%;
      left: 50%;
      padding: 3px 13px;
      border: 1px solid var(--primary-200);
      border-radius: 99px;
      background: var(--surface);
      color: var(--primary-700);
      font-size: 0.875rem;
      font-weight: 600;
      translate: -50% -50%;
    }
    .systems {
      display: grid;
      grid-auto-rows: 1fr;
      gap: 14px;
    }
    .systems li {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 14px 20px;
      border: 1px solid var(--primary-200);
      border-radius: 16px;
      background: var(--surface);
    }
    .ico {
      display: grid;
      flex: none;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 13px;
      background: var(--primary-100);
    }
    .label {
      display: grid;
      line-height: 1.4;
    }
    .label strong {
      color: var(--text);
      font-size: 1.0625rem;
      font-weight: 600;
    }
    .label span {
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    @media (max-width: 1080px) {
      .scene {
        grid-template-columns: minmax(0, 1fr);
        justify-items: center;
        min-height: 0;
      }
      .road {
        width: 0;
        height: 40px;
        margin: 8px 0;
        border-block-start: 0;
        border-inline-start: 3px solid var(--primary-600);
      }
      .road i {
        display: none;
      }
      .portal,
      .links,
      .systems {
        width: 100%;
      }
      .portal {
        max-width: 420px;
      }
      .links {
        height: 70px;
        max-width: 640px;
      }
      .links .wide {
        display: none;
      }
      .links .tall {
        display: block;
      }
      .systems {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        max-width: 640px;
      }
      .systems li {
        flex-direction: column;
        justify-content: flex-start;
        gap: 10px;
        padding: 14px 10px;
        text-align: center;
      }
    }
    @media (max-width: 520px) {
      .label strong {
        font-size: 0.875rem;
      }
      .label span {
        font-size: 0.8125rem;
        overflow-wrap: anywhere;
      }
      .portal ul {
        padding: 12px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .road i,
      .links svg {
        animation: none;
      }
    }
  `,
})
export class HubOneDoor {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<RequestHub['solution']['door']>();

  protected readonly lineIcons: readonly IconName[] = ['grid', 'file', 'activity', 'lock'];
  protected readonly systemIcons: readonly IconName[] = ['inbox', 'users', 'briefcase'];
}
