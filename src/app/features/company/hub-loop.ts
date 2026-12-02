import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { IconName, RequestHub } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** How the hub works, as a loop: each step leads to the next, and a change goes round again. */
@Component({
  selector: 'app-hub-loop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    @let w = words();
    <ol role="list">
      @for (s of w.steps; track $index; let i = $index) {
        <li [class]="'s' + i">
          <span class="pic" aria-hidden="true">
            <span><app-icon [name]="icons[i]" [size]="30" /></span>
          </span>
          <div>
            <span class="n">{{ i + 1 }}</span>
            <h3>{{ i18n.t(s.title) }}</h3>
            <p>{{ i18n.t(s.desc) }}</p>
          </div>
        </li>
      }
    </ol>
    <p class="back">
      <span><app-icon name="refresh" [size]="18" />{{ i18n.t(w.loop) }}</span>
    </p>
  `,
  styles: `
    :host {
      display: block;
    }
    ol {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 36px;
    }
    li {
      --tone: var(--color-navy);
      position: relative;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
    }
    .s1 {
      --tone: var(--primary-700);
    }
    .s2 {
      --tone: var(--color-primary);
    }
    .s3 {
      --tone: var(--status-green-fg);
    }
    /* From each step to the next. */
    li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 68px;
      inset-inline-start: 100%;
      width: 37px;
      border-block-start: 2px solid var(--primary-400);
    }
    li:not(:last-child)::after {
      content: '';
      position: absolute;
      inset-block-start: 64px;
      inset-inline-end: -35px;
      width: 8px;
      height: 8px;
      border: solid var(--primary-400);
      border-width: 2px 2px 0 0;
      rotate: 45deg;
    }
    .pic {
      display: grid;
      place-items: center;
      height: 138px;
      border-radius: 19px 19px 0 0;
      background-color: color-mix(in srgb, var(--tone) 8%, var(--surface));
      background-image: radial-gradient(
        circle,
        color-mix(in srgb, var(--tone) 24%, transparent) 1.1px,
        transparent 1.5px
      );
      background-size: 16px 16px;
    }
    .pic span {
      display: grid;
      place-items: center;
      width: 72px;
      height: 72px;
      border-radius: 22px;
      background: var(--tone);
      color: #fff;
      box-shadow: 0 0 0 8px color-mix(in srgb, var(--tone) 16%, transparent);
    }
    li > div {
      position: relative;
      padding: 30px 24px 26px;
    }
    .n {
      position: absolute;
      inset-block-start: -18px;
      inset-inline-start: 22px;
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border: 3px solid var(--surface);
      border-radius: 50%;
      background: var(--tone);
      color: #fff;
      font-size: 0.9375rem;
      font-weight: 600;
    }
    h3 {
      font-size: 1.1875rem;
      line-height: 1.3;
      text-wrap: balance;
    }
    li p {
      margin: 8px 0 0;
      color: var(--text-body);
      text-wrap: pretty;
    }
    /* The way back, from under the last step to under the first one. */
    .back {
      position: relative;
      display: flex;
      justify-content: center;
      height: 58px;
      margin: 10px 12.5% 0;
      border: 2px dashed var(--primary-400);
      border-block-start: 0;
      border-radius: 0 0 20px 20px;
    }
    .back::before {
      content: '';
      position: absolute;
      inset-block-start: -1px;
      inset-inline-start: -7px;
      width: 10px;
      height: 10px;
      border: solid var(--primary-600);
      border-width: 2px 0 0 2px;
      rotate: 45deg;
    }
    .back span {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      align-self: flex-end;
      padding: 9px 20px;
      border: 1px solid var(--primary-200);
      border-radius: 99px;
      background: var(--primary-50);
      color: var(--text);
      font-weight: 600;
      translate: 0 50%;
    }
    .back app-icon {
      flex: none;
      color: var(--primary-700);
    }
    @media (max-width: 1080px) {
      ol {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .s1::before,
      .s1::after {
        display: none;
      }
      .back {
        margin-inline: 25%;
      }
    }
    @media (max-width: 600px) {
      ol {
        grid-template-columns: minmax(0, 1fr);
        gap: 28px;
      }
      li {
        display: grid;
        grid-template-columns: 92px minmax(0, 1fr);
      }
      .pic {
        height: auto;
        border-radius: 19px 0 0 19px;
      }
      .pic span {
        width: 52px;
        height: 52px;
        border-radius: 16px;
      }
      li > div {
        padding: 22px 18px 20px 28px;
      }
      .n {
        inset-block-start: 20px;
        inset-inline-start: -18px;
      }
      li:nth-child(n)::after {
        display: none;
      }
      li:not(:last-child):nth-child(n)::before {
        display: block;
        inset-block-start: 100%;
        inset-inline-start: 45px;
        width: 0;
        height: 28px;
        border-block-start: 0;
        border-inline-start: 2px solid var(--primary-400);
      }
      .back {
        height: auto;
        margin: 24px 0 0;
        border: 0;
      }
      .back::before {
        display: none;
      }
      .back span {
        translate: none;
        border-radius: 16px;
      }
    }
  `,
})
export class HubLoop {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<RequestHub['works']>();

  protected readonly icons: readonly IconName[] = ['sliders', 'activity', 'layout', 'users'];
}
