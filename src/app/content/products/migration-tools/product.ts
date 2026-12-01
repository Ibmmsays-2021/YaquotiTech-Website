// SDP Migration Tool. The capabilities and migration.ts are the company's own content.
// TODO: real content — use cases, upcoming, pricing, api and releases are still PLACEHOLDER copy. Docs modules
// are empty, so its docs page shows "coming soon" until modules are added.
import { audiencePlaceholder } from '../../placeholders';
import type { Product } from '../../types';
import { api } from './api';
import { migrationToolsMeta } from './meta';
import { migration } from './migration';
import { pricing } from './pricing';
import { releases } from './releases';

/** The site is English only: the Arabic slots repeat the English text. */
const both = (en: string) => ({ en, ar: en });

export const migrationTools: Product = {
  ...migrationToolsMeta,
  capabilities: [
    {
      icon: 'paperclip',
      title: both('Full attachment migration'),
      desc: both(
        'Documents, images, logs and any file type, attached to the exact ticket, note or conversation they belonged to.',
      ),
    },
    {
      icon: 'video',
      title: both('Video migration'),
      desc: both(
        'Screen recordings and video evidence move with the record, not as a separate archive.',
      ),
    },
    {
      icon: 'message',
      title: both('Complete conversation history'),
      desc: both('Replies, notes, worklogs and inline images, in their original order.'),
    },
    {
      icon: 'sliders',
      title: both('Accurate field mapping'),
      desc: both(
        'Standard and custom fields, statuses, priorities, categories, technicians and groups mapped to your SDP setup.',
      ),
    },
    {
      icon: 'clock',
      title: both('Original timestamps and ownership'),
      desc: both(
        'Created, updated and closed dates and the original requester and technician are preserved.',
      ),
    },
    {
      icon: 'link',
      title: both('Relationships kept intact'),
      desc: both('Links between requests, problems, changes, assets and users carry over.'),
    },
    {
      icon: 'check',
      title: both('Zero-leakage validation'),
      desc: both(
        'Record counts, file counts and spot checks compared between source and SDP after every run.',
      ),
    },
    {
      icon: 'refresh',
      title: both('Trial, full and delta runs'),
      desc: both(
        'Test on a sample, migrate everything, then catch up on records created during cutover.',
      ),
    },
    {
      icon: 'lock',
      title: both('Secure transfer'),
      desc: both('Data moves directly between your systems, under your control.'),
    },
  ],
  audience: audiencePlaceholder(migrationToolsMeta.name),
  docs: {
    gettingStarted: { en: [], ar: [] },
    groups: [],
    modules: [],
  },
  useCases: {
    lead: {
      en: 'Where teams use SDP Migration Tool.',
      ar: 'أين تستخدم الفرق أدوات الترحيل.',
    },
    items: [
      {
        icon: 'database',
        title: { en: 'Replacing a legacy system', ar: 'استبدال نظام قديم' },
        desc: {
          en: 'Move years of records into a new platform without re-keying.',
          ar: 'انقل سنوات من السجلات إلى منصة جديدة دون إعادة إدخال.',
        },
        outcomes: {
          en: ['Mapped and cleaned data', 'Validation report per run', 'A tested cut-over plan'],
          ar: ['بيانات مربوطة ومنقّاة', 'تقرير تحقق لكل تشغيل', 'خطة انتقال مُختبرة'],
        },
      },
      {
        icon: 'file',
        title: { en: 'From spreadsheets to a database', ar: 'من الجداول إلى قاعدة بيانات' },
        desc: {
          en: 'Bring scattered spreadsheets into one structured, trusted store.',
          ar: 'اجمع الجداول المتفرقة في مخزن واحد منظم وموثوق.',
        },
        outcomes: {
          en: [
            'Duplicates found and merged',
            'Consistent field formats',
            'Clear ownership of data',
          ],
          ar: ['اكتشاف التكرارات ودمجها', 'صيغ حقول موحدة', 'مسؤولية واضحة عن البيانات'],
        },
      },
    ],
  },
  upcoming: {
    lead: {
      en: 'What we are working on next for SDP Migration Tool. Priorities may change as we learn from customers.',
      ar: 'ما نعمل عليه لاحقًا في أدوات الترحيل. قد تتغير الأولويات بحسب ملاحظات العملاء.',
    },
    items: [
      {
        status: 'dev',
        icon: 'activity',
        title: { en: 'Live progress view', ar: 'عرض التقدم المباشر' },
        desc: {
          en: 'Watch each table move, with errors as they happen.',
          ar: 'تابع نقل كل جدول مع الأخطاء لحظة حدوثها.',
        },
      },
      {
        status: 'planned',
        icon: 'sliders',
        title: { en: 'Visual field mapping', ar: 'ربط الحقول بصريًا' },
        desc: {
          en: 'Map old fields to new ones by dragging, with previews.',
          ar: 'اربط الحقول القديمة بالجديدة بالسحب مع معاينة.',
        },
      },
      {
        status: 'exploring',
        icon: 'zap',
        title: { en: 'Incremental sync', ar: 'مزامنة تدريجية' },
        desc: {
          en: 'Keep old and new systems in step during a long transition.',
          ar: 'أبقِ النظامين القديم والجديد متزامنين خلال فترة انتقال طويلة.',
        },
      },
    ],
  },
  pricing,
  api,
  releases,
  migration,
};
