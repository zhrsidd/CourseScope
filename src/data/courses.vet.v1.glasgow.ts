/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF GLASGOW, VETERINARY MEDICINE & SURGERY BVMS (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { course, offer } from './builders';

const URL = 'https://www.gla.ac.uk/undergraduate/degrees/veterinarymedicine/';

export const vetV1Glasgow: Course = course({
  slug: 'glasgow-veterinary-medicine-bvms',
  universityId: 'glasgow',
  name: 'Veterinary Medicine & Surgery',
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
  awardLabel: 'BVMS',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'University of Glasgow - Undergraduate study - 2027 Degree programmes A‑Z - Veterinary Medicine & Surgery',
  identityNote: 'Glasgow’s 2027 degree page, read on 2026-12-01, lists “Veterinary Medicine & Surgery BVMS: D100 5 year degree”.',
  cycleNote: 'The page is in Glasgow’s 2027 Degree programmes A–Z.',
  raw: 'A-level Standard Entry Requirements: AAA. Additional requirements: A-levels Chemistry and Biology. GCSE English at Grade B or 5. Practical experience. Interview.',
  offers: [
    offer({ label: 'A-level standard entry requirements', gradeProfile: 'AAA', required: [['Chemistry', 'A'], ['Biology', 'A']], rawText: 'AAA. A-levels Chemistry and Biology.' }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'yes',
  interviewNote: 'Interview is listed among the A-level requirements.',
  contextual: { availability: 'unknown', details: 'Adjusted requirements are printed for Scottish Highers only.' },
  gcse: 'GCSE English at grade B or 5.',
  notes: 'PRACTICAL EXPERIENCE is required: applicants are expected to have livestock husbandry and animal handling experience and to have shadowed a vet; no set amount is specified. DEADLINE: “15th October for entry the following year.”',
});
