import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Screenshot } from '../../../content/types';
import { Icon } from '../icon/icon';

/** A product screenshot in a Safari-style browser window. */
@Component({
  selector: 'app-browser-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <figure>
      <div class="bar" aria-hidden="true">
        <span class="lights"><i></i><i></i><i></i></span>
        <span class="address"><app-icon name="lock" [size]="11" />{{ address() }}</span>
      </div>
      <img
        [src]="'/' + image().src"
        [attr.srcset]="srcset()"
        [attr.sizes]="srcset() ? '(max-width: 900px) 92vw, 52vw' : null"
        [width]="image().width"
        [height]="image().height"
        [alt]="alt()"
        [attr.fetchpriority]="lazy() ? null : 'high'"
        [attr.loading]="lazy() ? 'lazy' : null"
      />
    </figure>
  `,
  styles: `
    figure {
      margin: 0;
      border: 1px solid var(--border-strong);
      border-radius: 14px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .bar {
      display: grid;
      grid-template-columns: 1fr minmax(0, 46%) 1fr;
      align-items: center;
      padding: var(--bar-pad, 8px) 12px;
      border-block-end: 1px solid var(--border);
      background: var(--navy-50);
    }
    .lights {
      display: flex;
      gap: 6px;
    }
    .lights i {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #ff5f57;
    }
    .lights i:nth-child(2) {
      background: #febc2e;
    }
    .lights i:nth-child(3) {
      background: #28c840;
    }
    .address {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 3px 12px;
      border-radius: 7px;
      background: var(--navy-100);
      color: var(--text-muted);
      font-size: 0.75rem;
      white-space: nowrap;
      overflow: hidden;
    }
    img {
      display: block;
      width: 100%;
      height: auto;
    }
  `,
})
export class BrowserFrame {
  readonly image = input.required<Screenshot>();
  readonly alt = input.required<string>();

  protected readonly srcset = computed(() => {
    const { src, webp } = this.image();
    const base = '/' + src.replace(/\.\w+$/, '');
    return webp?.map((w) => `${base}-${w}.webp ${w}w`).join(', ') ?? null;
  });
  /** Shown in the address bar. */
  readonly address = input('');
  /** Below the fold. */
  readonly lazy = input(false);
}
