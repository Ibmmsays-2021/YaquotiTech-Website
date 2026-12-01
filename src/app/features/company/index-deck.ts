import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { IconName, Text } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

export interface DeckItem {
  readonly id: string;
  readonly icon: IconName;
  readonly name: Text;
  readonly line: Text;
}

/** The items of an index page as steps of cards beside its title; each leads to its place on the page. */
@Component({
  selector: 'app-index-deck',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <nav [attr.aria-label]="label()">
      <ul role="list">
        @for (x of items(); track x.id) {
          <li>
            <a [routerLink]="i18n.link(page())" [fragment]="x.id">
              <span class="ico"><app-icon [name]="x.icon" [size]="26" /></span>
              <span class="text">
                <strong translate="no">{{ i18n.t(x.name) }}</strong>
                <span>{{ i18n.t(x.line) }}</span>
              </span>
              <app-icon class="go" name="chevron" [size]="20" />
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
  styles: `
    ul {
      display: grid;
      gap: 16px;
    }
    /* Each card steps a little further, like a path going down. */
    li:nth-child(1) {
      margin-inline-end: 48px;
    }
    li:nth-child(2) {
      margin-inline: 24px;
    }
    li:nth-child(3) {
      margin-inline-start: 48px;
    }
    a {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: 18px;
      align-items: center;
      padding: 20px 22px;
      border: 1px solid var(--border-strong);
      border-radius: 22px;
      background: var(--surface);
      box-shadow: 0 24px 48px -28px rgb(30 26 74 / 0.32);
      color: var(--text-body);
      text-decoration: none;
      transition:
        border-color var(--dur),
        translate var(--dur);
    }
    a:hover {
      border-color: var(--primary-400);
      translate: 0 -2px;
    }
    .ico {
      display: grid;
      place-items: center;
      width: 58px;
      height: 58px;
      border-radius: 18px;
      background: linear-gradient(140deg, var(--color-primary), var(--primary-800));
      color: #fff;
    }
    .text {
      display: grid;
      line-height: 1.45;
    }
    strong {
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 600;
    }
    .go {
      color: var(--primary-700);
    }
    @media (max-width: 560px) {
      li:nth-child(n) {
        margin-inline: 0;
      }
      a {
        gap: 14px;
        padding: 16px;
      }
      .ico {
        width: 48px;
        height: 48px;
        border-radius: 15px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      a:hover {
        translate: none;
      }
    }
  `,
})
export class IndexDeck {
  protected readonly i18n = inject(I18n);
  readonly items = input.required<readonly DeckItem[]>();
  /** The address of the page, for its links. */
  readonly page = input.required<string>();
  readonly label = input.required<string>();
}
