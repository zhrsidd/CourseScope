import type { Ranking, RankingNote } from '@/types';

/**
 * QS World University Rankings 2027, overall, for the universities in the catalogue.
 *
 * Read on 2026-12-07 from a saved copy of the TopUniversities.com ranking page, filtered to
 * Europe and United Kingdom, headed "Published on: 18 June 2026". Positions are copied as
 * printed: "=" marks a tie, and Keele is published as the band 801-850 only. Royal Veterinary
 * College and Hull York Medical School are not on that list, so they have no QS position.
 * Only the overall list was read; no QS subject ranking is recorded.
 */
const SOURCE_URL = 'https://www.topuniversities.com/world-university-rankings';
const SOURCE_TITLE = 'QS World University Rankings 2027 | TopUniversities.com';

function qs(universityId: string, rankText: string, rank: number): Ranking {
  return {
    id: `${universityId}--qs--overall--2027`,
    universityId,
    provider: 'QS World University Rankings',
    providerShort: 'QS',
    edition: 2027,
    category: 'overall',
    categoryLabel: 'Overall',
    rank,
    rankText,
    sourceUrl: SOURCE_URL,
    sourceTitle: SOURCE_TITLE,
    lastVerified: '2026-12-07',
    verificationStatus: 'verified',
    notes: rankText.includes('-')
      ? 'QS publishes this university only as a band; the lower bound is used for sorting.'
      : null,
  };
}

export const qsOverall2027: Ranking[] = [
  qs('imperial', '=2', 2),
  qs('oxford', '4', 4),
  qs('cambridge', '6', 6),
  qs('ucl', '=8', 8),
  qs('edinburgh', '35', 35),
  qs('kcl', '37', 37),
  qs('manchester', '=40', 40),
  qs('bristol', '57', 57),
  qs('warwick', '=68', 68),
  qs('birmingham', '=68', 68),
  qs('leeds', '=77', 77),
  qs('glasgow', '80', 80),
  qs('sheffield', '=82', 82),
  qs('durham', '85', 85),
  qs('nottingham', '=97', 97),
  qs('qmul', '103', 103),
  qs('southampton', '=111', 111),
  qs('st-andrews', '=115', 115),
  qs('bath', '125', 125),
  qs('exeter', '136', 136),
  qs('liverpool', '139', 139),
  qs('newcastle', '149', 149),
  qs('york', '=158', 158),
  qs('lancaster', '164', 164),
  qs('reading', '=196', 196),
  qs('loughborough', '203', 203),
  qs('surrey', '=246', 246),
  qs('brunel', '353', 353),
  qs('sussex', '=273', 273),
  qs('brighton', '901-950', 901),
  qs('keele', '801-850', 801),
];

/**
 * Hull York Medical School is a joint school of two universities and is not itself on the QS list.
 * The note names the two QS positions as theirs; neither is shown as the medical school's.
 */
export const qsRankingNotes: Record<string, RankingNote> = {
  hyms: {
    text:
      'QS does not rank Hull York Medical School separately. QS 2027 lists the University of Hull at =575 and the University of York at =158. Those are the positions of the two universities, not of the medical school.',
    sourceUrl: SOURCE_URL,
    sourceTitle: SOURCE_TITLE,
    lastVerified: '2026-12-09',
  },
};
