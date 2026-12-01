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
      src: 'assets/clients/nupco.png',
      width: 267,
      height: 192,
      show: 62,
    },
    {
      name: 'Alibaba Cloud',
      src: 'assets/clients/alibaba-cloud.png',
      width: 872,
      height: 110,
      show: 26,
    },
    {
      name: 'Remat Riyadh',
      src: 'assets/clients/remat.png',
      width: 233,
      height: 192,
      show: 72,
    },
    {
      name: 'Arab National Bank',
      src: 'assets/clients/anb.png',
      width: 366,
      height: 192,
      show: 58,
    },
    {
      name: 'GPH',
      src: 'assets/clients/gph.png',
      width: 360,
      height: 192,
      show: 66,
    },
    { name: 'Acwa', src: 'assets/clients/acwa.png', width: 134, height: 192, show: 68 },
  ],
};
