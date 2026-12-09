# Changelog

The student-facing release notes are also shown in the app, on the methodology page
(`src/data/version.ts → RELEASES`). Engineering detail is in `DEVELOPER_NOTES` in the same file.

## Unreleased

- **Hull York Medical School: a labelled QS note.** QS does not rank the medical school separately, so the page shows no position of its own. It carries a sourced note giving QS 2027's positions for the University of Hull (=575) and the University of York (=158), stated as the universities' positions. New `RankingNote` type; engine-check and smoke assertions added.
- **More universities for the health subjects (11 courses, 3 new universities).** Dentistry: Queen Mary. Physiotherapy:
  Nottingham, Brunel, King's, Southampton and Keele (its four-year MSci). Biomedical Sciences: Liverpool and Sussex.
  Pharmacy: Reading and Brighton. Adult Nursing: Exeter. All read from the universities' own pages on 2026-12-07 for 2027
  entry. Brunel, Sussex and Brighton are new universities, with their QS 2027 positions. Pages behind a bot challenge
  (Cardiff and Dundee dentistry) or without a clear 2027 cycle were not recorded; see `research/health-h2.md` and
  `research/health-h3.md`.

- **QS World University Rankings 2027 positions.** The overall QS position of 28 universities is now shown, read from
  a saved copy of the TopUniversities.com ranking page (published 18 June 2026; Europe, United Kingdom). Ties are shown
  as QS prints them (Imperial =2) and Keele as its published band (801-850). Royal Veterinary College and Hull York
  Medical School are not on QS's list and show no position. Only the overall list was read: no QS subject ranking is
  recorded, and placeholder positions remain hidden.

- **Five more subjects.** Pharmacy (7 MPharm courses), Biomedical Sciences (7), Nursing (9, across adult, child and
  mental health fields, each its own record with its own UCAS code), Physiotherapy (1) and Physician Associate (1).
  All read from the universities' own pages on 2026-12-01 for 2027 entry, with research notes in `research/`.
  Keele and Reading are new universities. Most physician associate degrees are postgraduate and are not listed.
  Not recorded: pages that could not be read or that print no grade profile (see each research note).

- **New home page.** The home is now subject-first: a short hero (headline, search, entry year, a row of
  example searches), a grid of subject tiles, one verbatim requirement with its source, and one strip for the
  three record states. Each tile has the subject's accent bar, its course and university counts, and specialism
  chips only where a subject has several (so Medicine or Dentistry are a single tile, not a one-row column). Removed
  as redundant: the three "how it works" steps (the methodology page covers them), the per-university coverage bars
  (the coverage table stays, collapsed), the hero figures (the record-state strip carries them) and the shortlist
  and compare cards (the header has both). Tiles and chips are counted by the same filter as the search page.
- **No more "Physics & Engineering" framing.** The header subtitle is "UK Entry Requirements", the page title and
  social preview say "UK Degree Entry Requirements", and the descriptions, universities page, search examples and
  placeholder no longer assume two subjects. Past release notes keep their original wording.
- **Importer fix.** The CSV/JSON importer rejected every subject except physics and engineering, and every award
  type except the original eight, so a Medicine, Dentistry or Veterinary record could not be imported. Its
  vocabularies now come from the taxonomy (and it accepts the `ucat` test). The Admin editor's subject list is
  also built from the taxonomy.
- **Universities page** shows a count for every subject a university teaches, not just Physics and Engineering.

- **Subject colour accents.** Each subject area has its own accent colour (`--cat-physics`,
  `--cat-engineering`, and `--cat-medicine` reserved for the medicine catalogue) in `tokens.css`. It appears
  on course rows as a thin bar down the row's left edge, at 40% opacity at rest and full strength while the row
  is hovered or holds focus. The row carries the category name as screen-reader text. The course page header
  and the university page's subject groups show an 8 px marker beside the subject's name (`CategoryTag`). In
  forced-colours mode both use the text colour.
- **Course page decluttered.** The cycle note and the research notes now sit behind a disclosure instead of
  printing in full. In course-specific details, fields with nothing recorded (English language, international
  applicants, placement or study abroad, other UCAS codes) no longer take a "Not recorded" row each; the empty
  ones are named once in a single line. Admissions-test rows with nothing recorded (modules, details, test
  page) are omitted. The specialism is no longer repeated in the header when it matches the subject area.
  Nothing was removed from the data, and the unpublished-cycle and partially-verified notices still show in full.
- **Medicine, batch 8.** The first four Medicine courses, read from each university's own page on
  2026-11-22: Imperial Medicine MBBS/BSc (A100), King's Medicine MBBS (A100), Manchester MBChB Medicine (A106)
  and Bristol MB ChB Medicine (A100), all 2027 entry and verified. Research note: `research/medicine-b8.md`.
  UCL's page returns a Cloudflare bot challenge to a scripted request and was not read. Model additions: subject
  category `medicine`, subcategory `medicine`, degree type `MB` (the award title stays per record), admissions
  test `ucat`, and `Human Biology` in the subject list. Search understands "medicine"/"medical" and "UCAT".
- **Veterinary Medicine, batch V1.** Eight veterinary degrees (all D100) verified for 2027 entry on 2026-12-01
  (research note `research/veterinary-v1.md`): Bristol BVSc, Cambridge VetMB, Edinburgh BVM&S, Glasgow BVMS,
  Liverpool BVSc, Nottingham BVM BVS, Royal Veterinary College BVetMed and Surrey BVMSci. RVC and Surrey are new
  university records (28 served). Cambridge's RCVS accreditation warning (no October 2027 intake if accreditation
  is made terminal or revoked) is carried into the record. Only Cambridge names an admissions test (ESAT); the
  others' silence is recorded as "not recorded", not "no test". Liverpool's AS-level Chemistry route is a
  manual-review pathway, so it never produces a false fail. Section 37.
- **Dentistry, batch D1.** Six dental degrees verified for 2027 entry on 2026-11-24 (research note
  `research/dentistry-d1.md`): Birmingham BDS (A200), Bristol BDS (A206), Glasgow BDS (A200), King's BDS (A205),
  Liverpool BDS (A200) and Sheffield BDS (A200). Not added: Newcastle (no A-level subject rule on its course page or
  dental admissions policy); Leeds and Manchester (course pages not located). Pinned snapshots now cover Physics and
  Engineering only, and "health-only" universities are computed across all health subjects. Section 36.
- **Health subjects (model only).** Seven new subject areas, each its own subject with its own accent colour:
  Dentistry, Veterinary Medicine, Pharmacy, Biomedical Sciences, Nursing (four NMC fields as subcategories),
  Physiotherapy and Physician Associate. New degree types `BDS`, `BVet` and `MPharm`. Subject labels in format,
  search and the coverage matrix now come from `SUBJECT_CATEGORIES` instead of hard-coded maps. Search understands
  each subject's words ("dental", "vet", "physio" and so on); health words are matched before specialism words, so
  "biomedical science" is Biomedical Sciences while "biomedical engineering" stays Engineering, and "veterinary
  medicine" is Veterinary only. Filters, the Subjects page and university pages show a subject only when it has
  courses, so no empty subject appears before its first verified record. "Physics or Engineering" copy in the
  filter heading, search title, empty state and Subjects page is replaced. No course records yet. Section 35.
- **Medicine, batch 12.** Newcastle MB BS, Liverpool MBChB and Exeter BMBS (all A100), verified for 2027 entry on
  2026-11-24; all three are new university records (26 universities now served). Newcastle's subject rule comes from
  its linked 2027 Medicine Admissions Policy, cited as a second source. Liverpool's A*AB alternative is its own
  pathway. Newcastle and Liverpool get verified medicine-scoped 15 October 2026 deadlines. Not added: Keele (its
  requirements page describes 2026 entry, and a university is never listed on identity alone) and Leicester
  (Cloudflare challenge). Pinned physics and engineering university counts now exclude universities added for
  Medicine alone, computed from the data. Research note `research/medicine-b12.md`.
- **Medicine, batches 10 and 11.** Eight standard-entry courses, all verified for 2027 entry on 2026-11-24
  (research note `research/medicine-b10-b11.md`): Birmingham MBChB, Leeds MBChB, Sheffield MBChB, Nottingham BMBS,
  Southampton BM5 (BMBS), Queen Mary MBBS, Lancaster MBChB and Hull York Medical School MB BS. Hull York is a new
  university record (UCAS institution H75), so 23 universities are now served. Birmingham's Medicine deadline
  (15 October 2026) is a verified medicine-scoped deadline. Sheffield's offer excludes Further Mathematics from the
  threshold, and its EPQ alternative is in the notes. Queen Mary's page names no interview, so none is recorded.
  Browser suites that pinned 22 universities, 1,137 courses and 569 verified now pin 23, 1,145 and 577.
- **Medicine, batch 9.** Read on 2026-11-24 (research note `research/medicine-b9.md`): Cambridge MB BChir (A100),
  Edinburgh MBChB (A100) and Glasgow MBChB (A100), all verified for 2027 entry. St Andrews Medicine BSc (Hons)
  (A100) is identity only (awaiting data): neither its course page nor its Medicine entry-requirements page prints
  A-level grades. Oxford was not read: `www.ox.ac.uk` now returns a Cloudflare bot challenge. Cambridge's
  College-dependent subject count is two pathways; the "one other subject" pathway is accepted only at seven named
  Colleges, so it is a manual-review condition. Edinburgh's Medicine deadline (15 October 2026) is a verified
  medicine-scoped deadline. Edinburgh's requirements were read in a rendered page with each A-level option selected.
- **Deadline scopes.** New scope `subject-categories`. Imperial's 13 January 2027 deadline, read from physics and
  engineering pages, is now scoped to those subjects, and Imperial's Medicine page date (15 October 2026) is a
  separate verified deadline, so a medicine course never shows the January date.
- **Requirement ledger wording.** A subject named only inside a "one of these" or "N of these" rule now reads
  "One of the accepted subjects, see conditions" instead of "Recommended". This also corrects existing physics
  and engineering records that use such rules.
- **Assertions.** Pinned pre-Medicine snapshots (catalogue size, verdict counts, requirement hash, verdict
  fingerprint, deadline counts) now run against the catalogue without batch 8, so they still prove nothing else
  changed. New section 31 covers the Medicine records, verdicts, deadlines and search. `qa.viz` and `qa.routing`
  pinned totals moved by the four new verified courses (1,129 to 1,133; 562 to 566 verified for 2027).
- **Exported data.** `data/*.json` had not been regenerated since 2026-09-28 (134 courses); it now matches the
  catalogue (1,213 records), and `rankings.json` is empty because only verified rankings are exported.
- **Not done yet: QS rankings.** QS serves a Cloudflare bot challenge; positions must be read by hand.

## CourseScope v2 (released to production 2026-10-28)

- **Known issues (non-blocking).**
  - *iPhone Safari: A-Level subject suggestions.* The subject box uses the browser's built-in suggestion
    list (`<datalist>`). Desktop Chrome and Firefox show a dropdown; iPhone Safari does not show one, and
    Android Chrome only after a letter or two. Typing a subject and choosing grades still works everywhere.
    Planned fix: a custom type-ahead list that keeps the same typing-and-suggestions design on every device.
  - *Cross-browser coverage.* Automated browser QA is Chromium only (Firefox and WebKit could not be
    installed in the build sandbox). Safari, Firefox, screen reader and real-device checks are manual.
  - *Explorer and About performance.* Total blocking time is about 420-490 ms at 4x CPU throttle.

- **Staging preview (Vercel).** `vercel.json` gives the hashed `/assets/` files a one-year immutable cache; the
  default was revalidate-on-every-visit. It only affects Vercel; Cloudflare Pages production is unchanged.

- **Empty-state copy.** The Explorer no-results text no longer calls the catalogue a "demo" with "a sample of
  courses"; the university empty state no longer says records "have not been added yet". Audited every
  empty state; the rest were current. `qa:rc` now checks them.

- **Release-candidate validation.** Real-content timings, real-font screenshots and a new `qa:rc` suite
  (mobile menu, sticky header, drawers, suggestions, reduced motion, an end-to-end journey for 2027 and
  2028). Defects found and fixed: the compare tray squeezed its text into a one-word column at 320-400px;
  the sticky header could cover keyboard focus and in-page jumps (the old Coverage Matrix baseline had the
  header painted over the table: `scroll-padding-top` added); Escape did not close the mobile menu; with
  grades saved, the verdict badges arrived after load and nudged the results down (reserved space);
  background route prefetch now loads one chunk per idle slot instead of all at once. Visual baselines now
  cover 1440, 1280, 768, 390 and 320px and fail if the self-hosted fonts did not load; the nine existing baselines
  changed (seven for the tray at 390px, two Coverage Matrix for the header fix) were viewed before being replaced. Firefox and WebKit could not be installed in
  the build sandbox, so cross-browser coverage is Chromium only.

- **Phase 5 (final pass): LCP on Course, About and Universities.** The regression after code splitting was not
  caused by data size. The route fade started at opacity 0 (Chrome does not count transparent elements as
  painted), and the catalogue module evaluation plus the fee-chunk preload competed with first paint on the
  main thread. Fixes: the catalogue loads after first paint; entry animations start from an `is-ready`
  class once data has arrived, so content is visible immediately; the fee table is lazy behind a
  reserved-height placeholder; eligibility is evaluated lazily per course (identical results, checked in
  `engine-check.ts`); About and the detail pages render their static text before data; skeletons now have
  the same geometry as the content they stand in for (Offer Ladder, university list, About sentence).
  Splitting the catalogue by entry year was evaluated and not done: 2028 records are 22% of the data and
  are derived from the 2027 ones, so it would not have helped the affected routes.

- **Phase 5: product experience, motion and polish.**
  - *Pages:* university detail redesigned (editorial header with a record-status line, subject filter,
    sticky ruled sidebar); shortlist rebuilt as a workspace (sort, select, compare selected, undo);
    Difference Strip hides identical rows behind "Same across all N"; comparison stacks on phones.
  - *Visualisations:* Coverage Matrix stacks into one block per university on phones (no sideways
    scrolling) and states what "verified" does and does not establish; Offer Ladder states that only the
    standard offer is placed and counts courses with other published offers; its table alternative stacks
    on phones and the as-printed list is capped at 10 with "Show all".
  - *Motion:* one CSS vocabulary (arrive / press / respond / open / reveal), all inside
    `prefers-reduced-motion: no-preference`.
  - *Performance:* the catalogue, tuition fees and validation are off the critical path (dynamic import),
    routes are lazy with idle prefetch, fonts are preloaded, layout shift is 0 on every route.
  - *Fixes found by the new tests:* header counts overflowed at 320px; the comparison tray was off-screen
    for reduced-motion users; shortlist links were below the WCAG 2.2 24px target size.
  - *Tests:* `qa:p5` (journeys, keyboard, reduced motion, overflow at 320/390/768), `qa:visual` (21
    screenshot baselines in `visual-baselines/`), `qa:a11y` (axe, WCAG 2.2 AA, new pages at four widths).

- **Phase 3: landing page and routing.** `#/` is now the editorial landing page ("Find the course. Check
  the source."); the course explorer lives at `#/search`. Every number, date and quotation on the landing
  page is computed from the catalogue, and the subject counts use the same filter code as the explorer.
- **Legacy URLs.** `#/?q=…&category=…&subcategory=…&university=…` redirects to `#/search` with the same
  parameters (history entry replaced).
- **Shareable searches.** The explorer writes its selections to the address (`q`, `university`, `category`,
  `subcategory`, `degree`, `duration`, `region`, `test`, `interview`, `maths`, `fm`, `physics`, `chemistry`,
  `maxoffer`, `rank`, `sort`, `awaiting`, `year`). Back and Forward step through filter changes. The A-Level
  profile, the shortlist, the comparison set, the "my verdict" filters and the sample-data switch are never
  put in an address.
- **Invalid link values.** An unrecognised university, subject area, subject, degree, region or other
  recognised filter is never silently dropped into an unfiltered search. A notice names what was not
  recognised (with a suggestion when it is a near-miss), results are withheld when the value would have
  narrowed the search, and "Remove it" restores a normal search. The value is kept in the address until
  removed, so an edited link is not rewritten behind the reader's back.
- **Entry year.** A `year` in a link is shown for that visit only and never saved; the saved year changes only
  when a person presses a year. An address with no year means the saved choice.
- **Phase 4: design refinement and four visualisations.** All HTML and CSS, no charting library, every mark
  also available as text or a table.
  - *Requirement Ledger* (course page): published requirements, your grades and the engine's own result for
    each check, side by side. Without grades it is just the published requirements, with one prompt.
  - *Difference Strip* (compare): where the compared courses differ, marked by weight and a dot and never by
    colour alone. It never scores or picks a best course.
  - *Coverage Matrix* (About the data): one tile per course record by university, subject area and entry
    year, in its verification state. Alphabetical, not ranked; footer totals equal the catalogue.
  - *Offer Ladder* (explorer, opened on request): published standard offers of the listed courses grouped by
    grade combination. Rungs are categories, not scores. Ranges and wording are listed as printed; contextual
    offers are never placed. Each rung opens into its courses, with a table alternative.
  - Course page rebuilt as editorial sections (source strip first); About page now a ruled reading layout
    with a contents list and collapsible release notes; Universities is a plain index (departments and
    repeated badges removed); Browse headings follow the design system and the stale "demo seed" footnote is
    replaced; the explorer's duplicate grades banner is gone (the "Your A-Levels" button carries it).
  - Fixed: the header overflowed by 9px at 320px when courses were being compared.
  - Tests: `engine-check.ts` gains 35 checks on the visualisation logic; new `npm run qa:viz` (43 browser
    checks). No existing test was changed.
- **Stage 3.5: visual refinement.** Homepage hero recomposed on a 7/4 editorial grid (headline left, lede in
  the margin, search and entry year on one row, catalogue figures as a full-width ruled strip); section
  headings share the same grid. Explorer gets an eyebrow, a larger serif title and a serif results heading;
  on phones it shows two example searches (all seven are offered as browser suggestions in the field), puts
  Filters and Sort on one row and compacts the grades invitation. Browse subjects uses ruled rows and now
  counts exactly what its links open (206 / 356, previously 208 / 359). Course page: one summary instead of
  six identical "Unknown" rows when no grades are entered, flatter nested boxes, no wrapped separators.
  No change to data, eligibility, filters or the search engine.
- Unchanged: the dataset, eligibility engine, verification logic, filter logic, comparison and shortlist
  persistence.

## CourseScope v1.1.1 — Hotfix (unreleased)

- **Fixed: "View courses" on the Universities page.** The button linked to `#/search?university=…`,
  which is not a route, so it opened "Page not found". It now links to the existing discovery
  route (`#/?university=…`). Checked for all 22 universities: each opens with that university's
  courses only, and the result count matches the catalogue. No data, eligibility or verification
  logic changed.
- **Known limitation (not changed here).** The discovery page reads the `university`, `category`
  and `subcategory` parameters once, then rewrites the address to `q` only, so the filter is not
  kept in the address bar and is lost on a refresh or after returning from a course page. This is
  existing behaviour; shareable filter URLs are part of the v2 routing work.

## CourseScope v1.1.0 — Tuition fees

*Prepared 1 October 2026 · not tagged until live production verification passes*

- **Tuition fees on course pages.** A compact *Tuition fees* section for each course, after the
  admissions cards, stating that fees are information only and play no part in eligibility.
- **Official sources only.** 1,127 fee rows for 2027 entry across 521 courses at 21 universities,
  each read from the university's own pages, with the entry year, a verbatim year quote, source
  link and verification date. 431 courses have at least one published fee.
- **University categories preserved.** Home / Overseas / International / UK / UK-Ireland, and at
  Scottish universities Scotland, Rest of UK, Republic of Ireland, International/EU — never
  collapsed into two universal categories.
- **Honest states.** *Published*, *Awaiting publication* (an expected figure is labelled as
  expected, never shown as the fee), and *Unknown* (unreadable, undated, or official sources
  disagree — never resolved by picking one). A published fee not re-checked within 12 months is
  shown as out of date.
- **No year leakage.** No university had published 2028-entry fees; 2028 courses say so. 2027
  figures are never carried forward.
- **Compare** gains a Tuition fees row. No fee filters, nothing added to course cards.
- **Schema.** New `TuitionFee` relation (`data/fees.json`), separate from course records — every
  existing record is unchanged and valid. Raw research kept in `data/research/fees-2027/`.
- **Validation and tests.** Fee rules for year leakage, year evidence, missing provenance,
  non-university sources, duplicate categories, Scottish category collapse, and
  university-wide-without-statement. 953 assertions, 212 browser checks.
- **Southampton correction (live release verification).** HH72 (Acoustical Engineering BEng) and
  H722 (MEng) are withdrawn from the 2027 catalogue: Southampton's own course pages now read
  "This course is not open to applicants for 2027 entry," contradicting HH72's existing verified
  2027 offer and H722's identity-only shell. Catalogue counts: 1,132 → **1,129** served applications
  (563 → **562** verified; 569 → **567** for 2027; 563 → **562** for 2028 — HH72's 2028 "not yet
  published" shell is removed with it). All other eligibility verdicts and fee data are unchanged;
  see `src/data/courses.real.batch6.southampton.ts` for the full evidence and reasoning.

## Unreleased (hosting, before v1.1.0)

- Canonical production hosting moved to **Cloudflare Pages** at <https://coursescope.pages.dev/>.
  GitHub Pages remains available as a backup.
- Canonical and social-preview metadata now point to the Cloudflare production URL.
- No admissions data, eligibility logic or student-facing product behaviour changed.

## CourseScope v1.0.0 — Initial Public Release

*28 September 2026*

CourseScope compares UK university Physics and Engineering courses by what the universities
themselves publish.

- **Official-source-backed catalogue.** 1,132 applications across 22 UK universities. Every course's
  identity comes from the university's own pages, and 563 have their 2027 entry requirements read
  and checked against the page they link to.
- **Entry-year-aware requirements.** Requirements are tied to a single entry year. 2027 is shown
  where published; 2028 is marked as not yet published rather than guessed.
- **Starts on 2027 entry**, the cycle students are applying in now; 2028 is one click away, and
  your choice is remembered.
- **Student grade profile.** Add your A-Level subjects and predicted grades once; they stay in your
  browser.
- **Eligibility explanations.** Every course shows whether you meet its published academic
  requirements, with the reasons spelled out.
- **Admissions tests and subject requirements** shown for every checked course, alongside interview policy
  and application route.
- **Comparison** of courses side by side.
- **Shortlist** of courses and universities.
- **Study-option-aware search.** Searching for a specialism such as Astrophysics finds it even when
  it is a pathway inside a broader degree, and names the course you would actually apply to.
- **2027/2028 separation.** No requirement from one cycle is ever shown under another.
- **Source provenance.** Each checked course links to the official page it was read from, with the date it
  was checked and a visible trust status.
- **Report an issue** from three places: a "Found an error? Report it" action in every course's
  source panel, the footer of every page, and the methodology page. The form is sent the course's
  details as URL parameters (`cs_university`, `cs_course`, `cs_award`, `cs_ucas_code`,
  `cs_entry_year`, `cs_record_id`, `cs_issue_type`, `cs_page`).
- **UCL A-Level subject guidance** on every UCL course page: UCL's own list of preferred A-Level
  subjects, read from ucl.ac.uk and kept separate from each course's own requirements.

Six courses are listed without requirements because their universities have not yet published
them for 2027.

**Meeting published entry requirements does not guarantee admission.**

### Under the hood

- New name and mark: CourseScope — an open ring with a focal point. Favicon, header, footer, tab
  titles, metadata, social preview and methodology page all use it.
- Hosted on **GitHub Pages** (<https://zhrsidd.github.io/CourseScope/>), built and deployed by GitHub
  Actions only after the full check suite passes. Course and university links open directly and
  survive a refresh. Canonical and share-card metadata are in the static HTML.
- Production configuration committed in `.env.production`: site URL, feedback form, share image.
- The entry year is saved under its own key (`ukcf.entryYear.v1`), and only when a visitor presses
  a year switch. Earlier builds saved their default year inside the profile on every visit, so a
  browser that had ever opened the site kept opening on 2028; that stored value is now ignored.
- University rankings, and university-wide admissions summaries, are not shown: none has been
  checked against its publisher yet. Application deadlines appear only where read from the
  university's own page. (The placeholder values are kept in the source, unpublished.)
- Presentation fixes: long offer ranges no longer overlap their label on course cards; trust
  badges sit on their own line; the eligibility breakdown stacks on phones; a compact footer.
- 835 assertions (up from 768) including brand, polish, entry-year and "changed nothing" regression checks;
  189 browser checks (up from 109).

## v0.9.0 — Release candidate (2026-09-28)

Queen Mary fully checked (21 courses, three UCAS codes corrected); KCL General Engineering BEng
added; York's four partly-checked courses resolved; every university now has checked data.

## v0.8 — Data closure and launch readiness (2026-09-23)

Course identity recorded separately from requirement checking; York and Lancaster closed;
methodology page and report-an-issue flow added.

## Batches 1–7

The catalogue was built university by university from official sources. See the project reports.
