import { inject } from '@angular/core';
import type { CanActivateFn, CanMatchFn, Route, Routes } from '@angular/router';
import { I18n } from './core/i18n';

// Lazy page components (each becomes its own chunk).
const companyShell = () => import('./layouts/company-shell').then((m) => m.CompanyShell);
const productShell = () => import('./layouts/product-shell').then((m) => m.ProductShell);
const home = () => import('./features/company/home-page').then((m) => m.HomePage);
const products = () => import('./features/company/products-page').then((m) => m.ProductsPage);
const productOverview = () =>
  import('./features/company/product-overview-page').then((m) => m.ProductOverviewPage);
// Products with one page: they load without the documentation of the others.
const requestHub = () =>
  import('./features/company/request-hub-page').then((m) => m.RequestHubPage);
const migrationTool = () =>
  import('./features/company/migration-page').then((m) => m.MigrationPage);
const services = () => import('./features/company/services-page').then((m) => m.ServicesPage);
const service = () => import('./features/company/service-page').then((m) => m.ServicePage);
const about = () => import('./features/company/about-page').then((m) => m.AboutPage);
const notFound = () => import('./features/company/not-found-page').then((m) => m.NotFoundPage);

/** Sets the language before any page renders (so prerendered HTML has the right lang/dir). */
const useEnglish: CanActivateFn = () => {
  inject(I18n).use('en');
  return true;
};

/** Only known products get a product site; content is loaded lazily so it stays out of the main bundle. */
const knownProduct: CanMatchFn = (_route, segments) =>
  import('./content/products/catalog').then((m) => {
    const meta = m.productMetaById(segments[1]?.path ?? '');
    return !!meta && !meta.onePage;
  });

/**
 * Old URLs from the previous site → new URLs. They all began with /en (the site had a language
 * folder), so they live under it. Prerendered as redirect pages; the same list is turned into real
 * 301s for Azure SWA / IIS by scripts/sitemap.mjs.
 */
function legacyRedirects(): Routes {
  const hub = '/products/request-hub';
  const migration = '/products/migration-tools';
  return [
    { path: 'solutions', pathMatch: 'full', redirectTo: '/products' },
    { path: 'solutions/workflow', pathMatch: 'full', redirectTo: '/products/workflow' },
    { path: 'solutions/sdb', pathMatch: 'full', redirectTo: hub },
    { path: 'docs', pathMatch: 'full', redirectTo: '/products' },
    { path: 'docs/workflow', pathMatch: 'full', redirectTo: '/systems/workflow/docs' },
    {
      path: 'docs/workflow/:moduleId',
      pathMatch: 'full',
      redirectTo: '/systems/workflow/docs/:moduleId',
    },
    { path: 'docs/sdb', pathMatch: 'full', redirectTo: hub },
    { path: 'docs/sdb/:moduleId', pathMatch: 'full', redirectTo: hub },
    {
      path: 'systems/workflow/demo',
      pathMatch: 'full',
      redirectTo: '/contact?topic=workflow&intent=demo',
    },
    {
      path: 'systems/sdb/demo',
      pathMatch: 'full',
      redirectTo: '/contact?topic=request-hub&intent=demo',
    },
    { path: 'systems/sdb', pathMatch: 'full', redirectTo: hub },
    { path: 'systems/sdb/:page', pathMatch: 'full', redirectTo: hub },
    // The product that the request hub replaced.
    { path: 'products/custom-portal-sdb', pathMatch: 'full', redirectTo: hub },
    { path: 'systems/custom-portal-sdb', pathMatch: 'full', redirectTo: hub },
    { path: 'systems/custom-portal-sdb/:page', pathMatch: 'full', redirectTo: hub },
    { path: 'systems/custom-portal-sdb/:page/:id', pathMatch: 'full', redirectTo: hub },
    { path: 'systems/request-hub', pathMatch: 'full', redirectTo: hub },
    // Off until its pages have real content.
    { path: 'systems/migration-tools', pathMatch: 'full', redirectTo: migration },
    { path: 'systems/migration-tools/:page', pathMatch: 'full', redirectTo: migration },
    { path: 'systems/migration-tools/:page/:id', pathMatch: 'full', redirectTo: migration },
  ];
}

/** Every page of the site; under /en each one redirects to the same page without it. */
export const SITE_PATHS = [
  'products',
  'products/request-hub',
  'products/migration-tools',
  'products/:productId',
  'services',
  'services/:serviceId',
  'about',
  'contact',
  'systems/:productId',
  'systems/:productId/docs',
  'systems/:productId/docs/:moduleId',
  'systems/:productId/docs/:moduleId/:pageId',
  'systems/:productId/use-cases',
  'systems/:productId/use-cases/:caseId',
  'systems/:productId/upcoming',
  'systems/:productId/pricing',
  'systems/:productId/apis',
  'systems/:productId/apis/:endpointId',
  'systems/:productId/release-notes',
] as const;

/** Moves a path of the old /en or /ar folders to the root, keeping its query and fragment. */
const toRoot = ({
  url,
  queryParams,
  fragment,
}: {
  url: { path: string }[];
  queryParams: Record<string, string | string[]>;
  fragment: string | null;
}): string => {
  const rest = url
    .slice(1)
    .map((s) => s.path)
    .join('/');
  const query = new URLSearchParams(
    Object.entries(queryParams).flatMap(([k, v]) =>
      (Array.isArray(v) ? v : [v]).map((x) => [k, x]),
    ),
  ).toString();
  return `/${rest}${query ? `?${query}` : ''}${fragment ? `#${fragment}` : ''}`;
};

/** The old language folder: its old addresses go to their new pages, everything else loses "/en". */
const oldEnglishFolder: Route = {
  path: 'en',
  children: [
    { path: '', pathMatch: 'full', redirectTo: '/' },
    ...legacyRedirects(),
    ...SITE_PATHS.map((path): Route => ({ path, pathMatch: 'full', redirectTo: `/${path}` })),
    { path: 'not-found', pathMatch: 'full', redirectTo: '/not-found' },
  ],
};

function site(): Route {
  return {
    path: '',
    canActivate: [useEnglish],
    children: [
      {
        path: 'systems/:productId',
        canMatch: [knownProduct],
        loadComponent: productShell,
        children: [
          {
            path: '',
            loadComponent: () =>
              import('./features/product/product-home-page').then((m) => m.ProductHomePage),
          },
          {
            path: 'docs',
            loadComponent: () =>
              import('./features/product/docs-index-page').then((m) => m.DocsIndexPage),
          },
          {
            path: 'docs/:moduleId',
            loadComponent: () => import('./features/product/docs-page').then((m) => m.DocsPage),
          },
          {
            // A page of a module's user guide: concepts, a how-to group, reference, troubleshooting.
            path: 'docs/:moduleId/:pageId',
            loadComponent: () => import('./features/product/docs-page').then((m) => m.DocsPage),
          },
          {
            path: 'use-cases',
            loadComponent: () =>
              import('./features/product/use-cases-page').then((m) => m.UseCasesPage),
          },
          {
            path: 'use-cases/:caseId',
            loadComponent: () =>
              import('./features/product/use-case-page').then((m) => m.UseCasePage),
          },
          {
            path: 'upcoming',
            loadComponent: () =>
              import('./features/product/upcoming-page').then((m) => m.UpcomingPage),
          },
          {
            path: 'pricing',
            loadComponent: () =>
              import('./features/product/pricing-page').then((m) => m.PricingPage),
          },
          {
            path: 'apis',
            loadComponent: () => import('./features/product/apis-page').then((m) => m.ApisPage),
          },
          {
            path: 'apis/:endpointId',
            loadComponent: () =>
              import('./features/product/api-endpoint-page').then((m) => m.ApiEndpointPage),
          },
          {
            path: 'release-notes',
            loadComponent: () =>
              import('./features/product/release-notes-page').then((m) => m.ReleaseNotesPage),
          },
          { path: '**', loadComponent: notFound, data: { standalone: true } },
        ],
      },
      {
        path: '',
        loadComponent: companyShell,
        children: [
          { path: '', loadComponent: home },
          { path: 'products', loadComponent: products },
          { path: 'products/request-hub', loadComponent: requestHub },
          { path: 'products/migration-tools', loadComponent: migrationTool },
          { path: 'products/:productId', loadComponent: productOverview },
          { path: 'services', loadComponent: services },
          { path: 'services/:serviceId', loadComponent: service },
          { path: 'about', loadComponent: about },
          // Old /contact links: home page with the "Get in touch" dialog opened on load.
          { path: 'contact', loadComponent: home, data: { openContact: true } },
          { path: 'not-found', loadComponent: notFound, data: { standalone: true } },
          { path: '**', loadComponent: notFound, data: { standalone: true } },
        ],
      },
    ],
  };
}

export const routes: Routes = [
  oldEnglishFolder,
  // Any other old /en or /ar address (the site once had an Arabic copy): the same page at the root.
  {
    matcher: (segments) =>
      segments[0]?.path === 'en' || segments[0]?.path === 'ar' ? { consumed: segments } : null,
    redirectTo: toRoot,
  },
  site(),
];
