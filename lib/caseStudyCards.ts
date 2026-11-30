// Card titles and capability tags for the case-study cards (homepage,
// /case-studies, sliders, mega menu). Both come from the case study data
// (lib/caseStudies.ts): the card title is the full title without its
// location, and the capability tags are the sub-services delivered.
import { ALL_CASE_STUDIES } from "./caseStudies";

export const CASE_STUDY_SHORT_TITLES: Record<string, string> = Object.fromEntries(ALL_CASE_STUDIES.map((c) => [c.slug, c.shortTitle]));

export const CASE_STUDY_CAPABILITIES: Record<string, string[]> = Object.fromEntries(ALL_CASE_STUDIES.map((c) => [c.slug, c.subServices.slice(0, 3)]));
