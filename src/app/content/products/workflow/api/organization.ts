import type { ApiEndpoint, ApiGroup } from '../../../types';
import { both, field, query, resultFields } from './shared';

const getAll = query('getall', 'boolean', false, 'true to include inactive items.');

const wrapped = (items: string) => `{
  "value": [
${items}
  ],
  "exception": null,
  "message": null,
  "isSuccess": true,
  "hasValidationError": false
}`;

const positionList = (
  id: string,
  path: string,
  title: string,
  what: string,
  items: string,
): ApiEndpoint => ({
  id,
  method: 'GET',
  path,
  title: both(title),
  summary: both(`Lists the ${what}.`),
  auth: 'token',
  params: [getAll],
  response: wrapped(items),
  fields: [
    field('value[].id', 'integer', 'The item’s ID.'),
    field('value[].name', 'string', 'Name.'),
    field('value[].isDeleted', 'boolean', 'true when inactive.'),
    ...resultFields,
  ],
});

export const organization: ApiGroup = {
  id: 'organization',
  icon: 'briefcase',
  title: both('Organization'),
  endpoints: [
    {
      id: 'list-regions',
      method: 'GET',
      path: '/Region',
      title: both('List regions'),
      summary: both('Lists the regions of the organization.'),
      auth: 'token',
      params: [getAll],
      response: wrapped(`    { "id": 1, "name": "Egypt", "isDeleted": false },
    { "id": 501, "name": "Saudi Arabia", "isDeleted": false }`),
      fields: [
        field('value[].id', 'integer', 'The region’s ID.'),
        field('value[].name', 'string', 'Region name.'),
        field('value[].isDeleted', 'boolean', 'true when inactive.'),
        ...resultFields,
      ],
    },
    {
      id: 'list-sites',
      method: 'GET',
      path: '/Site/getAll',
      title: both('List sites'),
      summary: both('Lists the sites of a region.'),
      auth: 'token',
      params: [query('regionID', 'integer', true, 'The region.'), getAll],
      example: '/Site/getAll?regionID=1',
      response: wrapped(`    {
      "id": 1,
      "name": "Cairo",
      "regionID": 1,
      "isDeleted": false,
      "siteDescription": null
    }`),
      fields: [
        field('value[].id', 'integer', 'The site’s ID.'),
        field('value[].name', 'string', 'Site name.'),
        field('value[].regionID', 'integer', 'The region it belongs to.'),
        field('value[].siteDescription', 'string | null', 'Description.'),
        field('value[].isDeleted', 'boolean', 'true when inactive.'),
        ...resultFields,
      ],
    },
    {
      id: 'list-departments',
      method: 'GET',
      path: '/Department/List',
      title: both('List departments'),
      summary: both('Lists the departments of the organization.'),
      auth: 'token',
      params: [getAll],
      response: wrapped(`    {
      "departmentID": 2,
      "departmentName": "Accounting",
      "departmentDescription": null,
      "isDeleted": false,
      "creationDate": null
    }`),
      fields: [
        field('value[].departmentID', 'integer', 'The department’s ID.'),
        field('value[].departmentName', 'string', 'Department name.'),
        field('value[].isDeleted', 'boolean', 'true when inactive.'),
        ...resultFields,
      ],
    },
    {
      id: 'list-site-departments',
      method: 'POST',
      path: '/User/SiteDepartments',
      title: both('List a site’s departments'),
      summary: both('Lists the departments assigned to a site.'),
      auth: 'token',
      params: [query('siteID', 'integer', true, 'The site.')],
      example: '/User/SiteDepartments?siteID=1',
      response: `[
  { "key": 2, "value": "Accounting" },
  { "key": 4, "value": "Marketing" }
]`,
      fields: [
        field('[].key', 'integer', 'The department’s ID.'),
        field('[].value', 'string', 'Department name.'),
      ],
    },
    positionList(
      'list-positions',
      '/Position/getAll',
      'List positions',
      'positions',
      `    { "id": 1, "name": "Accountant", "isDeleted": false, "creationDate": null }`,
    ),
    positionList(
      'list-position-levels',
      '/PositionLevel/getAll',
      'List position levels',
      'position levels',
      `    { "id": 3, "name": "Senior", "isDeleted": false, "creationDate": null }`,
    ),
    {
      id: 'list-country-codes',
      method: 'GET',
      path: '/User/Codes',
      title: both('List country codes'),
      summary: both('Lists the country codes used for mobile numbers.'),
      auth: 'none',
      response: `[
  { "id": 3, "countryName": "Egypt", "code": "+20", "icon": null }
]`,
      fields: [
        field('[].id', 'integer', 'The country code’s ID.'),
        field('[].countryName', 'string', 'Country.'),
        field('[].code', 'string', 'Dialing code.'),
      ],
    },
  ],
};
