import { RenderMode, type ServerRoute } from '@angular/ssr';
import { PRODUCTS, productById } from './content/products';
import { SERVICES } from './content/services';
import { LANGS, isGuideModule } from './content/types';

/**
 * Every page is prerendered to static HTML for each language. Routes with parameters list their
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

export const serverRoutes: ServerRoute[] = [
  pages(''),
  ...LANGS.flatMap((l): ServerRoute[] => [
    // company site
    pages(l),
    pages(`${l}/products`),
    pages(`${l}/products/request-hub`),
    pages(`${l}/products/migration-tools`),
    withParams(`${l}/products/:productId`, productIds),
    pages(`${l}/services`),
    withParams(`${l}/services/:serviceId`, () => SERVICES.map((s) => ({ serviceId: s.id }))),
    pages(`${l}/about`),
    pages(`${l}/contact`),
    pages(`${l}/not-found`),
    // product sites
    ...PRODUCT_PAGES.map((sub) => withParams(`${l}/systems/:productId${sub}`, productIds)),
    withParams(`${l}/systems/:productId/use-cases/:caseId`, useCaseParams),
    withParams(`${l}/systems/:productId/docs/:moduleId`, moduleParams),
    withParams(`${l}/systems/:productId/docs/:moduleId/:pageId`, guidePageParams),
    withParams(`${l}/systems/:productId/apis/:endpointId`, endpointParams),
    // old URLs (redirect pages)
    pages(`${l}/solutions`),
    pages(`${l}/solutions/workflow`),
    pages(`${l}/solutions/sdb`),
    pages(`${l}/docs`),
    pages(`${l}/docs/workflow`),
    withParams(`${l}/docs/workflow/:moduleId`, modulesOf('workflow')),
    pages(`${l}/docs/sdb`),
    withParams(`${l}/docs/sdb/:moduleId`, () => OLD_SDB_MODULES.map((moduleId) => ({ moduleId }))),
    pages(`${l}/systems/workflow/demo`),
    pages(`${l}/systems/sdb/demo`),
    pages(`${l}/systems/sdb`),
    pages(`${l}/products/custom-portal-sdb`),
    pages(`${l}/systems/request-hub`),
    pages(`${l}/systems/migration-tools`),
    withParams(`${l}/systems/migration-tools/:page`, () => OLD_PAGES.map((page) => ({ page }))),
    withParams(`${l}/systems/migration-tools/:page/:id`, () =>
      (productById('migration-tools')?.api.groups ?? [])
        .flatMap((g) => g.endpoints)
        .map((e) => ({ page: 'apis', id: e.id })),
    ),
    pages(`${l}/systems/custom-portal-sdb`),
    withParams(`${l}/systems/custom-portal-sdb/:page`, () => OLD_PAGES.map((page) => ({ page }))),
    withParams(`${l}/systems/custom-portal-sdb/:page/:id`, () => [
      ...OLD_SDB_MODULES.map((id) => ({ page: 'docs', id })),
      ...OLD_SDB_ENDPOINTS.map((id) => ({ page: 'apis', id })),
    ]),
    withParams(`${l}/systems/sdb/:page`, () => [{ page: 'use-cases' }, { page: 'upcoming' }]),
  ]),
  // Anything else (unknown URLs) renders in the browser and shows the not-found page.
  { path: '**', renderMode: RenderMode.Client },
];
