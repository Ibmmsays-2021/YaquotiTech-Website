import { ChangeDetectionStrategy, Component, OnInit, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { home } from '../../content/company';
import { brand } from '../../content/ui';
import { SITE_ORIGIN } from '../../core/config';
import { Card } from '../../shared/ui/card/card';
import { Hero } from '../../shared/ui/hero/hero';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { BrowserFrame } from '../../shared/ui/browser-frame/browser-frame';
import { Button } from '../../shared/ui/button/button';
import { CtaBand } from '../../shared/ui/cta-band';
import { Faq } from '../../shared/ui/faq/faq';
import { Icon } from '../../shared/ui/icon/icon';
import { LinkIndex, type IndexLink } from '../../shared/ui/link-index';
import { PhoneFrame } from '../../shared/ui/phone-frame/phone-frame';
import { ScreenshotPlaceholder } from '../../shared/ui/screenshot-placeholder';
import { ProductPageBase } from './product-page-base';

@Component({
  selector: 'app-product-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    BrowserFrame,
    PhoneFrame,
    Hero,
    SectionHeader,
    Card,
    Button,
    CtaBand,
    Faq,
    Icon,
    ScreenshotPlaceholder,
    LinkIndex,
  ],
  template: `
    @let p = product();
    <app-hero
      class="big-name"
      [class.wide-aside]="!!p.home?.screenshots"
      [class.dotted]="!!p.home"
      [name]="p.home ? i18n.t(p.name) : ''"
      [heading]="i18n.t(p.home?.heading ?? p.tagline)"
      [lead]="i18n.t(p.home?.lead ?? p.summary)"
      [aside]="true"
    >
      <ng-container ngProjectAs="[heroAction]">
        <button
          type="button"
          appButton="primary"
          (click)="contact.open({ topic: p.id, intent: 'demo' })"
        >
          {{ i18n.t(p.home ? ui.nav.getInTouch : ui.common.requestDemo) }}
        </button>
        @if (p.useCases.stories) {
          <a appButton="secondary" [routerLink]="link('use-cases')">{{
            i18n.t(ui.useCases.see)
          }}</a>
        } @else {
          <a appButton="secondary" [routerLink]="link('docs')">{{ i18n.t(ui.common.viewDocs) }}</a>
        }
      </ng-container>
      @if (p.home?.screenshots; as shots) {
        <div class="shots" ngProjectAs="[heroAside]">
          @for (shot of shots; track shot.src) {
            <app-browser-frame [image]="shot" [alt]="i18n.t(shot.alt)" [address]="i18n.t(p.name)" />
          }
          @if (p.home.mobile; as m) {
            <app-phone-frame [image]="m.picture" [alt]="i18n.t(m.picture.alt)" />
            <ul class="platforms" role="list">
              @for (f of m.platforms; track $index) {
                <li [class.soon]="f.soon">
                  <app-icon name="smartphone" [size]="16" />
                  <strong>{{ i18n.t(f.name) }}</strong>
                  <span>{{ i18n.t(f.status) }}</span>
                </li>
              }
            </ul>
          }
        </div>
      } @else {
        <app-screenshot-placeholder ngProjectAs="[heroAside]" [name]="i18n.t(p.name)" />
      }
    </app-hero>

    <section class="section" aria-labelledby="h-cap">
      <div class="container">
        <app-section-header
          headingId="h-cap"
          [heading]="i18n.t(p.home?.capabilities?.title ?? ui.common.capabilities)"
        />
        <div class="grid grid--3 caps">
          @for (c of p.home?.capabilities?.items ?? p.capabilities; track $index) {
            <app-card
              variant="plain"
              [icon]="c.icon"
              [heading]="i18n.t(c.title)"
              [desc]="i18n.t(c.desc)"
            />
          }
        </div>
      </div>
    </section>

    @if (p.home; as h) {
      <section class="section story" aria-labelledby="h-story">
        <div class="container">
          <app-section-header
            headingId="h-story"
            [heading]="i18n.t(h.story.title)"
            [desc]="i18n.t(h.story.desc)"
          />
          <ol class="path" role="list">
            @for (s of h.story.steps; track $index; let i = $index) {
              <li>
                <span class="dot" aria-hidden="true">{{ i + 1 }}</span>
                <h3>{{ i18n.t(s.title) }}</h3>
                <p>{{ i18n.t(s.desc) }}</p>
              </li>
            }
          </ol>
        </div>
      </section>

      <section class="section" aria-labelledby="h-connect">
        <div class="container">
          <app-section-header
            headingId="h-connect"
            [heading]="i18n.t(h.connect.title)"
            [desc]="i18n.t(h.connect.desc)"
          />
          <div class="hub">
            <div>
              <h3 class="side">{{ i18n.t(h.connect.inLabel) }}</h3>
              <ul role="list">
                @for (s of h.connect.incoming; track $index) {
                  <li>
                    <app-icon [name]="s.icon" [size]="20" />
                    <div>
                      <p class="sys">{{ i18n.t(s.title) }}</p>
                      <p>{{ i18n.t(s.desc) }}</p>
                    </div>
                  </li>
                }
              </ul>
            </div>
            <svg class="join" viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 9.3C40 9.3 20 30 60 30M0 30H60M0 50.7C40 50.7 20 30 60 30" />
            </svg>
            <div class="core">
              @if (p.logo; as logo) {
                <img
                  [src]="'/' + logo.src2x"
                  [width]="logo.width"
                  [height]="logo.height"
                  [alt]="i18n.t(p.name)"
                  loading="lazy"
                />
              }
            </div>
            <svg
              class="join join--out"
              viewBox="0 0 60 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 9.3C40 9.3 20 30 60 30M0 30H60M0 50.7C40 50.7 20 30 60 30" />
            </svg>
            <div>
              <h3 class="side">{{ i18n.t(h.connect.outLabel) }}</h3>
              <ul role="list">
                @for (s of h.connect.outgoing; track $index) {
                  <li>
                    <app-icon [name]="s.icon" [size]="20" />
                    <div>
                      <p class="sys">{{ i18n.t(s.title) }}</p>
                      <p>{{ i18n.t(s.desc) }}</p>
                    </div>
                  </li>
                }
              </ul>
            </div>
          </div>

          <div class="rules-head">
            <h3>{{ i18n.t(h.connect.rulesTitle) }}</h3>
            <a [routerLink]="link('apis')">{{ i18n.t(h.connect.more) }}</a>
          </div>
          <ul class="rules" role="list">
            @for (r of h.connect.rules; track $index) {
              <li>
                <p>
                  <span>{{ i18n.t(h.connect.when) }}</span> {{ i18n.t(r.title) }}
                </p>
                <p class="then">
                  <span>{{ i18n.t(h.connect.then) }}</span> {{ i18n.t(r.desc) }}
                </p>
              </li>
            }
          </ul>
        </div>
      </section>

      <!-- Many guides: a quiet list of topics instead of every guide. -->
      <section class="section" aria-labelledby="h-topics">
        <div class="container split">
          <app-section-header
            headingId="h-topics"
            [heading]="i18n.t(h.topics.title)"
            [desc]="i18n.t(h.topics.desc)"
          />
          <ul class="topics" role="list">
            @for (g of groups(); track $index) {
              <li>
                <a [routerLink]="link('docs/' + g.modules[0].id)"
                  ><app-icon [name]="g.modules[0].icon" [size]="18" />{{ g.label }}</a
                >
              </li>
            }
          </ul>
        </div>
      </section>
    } @else if (groups().length) {
      <section class="section" aria-labelledby="h-fit">
        <div class="container">
          <app-section-header
            headingId="h-fit"
            [heading]="i18n.t(ui.common.fitHead)"
            [desc]="p.docs.modules.length + ' ' + i18n.t(ui.common.modules)"
          />
          <ol class="fit" role="list">
            @for (g of groups(); track $index; let i = $index) {
              <li>
                <p class="fit-label">
                  <span>{{ i + 1 }}</span>{{ g.label }}
                </p>
                <ul role="list">
                  @for (m of g.modules; track m.id) {
                    <li>
                      <a [routerLink]="link('docs/' + m.id)"
                        ><app-icon [name]="m.icon" [size]="16" />{{ m.title }}</a
                      >
                    </li>
                  }
                </ul>
              </li>
            }
          </ol>
        </div>
      </section>
    }

    @if (p.home; as h) {
      <section class="section" aria-labelledby="h-faq">
        <div class="container split">
          <app-section-header
            headingId="h-faq"
            [heading]="i18n.t(h.faq.title)"
            [desc]="i18n.t(h.faq.desc)"
          >
            <button
              type="button"
              appButton="secondary"
              class="ask"
              (click)="contact.open({ topic: p.id })"
            >
              {{ i18n.t(ui.nav.getInTouch) }}
            </button>
          </app-section-header>
          <app-faq [items]="i18n.t(h.faq.items)" />
        </div>
      </section>
    } @else {
      <section class="section" aria-labelledby="h-explore">
        <div class="container">
          <app-section-header headingId="h-explore" [heading]="i18n.t(ui.common.insideHead)" />
          <app-link-index [items]="explore()" />
        </div>
      </section>
    }

    <app-cta-band
      [class.dotted]="!!p.home"
      [heading]="i18n.t((p.home?.cta ?? home.cta).title)"
      [desc]="i18n.t((p.home?.cta ?? home.cta).desc)"
      [topic]="p.id"
      intent="demo"
      [label]="i18n.t(p.home ? ui.nav.getInTouch : ui.common.requestDemo)"
    />
  `,
  styles: `
    :host {
      --section-y: clamp(64px, 7.5vw, 112px);
    }
    /* The stages (Design → Run → Measure → Administer) are a real sequence, so they keep their numbers; they sit on a hairline instead of in boxes. */
    .fit {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
      column-gap: 32px;
    }
    .fit > li {
      padding-block: 20px;
      border-block-start: 1px solid var(--border);
    }
    .fit-label {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-block-end: 12px;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text);
    }
    .fit-label span {
      display: inline-grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1px solid var(--color-primary);
      color: var(--primary-700);
      font-size: 0.75rem;
    }
    /* Two windows: each one sits lower and to the side of the one before, so both can be seen. */
    /* Never taller than the screen below the header, so all three pictures show at once: the height
       is 0.732 of the width, and what doesn't scale (bars, labels, space around) is taken off first. */
    .shots {
      --cap: 50vw;
      --bar-pad: 4px;
      position: relative;
      width: clamp(
        320px,
        (100svh - var(--header-h) - 10svh - 140px) / 0.732,
        min(820px, var(--cap))
      );
      max-width: 100%;
      margin-inline-start: auto;
    }
    /* The portal behind, the request in front of it, and the phone in front of both at the right. */
    .shots app-phone-frame {
      position: absolute;
      inset-block-end: 0;
      inset-inline-end: 0;
      width: 22.5%;
    }
    .platforms {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 10px;
      margin-block-start: clamp(14px, 2.4svh, 24px);
      padding-inline-end: 24%;
    }
    .platforms li {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 4px 12px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      color: var(--text-body);
      font-size: 0.8125rem;
    }
    .platforms strong {
      color: var(--text);
      font-weight: 600;
    }
    .platforms app-icon,
    .platforms span {
      color: var(--status-green-fg);
    }
    .platforms .soon {
      border-style: dashed;
      border-color: var(--border-strong);
    }
    .platforms .soon app-icon,
    .platforms .soon span {
      color: var(--text-muted);
    }
    .shots app-browser-frame {
      position: relative;
      display: block;
      width: 78%;
      margin-inline: 14% auto;
    }
    .shots app-browser-frame + app-browser-frame {
      width: 84.5%;
      margin-block-start: -29%;
      margin-inline: 0 auto;
    }
    @media (max-width: 900px) {
      .shots {
        --cap: 90vw;
        margin-inline: auto;
      }
    }
    /* The one section on white: a request's way through the steps, along a line. */
    .story {
      background: var(--surface);
      border-block: 1px solid var(--border);
    }
    .story.section,
    .story + .section {
      padding-block-start: var(--section-y);
    }
    .path {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
    .path li {
      position: relative;
      padding-inline-end: clamp(20px, 3vw, 44px);
    }
    .path li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 15px;
      inset-inline: 0;
      border-block-start: 2px solid var(--primary-200);
    }
    .dot {
      position: relative;
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      margin-block-end: 20px;
      border-radius: 50%;
      background: var(--primary-600);
      box-shadow: 0 0 0 6px var(--surface);
      color: #fff;
      font-size: 0.875rem;
      font-weight: 600;
    }
    .path h3 {
      margin-block-end: 8px;
    }
    .path p {
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    /* The systems on each side of the product. Rows are equal, so the lines meet their middles. */
    .hub {
      display: grid;
      grid-template-columns:
        minmax(0, 1fr) clamp(32px, 5vw, 80px) auto clamp(32px, 5vw, 80px)
        minmax(0, 1fr);
      align-items: stretch;
    }
    .hub > div:not(.core) {
      display: grid;
      grid-template-rows: auto 1fr;
      gap: 14px;
    }
    .side {
      font-size: 0.9375rem;
      font-weight: 500;
      letter-spacing: 0;
      color: var(--text-muted);
    }
    .hub ul {
      display: grid;
      grid-auto-rows: 1fr;
      gap: 12px;
    }
    .hub li {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      color: var(--text-body);
      font-size: 0.9375rem;
    }
    .hub li app-icon {
      flex: none;
      color: var(--primary-700);
    }
    .sys {
      color: var(--text);
      font-weight: 600;
    }
    /* The label above the lists (its line and the gap) pushes the middle of the lists down. */
    .join,
    .core {
      margin-block-start: calc(0.9375rem * 1.35 + 14px);
    }
    .join {
      width: 100%;
      height: 0;
      min-height: calc(100% - 0.9375rem * 1.35 - 14px);
      fill: none;
      stroke: var(--primary-300);
      stroke-width: 1.5;
    }
    .join path {
      vector-effect: non-scaling-stroke;
    }
    .join--out {
      transform: scaleX(-1);
    }
    .core {
      align-self: center;
      padding: clamp(24px, 2.6vw, 40px) clamp(20px, 2.2vw, 36px);
      background: var(--surface);
      border: 1px solid var(--primary-300);
      border-radius: 20px;
      box-shadow: 0 0 0 8px color-mix(in srgb, var(--color-primary) 8%, transparent);
    }
    .core img {
      display: block;
      height: auto;
    }
    .rules-head {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px 24px;
      margin-block: clamp(40px, 5vw, 64px) 20px;
    }
    .rules-head a {
      font-weight: 600;
      font-size: 0.9375rem;
    }
    .rules {
      display: grid;
      grid-template-columns: repeat(
        auto-fill,
        minmax(max(min(100%, 280px), (100% - 2 * 24px) / 3), 1fr)
      );
      column-gap: 24px;
    }
    .rules li {
      display: grid;
      align-content: start;
      gap: 4px;
      padding-block: 18px;
      border-block-start: 1px solid var(--border);
    }
    .rules p {
      display: grid;
      grid-template-columns: 3.25em minmax(0, 1fr);
      color: var(--text-body);
    }
    .rules span {
      color: var(--text-muted);
    }
    .rules .then {
      color: var(--text);
      font-weight: 600;
    }
    .rules .then span {
      color: var(--primary-700);
    }
    @media (max-width: 900px) {
      .hub {
        grid-template-columns: minmax(0, 1fr);
      }
      .hub ul {
        grid-auto-rows: auto;
      }
      .join,
      .join--out {
        display: none;
      }
      .core {
        justify-self: center;
        margin-block: 24px 16px;
      }
    }
    /* Heading on one side, its list on the other. */
    .split {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 2fr);
      gap: 32px clamp(32px, 6vw, 96px);
      align-items: start;
    }
    .split app-section-header {
      margin-block-end: 0;
    }
    .ask {
      align-self: start;
      margin-block-start: 6px;
    }
    @media (max-width: 900px) {
      .split,
      .path {
        grid-template-columns: minmax(0, 1fr);
      }
      .path li {
        padding-block-end: 32px;
        padding-inline: 52px 0;
      }
      .path li:last-child {
        padding-block-end: 0;
      }
      .path li:not(:last-child)::before {
        inset-block: 0;
        inset-inline: 15px auto;
        border-block-start: 0;
        border-inline-start: 2px solid var(--primary-200);
      }
      .dot {
        position: absolute;
        inset-block-start: -2px;
        inset-inline-start: 0;
      }
    }
    /* Three across at most, so six capabilities make two full rows. */
    .caps {
      row-gap: 40px;
      grid-template-columns: repeat(
        auto-fill,
        minmax(max(min(100%, 280px), (100% - 2 * 40px) / 3), 1fr)
      );
    }
    .topics {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
      column-gap: 32px;
    }
    .topics a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-block: 16px;
      border-block-start: 1px solid var(--border);
      color: var(--text);
      font-weight: 500;
      text-decoration: none;
    }
    .topics a:hover {
      color: var(--link);
    }
    .topics app-icon {
      color: var(--primary-700);
    }
    .fit ul {
      display: grid;
      gap: 2px;
    }
    .fit a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      margin-inline-start: -10px;
      border-radius: var(--radius-sm);
      color: var(--text-body);
      font-size: 0.9rem;
      text-decoration: none;
    }
    .fit a app-icon {
      color: var(--text-muted);
    }
    .fit a:hover {
      background: var(--primary-50);
      color: var(--text);
    }
  `,
})
export class ProductHomePage extends ProductPageBase implements OnInit {
  protected readonly home = home;

  protected readonly groups = computed(() => {
    const p = this.product();
    const byId = new Map(p.docs.modules.map((m) => [m.id, m]));
    return p.docs.groups.map((g) => ({
      label: this.i18n.t(g.label),
      modules: g.modules
        .map((id) => byId.get(id))
        .filter((m) => !!m)
        .map((m) => ({ id: m.id, icon: m.icon, title: this.i18n.t(m.title) })),
    }));
  });

  /** "Inside the system" as a quiet link index (docs and the rest are already in the header). */
  protected readonly explore = computed<readonly IndexLink[]>(() => {
    const p = this.product();
    const t = this.i18n.t;
    const nav = this.ui.productNav;
    const latest = p.releases[0];
    return [
      {
        icon: 'target',
        label: t(nav.useCases),
        desc: t(p.useCases.lead),
        link: this.link('use-cases'),
      },
      {
        icon: 'zap',
        label: t(nav.upcoming),
        desc: t(p.upcoming.lead),
        link: this.link('upcoming'),
      },
      { icon: 'tag', label: t(nav.pricing), desc: t(p.pricing.lead), link: this.link('pricing') },
      { icon: 'code', label: t(nav.apis), desc: t(p.api.overview), link: this.link('apis') },
      {
        icon: 'file',
        label: t(nav.releaseNotes),
        desc: latest ? `v${latest.version} — ${t(latest.title)}` : '',
        link: this.link('release-notes'),
      },
    ];
  });

  ngOnInit(): void {
    const p = this.product();
    const t = this.i18n.t;
    if (!p.home) {
      this.setSeo(undefined, t(p.summary));
      return;
    }
    // Structured data for search engines, from the text on the page.
    this.setSeo(t(p.home.seoTitle), t(p.home.seoDescription), '', [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: t(p.name),
        url: `${SITE_ORIGIN}${this.link()}`,
        description: t(p.home.seoDescription),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: ['en', 'ar'],
        publisher: { '@type': 'Organization', name: t(brand.name), url: SITE_ORIGIN },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: t(p.home.faq.items).map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ]);
  }
}
