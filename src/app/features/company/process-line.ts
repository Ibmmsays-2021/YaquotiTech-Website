import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { home } from '../../content/company';
import { I18n } from '../../core/i18n';

/** How we work, in four steps (home + about). */
@Component({
  selector: 'app-process-line',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol role="list">
      @for (s of steps; track $index; let i = $index) {
        <li>
          <span class="n">{{ i + 1 }}</span>
          <h3>{{ i18n.t(s.title) }}</h3>
          <p>{{ i18n.t(s.desc) }}</p>
        </li>
      }
    </ol>
  `,
  styles: `
    ol {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 28px;
    }
    li {
      position: relative;
    }
    li:not(:last-child)::before {
      content: '';
      position: absolute;
      inset-block-start: 25px;
      inset-inline: 66px -18px;
      border-block-start: 2px dashed var(--primary-300);
    }
    .n {
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: var(--primary-100);
      color: var(--primary-800);
      font-size: 1.25rem;
      font-weight: 700;
    }
    h3 {
      margin-block: 20px 6px;
      font-size: 1.25rem;
    }
    p {
      margin: 0;
      color: var(--text-body);
      text-wrap: pretty;
    }
    @media (max-width: 860px) {
      ol {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
      }
      li {
        display: grid;
        grid-template-columns: 52px minmax(0, 1fr);
        column-gap: 18px;
      }
      .n {
        grid-row: span 2;
      }
      h3 {
        margin-block: 0 4px;
      }
      li:not(:last-child)::before {
        inset-block: 58px -18px;
        inset-inline: 25px auto;
        border-block-start: 0;
        border-inline-start: 2px dashed var(--primary-300);
      }
    }
  `,
})
export class ProcessLine {
  protected readonly i18n = inject(I18n);
  protected readonly steps = home.process;
}
