// The categories of the Workflow use cases. The use cases themselves are pages in
// docs-src/workflow/use-cases: see scripts/use-cases.mjs.
import type { UseCaseCategory } from '../../types';

export const useCaseCategories: readonly UseCaseCategory[] = [
  {
    id: 'hr',
    icon: 'users',
    title: 'Human resources',
  },
  {
    id: 'it',
    icon: 'hdd',
    title: 'IT help desk',
  },
  {
    id: 'support',
    icon: 'inbox',
    title: 'Customer support',
  },
  {
    id: 'marketing',
    icon: 'image',
    title: 'Marketing',
  },
  {
    id: 'sales',
    icon: 'chart',
    title: 'Sales',
  },
];
