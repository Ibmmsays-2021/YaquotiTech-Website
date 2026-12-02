import { ChangeDetectionStrategy, Component, computed, effect, input } from '@angular/core';
import { ApiEndpoint } from '../../shared/ui/api-endpoint/api-endpoint';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { PrevNext, type PagerLink } from '../../shared/ui/prev-next/prev-next';
import { NotFoundPage } from '../company/not-found-page';
import { DocsLayout } from './docs-layout';
import { ProductPageBase } from './product-page-base';

/** One endpoint of the API reference, with links to the endpoints before and after it. */
@Component({
  selector: 'app-api-endpoint-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DocsLayout, Breadcrumbs, ApiEndpoint, PrevNext, NotFoundPage],
  template: `
    @if (current(); as c) {
      <app-docs-layout [product]="product()" nav="api">
        <div class="doc-head">
          <app-breadcrumbs [items]="crumbs()" />
          <h1>{{ i18n.t(c.endpoint.title) }}</h1>
          <p class="lead">{{ i18n.t(c.endpoint.summary) }}</p>
        </div>
        <app-api-endpoint [endpoint]="c.endpoint" [baseUrl]="product().api.baseUrl" />
        <app-prev-next [prev]="prev()" [next]="next()" />
      </app-docs-layout>
    } @else {
      <app-not-found-page />
    }
  `,
  styleUrl: './doc-prose.scss',
})
export class ApiEndpointPage extends ProductPageBase {
  readonly endpointId = input.required<string>();

  /** Every endpoint in reading order, with its module. */
  private readonly sequence = computed(() =>
    this.product().api.groups.flatMap((group) =>
      group.endpoints.map((endpoint) => ({ group, endpoint })),
    ),
  );
  private readonly position = computed(() =>
    this.sequence().findIndex((s) => s.endpoint.id === this.endpointId()),
  );
  protected readonly current = computed(() => this.sequence()[this.position()] ?? null);

  private pager(i: number): PagerLink | null {
    const s = this.sequence()[i];
    return s
      ? { label: this.i18n.t(s.endpoint.title), link: this.link(`apis/${s.endpoint.id}`) }
      : null;
  }
  protected readonly prev = computed(() => this.pager(this.position() - 1));
  protected readonly next = computed(() => this.pager(this.position() + 1));

  protected readonly crumbs = computed(() => {
    const c = this.current();
    if (!c) return [];
    const t = this.i18n.t;
    return [
      { label: t(this.product().name), link: this.link() },
      { label: t(this.ui.productNav.apis), link: this.link('apis') },
      { label: t(c.endpoint.title) },
    ];
  });

  constructor() {
    super();
    // An effect, not ngOnInit: the router reuses this page when moving between endpoints.
    effect(() => {
      const c = this.current();
      if (c) {
        this.setSeo(
          `${this.i18n.t(c.endpoint.title)} — ${this.i18n.t(this.ui.productNav.apis)}`,
          `${this.i18n.t(c.endpoint.summary)} Parameters, responses and examples in the REST API of ${this.i18n.t(this.product().name)}.`,
          `apis/${c.endpoint.id}`,
        );
      } else {
        this.seo.set({
          title: this.i18n.t(this.ui.common.notFound),
          description: '',
          path: 'not-found',
          noindex: true,
        });
      }
    });
  }
}
