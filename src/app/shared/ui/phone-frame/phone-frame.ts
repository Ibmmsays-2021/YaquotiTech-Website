import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { Screenshot } from '../../../content/types';

/** A picture of the mobile app in an iPhone. Styled in styles/phone.scss. */
@Component({
  selector: 'app-phone-frame',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="phone phone-ios">
      <span class="phone-body">
        <span class="phone-screen">
          <span class="phone-status" aria-hidden="true">9:41</span>
          <img
            [src]="'/' + image().src"
            [attr.srcset]="srcset()"
            [attr.sizes]="srcset() ? '(max-width: 900px) 46vw, 220px' : null"
            [width]="image().width"
            [height]="image().height"
            [alt]="alt()"
          />
        </span>
      </span>
    </span>
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class PhoneFrame {
  readonly image = input.required<Screenshot>();
  readonly alt = input.required<string>();

  protected readonly srcset = computed(() => {
    const { src, webp } = this.image();
    const base = '/' + src.replace(/\.\w+$/, '');
    return webp?.map((w) => `${base}-${w}.webp ${w}w`).join(', ') ?? null;
  });
}
