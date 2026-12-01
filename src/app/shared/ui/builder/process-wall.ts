import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import type { ProductBuilder } from '../../../content/types';
import { I18n } from '../../../core/i18n';

/**
 * Names of processes in lines that move past each other without end. Holding the pointer over them
 * stops them; people who ask for less motion see them standing still.
 */
@Component({
  selector: 'app-process-wall',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="wall" dir="ltr">
      @for (line of lines(); track $index; let odd = $odd) {
        <div class="track" [class.back]="odd">
          @for (copy of copies; track copy) {
            <ul role="list" [attr.aria-hidden]="copy ? 'true' : null" [class.copy]="copy > 0">
              @for (x of line; track x) {
                <li>{{ x }}</li>
              }
            </ul>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .wall {
      display: grid;
      gap: 14px;
      overflow: hidden;
      mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
    }
    .track {
      display: flex;
      width: max-content;
      animation: wall 70s linear infinite;
    }
    .back {
      animation-direction: reverse;
    }
    .wall:hover .track {
      animation-play-state: paused;
    }
    @keyframes wall {
      to {
        transform: translateX(-50%);
      }
    }
    /* Every item carries its own gap, so half of the track is exactly half of the line. */
    ul {
      display: flex;
      flex: none;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: none;
      margin-inline-end: 14px;
      padding: 11px 22px;
      border: 1px solid var(--primary-200);
      border-radius: 999px;
      background: var(--primary-50);
      color: var(--primary-800);
      font-weight: 500;
      white-space: nowrap;
    }
    @media (prefers-reduced-motion: reduce) {
      .wall {
        mask-image: none;
      }
      .track {
        width: auto;
        animation: none;
      }
      .copy {
        display: none;
      }
      ul {
        flex: 1;
        flex-wrap: wrap;
        justify-content: center;
        row-gap: 14px;
      }
    }
  `,
})
export class ProcessWall {
  private readonly i18n = inject(I18n);
  readonly wall = input.required<ProductBuilder['wall']>();
  protected readonly lines = computed(() => this.wall().map((l) => this.i18n.t(l)));
  /** An even number: the first half alone must be wider than the widest screen. */
  protected readonly copies = [0, 1, 2, 3, 4, 5];
}
