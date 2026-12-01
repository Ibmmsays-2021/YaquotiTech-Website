import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { clients } from '../../content/clients';
import { I18n } from '../../core/i18n';

/**
 * The clients' logos in one line that moves by itself, without end and without controls. Holding the
 * pointer over it stops it; people who ask for less motion get the logos standing still.
 */
@Component({
  selector: 'app-client-strip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-labelledby="h-clients">
      <h2 id="h-clients" class="visually-hidden">{{ i18n.t(clients.title) }}</h2>
      <!-- Half of the copies leave as the other half arrives, so the line never ends. -->
      <div class="window" dir="ltr">
        <div class="track">
          @for (copy of copies; track copy) {
            <ul role="list" [attr.aria-hidden]="copy ? 'true' : null" [class.copy]="copy > 0">
              @for (c of clients.items; track c.name) {
                <li>
                  <img
                    [src]="'/' + c.src"
                    [width]="c.width"
                    [height]="c.height"
                    [style.--show.px]="c.show"
                    [alt]="copy ? '' : c.name"
                    decoding="async"
                  />
                </li>
              }
            </ul>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      padding-block: clamp(32px, 4vw, 52px);
      border-block-end: 1px solid var(--border);
      /* White, softened toward the page so it is easy on the eye. */
      background: color-mix(in srgb, var(--surface) 62%, var(--bg));
    }
    .window {
      overflow: hidden;
      mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
    }
    .track {
      display: flex;
      width: max-content;
      animation: clients 128s linear infinite;
    }
    .window:hover .track {
      animation-play-state: paused;
    }
    @keyframes clients {
      to {
        transform: translateX(-50%);
      }
    }
    /* Every item carries its own gap, so half of the track is exactly half of the line. */
    ul {
      display: flex;
      flex: none;
      align-items: center;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: none;
      padding-inline: clamp(28px, 3.6vw, 56px);
    }
    img {
      display: block;
      width: auto;
      height: calc(var(--show) * 1.2);
    }
    @media (max-width: 640px) {
      img {
        height: calc(var(--show) * 0.95);
      }
      .track {
        animation-duration: 96s;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .window {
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
        row-gap: 28px;
      }
    }
  `,
})
export class ClientStrip {
  protected readonly i18n = inject(I18n);
  protected readonly clients = clients;
  /** An even number: the first half alone must be wider than the widest screen. */
  protected readonly copies = [0, 1, 2, 3, 4, 5, 6, 7];
}
