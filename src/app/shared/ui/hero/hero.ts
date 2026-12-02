import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { IconName, Lang } from '../../../content/types';
import { Icon } from '../icon/icon';

/** The same headline in the other language, shown beside the main one (home page only). */
export interface HeroCounterpart {
  readonly text: string;
  readonly lang: Lang;
}

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <div class="container hero" [class.has-aside]="aside()" [class.bilingual]="!!counterpart()">
      <div class="copy">
        <ng-content select="app-breadcrumbs" />
        @if (name()) {
          <p class="name" [class.marked]="!!icon()">
            @if (icon(); as i) {
              <span class="mark"><app-icon [name]="i" [size]="28" /></span>
            }
            <span class="word">{{ name() }}</span>
          </p>
        }
        <h1 [class.display]="size() === 'display'">{{ heading() }}</h1>
        @if (counterpart(); as cp) {
          <p
            class="counterpart"
            [attr.lang]="cp.lang"
            [attr.dir]="cp.lang === 'ar' ? 'rtl' : 'ltr'"
            aria-hidden="true"
          >
            {{ cp.text }}
          </p>
        }
        @if (lead()) {
          <p class="lead">{{ lead() }}</p>
        }
        <ng-content />
        <div class="actions"><ng-content select="[heroAction]" /></div>
      </div>
      @if (aside()) {
        <div class="aside"><ng-content select="[heroAside]" /></div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding-block: clamp(56px, 9vw, 112px) clamp(48px, 7vw, 88px);
      border-block-end: 1px solid var(--border);
    }
    :host(.compact) {
      padding-block: clamp(40px, 6vw, 72px) clamp(32px, 5vw, 56px);
    }
    .hero {
      display: grid;
      gap: clamp(32px, 6vw, 72px);
      align-items: center;
    }
    .hero.has-aside {
      grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    }
    /* A quiet field of dots behind the hero, strongest behind the pictures and gone under the words. */
    :host(.dotted) {
      position: relative;
      isolation: isolate;
    }
    :host(.dotted)::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: -1;
      background-image: radial-gradient(circle, var(--primary-300) 1.2px, transparent 1.6px);
      background-size: 24px 24px;
      mask-image: radial-gradient(ellipse 58% 90% at 82% 48%, #000 25%, transparent 92%);
      pointer-events: none;
    }
    /* A picture worth reading: it gets the larger share. */
    :host(.wide-aside) {
      padding-block: clamp(24px, min(5vw, 5svh), 72px);
    }
    :host(.wide-aside) .hero.has-aside {
      grid-template-columns: minmax(0, 1fr) fit-content(58%);
      gap: clamp(32px, 4.5vw, 64px);
    }
    .copy {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 20px;
      min-width: 0;
    }
    .bilingual .copy {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
      column-gap: clamp(32px, 6vw, 96px);
      row-gap: 20px;
      align-items: end;
    }
    .bilingual .copy > :not(h1):not(.counterpart) {
      grid-column: 1 / -1;
    }
    /* The product's name, close above its headline. */
    .name {
      margin-block-end: -8px;
      color: var(--primary-700);
      font-size: 1.0625rem;
      font-weight: 600;
    }
    /* A product's page: its name is read first, then its headline. */
    :host(.big-name) .name {
      margin-block-end: 0;
      font-size: clamp(1.75rem, 1.25rem + 1.7vw, 2.625rem);
      font-weight: 700;
      letter-spacing: -0.025em;
      line-height: 1.15;
    }
    :host(.big-name) .word {
      /* Room for the letters that go below the line. */
      padding-block-end: 0.14em;
      background: linear-gradient(95deg, var(--primary-800), var(--color-primary));
      background-clip: text;
      color: transparent;
    }
    :host(.big-name) h1 {
      font-weight: 700;
    }
    .marked {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .mark {
      display: grid;
      flex: none;
      place-items: center;
      width: 60px;
      height: 60px;
      border-radius: 18px;
      background: linear-gradient(140deg, var(--color-primary), var(--primary-800));
      color: #fff;
      box-shadow: 0 16px 30px -14px color-mix(in srgb, var(--primary-700) 80%, transparent);
    }
    @media (forced-colors: active) {
      :host(.big-name) .word {
        background: none;
        color: CanvasText;
      }
    }
    @media (max-width: 560px) {
      .marked {
        gap: 12px;
      }
      .mark {
        width: 48px;
        height: 48px;
        border-radius: 14px;
      }
    }
    h1 {
      max-width: 22ch;
    }
    h1.display {
      max-width: 17ch;
    }
    /* The other-language line: quieter, in its own script, set against the far edge. */
    .counterpart {
      justify-self: end;
      margin-block-end: 0.4em;
      max-width: 18ch;
      font-size: clamp(1.5rem, 1rem + 1.6vw, 2.25rem);
      line-height: 1.45;
      font-weight: 500;
      color: var(--navy-500);
      text-align: start;
    }
    .counterpart[lang='ar'] {
      font-family: 'IBM Plex Sans Arabic Optional', var(--font-ar);
    }
    .counterpart[lang='en'] {
      font-family: var(--font-sans);
      letter-spacing: -0.02em;
      line-height: 1.2;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-block-start: 12px;
    }
    .actions:empty {
      display: none;
    }
    @media (max-width: 900px) {
      :host(.dotted)::before {
        mask-image: linear-gradient(to top, #000 25%, transparent 55%);
      }
      .hero.has-aside,
      :host(.wide-aside) .hero.has-aside,
      .bilingual .copy {
        grid-template-columns: minmax(0, 1fr);
      }
      .counterpart {
        justify-self: start;
        margin-block-end: 0;
      }
    }
  `,
})
export class Hero {
  readonly heading = input.required<string>();
  readonly lead = input('');
  /** Shown above the heading, e.g. the product the page is about. */
  readonly name = input('');
  /** With `name`: the product's mark beside it. */
  readonly icon = input<IconName | undefined>(undefined);
  readonly size = input<'display' | 'page'>('page');
  readonly aside = input(false);
  readonly counterpart = input<HeroCounterpart | null>(null);
}
