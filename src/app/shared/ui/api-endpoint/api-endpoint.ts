import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../../core/i18n';
import type {
  ApiEndpoint as ApiEndpointModel,
  ApiParam,
  ApiParamIn,
  HttpMethod,
  Text,
} from '../../../content/types';
import { ui } from '../../../content/ui';
import { CodeBlock, type CodeTab } from '../code-block/code-block';
import { type BadgeTone } from '../status-badge/status-badge';

export const METHOD_TONE: Record<HttpMethod, BadgeTone> = {
  GET: 'sky',
  POST: 'green',
  PUT: 'yellow',
  PATCH: 'yellow',
  DELETE: 'red',
};

interface ParamTable {
  readonly id: string;
  readonly caption: string;
  readonly showRequired: boolean;
  readonly rows: readonly {
    readonly name: string;
    readonly type: string;
    readonly required?: boolean;
    readonly desc: Text;
  }[];
}

const same = (en: string, ar: string): Text => ({ en, ar });

const AUTH_HEADER: ApiParam = {
  name: 'Authorization',
  type: 'Bearer <TOKEN>',
  required: true,
  desc: same(
    'The access token. With an integration key, send X-Api-Key instead.',
    'رمز الوصول. عند استخدام مفتاح تكامل أرسل X-Api-Key بدلًا منه.',
  ),
};

const contentType = (type: string): ApiParam => ({
  name: 'Content-Type',
  type,
  required: true,
  desc: same('The format of the request body.', 'صيغة جسم الطلب.'),
});

const LANGUAGE_HEADER: ApiParam = {
  name: 'Accept-Language',
  type: 'en-US | ar',
  required: false,
  desc: same('The language of messages.', 'لغة الرسائل.'),
};

/**
 * One endpoint: full URL, headers, parameters and response schema, with its
 * cURL, request and response examples beside it (kept in view while the description scrolls on wide screens).
 */
@Component({
  selector: 'app-api-endpoint',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CodeBlock],
  template: `
    <div class="prose">
      <p class="sig" dir="ltr">
        <span [class]="'method tone-' + tone()">{{ endpoint().method }}</span>
        <code translate="no"
          ><span class="base">{{ baseUrl() }}</span
          >{{ endpoint().path }}</code
        >
      </p>
      @if (endpoint().permission; as perm) {
        <p class="perm">
          <strong>{{ i18n.t(ui.ref.permission) }}:</strong> {{ i18n.t(perm) }}
        </p>
      }
      @if (endpoint().note; as note) {
        <p class="note">
          <strong>{{ i18n.t(ui.ref.note) }}:</strong> {{ i18n.t(note) }}
        </p>
      }
      @for (t of tables(); track t.id) {
        <div
          class="table-wrap"
          tabindex="0"
          role="region"
          [attr.aria-labelledby]="endpoint().id + '-' + t.id"
        >
          <table>
            <caption [id]="endpoint().id + '-' + t.id">
              {{
                t.caption
              }}
            </caption>
            <thead>
              <tr>
                <th scope="col">{{ i18n.t(ui.ref.name) }}</th>
                <th scope="col">{{ i18n.t(ui.ref.type) }}</th>
                @if (t.showRequired) {
                  <th scope="col">{{ i18n.t(ui.ref.required) }}</th>
                }
                <th scope="col">{{ i18n.t(ui.common.description) }}</th>
              </tr>
            </thead>
            <tbody>
              @for (p of t.rows; track p.name) {
                <tr>
                  <td>
                    <code translate="no">{{ p.name }}</code>
                  </td>
                  <td dir="ltr" translate="no" class="type">{{ p.type }}</td>
                  @if (t.showRequired) {
                    <td>{{ i18n.t(p.required ? ui.ref.yes : ui.ref.no) }}</td>
                  }
                  <td>{{ i18n.t(p.desc) }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
    <app-code-block class="examples" [tabs]="examples()" [label]="i18n.t(endpoint().title)" />
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: clamp(24px, 3vw, 40px);
      align-items: start;
      margin-block-start: 24px;
      padding-block-start: 28px;
      border-block-start: 1px solid var(--border);
    }
    .prose {
      display: grid;
      gap: 14px;
      min-width: 0;
    }
    .sig {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      justify-self: start;
    }
    .sig code {
      min-width: 0;
      overflow-wrap: anywhere;
      background: none;
      padding: 0;
      font-size: 0.9375rem;
      font-weight: 600;
    }
    .base {
      color: var(--text-muted);
      font-weight: 400;
    }
    .perm,
    .note {
      font-size: 0.875rem;
      color: var(--text-body);
    }
    .note {
      padding: 10px 14px;
      border-inline-start: 3px solid var(--color-primary);
      border-radius: var(--radius-sm);
      background: var(--navy-50);
    }
    .method {
      display: inline-grid;
      place-items: center;
      min-width: 3.5rem;
      padding: 3px 8px;
      border-radius: 6px;
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .tone-sky {
      background: var(--status-sky-bg);
      color: var(--status-sky-fg);
    }
    .tone-green {
      background: var(--status-green-bg);
      color: var(--status-green-fg);
    }
    .tone-yellow {
      background: var(--status-yellow-bg);
      color: var(--status-yellow-fg);
    }
    .tone-red {
      background: var(--status-red-bg);
      color: var(--status-red-fg);
    }
    .table-wrap {
      overflow-x: auto;
    }
    table {
      width: 100%;
      min-width: 26rem;
      border-collapse: collapse;
      font-size: 0.875rem;
    }
    caption {
      caption-side: top;
      text-align: start;
      padding-block-end: 8px;
      font-weight: 600;
      color: var(--text);
    }
    th,
    td {
      padding: 10px 12px 10px 0;
      padding-inline: 0 12px;
      text-align: start;
      vertical-align: top;
      border-block-end: 1px solid var(--border);
    }
    th {
      font-size: 0.8125rem;
      color: var(--text-muted);
      font-weight: 600;
    }
    td {
      color: var(--text-body);
    }
    td code {
      font-size: 0.8125rem;
    }
    .type {
      font-family: var(--font-mono);
      font-size: 0.8125rem;
      text-align: start;
    }
    .examples {
      position: sticky;
      inset-block-start: calc(var(--header-h) + 24px);
    }
    @media (max-width: 1180px) {
      :host {
        grid-template-columns: minmax(0, 1fr);
      }
      .examples {
        position: static;
      }
    }
  `,
})
export class ApiEndpoint {
  protected readonly i18n = inject(I18n);
  protected readonly ui = ui;
  readonly endpoint = input.required<ApiEndpointModel>();
  /** Shown before the path, and used in the cURL example. */
  readonly baseUrl = input('');
  protected readonly tone = computed(() => METHOD_TONE[this.endpoint().method]);
  protected readonly examples = computed<readonly CodeTab[]>(() => {
    const e = this.endpoint();
    const t = this.i18n.t;
    return [
      ...(e.auth ? [{ label: 'cURL', code: this.curl() }] : []),
      ...(e.request ? [{ label: t(this.ui.common.request), code: e.request }] : []),
      { label: e.auth ? '200' : t(this.ui.common.response), code: e.response },
      ...(e.otherResponses ?? []).map((r) => ({ label: r.label, code: r.body })),
    ];
  });

  private readonly isForm = computed(() => !!this.endpoint().params?.some((p) => p.in === 'form'));

  private readonly headers = computed<readonly ApiParam[]>(() => {
    const e = this.endpoint();
    if (!e.auth) return [];
    return [
      ...(e.auth === 'token' ? [AUTH_HEADER] : []),
      ...(e.request
        ? [contentType(this.isForm() ? 'multipart/form-data' : 'application/json')]
        : []),
      LANGUAGE_HEADER,
    ];
  });

  protected readonly tables = computed<readonly ParamTable[]>(() => {
    const e = this.endpoint();
    const t = this.i18n.t;
    const ref = this.ui.ref;
    const params = e.params ?? [];
    const section = (
      id: string,
      caption: Text,
      rows: ParamTable['rows'],
      showRequired = true,
    ): ParamTable => ({ id, caption: t(caption), rows, showRequired });
    const inPart = (where?: ApiParamIn) => params.filter((p) => p.in === where);
    return [
      section('headers', ref.headers, this.headers()),
      section('path', ref.pathParameters, inPart('path')),
      section('query', ref.queryParameters, inPart('query')),
      section('params', ref.parameters, inPart()),
      section('body', ref.bodyFields, inPart('body')),
      section('form', ref.formFields, inPart('form')),
      section('fields', ref.responseFields, e.fields ?? [], false),
    ].filter((s) => s.rows.length > 0);
  });

  private curl(): string {
    const e = this.endpoint();
    const lines = [
      `curl ${e.method === 'GET' ? '' : `-X ${e.method} `}'${this.baseUrl()}${e.example ?? e.path}'`,
    ];
    if (e.auth === 'token') lines.push(`-H 'Authorization: Bearer <TOKEN>'`);
    if (e.request && this.isForm()) {
      lines.push(...e.request.split('\n').map((part) => `-F '${part}'`));
    } else if (e.request) {
      lines.push(`-H 'Content-Type: application/json'`, `-d '${e.request}'`);
    }
    return lines.join(' \\\n  ');
  }
}
