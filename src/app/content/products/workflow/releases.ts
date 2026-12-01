import type { Release } from '../../types';

export const releases: readonly Release[] = [
  {
    version: '3.7',
    date: '2026-12-30',
    title: {
      en: 'Mobile app, configurable dashboard and request management',
      ar: 'تطبيق الجوال ولوحة معلومات قابلة للتخصيص وإدارة الطلبات',
    },
    notes: [
      { tag: 'new', text: { en: 'Mobile app.', ar: 'تطبيق الجوال.' } },
      { tag: 'new', text: { en: 'Configurable dashboard.', ar: 'لوحة معلومات قابلة للتخصيص.' } },
      { tag: 'new', text: { en: 'Bulk request management.', ar: 'إدارة الطلبات المجمّعة.' } },
      { tag: 'new', text: { en: 'Scheduled request management.', ar: 'إدارة الطلبات المجدولة.' } },
      {
        tag: 'improved',
        text: { en: 'More clarification across the system.', ar: 'توضيح أكبر في النظام.' },
      },
      { tag: 'improved', text: { en: 'Configurable states.', ar: 'حالات قابلة للتخصيص.' } },
      {
        tag: 'fixed',
        text: { en: 'SLA based on the region.', ar: 'اتفاقية مستوى الخدمة حسب المنطقة.' },
      },
      { tag: 'fixed', text: { en: 'Dynamic reports.', ar: 'التقارير الديناميكية.' } },
    ],
  },
];
