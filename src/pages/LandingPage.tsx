import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { EntryYearSwitch } from '@/components/EntryYearSwitch';
import { Collapse } from '@/components/ui/Collapse';
import { IconChevron, IconSearch } from '@/components/ui/icons';
import { SUBCATEGORIES, SUBJECT_CATEGORIES, VERIFICATION_LABEL } from '@/data/taxonomy';
import { applyFilters, defaultFilters } from '@/lib/filters';
import { formatDate, typicalOfferLabel } from '@/lib/format';
import { usePageTitle } from '@/lib/page-title';
import { SEARCH_EXAMPLES, parseQuery } from '@/lib/search';
import { searchHref } from '@/lib/search-url';
import { useApp } from '@/state/AppContext';
import type { ApplicationYear, Course } from '@/types';

const EMPTY_QUERY = parseQuery('');

/** A count in a sentence reads better as a figure with a thousands separator. */
const n = (x: number) => x.toLocaleString('en-GB');
const plural = (x: number, one: string, many: string) => (x === 1 ? one : many);

/** Specialism chips shown on a subject tile before the rest are one link away. */
const CHIPS = 5;
/** Placeholder tiles while the catalogue loads, so the section does not change height. */
const SKELETON_TILES = 6;

/**
 * The landing page.
 *
 * EVERYTHING NUMERIC OR QUOTED HERE IS COMPUTED FROM THE CATALOGUE. Nothing is
 * typed in by hand: not the counts, not the dates, not the wording of the featured
 * requirement. The subject counts use the same filter function, with the same
 * defaults, as the search page, so a number here is the number of rows the link
 * beside it opens.
 */
export function LandingPage() {
  usePageTitle(null);
  const navigate = useNavigate();
  const { loading, courses, universities, universityById, eligibility, hasVerifiedData, entryYear, setEntryYear } = useApp();
  const [q, setQ] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(searchHref({ q: q.trim() || undefined, year: entryYear }));
  };

  /* ---- Subject tiles: counts identical to what the search page lists ----
   * A subject appears only when it has courses for this entry year, so a subject
   * that is in the model but not yet researched never shows an empty tile. */
  const tiles = useMemo(() => {
    const listed = applyFilters({
      courses,
      universities: universityById,
      filters: { ...defaultFilters(hasVerifiedData), applicationYear: entryYear },
      parsed: EMPTY_QUERY,
      eligibility,
      shortlistedCourseIds: [],
    });
    const byCat = new Map<string, { count: number; unis: Set<string>; subs: Map<string, number> }>();
    for (const c of listed) {
      const e = byCat.get(c.subjectCategory) ?? { count: 0, unis: new Set<string>(), subs: new Map<string, number>() };
      e.count += 1;
      e.unis.add(c.universityId);
      e.subs.set(c.subjectSubcategory, (e.subs.get(c.subjectSubcategory) ?? 0) + 1);
      byCat.set(c.subjectCategory, e);
    }
    const out = SUBJECT_CATEGORIES.flatMap((cat) => {
      const e = byCat.get(cat.id);
      if (!e) return [];
      const subs = SUBCATEGORIES.filter((x) => x.category === cat.id && (e.subs.get(x.id) ?? 0) > 0)
        .map((x) => ({ id: x.id, label: x.label, count: e.subs.get(x.id) ?? 0 }))
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
      return [{ id: cat.id, label: cat.label, blurb: cat.blurb, count: e.count, unis: e.unis.size, subs }];
    });
    return { list: out, universities: new Set(listed.map((c) => c.universityId)).size };
  }, [courses, universityById, eligibility, hasVerifiedData, entryYear]);

  /* ---- Record states and coverage, from every record, both years ---- */
  const stats = useMemo(() => {
    const count = (year: ApplicationYear, status: string) =>
      courses.filter((c) => c.applicationYear === year && c.provenance.verificationStatus === status).length;
    const verified27 = count('2027', 'verified') + count('2027', 'partially-verified');
    const awaiting27 = count('2027', 'awaiting-data');
    const waiting28 = count('2028', 'awaiting-publication');
    const dates = courses
      .filter((c) => c.applicationYear === '2027' && c.provenance.lastVerified)
      .map((c) => c.provenance.lastVerified as string)
      .sort();
    const rows = universities
      .map((u) => {
        const mine = courses.filter((c) => c.universityId === u.id && c.applicationYear === '2027');
        const v = mine.filter((c) => c.provenance.verificationStatus === 'verified' || c.provenance.verificationStatus === 'partially-verified').length;
        const a = mine.filter((c) => c.provenance.verificationStatus === 'awaiting-data').length;
        return { id: u.id, name: u.shortName ?? u.name, verified: v, awaiting: a };
      })
      .filter((r) => r.verified + r.awaiting > 0)
      .sort((x, y) => x.name.localeCompare(y.name));
    return {
      verified27,
      awaiting27,
      waiting28,
      firstChecked: dates[0] ?? null,
      lastChecked: dates[dates.length - 1] ?? null,
      rows,
    };
  }, [courses, universities]);

  /* ---- Featured requirement: the university's own words, verbatim ---- */
  const featured = useMemo(() => {
    const out: { course: Course; wording: string }[] = [];
    const seen = new Set<string>();
    const pool = courses
      .filter((c) => c.applicationYear === '2027' && c.provenance.verificationStatus === 'verified' && c.provenance.sourceUrl && c.provenance.lastVerified)
      .sort((a, b) => a.id.localeCompare(b.id));
    // Oxford Physics opens the sequence when present; then one per other university.
    const first = pool.find((c) => c.id === 'oxford-physics-mphys--2027');
    for (const c of first ? [first, ...pool] : pool) {
      const w = c.offers[0]?.rawText?.trim() ?? '';
      if (w.length < 20 || w.length > 240 || seen.has(c.universityId)) continue;
      seen.add(c.universityId);
      out.push({ course: c, wording: w });
    }
    return out;
  }, [courses]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const feat = featured.length ? featured[featuredIndex % featured.length] : null;

  const [tableOpen, setTableOpen] = useState(false);
  const yearNum = Number(entryYear);

  return (
    <div className="lp">
      {/* ------------------------------ Hero ------------------------------ */}
      <section className="lp-hero" aria-labelledby="lp-h1">
        <div className="wrap lp-hero-in">
            <p className="lp-eyebrow">UK universities · {entryYear} entry</p>
            <h1 id="lp-h1" className="lp-h1">
              <span className="mask">
                <span className="mask-in" style={{ ['--i' as string]: 0 }}>Find the course.</span>
              </span>
              <span className="mask">
                <span className="mask-in" style={{ ['--i' as string]: 1 }}>Check the source.</span>
              </span>
            </h1>
            <p className="lp-lede">
              CourseScope compares the entry requirements UK universities publish for their degrees.
              Each one is read from the university’s own page and shown with its source and date.
            </p>

            <form className="lp-search" role="search" onSubmit={submit}>
              <div className="search-box">
                <IconSearch aria-hidden />
                <input
                  type="search"
                  className="field"
                  aria-label="Search courses"
                  list="lp-suggestions"
                  placeholder="Try “physics AAA”"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
                <datalist id="lp-suggestions">
                  {SEARCH_EXAMPLES.map((ex) => (
                    <option key={ex} value={ex} />
                  ))}
                </datalist>
              </div>
              <button type="submit" className="btn-primary lp-go">
                Search courses
              </button>
            </form>

            <p className="lp-examples">
              <span>Try:</span>
              {SEARCH_EXAMPLES.slice(0, 3).map((ex) => (
                <Link key={ex} to={searchHref({ q: ex, year: entryYear })}>
                  {ex}
                </Link>
              ))}
            </p>

            <div className="lp-year">
              <EntryYearSwitch value={entryYear} onChange={setEntryYear} idPrefix="lp-year" />
              <p>
                {entryYear === '2027'
                  ? `Applying in autumn ${yearNum - 1} for a September ${yearNum} start. Requirements published.`
                  : `Applying in autumn ${yearNum - 1} for a September ${yearNum} start. Universities have not published these requirements yet.`}
              </p>
            </div>
        </div>
      </section>

      {/* --------------------------- Subject tiles --------------------------- */}
      <section className="lp-sec" aria-labelledby="lp-subjects">
        <div className="wrap">
          <div className="lp-sec-head">
            <h2 id="lp-subjects" className="lp-h2">Browse by subject</h2>
            <p>
              {loading
                ? 'Loading the catalogue…'
                : `${tiles.list.length} subjects at ${tiles.universities} universities, ${entryYear} entry.`}{' '}
              <Link to="/browse" className="link">All specialisms</Link>
            </p>
          </div>
          <ul className="lp-tiles">
            {loading
              ? Array.from({ length: SKELETON_TILES }, (_, k) => (
                  <li key={k} className="lp-tile lp-tile-sk" aria-hidden="true" />
                ))
              : tiles.list.map((t) => (
                  <li key={t.id} className={`lp-tile cat-${t.id}`}>
                    <Link to={searchHref({ category: t.id, year: entryYear })} className="lp-subj">
                      <span className="lp-subj-name">{t.label}</span>
                      <span className="lp-subj-blurb">{t.blurb}</span>
                      <span className="lp-subj-meta">
                        <span className="lp-subj-n">
                          {n(t.count)}
                          <span> {plural(t.count, 'course', 'courses')}</span>
                        </span>
                        <span className="lp-subj-u">
                          {t.unis}
                          <span> {plural(t.unis, 'university', 'universities')}</span>
                        </span>
                      </span>
                    </Link>
                    {t.subs.length > 1 ? (
                      <ul className="lp-chips" aria-label={`${t.label} specialisms`}>
                        {t.subs.slice(0, CHIPS).map((x) => (
                          <li key={x.id}>
                            <Link to={searchHref({ subcategory: x.id, year: entryYear })} className="lp-chip">
                              <span className="lp-chip-name">{x.label}</span>
                              <span className="lp-chip-n">
                                {n(x.count)}
                                <span className="sr-only"> courses</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                        {t.subs.length > CHIPS ? (
                          <li>
                            <Link to="/browse" className="lp-chip lp-chip-more">
                              All {t.subs.length} specialisms
                            </Link>
                          </li>
                        ) : null}
                      </ul>
                    ) : null}
                  </li>
                ))}
          </ul>
        </div>
      </section>

      {/* ------------------- Featured published requirement ------------------- */}
      {feat ? (
        <section className="lp-sec lp-sec-tight" aria-labelledby="lp-feat">
          <div className="wrap">
            <article className="lp-feat on-dark" aria-labelledby="lp-feat">
              <div className="lp-feat-top">
                <div>
                  <p className="lp-feat-uni">{universityById[feat.course.universityId]?.name}</p>
                  <h2 id="lp-feat" className="lp-feat-name">{feat.course.name}</h2>
                  <p className="lp-feat-meta">
                    <span>{feat.course.degreeType}</span>
                    {feat.course.durationYears ? <span>{feat.course.durationYears} years</span> : null}
                    {feat.course.courseCode ? (
                      <span>
                        UCAS <span className="t-code">{feat.course.courseCode}</span>
                      </span>
                    ) : null}
                    <span>{feat.course.applicationYear} entry</span>
                  </p>
                </div>
                <div className="lp-feat-offer">
                  <span>Typical offer</span>
                  <b className="t-grade">{typicalOfferLabel(feat.course)}</b>
                </div>
              </div>
              <figure className="lp-feat-quote">
                <figcaption>The university’s published wording</figcaption>
                <blockquote>{feat.wording}</blockquote>
              </figure>
              <div className="lp-feat-foot">
                <p>
                  Read from{' '}
                  <a href={feat.course.provenance.sourceUrl as string} target="_blank" rel="noreferrer">
                    {feat.course.provenance.sourceTitle ?? 'the university’s course page'}
                  </a>
                  , checked {formatDate(feat.course.provenance.lastVerified)}.
                </p>
                <div className="lp-feat-actions">
                  <Link to={`/course/${feat.course.id}`} className="btn-secondary btn-sm">
                    Open the course page
                  </Link>
                  {featured.length > 1 ? (
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => setFeaturedIndex((i) => (i + 1) % featured.length)}
                    >
                      Show another course
                    </button>
                  ) : null}
                </div>
              </div>
            </article>
          </div>
        </section>
      ) : null}

      {/* ------------------------ Record states + coverage ------------------------ */}
      <section className="lp-sec lp-sec-tint" aria-labelledby="lp-states">
        <div className="wrap">
          <div className="lp-sec-head">
            <h2 id="lp-states" className="lp-h2">Every record says where it stands</h2>
            <p>
              {stats.firstChecked && stats.lastChecked
                ? `Sources were checked between ${formatDate(stats.firstChecked)} and ${formatDate(stats.lastChecked)}. `
                : ''}
              Nothing is filled in from previous years or estimated.
            </p>
          </div>
          <div className="lp-states">
            <div className="lp-state">
              <span className="lp-state-tag lp-ok">{VERIFICATION_LABEL.verified}</span>
              <b>{loading ? '…' : n(stats.verified27)}</b>
              <span className="lp-state-year">2027 entry</span>
              <p>Checked against the university’s official source, on the date shown on each course.</p>
            </div>
            <div className="lp-state">
              <span className="lp-state-tag lp-wait">{VERIFICATION_LABEL['awaiting-data']}</span>
              <b>{loading ? '…' : n(stats.awaiting27)}</b>
              <span className="lp-state-year">2027 entry</span>
              <p>A real course whose requirements we have not yet checked, so none are shown.</p>
            </div>
            <div className="lp-state">
              <span className="lp-state-tag lp-wait">{VERIFICATION_LABEL['awaiting-publication']}</span>
              <b>{loading ? '…' : n(stats.waiting28)}</b>
              <span className="lp-state-year">2028 entry</span>
              <p>The university has not published this year yet. That is its cycle, not a gap in our research.</p>
            </div>
          </div>

          <p className="lp-note">
            Add your A-Levels and each course shows whether they meet its published academic requirements. That is
            not the chance of an offer: interviews, admissions tests and competition for places all still apply.{' '}
            <Link to="/about" className="link">Read the methodology</Link>
          </p>

          <button
            type="button"
            className="disclose lp-table-btn"
            aria-expanded={tableOpen}
            aria-controls="lp-table"
            onClick={() => setTableOpen((o) => !o)}
          >
            <IconChevron width={14} height={14} />
            View coverage as a table
          </button>
          <Collapse open={tableOpen} id="lp-table">
            <div className="lp-table-wrap">
              <table className="lp-table">
                <caption className="sr-only">2027-entry courses by university and verification state</caption>
                <thead>
                  <tr>
                    <th scope="col">University</th>
                    <th scope="col">Verified</th>
                    <th scope="col">Not verified yet</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.rows.map((r) => (
                    <tr key={r.id}>
                      <th scope="row">{r.name}</th>
                      <td>{r.verified}</td>
                      <td>{r.awaiting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Collapse>
        </div>
      </section>
    </div>
  );
}
