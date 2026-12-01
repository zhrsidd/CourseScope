/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF CAMBRIDGE, VETERINARY MEDICINE VetMB (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 *
 *  The accreditation warning on the page is carried into the cycle note and
 *  notes, so it is shown on the course page, not hidden in research.
 */

import type { Course } from '@/types';
import { course, offer, oneOf } from './builders';

const URL = 'https://www.undergraduate.study.cam.ac.uk/courses/veterinary-medicine-vetmb';

export const vetV1Cambridge: Course = course({
  slug: 'cambridge-veterinary-medicine-vetmb',
  universityId: 'cambridge',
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
  awardLabel: 'VetMB',
  years: 6,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Veterinary Medicine, VetMB | Undergraduate Study',
  identityNote: 'Cambridge’s course page, read on 2026-12-01, gives “UCAS code D100” and “VetMB 6 years, full-time”.',
  cycleNote: '“The entry requirements listed are for entry in 2027 or deferred entry in 2028.” Start date October 2027. IMPORTANT: Cambridge says the course will not enrol new students in October 2027 if RCVS accreditation is made terminal or revoked after the October 2026 visit.',
  raw: 'Minimum offer level A level: A*AA. To apply to any of our Colleges for Veterinary Medicine, you will need A levels/IB Higher Levels (or the equivalent) in: Chemistry; At least one of Biology, Mathematics, or Physics. Most applicants for Veterinary Medicine at Cambridge have at least three science/mathematics A levels.',
  minimumEntryStandard: 'A*AA',
  offers: [
    offer({
      label: 'Minimum offer level',
      gradeProfile: 'A*AA',
      required: ['Chemistry'],
      constraints: [oneOf(['Biology', 'Mathematics', 'Physics'], null, 'At least one of Biology, Mathematics or Physics.')],
      rawText: 'A*AA. Chemistry; at least one of Biology, Mathematics, or Physics.',
    }),
  ],
  test: 'esat',
  testRequirement: 'required',
  testDetails: 'All applicants for Veterinary Medicine take the Engineering and Science Admissions Test (ESAT) at an authorised centre, registering in advance.',
  testUrl: 'https://www.undergraduate.study.cam.ac.uk/apply/how/science-engineering-admission-test',
  interview: 'not-stated',
  interviewNote: 'The course page links to Cambridge’s general interview pages but does not describe a Veterinary Medicine interview.',
  contextual: { availability: 'unknown', details: null },
  gcse: 'No GCSE requirement is published on this course page.',
  notes: 'ACCREDITATION RISK: Cambridge expects an RCVS decision after a visit in October 2026. If accreditation is made terminal or revoked, the course will not enrol new students in October 2027; Cambridge says the outcome will be known before offers must be accepted. AGE: 18 by 1 March of year 1. You cannot apply if you have failed or been excluded from another veterinary school. Most Colleges set offers at A*AA but may ask for more; check your College. At least two weeks of vocational experience is recommended.',
});
