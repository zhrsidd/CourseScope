/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — ROYAL VETERINARY COLLEGE, BVetMed (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { atLeastAt, course, offer } from './builders';

const URL = 'https://www.rvc.ac.uk/study/undergraduate/bachelor-of-veterinary-medicine';

export const vetV1Rvc: Course = course({
  slug: 'rvc-veterinary-medicine-bvetmed',
  universityId: 'rvc',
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
  awardLabel: 'BVetMed (Hons)',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Bachelor of Veterinary Medicine - Undergraduate - Study - Royal Veterinary College',
  identityNote: 'The Royal Veterinary College’s course page, read on 2026-12-01, gives “UCAS Code: D100”, “Qualification: BVetMed (Hons)” and “Five years full-time”.',
  cycleNote: 'The course page does not print an entry year beside the requirements; its widening participation criteria are titled “2026 entry onwards”.',
  raw: 'AAA in three A Level subjects: Biology at grade A, Chemistry at grade A, A third subject of your choice. The third A Level subject should not overlap with Biology or Chemistry, and cannot be General Studies. A* grades are not required.',
  offers: [
    offer({ label: 'Standard offer', gradeProfile: 'AAA', required: [['Biology', 'A'], ['Chemistry', 'A']], rawText: 'AAA in three A Level subjects: Biology at grade A, Chemistry at grade A, a third subject of your choice.' }),
    offer({
      label: 'Contextual offer',
      gradeProfile: 'ABB',
      isContextual: true,
      required: ['Biology', 'Chemistry'],
      constraints: [atLeastAt(['Biology', 'Chemistry'], 'A', 1, 'An A in Biology or Chemistry.')],
      rawText: 'Offers of ABB (with an A in Biology or Chemistry) will be made to those meeting certain Widening Participation (WP) criteria.',
    }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'yes',
  interviewNote: 'The requirements are those needed “to be considered for interview”.',
  contextual: { availability: 'yes', details: 'ABB with an A in Biology or Chemistry, for applicants meeting the RVC’s widening participation criteria.' },
  gcse: 'GCSE requirements apply; see the RVC course page.',
  notes: 'The third A-level must not overlap with Biology or Chemistry and cannot be General Studies. A* grades give no advantage. A pass in the science practical is required. Restrictions apply to resits.',
});
