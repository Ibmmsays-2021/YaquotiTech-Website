// The clients shown on the company home page. Logos keep their own colours on transparent, trimmed to
// their edges, so they sit together as one line. Each has its own height: equal heights would make the
// wordmarks shout and the emblems vanish.
import type { Text } from './types';

export interface Client {
  readonly name: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
  /** Shown height, in pixels. */
  readonly show: number;
}

export const clients: { readonly title: Text; readonly items: readonly Client[] } = {
  title: { en: 'Our clients', ar: 'عملاؤنا' },
  items: [
    {
      name: 'NUPCO',
      src: 'assets/clients/nupco.webp',
      width: 267,
      height: 192,
      show: 62,
    },
    {
      name: 'Royal Commission for Makkah City and Holy Sites',
      src: 'assets/clients/rcmc.webp',
      width: 1038,
      height: 240,
      show: 54,
    },
    {
      name: 'Alibaba Cloud',
      src: 'assets/clients/alibaba-cloud.webp',
      width: 872,
      height: 110,
      show: 26,
    },
    {
      name: 'Remat Riyadh',
      src: 'assets/clients/remat.webp',
      width: 233,
      height: 192,
      show: 72,
    },
    {
      name: 'General Court of Audit',
      src: 'assets/clients/gca.webp',
      width: 914,
      height: 240,
      show: 60,
    },
    {
      name: 'Arab National Bank',
      src: 'assets/clients/anb.webp',
      width: 366,
      height: 192,
      show: 58,
    },
    {
      name: 'Dallah Health',
      src: 'assets/clients/dallah-health.webp',
      width: 655,
      height: 240,
      show: 60,
    },
    {
      name: 'GPH',
      src: 'assets/clients/gph.webp',
      width: 360,
      height: 192,
      show: 66,
    },
    {
      name: 'Al Istedamah Holding',
      src: 'assets/clients/al-istedamah.webp',
      width: 249,
      height: 240,
      show: 72,
    },
    { name: 'Acwa', src: 'assets/clients/acwa.webp', width: 134, height: 192, show: 68 },
  ],
};
