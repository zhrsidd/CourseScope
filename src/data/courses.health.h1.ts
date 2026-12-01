/**
 *  PHYSIOTHERAPY AND PHYSICIAN ASSOCIATE, BATCH H1 — read 2026-12-01.
 *  Research note: research/health-h1.md. Only pages actually read are recorded;
 *  most physician-associate degrees are postgraduate and are not listed.
 */

import type { Course } from '@/types';
import { course, offer } from './builders';

export const physioP1Liv: Course = course({
  slug: 'liverpool-physiotherapy-bsc',
  universityId: 'liverpool',
  name: 'Physiotherapy',
  category: 'physiotherapy',
  sub: 'physiotherapy',
  degree: 'BSc',
  awardLabel: 'BSc (Hons)',
  years: 3,
  code: 'B160',
  year: '2027',
  cycleNote: 'The page is the 2027 course page: “Start date: 27 September 2027”, “13 January 2027” deadline.',
  raw: 'A level: AAB. GCSE: A minimum of five GCSEs at grade 9-5 (A*-B) including maths, English language and a science. Where a science has been taken at A level (Chemistry, Biology, Geology or Physics), a pass in the Science practical of each subject will be required.',
  typicalOffer: 'AAB',
  offers: [
    offer({
      label: 'A level',
      gradeProfile: 'AAB',
      rawText: 'A level: AAB',
    }),
  ],
  fm: 'no-stated-preference',
  fmNote: 'Further Mathematics is not mentioned as a preference.',
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'yes',
  interviewNote: '“NHS Values will be assessed in all areas of an application including UCAS Personal Statement and at interview.”',
  contextual: { availability: 'yes', details: 'Up to a two-grade reduction for eligible applicants; no specific grades printed.' },
  gcse: 'A minimum of five GCSEs at grade 9-5 (A*-B) including maths, English language and a science.',
  verification: 'verified',
  identityVerification: 'official-page',
  identityNote: 'Liverpool’s 2027 course page, read on 2026-12-01, gives “UCAS code B160” and “Duration 3 years”.',
  officialUrl: 'https://www.liverpool.ac.uk/courses/physiotherapy-bsc-hons/2027',
  sourceUrl: 'https://www.liverpool.ac.uk/courses/physiotherapy-bsc-hons/2027',
  sourceTitle: 'Physiotherapy BSc (Hons) | Courses | University of Liverpool',
  lastVerified: '2026-12-01',
  notes: 'No A-level subject is required. A pass in the practical element of any A-level science taken is required. T Level in Health accepted at Distinction with an A in the core. DEADLINE: 13 January 2027 (UK).',
});

export const paP1Rea: Course = course({
  slug: 'reading-physician-associate-mpas',
  universityId: 'reading',
  name: 'Physician Associate Studies',
  category: 'physician-associate',
  sub: 'physician-associate',
  degree: 'Other',
  awardLabel: 'MPAS',
  years: 4,
  code: 'BB96',
  year: '2027',
  cycleNote: 'The page is the 2027/28 tab of Reading’s course page (“MPAS Physician Studies Associate - 2027/28”).',
  raw: 'A level offer: ABB including Biology and Chemistry. GCSE: Mathematics B (5). As part of the application process for this programme, you will be required to attend an interview.',
  typicalOffer: 'ABB',
  offers: [
    offer({
      label: 'A level',
      gradeProfile: 'ABB',
      required: ['Biology', 'Chemistry'],
      rawText: 'ABB including Biology and Chemistry',
    }),
  ],
  fm: 'no-stated-preference',
  fmNote: 'Further Mathematics is not mentioned as a preference.',
  test: 'unknown',
  testNote: 'No admissions test is mentioned on this course page. That is silence, not a published “no admissions test”.',
  interview: 'yes',
  interviewNote: '“As part of the application process for this programme, you will be required to attend an interview.”',
  contextual: { availability: 'yes', details: 'Reading says it makes contextual offers for all courses; no specific grades are printed on this page.' },
  gcse: 'Mathematics B (5).',
  verification: 'verified',
  identityVerification: 'official-page',
  identityNote: 'Reading’s 2027/28 course page, read on 2026-12-01, gives “UCAS code BB96” and “Full Time: 4 Years”.',
  officialUrl: 'https://www.reading.ac.uk/ready-to-study/study/subject-area/medical-sciences-ug/mpas-physician-associate-studies.aspx',
  sourceUrl: 'https://www.reading.ac.uk/ready-to-study/study/subject-area/medical-sciences-ug/mpas-physician-associate-studies.aspx',
  sourceTitle: 'MPAS Physician Studies Associate - 2027/28',
  lastVerified: '2026-12-01',
  notes: 'Years 3 and 4 align with the MSc Physician Associate course, with about 1,600 placement hours. The university notes some 2027/28 details are still being finalised.',
});

export const healthH1Courses: Course[] = [physioP1Liv, paP1Rea];
