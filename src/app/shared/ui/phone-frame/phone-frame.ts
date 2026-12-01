import { ChangeDetectionStrategy, Component, input } from '@angular/core';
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
}
