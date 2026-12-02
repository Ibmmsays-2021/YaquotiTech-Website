import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  ViewEncapsulation,
  computed,
  inject,
  input,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Breadcrumbs } from '../../shared/ui/breadcrumbs/breadcrumbs';
import { Button } from '../../shared/ui/button/button';
import { CtaBand } from '../../shared/ui/cta-band';
import { Hero } from '../../shared/ui/hero/hero';
import { Icon } from '../../shared/ui/icon/icon';
import { PrevNext, type PagerLink } from '../../shared/ui/prev-next/prev-next';
import { NotFoundPage } from '../company/not-found-page';
import { ProductPageBase } from './product-page-base';

/**
 * One use case. Its content is the company's own page, converted by scripts/use-cases.mjs, so the HTML
 * is trusted; its classes are styled in styles/use-case.scss.
 */
@Component({
  selector: 'app-use-case-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  // Links arrive via innerHTML; Enter on a link fires click, which bubbles here.
  host: { '(click)': 'follow($event)' },
  imports: [Breadcrumbs, Button, CtaBand, Hero, Icon, NotFoundPage, PrevNext],
  template: `
    @let p = product();
    @if (story(); as s) {
      <app-hero class="dotted uc-hero" [name]="s.kicker" [heading]="s.heading" [lead]="s.lead">
        <app-breadcrumbs
          [items]="[
            { label: i18n.t(p.name), link: link() },
            { label: i18n.t(ui.productNav.useCases), link: link('use-cases') },
            { label: s.title },
          ]"
        />
        <div class="uc uc-extra" lang="en" dir="ltr" [innerHTML]="extra()"></div>
        <ng-container ngProjectAs="[heroAction]">
          @if (systemUrl(); as url) {
            <a appButton="secondary" [href]="url" target="_blank" rel="noopener"
              >{{ i18n.t(ui.nav.tryLive) }} <app-icon name="external" [size]="16"
            /></a>
          }
          <button
            type="button"
            appButton="primary"
            (click)="contact.open({ topic: p.id, intent: 'demo' })"
          >
            {{ i18n.t(ui.nav.getInTouch) }}
          </button>
        </ng-container>
      </app-hero>

      <div class="uc" lang="en" dir="ltr" [innerHTML]="html()"></div>

      <div class="container uc-pager"><app-prev-next [prev]="prev()" [next]="next()" /></div>
      <app-cta-band
        button="primary"
        class="dotted"
        [heading]="s.cta.title"
        [desc]="s.cta.desc"
        [topic]="p.id"
        intent="demo"
        [label]="i18n.t(ui.nav.getInTouch)"
      />
      @if (s.note) {
        <p class="container uc-note">{{ s.note }}</p>
      }
    } @else {
      <app-not-found-page />
    }
  `,
  styles: `
    .uc-hero h1 {
      max-width: 26ch;
      white-space: pre-line;
    }
    .uc-hero .lead {
      max-width: 62ch;
    }
    /* The tracker and the chips come after the buttons. */
    .uc-extra {
      order: 1;
      align-self: stretch;
      margin-block-start: 8px;
    }
    .uc-pager {
      padding-block-end: var(--section-y);
    }
    .uc-pager nav {
      margin-block-start: 0;
    }
    .uc-note {
      margin-block: calc(var(--section-y) * -0.6) calc(var(--section-y) * 0.5);
      color: var(--text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class UseCasePage extends ProductPageBase implements OnInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly router = inject(Router);

  /** Route param. */
  readonly caseId = input.required<string>();

  private readonly stories = computed(() => this.product().useCases.stories ?? []);
  private readonly index = computed(() => this.stories().findIndex((s) => s.id === this.caseId()));
  protected readonly story = computed(() => this.stories()[this.index()]);
  /** Where the case can be seen: its own address, or the system's. */
  protected readonly systemUrl = computed(() => this.story()?.url ?? this.product().tryUrl);
  protected readonly extra = computed(() => this.trusted(this.story()?.extra ?? ''));
  protected readonly html = computed(() => this.trusted(this.story()?.html ?? ''));
  protected readonly prev = computed(() => this.pager(-1));
  protected readonly next = computed(() => this.pager(1));

  private trusted(html: string) {
    return this.sanitizer.bypassSecurityTrustHtml(html.replaceAll('__ROOT__', this.link()));
  }

  private pager(by: number): PagerLink | null {
    const s = this.stories()[this.index() + by];
    return s ? { label: s.title, link: this.link(`use-cases/${s.id}`) } : null;
  }

  /** Links in the content are plain anchors; keep them inside the app instead of reloading. */
  protected follow(event: MouseEvent): void {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    const a = (event.target as HTMLElement).closest('a');
    const href = a?.closest('.uc') ? a.getAttribute('href') : null;
    if (!href?.startsWith('/')) return;
    event.preventDefault();
    void this.router.navigateByUrl(href);
  }

  ngOnInit(): void {
    const s = this.story();
    if (s) this.setSeo(s.title, s.lead, `use-cases/${s.id}`);
    else
      this.seo.set({
        title: this.i18n.t(this.ui.common.notFound),
        description: '',
        path: `systems/${this.productId()}/use-cases/${this.caseId()}`,
        noindex: true,
      });
  }
}
