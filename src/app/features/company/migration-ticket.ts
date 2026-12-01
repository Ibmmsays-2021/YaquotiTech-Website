import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import type { ProductMigration } from '../../content/types';
import { I18n } from '../../core/i18n';
import { Icon } from '../../shared/ui/icon/icon';

/** One sample ticket in the new system: after a standard import, or after the tool, as the visitor chooses. */
@Component({
  selector: 'app-migration-ticket',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, Icon],
  template: `
    @let w = words();
    @let s = w.sample;
    @let r = w.compare.rows;
    <div class="kit" role="group" [attr.aria-label]="i18n.t(s.label)" [class.on]="tool()">
      <div class="tabs">
        <button type="button" [attr.aria-pressed]="!tool()" (click)="tool.set(false)">
          {{ i18n.t(w.compare.standard) }}
        </button>
        <button type="button" [attr.aria-pressed]="tool()" (click)="tool.set(true)">
          {{ i18n.t(w.compare.tool) }}
        </button>
      </div>

      <div class="ticket" aria-live="polite">
        <header>
          <span class="no">{{ i18n.t(s.number) }}</span>
          <strong>{{ i18n.t(s.subject) }}</strong>
          <span class="fields">
            @for (f of i18n.t(s.fields); track f; let i = $index) {
              <span [class.off]="!tool() && i > 1">{{ f }}</span>
            }
          </span>
          <span class="dates" [class.bad]="!tool()">
            <app-icon name="clock" [size]="15" />{{ i18n.t(tool() ? s.dates : s.reset) }}
          </span>
        </header>

        <section class="image">
          <ng-container *ngTemplateOutlet="state; context: { $implicit: r.images }" />
          <div class="in pic">
            <app-icon name="image" [size]="22" /><span>{{ i18n.t(s.image) }}</span>
          </div>
        </section>
        <section class="video">
          <ng-container *ngTemplateOutlet="state; context: { $implicit: r.videos }" />
          <div class="in pic film">
            <span class="play"></span><span>{{ i18n.t(s.video) }}</span>
          </div>
        </section>
        <section class="talk">
          <ng-container *ngTemplateOutlet="state; context: { $implicit: r.talk }" />
          <div class="in">
            @for (x of i18n.t(s.replies); track x; let i = $index) {
              <p [class.tech]="i === 1">{{ x }}</p>
            }
          </div>
        </section>
        <section>
          <ng-container *ngTemplateOutlet="state; context: { $implicit: r.files }" />
          <div class="in chips">
            @for (f of i18n.t(s.files); track f) {
              <span><app-icon name="paperclip" [size]="14" />{{ f }}</span>
            }
          </div>
        </section>
        <section>
          <ng-container *ngTemplateOutlet="state; context: { $implicit: r.links }" />
          <div class="in chips">
            @for (f of i18n.t(s.links); track f) {
              <span><app-icon name="link" [size]="14" />{{ f }}</span>
            }
          </div>
        </section>
      </div>
      <p class="note">{{ i18n.t(s.note) }}</p>
    </div>

    <ng-template #state let-row>
      <p class="state">
        <span>{{ i18n.t(row.what) }}</span>
        <em
          ><app-icon [name]="tool() ? 'check' : 'x'" [size]="15" [stroke]="2.5" />{{
            i18n.t(tool() ? row.tool : row.standard)
          }}</em
        >
      </p>
    </ng-template>
  `,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    p {
      margin: 0;
    }
    .kit {
      border: 1px solid var(--border-strong);
      border-radius: 20px;
      background: var(--surface);
      box-shadow:
        0 2px 6px rgb(30 26 74 / 0.06),
        0 28px 56px -20px rgb(30 26 74 / 0.28);
      overflow: hidden;
    }
    .tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      padding: 12px;
      border-block-end: 1px solid var(--border);
      background: var(--navy-50);
    }
    .tabs button {
      padding: 9px 6px;
      border: 1px solid transparent;
      border-radius: 10px;
      background: transparent;
      color: var(--text-body);
      font: inherit;
      font-size: 0.9375rem;
      font-weight: 600;
      cursor: pointer;
    }
    .tabs button[aria-pressed='true'] {
      border-color: var(--border-strong);
      background: var(--surface);
      color: var(--text);
    }
    .on .tabs button[aria-pressed='true'] {
      border-color: var(--primary-600);
      background: var(--primary-600);
      color: #fff;
    }
    .ticket {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      padding: 18px;
    }
    header,
    section {
      grid-column: 1 / -1;
    }
    .image,
    .video {
      grid-column: auto;
    }
    header {
      display: grid;
      gap: 7px;
      padding-block-end: 4px;
    }
    .no {
      color: var(--text-muted);
      font-size: 0.8125rem;
    }
    header strong {
      color: var(--text);
      font-size: 1.1875rem;
      font-weight: 600;
      line-height: 1.25;
    }
    .fields {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .fields span {
      padding: 2px 11px;
      border-radius: 99px;
      background: var(--primary-100);
      color: var(--primary-800);
      font-size: 0.8125rem;
      font-weight: 600;
    }
    .fields .off {
      background: none;
      box-shadow: inset 0 0 0 1px var(--border-strong);
      color: var(--text-muted);
      text-decoration: line-through;
    }
    .dates {
      display: flex;
      align-items: center;
      gap: 7px;
      color: var(--text-body);
      font-size: 0.8125rem;
    }
    .dates.bad {
      color: var(--status-red-fg);
    }
    section {
      padding: 10px 12px 12px;
      border: 1px dashed var(--border-strong);
      border-radius: 13px;
      font-size: 0.8125rem;
    }
    .on section {
      border-style: solid;
      border-color: var(--primary-200);
      background: var(--primary-50);
    }
    .state {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0 10px;
      margin-block-end: 8px;
      color: var(--text-muted);
      line-height: 1.4;
    }
    .state span {
      font-weight: 600;
    }
    .on .state span {
      color: var(--text);
    }
    .state em {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--status-red-fg);
      font-style: normal;
      font-weight: 500;
    }
    .on .state em {
      color: var(--status-green-fg);
    }
    /* The place stays, so it shows what is missing from it. */
    .in {
      transition: opacity 260ms var(--ease);
    }
    .kit:not(.on) .in {
      opacity: 0.16;
      filter: grayscale(1);
    }
    .pic {
      display: flex;
      align-items: center;
      gap: 10px;
      height: 58px;
      padding: 0 12px;
      border-radius: 9px;
      background: linear-gradient(120deg, var(--primary-200), var(--primary-100));
      color: var(--primary-800);
      font-weight: 500;
      line-height: 1.3;
    }
    .film {
      background: var(--color-navy);
      color: #fff;
    }
    .pic span:last-child {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .play {
      flex: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #fff;
      clip-path: circle(50%);
      position: relative;
    }
    .play::after {
      content: '';
      position: absolute;
      inset: 8px 8px 8px 11px;
      background: var(--color-navy);
      clip-path: polygon(0 0, 100% 50%, 0 100%);
    }
    .talk .in {
      display: grid;
      gap: 6px;
    }
    .talk .in p {
      justify-self: start;
      max-width: 88%;
      padding: 6px 12px;
      border-radius: 12px 12px 12px 3px;
      background: var(--surface);
      color: var(--text-body);
      box-shadow: inset 0 0 0 1px var(--border);
    }
    .talk .in .tech {
      justify-self: end;
      border-radius: 12px 12px 3px 12px;
      background: var(--primary-600);
      color: #fff;
      box-shadow: none;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chips span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 11px;
      border-radius: 8px;
      background: var(--surface);
      box-shadow: inset 0 0 0 1px var(--border);
      color: var(--text);
      font-weight: 500;
    }
    .chips app-icon {
      color: var(--primary-700);
    }
    .note {
      padding: 10px 18px;
      border-block-start: 1px solid var(--border);
      background: var(--navy-50);
      color: var(--text-muted);
      font-size: 0.8125rem;
    }
    @container (max-width: 440px) {
      .tabs button {
        font-size: 0.8125rem;
      }
      .ticket {
        padding: 14px;
      }
    }
    @container (max-width: 360px) {
      .image,
      .video {
        grid-column: 1 / -1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .in {
        transition: none;
      }
    }
  `,
})
export class MigrationTicket {
  protected readonly i18n = inject(I18n);
  readonly words = input.required<ProductMigration>();

  protected readonly tool = signal(true);
}
