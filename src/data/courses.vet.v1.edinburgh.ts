/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF EDINBURGH, VETERINARY MEDICINE BVM&S (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { course, offer } from './builders';

const URL = 'https://study.ed.ac.uk/programmes/undergraduate/356-veterinary-medicine-5-year-programme';

export const vetV1Edinburgh: Course = course({
  slug: 'edinburgh-veterinary-medicine-bvms',
  universityId: 'edinburgh',
  name: 'Veterinary Medicine',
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
  awardLabel: 'BVM&S',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Veterinary Medicine (5-year programme) BVM&S - Undergraduate programmes | The University of Edinburgh',
  identityNote: 'Edinburgh’s programme page, read on 2026-12-01, gives “Year of entry: 2027”, “UCAS Code D100” and “5 years”.',
  cycleNote: 'The page gives “Year of entry: 2027”. Requirements read in a rendered page with each A-level option selected.',
  raw: 'AAA in one set of exams. Chemistry at A. Biology at A.',
  offers: [
    offer({ label: 'Standard requirements', gradeProfile: 'AAA', required: [['Chemistry', 'A'], ['Biology', 'A']], rawText: 'AAA in one set of exams. Chemistry at A. Biology at A.' }),
    offer({ label: 'Widening access requirements', gradeProfile: 'AAB', isContextual: true, required: [['Chemistry', 'A'], ['Biology', 'A']], rawText: 'AAB in one set of exams. Chemistry at A. Biology at A.' }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'not-stated',
  contextual: { availability: 'yes', details: 'AAB in one set of exams, still with Chemistry and Biology at A, for widening access applicants.' },
  gcse: 'English at B or 6.',
  notes: 'A BTEC National Extended Certificate in Applied Human Biology at D is accepted in place of A-level Biology.',
});
