/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF BRISTOL, BVSc VETERINARY SCIENCE (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { atLeastAt, course, offer, oneOf } from './builders';

const SECOND = ['Biology', 'Physics', 'Mathematics', 'Further Mathematics'];
const URL = 'https://www.bristol.ac.uk/study/undergraduate/2027/vet-science/bvsc-veterinary-science/';

export const vetV1Bristol: Course = course({
  slug: 'bristol-veterinary-science-bvsc',
  universityId: 'bristol',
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
  years: null,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'BVSc Veterinary Science | Study at Bristol | University of Bristol',
  identityNote: 'Bristol’s 2027 course page, read on 2026-12-01, gives “UCAS (Code: D100)”. The duration was not captured, so none is recorded.',
  cycleNote: 'The page is headed “2027 entry”.',
  raw: 'AAA including Chemistry and one of Biology, Physics, Mathematics or Further Mathematics.',
  offers: [
    offer({
      label: 'Standard offer',
      gradeProfile: 'AAA',
      required: [['Chemistry', 'A']],
      constraints: [oneOf(SECOND, 'A', 'One of Biology, Physics, Mathematics or Further Mathematics.')],
      rawText: 'AAA including Chemistry and one of Biology, Physics, Mathematics or Further Mathematics.',
    }),
    offer({
      label: 'Contextual offer',
      gradeProfile: 'ABB',
      isContextual: true,
      required: [['Chemistry', 'B']],
      constraints: [oneOf(SECOND, 'B', 'One of Biology, Physics, Mathematics or Further Mathematics.'), atLeastAt(['Chemistry', ...SECOND], 'A', 1, 'AB in any order across Chemistry and the second subject.')],
      rawText: 'ABB including AB (in any order) in Chemistry and one of Biology, Physics, Mathematics or Further Mathematics.',
    }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'not-stated',
  contextual: { availability: 'yes', details: 'ABB including AB (in any order) in Chemistry and one of Biology, Physics, Mathematics or Further Mathematics.' },
  gcse: 'GCSE Mathematics and English at 4 (C), or equivalent.',
  notes: 'DEADLINE: “The closing date for Veterinary Science UCAS applications is 15 October” (no year printed). Use no more than four vet choices on UCAS. Graduates need a 2:1 plus BBB at A-level with Chemistry and one of the listed subjects.',
});
