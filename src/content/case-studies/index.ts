/*
 * Every finished case study, looked up by slug.
 * A project without an entry here still shows a placeholder page.
 */
import type { CaseStudy } from '../caseStudyTypes'
import { storeResources } from './store-resources'

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  [storeResources.slug]: storeResources,
}
