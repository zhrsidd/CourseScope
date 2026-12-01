/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF NOTTINGHAM, VETERINARY MEDICINE AND SURGERY (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { course, offer } from './builders';

const URL = 'https://www.nottingham.ac.uk/studywithus/ugstudy/courses/UG/2027/Veterinary-Medicine-and-Surgery-BVM-BVS-with-BVMedSci-BVMBVS.html';

export const vetV1Nottingham: Course = course({
  slug: 'nottingham-veterinary-medicine-surgery-bvmbvs',
  universityId: 'nottingham',
  name: 'Veterinary Medicine and Surgery',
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
  awardLabel: 'BVM BVS with BVMedSci',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Veterinary Medicine and Surgery BVM BVS with BVMedSci | University of Nottingham',
  identityNote: 'Nottingham’s course page, read on 2026-12-01, gives “UCAS Code D100” and “5 years full-time”.',
  cycleNote: '“The entrance requirements listed apply to 2027 entry.”',
  raw: 'AAB. A in biology (or human biology) and chemistry. B in a third subject.',
  offers: [
    offer({
      label: 'Typical offer',
      gradeProfile: 'AAB',
      required: [['Biology', 'A'], ['Chemistry', 'A']],
      alternatives: { Biology: ['Human Biology'] },
      rawText: 'A in biology (or human biology) and chemistry. B in a third subject.',
    }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'not-stated',
  contextual: { availability: 'unknown', details: null },
  gcse: 'Five GCSEs at grade 7 (A), including Biology and Chemistry (or double science) and either Physics or Maths; Maths at 6 (B) and English Language at 4 (C).',
  notes: 'Nottingham also offers this degree with a Gateway Year and with a Preliminary Year; those are separate applications and are not included here.',
});
