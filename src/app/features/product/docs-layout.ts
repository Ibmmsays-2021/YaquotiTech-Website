import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, input } from '@angular/core';
import type { Product } from '../../content/types';
import { ApiSidebar } from '../../shared/ui/api-sidebar/api-sidebar';
import { DocsSidebar } from '../../shared/ui/docs-sidebar/docs-sidebar';
import { Toc, type TocItem } from '../../shared/ui/toc/toc';

/** Three-column layout of the docs and the API reference: sidebar · content (72ch) · "On this page". */
@Component({
  selector: 'app-docs-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ApiSidebar, DocsSidebar, Toc],
  template: `
    <div
      class="container layout"
      [class.no-side]="!sidebar()"
      [class.wide]="nav() === 'api' && !toc().length"
    >
      @if (nav() === 'api') {
        <app-api-sidebar [product]="product()" />
      } @else if (sidebar()) {
        <app-docs-sidebar [product]="product()" />
      }
      <article class="doc"><ng-content /></article>
      @if (toc().length) {
        <aside class="toc"><app-toc [items]="toc()" /></aside>
      }
    </div>
  `,
  styles: `
    .layout {
      display: grid;
      grid-template-columns: 280px minmax(0, 1fr) 200px;
      gap: clamp(32px, 4vw, 56px);
      --side-gap: 32px;
      padding-block: var(--side-gap) 112px;
      align-items: start;
    }
    .layout.no-side {
      grid-template-columns: minmax(0, 1fr) 200px;
    }
    /* API endpoints: no "On this page", so the examples get its space. */
    .layout.wide {
      grid-template-columns: 280px minmax(0, 1fr);
    }
    /* Docs reading size: 15px body text (headings and tables scale from doc-prose.scss). */
    .doc {
      min-width: 0;
      font-size: 0.9375rem;
      line-height: 1.7;
    }
    /* Both side columns stay in view while the article scrolls (like the API index). The columns
       themselves are sticky: a sticky element inside a wrapper of its own height cannot stick. */
    app-api-sidebar,
    app-docs-sidebar,
    .toc {
      position: sticky;
      /* The same gap under the header as the layout's top padding, so the columns don't move when the
         page starts to scroll, and their bottom edge is on screen at the top of the page too. */
      inset-block-start: calc(var(--header-h) + var(--side-gap));
      max-height: calc(100vh - var(--header-h) - 2 * var(--side-gap));
      overflow: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--border-strong) transparent;
    }
    @media (max-width: 1180px) {
      .layout,
      .layout.wide {
        grid-template-columns: 256px minmax(0, 1fr);
      }
      .layout.no-side {
        grid-template-columns: minmax(0, 1fr);
      }
      .toc {
        display: none;
      }
    }
    /* The page is white; the sidebar is a light panel, a faint wash of the tint with a hairline edge. */
    app-api-sidebar,
    app-docs-sidebar {
      padding: 14px 8px;
      border: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
      border-radius: var(--radius-lg);
      background: color-mix(in srgb, var(--bg-tint) 40%, var(--surface));
    }
    @media (max-width: 960px) {
      .layout,
      .layout.wide {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
        padding-block-start: 24px;
      }
      /* Small screens: the sidebar is a disclosure above the article, in normal flow. */
      app-api-sidebar,
      app-docs-sidebar {
        position: static;
        max-height: none;
        overflow: visible;
        padding: 0;
        border: 0;
        background: none;
      }
    }
  `,
})
export class DocsLayout {
  readonly product = input.required<Product>();
  readonly toc = input<readonly TocItem[]>([]);
  readonly sidebar = input(true);
  /** Which tree the sidebar shows. */
  readonly nav = input<'docs' | 'api'>('docs');

  constructor() {
    // Docs pages are white (see body.docs-page in base.scss). Set on the server too, so the
    // prerendered page has it from the first paint.
    const body = inject(DOCUMENT).body;
    body.classList.add('docs-page');
    inject(DestroyRef).onDestroy(() => body.classList.remove('docs-page'));
  }
}
