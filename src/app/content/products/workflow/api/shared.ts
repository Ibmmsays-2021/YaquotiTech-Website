import type { ApiField, ApiParam, ApiParamIn, Text } from '../../../types';

/** The site is English only: the Arabic slots repeat the English text. */
export const both = (en: string): Text => ({ en, ar: en });

export const BASE_URL = 'https://{your-domain}/api';

const param =
  (where: ApiParamIn) =>
  (name: string, type: string, required: boolean, desc: string): ApiParam => ({
    name,
    type,
    required,
    desc: both(desc),
    in: where,
  });

export const path = param('path');
export const query = param('query');
export const body = param('body');
export const form = param('form');

export const field = (name: string, type: string, desc: string): ApiField => ({
  name,
  type,
  desc: both(desc),
});

export const requestId = path('requestId', 'integer', true, 'The request.');
export const stepId = path('stepId', 'integer', true, 'The request’s current step.');

export const pageNo = query('pageNo', 'integer', false, 'Page to return, starting at 0.');
export const pageSize = query('pageSize', 'integer', false, 'Items per page. Default 10.');

/** Paging fields around a list of `vmList` items. */
export const pageFields: readonly ApiField[] = [
  field('listCount', 'integer', 'Number of items on all pages.'),
  field('pageNo', 'integer', 'The page returned, starting at 0.'),
  field('pageSize', 'integer', 'Items per page.'),
  field('fromTo', 'string', 'The range of items on the page.'),
];

/** The wrapper around the organization lists. */
export const resultFields: readonly ApiField[] = [
  field('isSuccess', 'boolean', 'Whether the call succeeded.'),
  field('message', 'string | null', 'A message to show to people, if any.'),
];
