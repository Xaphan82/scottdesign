/*
 * Every case study, looked up by slug (the slug must match the project's slug in projects.ts).
 */
import type { CaseStudy } from '../caseStudyTypes'
import { eaglePrep } from './eagle-prep'
import { partnerHub } from './partner-hub'
import { playbuilder } from './playbuilder'
import { storeResources } from './store-resources'

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  [storeResources.slug]: storeResources,
  [playbuilder.slug]: playbuilder,
  [partnerHub.slug]: partnerHub,
  [eaglePrep.slug]: eaglePrep,
}
