import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { ProductBuilder, ProductPitch } from '../../content/types';
import { I18n } from '../../core/i18n';
import { BuilderPowers } from '../../shared/ui/builder/builder-powers';
import { ProcessWall } from '../../shared/ui/builder/process-wall';
import { Icon } from '../../shared/ui/icon/icon';
import { SectionHeader } from '../../shared/ui/section-header/section-header';

/** The body of a product's page when it has a pitch: a claim, the questions it ends, and who gains. */
@Component({
  selector: 'app-product-pitch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BuilderPowers, Icon, ProcessWall, SectionHeader],
  template: `
    <section class="claim" aria-labelledby="h-claim">
      <div class="container two">
        <h2 id="h-claim">{{ i18n.t(pitch().claim.title) }}</h2>
        <p>{{ i18n.t(pitch().claim.desc) }}</p>
      </div>
      @if (builder(); as b) {
        <app-process-wall [wall]="b.wall" />
      }
    </section>

    @if (builder(); as b) {
      <app-builder-powers [powers]="b.powers" [topic]="topic()" />
    }

    <section class="section" aria-labelledby="h-questions">
      <div class="container">
        <app-section-header headingId="h-questions" [heading]="i18n.t(pitch().questions.title)" />
        <div class="tiles">
          @for (q of pitch().questions.items; track $index) {
            <article class="tile">
              <div class="words">
                <h3>“{{ i18n.t(q.question) }}”</h3>
                <p>{{ i18n.t(q.answer) }}</p>
              </div>
              <div class="pic">
                <img
                  [src]="'/' + q.picture.src"
                  [width]="q.picture.width"
                  [height]="q.picture.height"
                  [alt]="i18n.t(q.picture.alt)"
                  loading="lazy"
                />
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="section gains" aria-labelledby="h-gains">
      <div class="container">
        <app-section-header headingId="h-gains" [heading]="i18n.t(pitch().gains.title)" />
        <div class="people">
          @for (g of pitch().gains.items; track $index) {
            <article>
              <span class="badge"><app-icon [name]="g.icon" [size]="22" /></span>
              <p class="who">{{ i18n.t(g.who) }}</p>
              <h3>{{ i18n.t(g.title) }}</h3>
              <p>{{ i18n.t(g.desc) }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    /* One sentence, large, on white: the break between the promise and the proof. */
    .claim {
      padding-block: clamp(48px, 6vw, 80px);
      border-block-end: 1px solid var(--border);
      background: var(--surface);
    }
    .claim h2 {
      max-width: 22ch;
      font-size: clamp(1.75rem, 1.1rem + 2.4vw, 3rem);
      line-height: 1.15;
    }
    app-process-wall {
      margin-block-start: clamp(28px, 3.5vw, 44px);
    }
    app-builder-powers + .section {
      padding-block-start: var(--section-y);
    }
    .two {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
      gap: 16px clamp(32px, 6vw, 96px);
      align-items: end;
    }
    .claim p {
      margin: 0 0 6px;
      max-width: 52ch;
      color: var(--text-body);
      font-size: 1.0625rem;
    }

    .tiles {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 24px;
    }
    .tile {
      display: flex;
      flex-direction: column;
      grid-column: span 5;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      overflow: hidden;
    }
    .tile:nth-child(4n + 2),
    .tile:nth-child(4n + 3) {
      grid-column: span 7;
    }
    .words {
      padding: 32px 32px 28px;
    }
    h3 {
      font-size: clamp(1.25rem, 1.05rem + 0.8vw, 1.625rem);
      line-height: 1.25;
    }
    .words p {
      margin: 10px 0 0;
      max-width: 46ch;
      text-wrap: pretty;
      color: var(--text-body);
    }
    /* The picture runs off the tile's far corner; the wide tile of each row sets the height. */
    .pic {
      position: relative;
      flex: 1;
      margin-inline-start: 32px;
      border: 1px solid var(--border-strong);
      border-inline-end: 0;
      border-block-end: 0;
      border-start-start-radius: 14px;
      background: var(--navy-50);
      overflow: hidden;
    }
    .pic img {
      display: block;
      width: 100%;
      height: auto;
    }

    /* On white again, so the page breathes between its two grids. */
    .gains {
      border-block: 1px solid var(--border);
      background: var(--surface);
    }
    .section.gains {
      padding-block: var(--section-y);
    }
    .people {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
      gap: 24px;
    }
    /* A quiet field of dots in the far corner, gone before it reaches the words. */
    .people article {
      position: relative;
      isolation: isolate;
      padding: 32px;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      overflow: hidden;
    }
    .people article::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background-image: radial-gradient(circle, var(--primary-400) 1.2px, transparent 1.6px);
      background-size: 18px 18px;
      mask-image: radial-gradient(circle at 100% 0, #000 8%, transparent 42%);
      pointer-events: none;
    }
    :host-context([dir='rtl']) .people article::before {
      mask-image: radial-gradient(circle at 0 0, #000 8%, transparent 42%);
    }
    .badge {
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: var(--primary-100);
      color: var(--primary-700);
    }
    .people p {
      margin: 10px 0 0;
      max-width: 40ch;
      color: var(--text-body);
      text-wrap: pretty;
    }
    .people .who {
      margin: 40px 0 6px;
      color: var(--primary-700);
      font-size: 0.9375rem;
      font-weight: 600;
    }
    @media (min-width: 901px) {
      .tile:nth-child(4n + 1) .pic img,
      .tile:nth-child(4n) .pic img {
        position: absolute;
        inset: 0;
        height: 100%;
        object-fit: cover;
        object-position: 0 0;
      }
    }
    @media (max-width: 900px) {
      .two {
        grid-template-columns: minmax(0, 1fr);
      }
      .tile,
      .tile:nth-child(4n + 2),
      .tile:nth-child(4n + 3) {
        grid-column: 1 / -1;
      }
      .words {
        padding: 24px 20px 20px;
      }
      .pic {
        margin-inline-start: 20px;
        max-height: 420px;
      }
      /* Large enough to read: the far side of the picture runs off the tile. */
      .pic img {
        width: max(100%, 520px);
        max-width: none;
      }
    }
  `,
})
export class ProductPitchSections {
  protected readonly i18n = inject(I18n);
  readonly pitch = input.required<ProductPitch>();
  readonly builder = input<ProductBuilder | undefined>(undefined);
  /** Preselected in the contact form. */
  readonly topic = input.required<string>();
}
