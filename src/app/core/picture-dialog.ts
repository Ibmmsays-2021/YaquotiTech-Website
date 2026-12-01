import { DOCUMENT } from '@angular/common';
import { Injectable, Injector, inject } from '@angular/core';
import { restoreFocusQuietly } from './focus';
import { I18n } from './i18n';

export interface Picture {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  /** Shown in the dialog's bar, e.g. the article's title. */
  readonly title: string;
}

/** Opens a picture from the docs in a large dialog. Loaded on first use, like the other dialogs. */
@Injectable({ providedIn: 'root' })
export class PictureDialogService {
  private readonly injector = inject(Injector);
  private readonly i18n = inject(I18n);
  private readonly doc = inject(DOCUMENT);
  private isOpen = false;
  private opening = false;

  async open(picture: Picture, trigger: Element | null = this.doc.activeElement): Promise<void> {
    if (this.isOpen || this.opening) return;
    this.opening = true;
    try {
      const [{ Dialog }, { PictureDialog }] = await Promise.all([
        import('@angular/cdk/dialog'),
        import('../shared/ui/picture-dialog/picture-dialog'),
      ]);
      const ref = this.injector.get(Dialog).open(PictureDialog, {
        data: picture,
        ariaLabel: picture.alt,
        ariaModal: true,
        direction: this.i18n.dir(),
        panelClass: 'picture-panel',
        backdropClass: 'picture-backdrop',
        autoFocus: '.close',
        restoreFocus: false,
        maxWidth: '100vw',
      });
      this.isOpen = true;
      ref.closed.subscribe(() => (this.isOpen = false));
      restoreFocusQuietly(trigger, ref.closed, this.doc);
    } finally {
      this.opening = false;
    }
  }
}
