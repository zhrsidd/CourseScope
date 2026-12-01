/**
 * ---------------------------------------------------------------------------
 *  VETERINARY MEDICINE, BATCH V1 — UNIVERSITY OF SURREY, VETERINARY MEDICINE AND SCIENCE BVMSci (D100)
 *  Read from the university's own pages on 2026-12-01. Research note:
 *  research/veterinary-v1.md (verbatim quotes for every field below).
 * ---------------------------------------------------------------------------
 */

import type { Course } from '@/types';
import { course, offer } from './builders';

const URL = 'https://www.surrey.ac.uk/undergraduate/veterinary-medicine-and-science';

export const vetV1Surrey: Course = course({
  slug: 'surrey-veterinary-medicine-science-bvmsci',
  universityId: 'surrey',
  name: 'Veterinary Medicine and Science',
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
  awardLabel: 'BVMSci (Hons)',
  years: 5,
  officialUrl: URL,
  sourceUrl: URL,
  sourceTitle: 'Veterinary Medicine and Science BVMSci (Hons) degree course 2027 entry | University of Surrey',
  identityNote: 'Surrey’s course page, read on 2026-12-01, gives “BVMSci (Hons) — 2027 entry”, “UCAS code D100” and “5 years”.',
  cycleNote: 'The page is titled “2027 entry” with a September 2027 start.',
  raw: 'BVMSci (Hons): AAA. Required subjects: Biology and Chemistry.',
  offers: [
    offer({ label: 'Typical offer', gradeProfile: 'AAA', required: [['Biology', 'A'], ['Chemistry', 'A']], rawText: 'AAA. Required subjects: Biology and Chemistry.' }),
  ],
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'not-stated',
  interviewNote: 'Shortlisting includes an online questionnaire; the page does not describe an interview.',
  contextual: { availability: 'no', details: 'Contextual applicants are directed to the separate Veterinary Medicine Foundation Year; no reduced BVMSci offer is printed.' },
  gcse: 'Five GCSEs at grade 7 (A), including Chemistry and Biology (or Double Science).',
  notes: 'WORK EXPERIENCE: “We do not require evidence of veterinary work experience as part of your application”, though animal-related experience is encouraged.',
});
