/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF LIVERPOOL, VETERINARY SCIENCE BVSc (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { course, manualReview, offer } from './builders';

const URL = 'https://www.liverpool.ac.uk/courses/veterinary-science-bvsc';

export const vetV1Liverpool: Course = course({
  slug: 'liverpool-veterinary-science-bvsc',
  universityId: 'liverpool',
  name: 'Veterinary Science',
  category: 'veterinary',
  sub: 'veterinary',
  degree: 'BVet',
  code: 'D100',
  year: '2027',
  fm: 'no-stated-preference',
  fmNote: 'Further Mathematics is not mentioned as a preference.',
  verification: 'verified',
  identityVerification: 'official-page',
  lastVerified: '2026-12-01',
  awardLabel: 'BVSc',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Veterinary Science BVSc | Courses | University of Liverpool',
  identityNote: 'Liverpool’s course page, read on 2026-12-01, gives “UCAS code D100” and “5 years”.',
  cycleNote: 'The page gives a 2027 start and “15 October 2026” as the application date.',
  raw: 'AAA including Biology (or Human Biology) and Chemistry. If Chemistry is not taken at A level, it must be taken at AS level (at grade B or above) and the second A level must be another academic science-related subject.',
  offers: [
    offer({
      label: 'Standard offer',
      gradeProfile: 'AAA',
      required: [['Biology', 'A'], ['Chemistry', 'A']],
      alternatives: { Biology: ['Human Biology'] },
      rawText: 'AAA including Biology (or Human Biology) and Chemistry.',
    }),
    offer({
      label: 'With Chemistry at AS level',
      gradeProfile: 'AAA',
      required: [['Biology', 'A']],
      alternatives: { Biology: ['Human Biology'] },
      constraints: [manualReview('Chemistry taken at AS level at grade B or above, with the second A-level another academic science-related subject. AS grades are not part of your profile, so this route cannot be checked here.')],
      rawText: 'If Chemistry is not taken at A level, it must be taken at AS level (at grade B or above) and the second A level must be another academic science-related subject.',
    }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'not-stated',
  contextual: { availability: 'yes', details: 'Eligible applicants may automatically qualify for up to a two-grade reduction; no specific reduced offer is printed.' },
  gcse: 'At least five GCSEs at grade 7 (A), including two sciences, with at least grade 6 (B) in English (Literature or Language) and Mathematics.',
  notes: 'WORK EXPERIENCE in both animal husbandry and a clinical veterinary setting is expected. A pass in the science practical is required for A-level sciences. An occupational health assessment is part of registration.',
});
