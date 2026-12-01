import { Location } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Product } from '../../content/types';
import { ui } from '../../content/ui';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** The use cases of a product in a grid, with a filter by category on top. */
@Component({
  selector: 'app-use-case-index',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  template: `
    <div class="container">
      <div class="filter" role="group" [attr.aria-label]="i18n.t(ui.useCases.filter)">
        <button type="button" [attr.aria-pressed]="!active()" (click)="choose(null)">
          {{ i18n.t(ui.useCases.all) }}<span>{{ cards().length }}</span>
        </button>
        @for (c of categories(); track c.id) {
          <button type="button" [attr.aria-pressed]="active() === c.id" (click)="choose(c.id)">
            <app-icon [name]="c.icon" [size]="16" />{{ c.title }}<span>{{ c.count }}</span>
          </button>
        }
      </div>
      <p class="visually-hidden" role="status">
        {{ i18n.f(ui.useCases.shown, shown().length + '') }}
      </p>

      <ul role="list" class="grid-cards">
        @for (s of shown(); track s.id) {
          <li>
            <div class="top">
              <p class="type"><app-icon [name]="s.icon" [size]="16" />{{ s.type }}</p>
              <h2>
                <a [routerLink]="i18n.link('systems/' + product().id + '/use-cases/' + s.id)">{{
                  s.title
                }}</a>
              </h2>
              <!-- The way of the example request, from its first stage to its last. -->
              <div class="way" aria-hidden="true">
                <span class="line">
                  @for (x of s.stages; track $index) {
                    <i></i>
                  }
                </span>
                <span class="ends"
                  ><b>{{ s.stages[0] }}</b
                  ><b>{{ s.stages[s.stages.length - 1] }}</b></span
                >
              </div>
            </div>
            <div class="body">
              <p>{{ s.desc }}</p>
              <p class="links">
                <span class="read" aria-hidden="true"
                  >{{ i18n.t(ui.useCases.read) }} <app-icon name="arrow" [size]="16"
                /></span>
                @if (s.url ?? product().tryUrl; as url) {
                  <a
                    class="system"
                    [href]="url"
                    target="_blank"
                    rel="noopener"
                    [attr.aria-label]="i18n.t(ui.useCases.seeInSystem) + ': ' + s.title"
                    >{{ i18n.t(ui.useCases.seeInSystem) }} <app-icon name="external" [size]="14"
                  /></a>
                }
              </p>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
  styles: `
    .container {
      padding-block-start: clamp(28px, 3vw, 44px);
    }
    .filter {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .filter button {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 9px 16px;
      border: 1px solid var(--border-strong);
      border-radius: 999px;
      background: var(--surface);
      color: var(--text-body);
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      cursor: pointer;
      transition:
        background var(--dur),
        border-color var(--dur);
    }
    .filter button:hover {
      border-color: var(--primary-400);
    }
    .filter button app-icon {
      color: var(--primary-700);
    }
    .filter button span {
      color: var(--text-muted);
      font-size: 0.8125rem;
    }
    .filter button[aria-pressed='true'] {
      border-color: var(--color-navy);
      background: var(--color-navy);
      color: #fff;
    }
    .filter button[aria-pressed='true'] app-icon,
    .filter button[aria-pressed='true'] span {
      color: var(--primary-300);
    }

    .grid-cards {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 24px;
      margin: clamp(24px, 2.6vw, 36px) 0 0;
    }
    /* Both parts of a card line up with the cards beside it, whether a title takes one line or two. */
    li {
      position: relative;
      display: grid;
      grid-row: span 2;
      grid-template-rows: subgrid;
      row-gap: 0;
      border: 1px solid var(--border);
      border-radius: 20px;
      background: var(--surface);
      overflow: hidden;
      transition:
        border-color var(--dur),
        box-shadow var(--dur);
    }
    li:hover {
      border-color: var(--primary-400);
      box-shadow: 0 24px 48px -28px rgb(30 26 74 / 0.32);
    }
    .top {
      display: grid;
      grid-template-rows: auto 1fr auto;
      gap: 14px;
      padding: 20px 24px 18px;
      border-block-end: 1px solid var(--border);
      background-color: var(--primary-50);
      background-image: radial-gradient(circle, var(--primary-200) 1px, transparent 1.4px);
      background-size: 16px 16px;
    }
    .type {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      justify-self: start;
      margin: 0;
      padding: 5px 14px;
      border: 1px solid var(--primary-200);
      border-radius: 999px;
      background: var(--surface);
      color: var(--primary-800);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .type app-icon {
      color: var(--primary-700);
    }
    .way {
      display: grid;
      gap: 8px;
      margin-block-start: 12px;
      /* The link of the whole card lies under it. */
      pointer-events: none;
    }
    .line {
      position: relative;
      display: flex;
      justify-content: space-between;
    }
    .line::before {
      content: '';
      position: absolute;
      inset-block-start: 6px;
      inset-inline: 6px;
      border-block-start: 2px solid var(--primary-300);
    }
    .line i {
      position: relative;
      width: 14px;
      height: 14px;
      border: 2px solid var(--color-primary);
      border-radius: 50%;
      background: var(--surface);
    }
    .line i:last-child {
      border-color: var(--color-green);
      background: var(--color-green);
    }
    .ends {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      color: var(--text-body);
      font-size: 0.8125rem;
    }
    .ends b {
      font-weight: 500;
    }
    .body {
      display: flex;
      flex: 1;
      flex-direction: column;
      gap: 8px;
      padding: 22px 24px 24px;
    }
    h2 {
      font-size: 1.25rem;
      line-height: 1.3;
    }
    h2 a {
      color: var(--text);
      text-decoration: none;
    }
    /* The whole card opens the use case; the system link sits above it. */
    h2 a::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 20px;
    }
    h2 a:focus-visible {
      outline: none;
    }
    h2 a:focus-visible::after {
      outline: 2px solid var(--focus);
      outline-offset: -3px;
    }
    .body p {
      margin: 0;
      color: var(--text-body);
      font-size: 0.9375rem;
      text-wrap: pretty;
    }
    .body .links {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 8px 16px;
      margin-block-start: auto;
      padding-block-start: 16px;
    }
    .read,
    .system {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      color: var(--link);
      font-weight: 600;
    }
    .system {
      position: relative;
      z-index: 1;
      color: var(--text-body);
      font-weight: 500;
      text-decoration: none;
    }
    .system:hover {
      color: var(--link-hover);
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    @media (max-width: 1080px) {
      .grid-cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 700px) {
      .grid-cards {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class UseCaseIndex {
  protected readonly i18n = inject(I18n);
  private readonly location = inject(Location);
  protected readonly ui = ui;
  readonly product = input.required<Product>();

  /** The chosen category; null shows all. Kept in the address, so going back keeps it. */
  protected readonly active = signal<string | null>(null);

  protected readonly cards = computed(() => {
    const u = this.product().useCases;
    const byId = new Map((u.categories ?? []).map((c) => [c.id, c]));
    return (u.stories ?? []).map((s) => {
      const c = byId.get(s.category);
      return { ...s, type: c?.title ?? '', icon: c?.icon ?? ('target' as const) };
    });
  });
  protected readonly categories = computed(() =>
    (this.product().useCases.categories ?? []).map((c) => ({
      ...c,
      count: this.cards().filter((s) => s.category === c.id).length,
    })),
  );
  protected readonly shown = computed(() => {
    const id = this.active();
    return id ? this.cards().filter((s) => s.category === id) : this.cards();
  });

  constructor() {
    // The page is prerendered with every use case; the address is read in the browser.
    afterNextRender(() => {
      const id = new URLSearchParams(this.location.path().split('?')[1]).get('category');
      if (this.categories().some((c) => c.id === id)) this.active.set(id);
    });
  }

  protected choose(id: string | null): void {
    this.active.set(id);
    // Not a navigation: the page must not scroll to its top.
    this.location.replaceState(
      this.location.path().split('?')[0],
      id ? `category=${id}` : '',
      this.location.getState(),
    );
  }
}
