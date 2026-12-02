import { RenderMode, type ServerRoute } from '@angular/ssr';
import { PRODUCTS, productById } from './content/products';
import { SERVICES } from './content/services';
import { isGuideModule } from './content/types';

/**
 * Every page is prerendered to static HTML. Routes with parameters list their
 * values here; they are generated from the content, so a new product or module is picked up
 * automatically.
 */
const pages = (path: string): ServerRoute => ({ path, renderMode: RenderMode.Prerender });
const withParams = (path: string, params: () => Record<string, string>[]): ServerRoute => ({
  path,
  renderMode: RenderMode.Prerender,
  getPrerenderParams: async () => params(),
});

/** Products with a site of their own. */
const SITES = PRODUCTS.filter((p) => !p.onePage);
const productIds = () => SITES.map((p) => ({ productId: p.id }));
const moduleParams = () =>
  SITES.flatMap((p) => p.docs.modules.map((m) => ({ productId: p.id, moduleId: m.id })));
/** The sub-pages of every user guide (its landing page is the module route above). */
const guidePageParams = () =>
  SITES.flatMap((p) =>
    p.docs.modules
      .filter(isGuideModule)
      .flatMap((m) =>
        m.guide.pages
          .filter((pg) => pg.id)
          .map((pg) => ({ productId: p.id, moduleId: m.id, pageId: pg.id })),
      ),
  );
const endpointParams = () =>
  SITES.flatMap((p) =>
    p.api.groups.flatMap((g) => g.endpoints.map((e) => ({ productId: p.id, endpointId: e.id }))),
  );
const useCaseParams = () =>
  SITES.flatMap((p) => (p.useCases.stories ?? []).map((s) => ({ productId: p.id, caseId: s.id })));
const modulesOf = (id: string) => () =>
  (productById(id)?.docs.modules ?? []).map((m) => ({ moduleId: m.id }));

/** Pages of the product that the request hub replaced; they redirect to it. */
const OLD_SDB_MODULES = [
  'data-modeling',
  'connectors',
  'query-api',
  'security-access',
  'backup-recovery',
  'monitoring-audit',
  'migration-sync',
];
const OLD_SDB_ENDPOINTS = ['list-pages', 'update-page', 'list-submissions'];
const OLD_PAGES = ['docs', 'use-cases', 'upcoming', 'pricing', 'apis', 'release-notes'];

const PRODUCT_PAGES = [
  '',
  '/docs',
  '/use-cases',
  '/upcoming',
  '/pricing',
  '/apis',
  '/release-notes',
];

/** The pages of the site, at `base` ('' for the site itself, 'en' for its old addresses). */
function sitePages(base: string): ServerRoute[] {
  const at = (path: string) => [base, path].filter(Boolean).join('/');
  return [
    // company site
    pages(at('')),
    pages(at('products')),
    pages(at('products/request-hub')),
    pages(at('products/migration-tools')),
    withParams(at('products/:productId'), productIds),
    pages(at('services')),
    withParams(at('services/:serviceId'), () => SERVICES.map((s) => ({ serviceId: s.id }))),
    pages(at('about')),
    pages(at('contact')),
    pages(at('not-found')),
    // product sites
    ...PRODUCT_PAGES.map((sub) => withParams(at(`systems/:productId${sub}`), productIds)),
    withParams(at('systems/:productId/use-cases/:caseId'), useCaseParams),
    withParams(at('systems/:productId/docs/:moduleId'), moduleParams),
    withParams(at('systems/:productId/docs/:moduleId/:pageId'), guidePageParams),
    withParams(at('systems/:productId/apis/:endpointId'), endpointParams),
  ];
}

export const serverRoutes: ServerRoute[] = [
  ...sitePages(''),
  // The old /en addresses: redirect pages to the same page at the root.
  ...sitePages('en'),
  // Older addresses of the previous site (redirect pages to their new pages).
  pages('en/solutions'),
  pages('en/solutions/workflow'),
  pages('en/solutions/sdb'),
  pages('en/docs'),
  pages('en/docs/workflow'),
  withParams('en/docs/workflow/:moduleId', modulesOf('workflow')),
  pages('en/docs/sdb'),
  withParams('en/docs/sdb/:moduleId', () => OLD_SDB_MODULES.map((moduleId) => ({ moduleId }))),
  pages('en/systems/workflow/demo'),
  pages('en/systems/sdb/demo'),
  pages('en/systems/sdb'),
  pages('en/products/custom-portal-sdb'),
  pages('en/systems/request-hub'),
  pages('en/systems/migration-tools'),
  withParams('en/systems/migration-tools/:page', () => OLD_PAGES.map((page) => ({ page }))),
  withParams('en/systems/migration-tools/:page/:id', () =>
    (productById('migration-tools')?.api.groups ?? [])
      .flatMap((g) => g.endpoints)
      .map((e) => ({ page: 'apis', id: e.id })),
  ),
  pages('en/systems/custom-portal-sdb'),
  withParams('en/systems/custom-portal-sdb/:page', () => OLD_PAGES.map((page) => ({ page }))),
  withParams('en/systems/custom-portal-sdb/:page/:id', () => [
    ...OLD_SDB_MODULES.map((id) => ({ page: 'docs', id })),
    ...OLD_SDB_ENDPOINTS.map((id) => ({ page: 'apis', id })),
  ]),
  withParams('en/systems/sdb/:page', () => [{ page: 'use-cases' }, { page: 'upcoming' }]),
  // Anything else (unknown URLs) renders in the browser and shows the not-found page.
  { path: '**', renderMode: RenderMode.Client },
];
