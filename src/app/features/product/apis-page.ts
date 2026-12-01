import { ChangeDetectionStrategy, Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { CodeBlock } from '../../shared/ui/code-block/code-block';
import { Icon } from '../../shared/ui/icon/icon';
import { PrevNext, type PagerLink } from '../../shared/ui/prev-next/prev-next';
import { type TocItem } from '../../shared/ui/toc/toc';
import { DocsLayout } from './docs-layout';
import { ProductPageBase } from './product-page-base';

/**
 * Start page of the API reference: the modules with their endpoints, authentication and errors.
 * Each endpoint has a page of its own (ApiEndpointPage).
 */
@Component({
  selector: 'app-apis-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, DocsLayout, Breadcrumbs, CodeBlock, Icon, PrevNext],
  templateUrl: './apis-page.html',
  styleUrls: ['./doc-prose.scss', './apis-page.scss'],
})
export class ApisPage extends ProductPageBase implements OnInit {
  protected readonly api = computed(() => this.product().api);

  protected readonly toc = computed<readonly TocItem[]>(() => [
    { id: 'modules', label: this.i18n.t(this.ui.common.allModules) },
    { id: 'authentication', label: this.i18n.t(this.ui.common.authentication) },
    { id: 'errors', label: this.i18n.t(this.ui.ref.errors) },
  ]);

  /** The first endpoint, for the "Next" link. */
  protected readonly first = computed<PagerLink | null>(() => {
    const e = this.api().groups[0]?.endpoints[0];
    return e ? { label: this.i18n.t(e.title), link: this.link(`apis/${e.id}`) } : null;
  });

  ngOnInit(): void {
    this.setSeo(this.i18n.t(this.ui.productNav.apis), this.i18n.t(this.api().overview), 'apis');
  }
}
