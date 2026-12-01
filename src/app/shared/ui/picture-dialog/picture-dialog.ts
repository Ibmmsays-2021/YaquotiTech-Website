import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../../../core/i18n';
import type { Picture } from '../../../core/picture-dialog';
import { ui } from '../../../content/ui';
import { Icon } from '../icon/icon';

/** One docs picture, large, in the same window it has on the page. Open it with PictureDialogService. */
@Component({
  selector: 'app-picture-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  host: { '[style.--ratio]': 'pic.width / pic.height' },
  template: `
    <div class="bar">
      <span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="title" aria-hidden="true" dir="auto">{{ pic.title }}</span>
      <button
        type="button"
        class="close"
        (click)="ref.close()"
        [attr.aria-label]="i18n.t(ui.nav.close)"
        [title]="i18n.t(ui.nav.close)"
      >
        <app-icon name="x" [size]="18" />
      </button>
    </div>
    <!-- Focusable so a picture taller than the screen can be scrolled with the keyboard. -->
    <div class="view" dir="ltr" tabindex="0" role="group" [attr.aria-label]="pic.alt">
      <img [src]="pic.src" [alt]="pic.alt" [width]="pic.width" [height]="pic.height" />
    </div>
  `,
  styles: `
    :host {
      --bar: 48px;
      --room: calc(100dvh - var(--bar) - 48px);
      display: flex;
      flex-direction: column;
      /* The whole picture when it stays readable that way; on short screens it scrolls instead. */
      width: max(min(94vw, 1100px), min(94vw, 1600px, var(--room) * var(--ratio)));
      border-radius: 14px;
      background: var(--surface);
      box-shadow: 0 32px 80px -16px rgb(30 26 74 / 0.5);
      overflow: hidden;
      animation: picture-in var(--dur) var(--ease);
    }
    @keyframes picture-in {
      from {
        opacity: 0;
        transform: scale(0.98);
      }
    }
    .bar {
      display: grid;
      grid-template-columns: 1fr minmax(0, auto) 1fr;
      align-items: center;
      gap: 12px;
      flex: none;
      height: var(--bar);
      padding-inline: 16px 8px;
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
    .title {
      color: var(--text);
      font-size: 0.875rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .close {
      display: grid;
      place-items: center;
      justify-self: end;
      width: 36px;
      height: 36px;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--navy-100);
      color: var(--text);
      cursor: pointer;
      transition: background var(--dur);
    }
    .close:hover {
      background: var(--navy-300);
    }
    .close:focus-visible {
      outline-offset: -2px;
    }
    .view {
      max-height: var(--room);
      overflow: auto;
      overscroll-behavior: contain;
    }
    .view:focus-visible {
      outline-offset: -3px;
    }
    img {
      display: block;
      width: 100%;
      height: auto;
    }
    /* Phones: full screen, with the picture large enough to read and dragged sideways. */
    @media (max-width: 640px) {
      :host {
        --room: calc(100dvh - var(--bar));
        width: 100vw;
        height: 100dvh;
        border-radius: 0;
      }
      .bar {
        grid-template-columns: minmax(0, 1fr) auto;
      }
      .lights {
        display: none;
      }
      .close {
        width: 40px;
        height: 40px;
      }
      .view {
        flex: 1;
      }
      img {
        width: max(100%, 860px);
        max-width: none;
      }
    }
  `,
})
export class PictureDialog {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  protected readonly ref = inject(DialogRef);
  protected readonly pic = inject<Picture>(DIALOG_DATA);
}
