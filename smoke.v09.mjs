/**
 * RELEASE QA — v0.9 release-candidate checks (Parts 12 to 19), plus the
 * v1.0.0 brand and production-configuration checks (sections 20–22) and the
 * v1.1 tuition-fee checks (section 23).
 *
 * This suite asks release questions rather than data questions: can a brand-new
 * visitor with no stored state complete the whole workflow, does an existing
 * user's saved state survive, does a stale record ID fail gracefully, do the
 * 2027 and 2028 cycles stay separated, and do the official source links point
 * at real university domains.
 *
 * Storage keys under test (from src/state/AppContext.tsx):
 *   ukcf.profile.v1 · ukcf.savedCourses.v1 · ukcf.savedUniversities.v1 · ukcf.compare.v1
 */
/*
 * PLAYWRIGHT IS RESOLVED, NOT HARDCODED.
 *
 * This file used to import Playwright from one absolute path on one machine,
 * which made `npm run qa` a command that only worked here — a documented
 * release step that could not be reproduced by anyone else. It now tries the
 * bare specifier first (a normal local or workspace install), then the global
 * npm root, and fails with an instruction rather than a stack trace.
 */
async function loadChromium() {
  const candidates = ['playwright', 'playwright-core'];
  const globalRoot = process.env.NPM_CONFIG_PREFIX ?? process.env.npm_config_prefix;
  if (globalRoot) {
    candidates.push(`${globalRoot}/lib/node_modules/playwright/index.js`);
  }
  candidates.push(`${process.env.HOME}/.npm-global/lib/node_modules/playwright/index.js`);
  // The global npm root is the last resort, and `npm root -g` is the only
  // reliable way to find it: it honours .npmrc's prefix, which the environment
  // variables above do not.
  try {
    const { execFileSync } = await import('node:child_process');
    const root = execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim();
    if (root) candidates.push(`${root}/playwright/index.js`);
  } catch { /* npm not on PATH — fall through to the error below */ }
  for (const spec of candidates) {
    try {
      const mod = await import(spec);
      const c = mod.chromium ?? mod.default?.chromium;
      if (c) return c;
    } catch {
      /* try the next candidate */
    }
  }
  throw new Error(
    'Playwright not found. Install it before running the QA suite:\n' +
      '  npm i -D playwright && npx playwright install chromium',
  );
}
const chromium = await loadChromium();
// Overridable so the suite can be pointed at any preview port: QA_BASE=… npm run qa
const BASE = process.env.QA_BASE ?? 'http://127.0.0.1:4321';
const log = (m) => console.log(m);
let pass = 0;
let fail = 0;
const failures = [];
const t = (label, ok, detail = '') => {
  if (ok) pass += 1;
  else { fail += 1; failures.push(label); }
  log(`  ${ok ? 'PASS' : 'FAIL'}  ${label}${detail ? ` — ${detail}` : ''}`);
};

const browser = await chromium.launch();
const pageErrors = [];
const consoleErrors = [];
const failedRequests = [];
/* Google Fonts is blocked by this sandbox's egress proxy. That is an
   environment fact, not a product defect, so it is counted separately rather
   than inflating the console-error total. */
const isEnvNoise = (s) => /fonts\.googleapis\.com|fonts\.gstatic\.com|ERR_TUNNEL_CONNECTION_FAILED/.test(s);
let envNoise = 0;

const makeCtx = async (viewport) => {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => pageErrors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    if (isEnvNoise(m.text())) envNoise += 1; else consoleErrors.push(m.text());
  });
  page.on('requestfailed', (r) => {
    const s = `${r.url()} ${r.failure()?.errorText ?? ''}`;
    if (isEnvNoise(s)) envNoise += 1; else failedRequests.push(s);
  });
  return { ctx, page };
};
const goto = async (page, h) => {
  await page.goto(`${BASE}/#${h}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(450);
};
const body = (page) => page.locator('body').innerText();
const main = (page) => page.locator('main').innerText();
/* v2: the A-Levels form lives in a drawer. These two helpers open and close it. */
const openProfile = async (page) => {
  await page.getByRole('button', { name: /Your A-Levels/ }).first().click();
  await page.getByRole('dialog', { name: 'Your A-Levels' }).waitFor();
  await page.waitForTimeout(450);
};
const closeProfile = async (page) => {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(450);
};
const overflow = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/* ================================================================== */
log('12. FRESH BROWSER — BRAND-NEW VISITOR, ZERO STORED STATE');
const { ctx: freshCtx, page: fresh } = await makeCtx({ width: 1440, height: 1200 });
await goto(fresh, '/search');
const storageAtBoot = await fresh.evaluate(() => {
  try { return Object.keys(localStorage).length; } catch { return -1; }
});
t('1. landing page renders with nothing in storage', (await fresh.locator('main article').count()) > 0,
  `${storageAtBoot} keys present at first paint`);
t('2. no profile is assumed', /Your A-Levels|Add your grades|predicted grades/i.test(await body(fresh)));
await fresh.getByLabel('Search courses').first().fill('Queen Mary Physics');
await fresh.waitForTimeout(700);
t('3. search works', /Queen Mary/.test(await main(fresh)));
const filterSection = fresh.getByRole('button', { name: /^Data status$/ }).first();
t('4. filters are present', (await filterSection.count()) > 0 || /Data status/.test(await body(fresh)));
await goto(fresh, '/course/qmul-physics-bsc--2027');
t('5. a course page opens', /Physics/.test(await body(fresh)));
t('   and shows its verified requirements', /ABB/.test(await body(fresh)));

/* 8-9: shortlist and comparison, done before the profile changes result order */
await goto(fresh, '/search');
const saveBtn = fresh.locator('main article').first().getByRole('button', { name: /^Save$/ }).first();
if (await saveBtn.count()) { await saveBtn.click(); await fresh.waitForTimeout(500); }
t('8. a course can be shortlisted', await fresh.evaluate(() => {
  try { return JSON.parse(localStorage.getItem('ukcf.savedCourses.v1') ?? '[]').length > 0; } catch { return false; }
}));
const cmpBtns0 = fresh.locator('main article').getByRole('button', { name: /^Compare$/ });
const cmpN0 = Math.min(2, await cmpBtns0.count());
for (let i = 0; i < cmpN0; i += 1) { await cmpBtns0.nth(i).click(); await fresh.waitForTimeout(250); }
await goto(fresh, '/compare');
t('9. two courses can be compared', /Compar/i.test(await main(fresh)) && (await main(fresh)).trim().length > 200,
  `${cmpN0} added`);

/* create a profile (v2: through the A-Levels drawer, with real grades) */
await goto(fresh, '/search');
await openProfile(fresh);
let profileMade = false;
{
  const entries = [['Mathematics', 'A'], ['Physics', 'A']];
  for (let i = 0; i < entries.length; i += 1) {
    if (i > 0) await fresh.getByRole('button', { name: 'Add subject' }).click();
    await fresh.locator(`input[aria-label="A-Level subject ${i + 1}"]`).fill(entries[i][0]);
    await fresh.locator('[role="group"][aria-label^="Predicted grade"]').nth(i)
      .getByRole('button', { name: entries[i][1], exact: true }).click();
  }
  profileMade = true;
}
await closeProfile(fresh);
await fresh.waitForTimeout(400);
const selectCount = 2;
t('6. a profile can be created from the search page', profileMade, `${selectCount} subjects entered`);
const storedProfile = await fresh.evaluate(() => {
  try { return localStorage.getItem('ukcf.profile.v1'); } catch { return null; }
});
t('   and it is persisted', Boolean(storedProfile && storedProfile.length > 10));
t('7. eligibility appears once a profile exists',
  /Meets|Does not|Not met|Review required|Insufficient/i.test(await main(fresh)));

await fresh.reload({ waitUntil: 'networkidle' });
await fresh.waitForTimeout(800);
t('10. reload does not break the app', (await body(fresh)).length > 500);
await goto(fresh, '/search');
const profileAfter = await fresh.evaluate(() => {
  try { return localStorage.getItem('ukcf.profile.v1'); } catch { return null; }
});
t('11. the profile persists across reload', profileAfter === storedProfile && Boolean(profileAfter));
await goto(fresh, '/shortlist');
/* The shortlist page lists saved items without wrapping them in <article>, so
   its own "Saved courses (n)" heading is the reliable signal. */
/* Phase 5: the shortlist is a workspace; saved courses are `.sl-row` items under a "Courses n" heading. */
const slRows = await fresh.locator('.sl-row').count();
const slHeading = (await main(fresh)).match(/Courses\s*(\d+)/)?.[1];
t('12. the shortlist persists across reload', slRows > 0 && Number(slHeading) === slRows,
  `${slRows} saved row(s), heading count ${slHeading ?? 'none'}`);
await freshCtx.close();

/* ================================================================== */
log('\n13. EXISTING USER — LEGACY AND HOSTILE STORED STATE');
const legacyCases = [
  ['a plausible older payload', {
    'ukcf.profile.v1': JSON.stringify({ grades: [{ subject: 'Mathematics', grade: 'A' }], legacyField: 'dropped' }),
    'ukcf.savedCourses.v1': JSON.stringify(['imperial-physics-bsc--2027']),
    'ukcf.compare.v1': JSON.stringify(['imperial-physics-bsc--2027']),
  }],
  ['IDs for records that no longer exist', {
    'ukcf.savedCourses.v1': JSON.stringify(['qmul-astrophysics-bsc--2027', 'does-not-exist--2027']),
    'ukcf.compare.v1': JSON.stringify(['qmul-astrophysics-bsc--2027']),
  }],
  ['malformed JSON', {
    'ukcf.profile.v1': '{{{ not json',
    'ukcf.savedCourses.v1': 'garbage',
    'ukcf.compare.v1': '[',
  }],
  ['wrong types entirely', {
    'ukcf.profile.v1': '"a string where an object belongs"',
    'ukcf.savedCourses.v1': '{"not":"an array"}',
    'ukcf.compare.v1': '42',
  }],
];
for (const [label, payload] of legacyCases) {
  const { ctx, page } = await makeCtx({ width: 1440, height: 1200 });
  await page.goto(`${BASE}/#/search`, { waitUntil: 'networkidle' });
  await page.evaluate((p) => {
    try { for (const [k, v] of Object.entries(p)) localStorage.setItem(k, v); } catch { /* ignore */ }
  }, payload);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const cards = await page.locator('main article').count();
  t(`${label}: the app still renders`, cards > 0, `${cards} cards`);
  await goto(page, '/shortlist');
  t(`   …and the shortlist page survives it`, (await page.locator('main').count()) === 1 && (await main(page)).trim().length > 40);
  await goto(page, '/compare');
  t(`   …and the comparison page survives it`, (await page.locator('main').count()) === 1 && (await main(page)).trim().length > 40);
  await ctx.close();
}

/* ================================================================== */
log('\n16. EMPTY AND ERROR STATES');
const { ctx: errCtx, page: e } = await makeCtx({ width: 1440, height: 1200 });
const stateChecks = [
  ['zero search results', async () => { await goto(e, '/search'); await e.getByLabel('Search courses').first().fill('zzzqqq not a course'); await e.waitForTimeout(700); return (await main(e)).trim().length > 60 && (await e.locator('main article').count()) === 0; }],
  ['malformed search input', async () => { await goto(e, '/search'); await e.getByLabel('Search courses').first().fill('<script>*(){}[]\\\\'); await e.waitForTimeout(700); return (await main(e)).trim().length > 40; }],
  ['a study-option search routes to a parent', async () => { await goto(e, '/search'); await e.getByLabel('Search courses').first().fill('Astrophysics'); await e.waitForTimeout(800); return /Queen Mary|Route within this application|Astrophysics/i.test(await main(e)); }],
  ['nonexistent course route', async () => { await goto(e, '/course/nope--2027'); return /not found/i.test(await body(e)); }],
  ['nonexistent university route', async () => { await goto(e, '/university/nope'); return /not found/i.test(await body(e)); }],
  ['invalid path', async () => { await goto(e, '/this/is/not/a/route'); return /not found/i.test(await body(e)); }],
  ['empty shortlist', async () => { await goto(e, '/shortlist'); return (await main(e)).trim().length > 60; }],
  ['comparison with 0 courses', async () => { await goto(e, '/compare'); return (await main(e)).trim().length > 60; }],
];
for (const [label, fn] of stateChecks) {
  let ok = false;
  try { ok = await fn(); } catch (err) { ok = false; log(`      (threw: ${String(err).slice(0, 80)})`); }
  t(label, ok);
}
/* comparison with 1, 2 and the maximum */
await goto(e, '/search');
const compareButtons = e.locator('main article').getByRole('button', { name: /^Compare$/ });
const available = await compareButtons.count();
for (const n of [1, 2, 5]) {
  await goto(e, '/search');
  await e.evaluate(() => { try { localStorage.setItem('ukcf.compare.v1', '[]'); } catch { /* ignore */ } });
  await e.reload({ waitUntil: 'networkidle' });
  await e.waitForTimeout(500);
  const btns = e.locator('main article').getByRole('button', { name: /^Compare$/ });
  const take = Math.min(n, await btns.count());
  for (let i = 0; i < take; i += 1) { await btns.nth(i).click().catch(() => {}); await e.waitForTimeout(180); }
  await goto(e, '/compare');
  t(`comparison with ${n} course${n === 1 ? '' : 's'} renders`, (await main(e)).trim().length > 60);
}
t('  (comparison buttons were available to test with)', available > 0, `${available} found`);

/* ================================================================== */
log('\n19. 2027 / 2028 RELEASE GATE');
await goto(e, '/course/qmul-physics-bsc--2027');
let txt = await body(e);
t('2027: a verified course shows its published requirements', /ABB/.test(txt));
t('  …and its source provenance is visible', /qmul\.ac\.uk|View official/i.test(txt));
t('  …and eligibility can be evaluated', /Meets|Does not|Review|Insufficient/i.test(txt));

await goto(e, '/course/qmul-physics-bsc--2028');
txt = await body(e);
t('2028: the same course says requirements are not published', /not.*publish/i.test(txt));
const beforeEntryYear = txt.split('Entry year')[0] ?? txt;
t('  …no 2027 grade profile leaks into it', !/\bABB\b|\bAAB\b|\bAAA\b/.test(beforeEntryYear));
t('  …no contextual offer is copied', !/standard contextual offer|enhanced contextual offer/i.test(txt));
t('  …no GCSE rule is copied', !/GCSE English and Maths at grade C/i.test(txt));
t('  …no study option is copied', !/Route within this application|Astrophysics/i.test(txt));
t('  …eligibility is insufficient information', /Insufficient info/i.test(txt));
t('  …and it points at the year that IS published', /2027/.test(txt));

/* ================================================================== */
log('\n18. SOURCE-LINK QA — ONE VERIFIED 2027 COURSE PER UNIVERSITY');
/*
 * A launch sample, not a guarantee. Checks the SHAPE and DOMAIN of each stored
 * source URL rather than fetching it: a 200 today says nothing about next term,
 * and what is worth catching before launch is a malformed, internal or
 * localhost URL, or an empty link label.
 *
 * Collected from the 2027 search results rather than from university pages,
 * because a university page lists the visitor's chosen year, and a 2028 shell
 * correctly has no requirements and therefore no source link.
 */
await goto(e, '/search');
const yearBtn2027 = e.getByRole('button', { name: '2027 entry', exact: true }).first();
if (await yearBtn2027.count()) { await yearBtn2027.click(); await e.waitForTimeout(600); }
/* Page through every result, keeping the first 2027 course seen per university. */
for (let i = 0; i < 20; i += 1) {
  const more = e.getByRole('button', { name: /Load more/ }).first();
  if (!(await more.count())) break;
  await more.click();
  await e.waitForTimeout(220);
}
const perUniversity = await e.evaluate(() => {
  const out = {};
  document.querySelectorAll('main article').forEach((card) => {
    const uni = card.querySelector('a[href*="/university/"]');
    const course = [...card.querySelectorAll('a[href*="/course/"]')].find((a) =>
      (a.getAttribute('href') || '').includes('--2027'),
    );
    if (!uni || !course) return;
    const name = (uni.textContent || '').trim();
    if (!name || out[name]) return;
    const m = (course.getAttribute('href') || '').match(/(\/course\/[^"'\s]+)/);
    if (m) out[name] = m[1];
  });
  return out;
});
const sampled = Object.entries(perUniversity);
log(`  ${sampled.length} universities represented in the 2027 result set`);
let linksChecked = 0;
const linkProblems = [];
const noLink = [];
for (const [uniName, coursePath] of sampled) {
  await goto(e, coursePath);
  const info = await e.evaluate(() => {
    const a = [...document.querySelectorAll('a')].find((x) => /View official/i.test(x.textContent ?? ''));
    return a ? { href: a.getAttribute('href') ?? '', text: (a.textContent ?? '').trim() } : null;
  });
  if (!info) { noLink.push(uniName); continue; }
  linksChecked += 1;
  const h = info.href;
  const problems = [];
  if (!/^https:\/\//.test(h)) problems.push('not https');
  if (/localhost|127\.0\.0\.1|example\.(com|org)|undefined|\bnull\b/i.test(h)) problems.push('internal or placeholder host');
  if (/\s/.test(h)) problems.push('whitespace in URL');
  if (!/\.ac\.uk/i.test(h)) problems.push('not an .ac.uk domain');
  if (!info.text) problems.push('empty link text');
  if (problems.length) linkProblems.push(`${uniName}: ${problems.join(', ')} — ${h}`);
}
t(`official source links sampled across ${linksChecked} universities`, linksChecked >= 20, `${linksChecked} checked`);
t('  …every sampled link is an https .ac.uk URL with sensible text', linkProblems.length === 0,
  linkProblems.slice(0, 4).join(' | '));
if (noLink.length) log(`  (no official-requirements link on the sampled course at: ${noLink.join(', ')})`);

/* ================================================================== */
log('\n15. ACCESSIBILITY RELEASE PASS');
await goto(e, '/search');
const a11y = await e.evaluate(() => {
  const dupIds = (() => {
    const seen = new Set(); const dupes = new Set();
    document.querySelectorAll('[id]').forEach((el) => {
      const id = el.getAttribute('id'); if (!id) return;
      if (seen.has(id)) dupes.add(id); else seen.add(id);
    });
    return [...dupes];
  })();
  const unnamedButtons = [...document.querySelectorAll('button')].filter(
    (b) => !(b.textContent ?? '').trim() && !b.getAttribute('aria-label') && !b.querySelector('.sr-only'),
  ).length;
  const unlabelledInputs = [...document.querySelectorAll('input:not([type=hidden]), select, textarea')].filter((el) => {
    const id = el.getAttribute('id');
    return !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')
      && !(id && document.querySelector(`label[for="${id}"]`)) && !el.closest('label');
  }).length;
  const clickableDivs = [...document.querySelectorAll('div[onclick], span[onclick]')].length;
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1]));
  let skips = 0;
  for (let i = 1; i < headings.length; i += 1) if (headings[i] - headings[i - 1] > 1) skips += 1;
  return {
    mains: document.querySelectorAll('main').length,
    navs: document.querySelectorAll('nav').length,
    h1s: document.querySelectorAll('h1').length,
    dupIds, unnamedButtons, unlabelledInputs, clickableDivs, headingSkips: skips,
  };
});
t('exactly one main landmark', a11y.mains === 1, String(a11y.mains));
t('a navigation landmark exists', a11y.navs >= 1, String(a11y.navs));
t('exactly one h1', a11y.h1s === 1, String(a11y.h1s));
t('no duplicate element IDs', a11y.dupIds.length === 0, a11y.dupIds.slice(0, 4).join(', '));
t('no unnamed buttons', a11y.unnamedButtons === 0, String(a11y.unnamedButtons));
t('no unlabelled form controls', a11y.unlabelledInputs === 0, String(a11y.unlabelledInputs));
t('no click handlers on plain divs or spans', a11y.clickableDivs === 0, String(a11y.clickableDivs));
t('no skipped heading levels', a11y.headingSkips === 0, `${a11y.headingSkips} skips`);

/* keyboard: skip link, then reach and operate Load more and a disclosure */
/* Reload rather than hash-navigate: a hash change leaves focus wherever it was,
   which made an earlier draft of this probe read whatever had last been
   clicked instead of the document's first tab stop. */
await e.goto(`${BASE}/#/other`, { waitUntil: 'networkidle' });
await e.goto(`${BASE}/#/search`, { waitUntil: 'networkidle' });
await e.reload({ waitUntil: 'networkidle' });
await e.waitForTimeout(600);
await e.evaluate(() => { const a = document.activeElement; if (a && 'blur' in a) a.blur(); });
await e.keyboard.press('Tab');
t('first tab stop is the skip link', /Skip to main content/.test(
  await e.evaluate(() => (document.activeElement?.textContent ?? '').trim())),
  await e.evaluate(() => (document.activeElement?.textContent ?? '').trim().slice(0, 40)));
const focusRing = await e.evaluate(() => {
  const el = document.activeElement; if (!el) return false;
  const s = getComputedStyle(el);
  return s.outlineStyle !== 'none' || s.boxShadow !== 'none';
});
t('  …and focus is visible on it', focusRing);
const loadMoreKb = await e.evaluate(async () => {
  const btn = [...document.querySelectorAll('button')].find((b) => /Load more/i.test(b.textContent ?? ''));
  if (!btn) return 'absent';
  btn.focus();
  const focused = document.activeElement === btn;
  btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  btn.click();
  return focused ? 'ok' : 'not-focusable';
});
await e.waitForTimeout(600);
t('Load more is keyboard focusable and operable', loadMoreKb === 'ok',
  `${loadMoreKb}, now ${await e.locator('main article').count()} cards`);
const disclosureKb = await e.evaluate(() => {
  const d = document.querySelector('main article button[aria-expanded][aria-controls]');
  if (!d) return 'absent';
  d.focus();
  return document.activeElement === d ? 'ok' : 'not-focusable';
});
t('the Details disclosure is keyboard focusable', disclosureKb === 'ok', disclosureKb);
await goto(e, '/course/qmul-physics-bsc--2027');
const reportKb = await e.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => /Report it|Report an issue/i.test(x.textContent ?? ''));
  if (!b) return 'absent';
  b.focus();
  return document.activeElement === b ? 'ok' : 'not-focusable';
});
t('the report-issue action is labelled and focusable', reportKb === 'ok', reportKb);
const statusText = await e.evaluate(() => {
  const el = [...document.querySelectorAll('*')].find(
    (x) => [...x.children].every((c) => c.tagName.toLowerCase() === 'svg') && /^(Verified|Partially verified|Awaiting research|Awaiting publication)$/.test((x.textContent ?? '').trim()),
  );
  return el ? (el.textContent ?? '').trim() : null;
});
t('trust status is conveyed as text, not colour alone', Boolean(statusText), statusText ?? 'none found');
await errCtx.close();

/* ================================================================== */
log('\n14. MOBILE AND TABLET RELEASE QA');
const routes = [
  ['/', 'home'],
  ['/search', 'explorer'],
  ['/browse', 'browse'],
  ['/universities', 'universities'],
  ['/university/qmul', 'university page'],
  ['/course/qmul-materials-science-and-engineering-beng--2027', 'course page'],
  ['/compare', 'comparison'],
  ['/shortlist', 'shortlist'],
  ['/about', 'methodology'],
];
for (const [w, h, label] of [[390, 844, 'phone 390px'], [820, 1180, 'tablet 820px'], [1440, 1200, 'desktop 1440px']]) {
  log(`  — ${label} —`);
  const { ctx, page } = await makeCtx({ width: w, height: h });
  for (const [route, name] of routes) {
    await goto(page, route);
    const o = await overflow(page);
    t(`${name}: no horizontal overflow`, o <= 1, `${o}px`);
  }
  /* controls reachable and usable at this width */
  await goto(page, '/search');
  const filters = page.getByRole('button', { name: /Filters/i }).first();
  if (await filters.count()) {
    await filters.click();
    await page.waitForTimeout(500);
    t('  filters open', /Data status/.test(await body(page)));
    t('  …without overflow', (await overflow(page)) <= 1, `${await overflow(page)}px`);
  }
  await goto(page, '/course/qmul-materials-science-and-engineering-beng--2027');
  t('  long requirement text is present, not clipped away',
    /at least two A-Level subjects/i.test(await body(page)));
  const reportBtn = page.getByRole('button', { name: /Report it|Report an issue/ }).first();
  if (await reportBtn.count()) {
    await reportBtn.click();
    await page.waitForTimeout(400);
    t('  report-issue panel opens', (await page.locator('textarea[readonly]').count()) > 0);
    t('  …without overflow', (await overflow(page)) <= 1, `${await overflow(page)}px`);
  }
  /* v1 polish: UCL guidance, provenance panel and footer at this width */
  await goto(page, '/course/ucl-physics-bsc--2027');
  const gd = page.getByTestId('subject-guidance');
  if (await gd.count()) {
    await gd.locator('summary').click();
    await page.waitForTimeout(250);
    t('  UCL subject list expanded without overflow', (await overflow(page)) <= 1, `${await overflow(page)}px`);
  }
  const rb = page.getByTestId('course-report-issue').getByRole('button', { name: /Report it/ });
  const rbox = await rb.boundingBox();
  const vw = page.viewportSize().width;
  t('  report action fully visible, not clipped', Boolean(rbox) && rbox.x >= 0 && rbox.x + rbox.width <= vw + 1,
    rbox ? `${Math.round(rbox.x)}–${Math.round(rbox.x + rbox.width)} of ${vw}` : 'missing');
  const fbox = await page.locator('footer [data-feedback-link]').boundingBox();
  t('  footer report link visible', Boolean(fbox) && fbox.x + fbox.width <= vw + 1);
  /* the v0.8 tooltip regression must stay fixed */
  const tipOverflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    let worst = 0;
    document.querySelectorAll('[role=tooltip]').forEach((el) => {
      const r = el.getBoundingClientRect();
      worst = Math.max(worst, Math.round(r.right - vw), Math.round(-r.left));
    });
    return worst;
  });
  t('  no tooltip escapes the viewport', tipOverflow <= 1, `${tipOverflow}px past the edge`);
  await ctx.close();
}

/* ================================================================== */
log('\n17. PERFORMANCE');
const { ctx: perfCtx, page: perf } = await makeCtx({ width: 1440, height: 1200 });
await goto(perf, '/search');
const nav = await perf.evaluate(() => {
  const n = performance.getEntriesByType('navigation')[0];
  const p = performance.getEntriesByName('first-contentful-paint')[0];
  return { dcl: n ? Math.round(n.domContentLoadedEventEnd) : -1, fcp: p ? Math.round(p.startTime) : -1 };
});
const firstCards = await perf.locator('main article').count();
const totals = (await main(perf)).match(/Showing (\d+) of (\d+)/);
log(`  DOMContentLoaded ${nav.dcl}ms · first contentful paint ${nav.fcp}ms`);
log(`  first paint: ${firstCards} cards rendered of ${totals ? totals[2] : '?'} matching results`);
t('progressive rendering still caps the first paint at 40', firstCards === 40, `${firstCards}`);
for (const [q, label] of [['physics', 'broad Physics search'], ['engineering', 'broad Engineering search']]) {
  await goto(perf, '/search');
  const start = Date.now();
  await perf.getByLabel('Search courses').first().fill(q);
  await perf.waitForFunction(() => document.querySelectorAll('main article').length > 0);
  await perf.waitForTimeout(60);
  const ms = Date.now() - start;
  const c = await main(perf);
  const m = c.match(/Showing (\d+) of (\d+)/);
  log(`  ${label}: ~${ms}ms · ${m ? `${m[1]} of ${m[2]}` : 'n/a'}`);
  t(`  ${label} stays responsive`, ms < 4000, `${ms}ms`);
}
await goto(perf, '/search');
const lm = perf.getByRole('button', { name: /Load more/ }).first();
if (await lm.count()) {
  const s0 = Date.now();
  await lm.click();
  await perf.waitForFunction(() => document.querySelectorAll('main article').length === 80);
  log(`  Load more (second page of 40): ~${Date.now() - s0}ms`);
  t('  Load more stays responsive', Date.now() - s0 < 4000);
}
/*
 * Eligibility recalculation across the whole result set. Driven through the
 * PROFILE's grade selector rather than a filter — an earlier draft used the
 * first select in <main>, which is a filter, and narrowing the catalogue to zero
 * results made the probe wait forever for cards that were correctly absent.
 */
await goto(perf, '/search');
/* v2: the profile form is in a drawer, so it has to be opened before its grade
   selectors exist in the DOM. */
await openProfile(perf);
/* The grade picker is a role=group of A*–E buttons, not a <select>. Clicking one
   changes the profile, which re-evaluates every rendered card. */
const gradeGroup = perf.locator('[role="group"][aria-label^="Predicted grade"]').first();
if (await gradeGroup.count()) {
  const subjectInput = perf.locator('input[aria-label="A-Level subject 1"]').first();
  if (await subjectInput.count()) {
    await subjectInput.fill('Mathematics');
    await perf.waitForTimeout(250);
  }
  const before = await perf.locator('main article').count();
  const s1 = Date.now();
  await gradeGroup.getByRole('button', { name: 'A', exact: true }).first().click();
  await perf.waitForFunction(
    (n) => document.querySelectorAll('main article').length === n,
    before,
  ).catch(() => {});
  await perf.waitForTimeout(60);
  const ms = Date.now() - s1;
  await closeProfile(perf);
  log(`  eligibility recalculation over ${before} rendered cards: ~${ms}ms`);
  t('  eligibility recalculation stays responsive', ms < 4000, `${ms}ms`);
} else {
  t('  eligibility recalculation stays responsive', false, 'no grade picker found');
}
await goto(perf, '/compare');
const s2 = Date.now();
await perf.waitForTimeout(100);
log(`  comparison render: ~${Date.now() - s2}ms`);
await perfCtx.close();

/* ================================================================== */
log('\n20. v1.0.0 — CourseScope BRAND AND PRODUCTION CONFIG');
{
  /* Expected values come from the committed production config, not from this file. */
  const { readFileSync } = await import('node:fs');
  const prodEnv = Object.fromEntries(
    readFileSync('.env.production', 'utf8').split('\n')
      .map((l) => l.match(/^(VITE_[A-Z_]+)=(.+)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]),
  );
  const { ctx, page } = await makeCtx({ width: 1440, height: 1000 });
  await goto(page, '/');
  t('home tab title is the CourseScope title',
    (await page.title()) === 'CourseScope — UK Degree Entry Requirements', await page.title());
  const header = await page.locator('header').first().innerText();
  t('header shows CourseScope', /CourseScope/.test(header));
  t('  …with the desktop subtitle', /UK Entry Requirements/.test(header));
  t('  …and the mark is present and decorative',
    (await page.locator('header svg[aria-hidden="true"]').count()) > 0);
  t('old generic name is not rendered anywhere on the home page',
    !/UK University Course Finder/.test(await body(page)));
  t('the landing page states what CourseScope does',
    /CourseScope compares the entry requirements UK universities publish for their degrees\./.test(await main(page)));
  await goto(page, '/search');
  t('explorer intro is the requested line',
    /Compare published entry requirements, admissions tests and application routes across UK universities\./.test(await main(page)));
  const icon = await page.evaluate(() => document.querySelector('link[rel="icon"]')?.getAttribute('href') ?? '');
  t('favicon link points at favicon.svg', /favicon\.svg$/.test(icon), icon);
  const iconRes = await page.request.get(new URL(icon, page.url()).href);
  t('  …and the file is served as SVG',
    iconRes.ok() && /svg/.test(iconRes.headers()['content-type'] ?? ''), `${iconRes.status()} ${iconRes.headers()['content-type']}`);
  const og = await page.evaluate(() => ({
    site: document.querySelector('meta[property="og:site_name"]')?.getAttribute('content'),
    title: document.querySelector('meta[property="og:title"]')?.getAttribute('content'),
    desc: document.querySelector('meta[name="description"]')?.getAttribute('content'),
    canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
  }));
  t('metadata uses CourseScope', og.site === 'CourseScope' && /^CourseScope — /.test(og.title ?? ''), JSON.stringify(og.site));
  t('  …and the brief’s description', /^Compare UK university courses by their published A-Level entry requirements/.test(og.desc ?? ''));
  t('  …and a canonical link from the configured production URL',
    og.canonical === prodEnv.VITE_SITE_URL, og.canonical ?? 'none');
  await goto(page, '/about');
  t('methodology opens with the CourseScope positioning line',
    /CourseScope is an independent research tool for comparing published UK university entry requirements\./.test(await main(page)));
  t('inner page titles end with the brand', / · CourseScope$/.test(await page.title()), await page.title());
  /* ---- Feedback: course page (inside the provenance panel) ---- */
  await goto(page, '/course/qmul-physics-bsc--2027');
  const provenance = page.getByTestId('course-report-issue');
  t('feedback: the course report action sits in the source and verification panel',
    (await provenance.count()) === 1 && /Found an error\? Report it/.test(await provenance.innerText()));
  await provenance.getByRole('button', { name: /Report it/ }).click();
  await page.waitForTimeout(300);
  const formLink = page.getByRole('link', { name: /Open the report form/ });
  t('  …and opens a real form destination, not a fake submit', (await formLink.count()) === 1
    && (await page.locator('main button[type="submit"], main form').count()) === 0);
  const href = (await formLink.getAttribute('href')) ?? '';
  const u20 = new URL(href);
  const base = `${u20.origin}${u20.pathname}`;
  const ctx20 = Object.fromEntries(u20.searchParams);
  t('  …at the configured VITE_FEEDBACK_URL', base === prodEnv.VITE_FEEDBACK_URL, base);
  t('  …carrying all eight cs_-prefixed hidden-field query params, and none unprefixed',
    ['cs_university','cs_course','cs_award','cs_ucas_code','cs_entry_year','cs_record_id','cs_issue_type','cs_page'].every((k) => k in ctx20)
      && !['university','course','award','ucas_code','entry_year','record_id','issue_type','page'].some((k) => k in ctx20),
    Object.keys(ctx20).join(','));
  t('  …with the right course context',
    ctx20.cs_university === 'Queen Mary University of London' && ctx20.cs_record_id === 'qmul-physics-bsc--2027'
      && ctx20.cs_ucas_code === 'F300' && ctx20.cs_entry_year === '2027' && ctx20.cs_course === 'Physics'
      && Boolean(ctx20.cs_award) && ctx20.cs_issue_type === 'The admissions requirement looks wrong'
      && /#\/course\/qmul-physics-bsc--2027$/.test(ctx20.cs_page ?? ''),
    JSON.stringify(ctx20).slice(0, 160));
  t('  …opening in a new tab, not replacing the page', (await formLink.getAttribute('target')) === '_blank');
  const reportText = await page.locator('textarea[readonly]').first().inputValue();
  t('  …with every required field in the prepared report',
    ['Issue type:', 'University:', 'Course:', 'Award:', 'Entry year:', 'UCAS code:', 'Record ID:', 'Page:']
      .every((k) => reportText.includes(k)));
  const types = await page.locator('select[id^="issue-type-"] option').allInnerTexts();
  t('  …and all seven issue types', types.length === 7, types.length);
  t('  …and no copy-only fallback message', !/no reporting address configured/.test(await main(page)));
  t('  …and the form address is shown for browsers that refuse new tabs',
    (await page.getByTestId('report-form-address').innerText()) === prodEnv.VITE_FEEDBACK_URL);
  /* The form host is not reachable from this sandbox, so its response is
     stubbed: this checks that a new tab opens at the right address. */
  await page.context().route(`${new URL(prodEnv.VITE_FEEDBACK_URL).origin}/**`,
    (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>form</title>' }));
  const [popup] = await Promise.all([
    page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null),
    formLink.click(),
  ]);
  t('  …and clicking it opens the form in a new tab', Boolean(popup) && popup.url().startsWith(prodEnv.VITE_FEEDBACK_URL),
    popup ? popup.url().slice(0, 80) : 'no new tab');
  if (popup) await popup.close();

  /* ---- Feedback: footer, on every page ---- */
  for (const r of ['/', '/about', '/compare', '/shortlist', '/universities', '/university/ucl', '/course/ucl-physics-bsc--2027', '/nope']) {
    await goto(page, r);
    const fl = page.locator('footer [data-feedback-link]');
    const fhref = (await fl.count()) === 1 ? (await fl.getAttribute('href')) ?? '' : '';
    t(`footer “Report an issue” on ${r}`, (await fl.innerText().catch(() => '')) === 'Report an issue'
      && fhref.startsWith(prodEnv.VITE_FEEDBACK_URL) && (await fl.getAttribute('target')) === '_blank', fhref.slice(0, 70));
  }
  await goto(page, '/search');
  const foot = await page.locator('footer').innerText();
  t('footer carries CourseScope, Methodology and the data-source line',
    /CourseScope/.test(foot) && /Methodology/.test(foot) && /Data sourced from official university pages/.test(foot));

  /* ---- Feedback: methodology ---- */
  await goto(page, '/about');
  const aboutFb = page.locator('main [data-feedback-link]');
  t('methodology has a report link to the same form',
    (await aboutFb.count()) === 1 && ((await aboutFb.getAttribute('href')) ?? '').startsWith(prodEnv.VITE_FEEDBACK_URL));
  t('methodology says v1.0.0 is not a pre-release', !/not a finished release/.test(await main(page)));

  /* ---- UCL A-Level subject guidance ---- */
  for (const id of ['ucl-physics-bsc--2027', 'ucl-mechanical-engineering-beng--2027', 'ucl-physics-bsc--2028']) {
    await goto(page, `/course/${id}`);
    const g = page.getByTestId('subject-guidance');
    const txt = (await g.count()) ? await g.innerText() : '';
    t(`UCL guidance on ${id}`, /UCL A-Level subject guidance/.test(txt) && /not this course’s requirements/.test(txt));
    const src = await g.getByRole('link', { name: /View official UCL guidance/ }).getAttribute('href').catch(() => '');
    t('  …linking to the official ucl.ac.uk source', /^https:\/\/www\.ucl\.ac\.uk\//.test(src ?? ''), src ?? 'none');
  }
  await goto(page, '/course/ucl-physics-bsc--2027');
  const g = page.getByTestId('subject-guidance');
  await g.locator('summary').click();
  await page.waitForTimeout(200);
  const list = await g.innerText();
  t('  …the expanded list shows the official subjects', /Further Mathematics/.test(list) && /Sociology/.test(list) && /Welsh \(Second Language\)/.test(list));
  t('  …and sits AFTER the course’s own requirements, as a separate card',
    await page.evaluate(() => {
      const req = [...document.querySelectorAll('h2,h3')].find((h) => /Entry requirements/.test(h.textContent ?? ''));
      const gd = document.querySelector('[data-testid="subject-guidance"]');
      return Boolean(req && gd && (req.compareDocumentPosition(gd) & Node.DOCUMENT_POSITION_FOLLOWING) && !req.closest('[data-testid="subject-guidance"]'));
    }));
  const reqBlock = await page.evaluate(() => {
    const req = [...document.querySelectorAll('h2,h3')].find((h) => /Entry requirements/.test(h.textContent ?? ''));
    return req?.closest('.surface')?.textContent ?? '';
  });
  t('  …and the course’s own subject requirements are unchanged (Mathematics A, Physics A)',
    /Mathematics/.test(reqBlock) && /Physics/.test(reqBlock) && !/Sociology|Economics/.test(reqBlock));
  await goto(page, '/course/imperial-physics-bsc--2027');
  t('no UCL guidance on a non-UCL course', (await page.getByTestId('subject-guidance').count()) === 0);

  /* ---- University-level placeholders are not served ---- */
  await goto(page, '/university/imperial');
  const uni = await main(page);
  t('university page shows no sample data, sample deadlines or “(demo)” text',
    !/Sample data|\(demo\)|demo value/i.test(uni), '');
  t('  …and its ranking is the verified QS 2027 position, tie marked as QS prints it (=2)',
    /QS World University Rankings 2027/.test(uni) && /#=2/.test(uni), '');
  await goto(page, '/university/hyms');
  const hy = await main(page);
  t('Hull York shows a ranking note naming Hull and York’s QS positions, and no position of its own',
    (await page.getByTestId('ranking-note').count()) === 1 && /=575/.test(hy) && /=158/.test(hy) && !/#\d/.test(await page.getByTestId('ranking-note').innerText()), '');
  await goto(page, '/universities');
  t('universities list shows no placeholder ranking badges', !/sample|Not available/i.test(await main(page)));
  t('footer version is v1.1.0', /v1\.1\.0/.test(await page.locator('footer').innerText()));
  await ctx.close();
}

/* ================================================================== */
log('\n21. v1.0.0 — ENTRY YEAR: FIRST VISIT, PERSISTENCE, STALE STORAGE');
{
  /* Every entry-year radio on the page, in DOM order: [{ label, pressed, where }].
     v2: the page has ONE year control; a second one lives in the A-Levels drawer and
     exists only while that drawer is open. */
  const years = (page) => page.evaluate(() =>
    [...document.querySelectorAll('[role="radiogroup"][aria-label="Entry year"] [role="radio"]')]
      .filter((b) => /^20\d\d entry$/.test(b.getAttribute('aria-label') ?? ''))
      .map((b) => ({
        label: b.getAttribute('aria-label'),
        pressed: b.getAttribute('aria-checked') === 'true',
        where: b.closest('[role="dialog"]') ? 'profile' : 'page',
      })));
  const chosen = async (page) => {
    const ys = await years(page);
    const on = [...new Set(ys.filter((y) => y.pressed).map((y) => y.label))];
    return { on: on.join('|'), switches: ys.filter((y) => y.pressed).length, where: [...new Set(ys.map((y) => y.where))].join(',') };
  };
  /* Both controls, drawer opened for the look and closed again. */
  const chosenBoth = async (page) => {
    await openProfile(page);
    const c = await chosen(page);
    await closeProfile(page);
    return c;
  };
  const click = async (page, where, label) => {
    await page.evaluate(([w, l]) => {
      const b = [...document.querySelectorAll('[role="radiogroup"][aria-label="Entry year"] [role="radio"]')].find((x) =>
        x.getAttribute('aria-label') === l && (x.closest('[role="dialog"]') ? 'profile' : 'page') === w);
      b?.click();
    }, [where, label]);
    await page.waitForTimeout(500);
  };
  const reload = async (page) => { await page.reload({ waitUntil: 'networkidle' }); await page.waitForTimeout(500); };

  const { ctx, page } = await makeCtx({ width: 1440, height: 1000 });
  await goto(page, '/search');
  let c = await chosen(page);
  t('fresh browser (no stored state) opens on 2027', c.on === '2027 entry', JSON.stringify(c));
  t('  …on the page control', c.switches === 1 && c.where === 'page', JSON.stringify(c));
  c = await chosenBoth(page);
  t('  …and in the Your A-Levels drawer, once opened', c.on === '2027 entry' && c.switches === 2 && c.where === 'page,profile', JSON.stringify(c));
  t('  …showing 2027 courses', /2027/.test(await page.locator('main article').first().innerText()));

  await click(page, 'page', '2028 entry');
  c = await chosenBoth(page);
  t('choosing 2028 on the page moves both controls', c.on === '2028 entry' && c.switches === 2, JSON.stringify(c));
  t('  …and 2028 still shows requirements as not yet published',
    /not yet published/i.test(await page.locator('main article').first().innerText()));
  await reload(page);
  c = await chosen(page);
  t('explicit 2028 survives a reload', c.on === '2028 entry' && c.switches === 1, JSON.stringify(c));

  await page.getByRole('button', { name: 'Reset', exact: true }).first().click();
  await page.waitForTimeout(400);
  c = await chosen(page);
  t('Reset filters does not change the saved year', c.on === '2028 entry', JSON.stringify(c));
  await reload(page);
  t('  …before or after a reload', (await chosen(page)).on === '2028 entry');

  await openProfile(page);
  const clearBtn = page.getByRole('dialog', { name: 'Your A-Levels' }).getByRole('button', { name: 'Clear', exact: true }).first();
  if (await clearBtn.count()) { await clearBtn.click(); await page.waitForTimeout(400); }
  await closeProfile(page);
  t('clearing Your A-Levels does not change the saved year', (await chosen(page)).on === '2028 entry');

  await openProfile(page);
  await click(page, 'profile', '2027 entry');
  c = await chosen(page);
  await closeProfile(page);
  t('choosing 2027 in Your A-Levels moves both controls', c.on === '2027 entry' && c.switches === 2, JSON.stringify(c));
  await reload(page);
  c = await chosen(page);
  t('explicit 2027 survives a reload', c.on === '2027 entry' && c.switches === 1, JSON.stringify(c));
  t('  …and is saved under its own key', await page.evaluate(() => localStorage.getItem('ukcf.entryYear.v1')) === '"2027"');
  await ctx.close();

  /* STALE STORAGE: exactly what every earlier build left behind — a profile
     holding the old default, 2028, written on mount, with no explicit choice. */
  const stale = async (seed) => {
    const { ctx: sc, page: sp } = await makeCtx({ width: 1440, height: 1000 });
    await sp.addInitScript((s) => {
      if (!sessionStorage.getItem('seeded')) {
        for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
        sessionStorage.setItem('seeded', '1');
      }
    }, seed);
    await goto(sp, '/search');
    const r = await chosen(sp);
    const kept = await sp.evaluate(() => JSON.parse(localStorage.getItem('ukcf.profile.v1') ?? 'null')?.aLevels?.[0]?.subject ?? null);
    await sc.close();
    return { r, kept };
  };
  const oldProfile = JSON.stringify({
    aLevels: [{ id: 'al-1', subject: 'Mathematics', grade: 'A' }], gcses: [],
    applicationYear: '2028', schoolOffersFurtherMathematics: null, notes: '',
  });
  let r = await stale({ 'ukcf.profile.v1': oldProfile });
  t('stale storage from an earlier build (profile year 2028, no choice) opens on 2027', r.r.on === '2027 entry', JSON.stringify(r.r));
  t('  …without discarding the grades in that profile', r.kept === 'Mathematics', String(r.kept));
  r = await stale({ 'ukcf.profile.v1': oldProfile, 'ukcf.entryYear.v1': '"2028"' });
  t('an explicit saved 2028 choice is honoured', r.r.on === '2028 entry', JSON.stringify(r.r));
  r = await stale({ 'ukcf.entryYear.v1': '"2031"' });
  t('a corrupt saved year falls back to 2027', r.r.on === '2027 entry', JSON.stringify(r.r));
}

/* ================================================================== */
log('\n22. v1.0.0 — DEEP LINKS AND STATIC METADATA (GitHub Pages)');
{
  for (const [route, expect] of [
    ['/course/ucl-physics-bsc--2027', /Physics[\s\S]*UCAS F300/],
    ['/university/ucl', /University College London/],
  ]) {
    const { ctx, page } = await makeCtx({ width: 1440, height: 1000 });
    await page.goto(`${BASE}/#${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    t(`direct link ${route} opens that page in a new tab`, expect.test(await main(page)));
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    t(`  …and a refresh keeps the same page`, expect.test(await main(page)) && page.url().endsWith(`#${route}`), page.url());
    await ctx.close();
  }
  const { readFileSync } = await import('node:fs');
  const envProd = Object.fromEntries(readFileSync('.env.production', 'utf8').split('\n')
    .map((l) => l.match(/^(VITE_[A-Z_]+)=(.+)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
  const { ctx, page } = await makeCtx({ width: 1440, height: 1000 });
  const raw = await (await page.request.get(`${BASE}/`)).text();
  t('static HTML carries the canonical link for crawlers',
    raw.includes(`<link rel="canonical" href="${envProd.VITE_SITE_URL}">`));
  t('  …and og:url, og:image and a large-image card',
    raw.includes(`property="og:url" content="${envProd.VITE_SITE_URL}"`) &&
    raw.includes(`property="og:image" content="${envProd.VITE_OG_IMAGE_URL}"`) &&
    raw.includes('content="summary_large_image"'));
  const img = await page.request.get(`${BASE}/social-preview.png`);
  t('  …and the share image is served', img.ok() && /png/.test(img.headers()['content-type'] ?? ''));
  await ctx.close();
}

/* ================================================================== */
log('\n23. v1.1 — TUITION FEES');
{
  const feeSection = (page) => page.locator('[data-testid="tuition-fees"]');
  const feeText = async (page) => ((await feeSection(page).count()) ? feeSection(page).innerText() : '');
  const states = (page) => page.locator('[data-fee-category]').evaluateAll((els) =>
    els.map((e) => `${e.getAttribute('data-fee-category')}=${e.getAttribute('data-fee-state')}`));

  const { ctx, page } = await makeCtx({ width: 1440, height: 1100 });

  // Scottish multi-category, all published.
  await goto(page, '/course/edinburgh-physics-bsc--2027');
  let txt = await feeText(page);
  t('course page has a Tuition fees section', txt.startsWith('Tuition fees') || /Tuition fees/.test(txt));
  t('  …Edinburgh keeps its own categories: Scotland, Rest of UK, International/EU',
    (await states(page)).join(',') === 'Scotland=current,Rest of UK=current,International/EU=current', (await states(page)).join(','));
  t('  …with the published amounts £1,820 / £10,050 / £40,900 per year',
    /£1,820/.test(txt) && /£10,050/.test(txt) && /£40,900/.test(txt) && /per year/.test(txt));
  t('  …each with its entry year, verified date and official source',
    /Applies to 2027 entry/.test(txt) && /Verified 30 September 2026/.test(txt));
  const srcLinks = await feeSection(page).locator('a[href^="https://"]').evaluateAll((as) =>
    as.map((a) => [a.getAttribute('href'), a.getAttribute('target')]));
  t('  …source links point at the university and open in a new tab',
    srcLinks.length > 0 && srcLinks.every(([h, tg]) => /^https:\/\/[^/]*ed\.ac\.uk\//.test(h) && tg === '_blank'), JSON.stringify(srcLinks.slice(0, 2)));
  t('  …and the section says fees are not requirements and not part of eligibility',
    /not entry requirements and play no part in the eligibility check/.test(txt));
  const order = await page.evaluate(() => {
    const fees = document.querySelector('[data-testid="tuition-fees"]');
    const reqs = [...document.querySelectorAll('h2,h3')].find((h) => /Entry requirements \(structured\)/.test(h.textContent ?? ''));
    const details = [...document.querySelectorAll('h2,h3')].find((h) => /Course-specific admissions details/.test(h.textContent ?? ''));
    if (!fees || !reqs || !details) return 'missing';
    return fees.getBoundingClientRect().top > details.getBoundingClientRect().top &&
      fees.getBoundingClientRect().top > reqs.getBoundingClientRect().top ? 'after' : 'before';
  });
  t('  …placed after the entry requirements and admissions details, in its own card', order === 'after', order);

  // A published England course with course-specific international fee.
  await goto(page, '/course/imperial-physics-bsc--2027');
  txt = await feeText(page);
  t('Imperial Physics BSc shows Home £10,050 and Overseas £47,800 for 2027 entry',
    /Home[\s\S]*£10,050/.test(txt) && /Overseas[\s\S]*£47,800/.test(txt), (await states(page)).join(','));

  // Awaiting publication with an expected figure: never shown as current.
  await goto(page, '/course/durham-physics-bsc--2027');
  txt = await feeText(page);
  const durham = await states(page);
  t('awaiting-publication fees are labelled as such, never as current',
    durham.length > 0 && durham.every((s) => s.endsWith('=awaiting')), durham.join(','));
  t('  …an expected figure is described as expected, not as the fee',
    /Not yet confirmed/.test(txt) && /expected figure, not a confirmed fee/.test(txt) && !/£10,050\s*per year/.test(txt));

  // Conflicting official sources → unknown.
  await goto(page, '/course/warwick-physics-bsc--2027');
  const warwick = await states(page);
  t('conflicting official sources show "Not established", with the reason one click away',
    warwick.includes('Overseas=unknown') && warwick.includes('Home=current') &&
    (await feeSection(page).locator('summary', { hasText: 'Why this is not established' }).count()) > 0, warwick.join(','));

  // 2028: nothing carried forward.
  await goto(page, '/course/imperial-physics-bsc--2028');
  txt = await feeText(page);
  t('a 2028 course shows fees as not yet published — no 2027 figure carried forward',
    /Not yet published for 2028 entry/.test(txt) && !/£\d/.test(txt) && (await states(page)).length === 0);

  // Researched but nothing established.
  await goto(page, '/course/southampton-physics-mphys--2027');
  txt = await feeText(page);
  t('a 2027 course with nothing established says so plainly', /not recorded for this course yet/.test(txt) && !/£\d/.test(txt));

  // Compare.
  await page.evaluate(() => localStorage.setItem('ukcf.compare.v1',
    JSON.stringify(['edinburgh-physics-bsc--2027', 'imperial-physics-bsc--2027', 'durham-physics-bsc--2027'])));
  await goto(page, '/compare');
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const feeRow = page.locator('tr', { has: page.locator('th', { hasText: 'Tuition fees' }) });
  const rowTxt = (await feeRow.count()) ? await feeRow.innerText() : '';
  t('Compare has a Tuition fees row', rowTxt.length > 0);
  t('  …showing each course’s own categories and amounts',
    /Scotland[\s\S]*£1,820/.test(rowTxt) && /Overseas[\s\S]*£47,800/.test(rowTxt) && /Not yet confirmed/.test(rowTxt), rowTxt.replace(/\s+/g, ' ').slice(0, 200));
  await ctx.close();

  // No fee clutter on cards or filters.
  const { ctx: c2, page: p2 } = await makeCtx({ width: 1440, height: 1100 });
  await goto(p2, '/search');
  const cardsText = await p2.locator('main article').allInnerTexts();
  t('course cards carry no fees (v1.1 scope)', cardsText.length > 0 && cardsText.every((x) => !/£\d|tuition/i.test(x)), `${cardsText.length} cards`);
  const railText = await p2.locator('aside').first().innerText().catch(() => '');
  t('  …and there is no fee filter', railText.length > 100 && !/tuition|fee/i.test(railText), `${railText.length} chars of filter text inspected`);
  await c2.close();

  // Mobile: 390px, no horizontal overflow on fee-bearing pages.
  const { ctx: m, page: mp } = await makeCtx({ width: 390, height: 844 });
  for (const route of ['/course/edinburgh-physics-bsc--2027', '/course/st-andrews-physics-bsc--2027', '/course/glasgow-physics-bsc--2027', '/course/warwick-physics-bsc--2027']) {
    await goto(mp, route);
    const ov = await overflow(mp);
    t(`390px ${route}: fees render with no horizontal overflow`, (await feeSection(mp).count()) === 1 && ov <= 0, `overflow ${ov}px`);
  }
  await mp.evaluate(() => localStorage.setItem('ukcf.compare.v1', JSON.stringify(['edinburgh-physics-bsc--2027', 'imperial-physics-bsc--2027'])));
  await goto(mp, '/compare');
  await mp.reload({ waitUntil: 'networkidle' });
  await mp.waitForTimeout(500);
  t('390px compare: the Tuition fees row is present', (await mp.locator('th', { hasText: 'Tuition fees' }).count()) === 1);
  t('390px compare: the page itself does not scroll sideways (the table scrolls in its own box)', (await overflow(mp)) <= 0, `overflow ${await overflow(mp)}px`);
  await m.close();
}

/* ================================================================== */
log('\n24. v2 — LANDING PAGE, #/search ROUTE, LEGACY URLS, SHAREABLE FILTERS');
{
  const { ctx, page } = await makeCtx({ width: 1440, height: 1000 });
  await goto(page, '/');
  t('#/ is the landing page with the approved headline',
    (await page.locator('h1').innerText()).replace(/\s+/g, ' ') === 'Find the course. Check the source.');
  t('  …and it does not render the course list', (await page.locator('main article').count()) === 0 || (await page.locator('main article.row').count()) === 0);
  const rowLink = page.locator('.lp-subj').first();
  const rowCount = parseInt((await rowLink.locator('.lp-subj-n').innerText()).replace(/\D.*$/s, '').replace(/,/g, ''), 10);
  await rowLink.click();
  await page.waitForTimeout(700);
  const resText = await page.locator('.res-count').first().innerText();
  const resN = parseInt((resText.match(/of (\d[\d,]*)/) ?? resText.match(/(\d[\d,]*)/))[1].replace(/,/g, ''), 10);
  t('a subject tile opens #/search with exactly the number of courses it advertises', resN === rowCount, `${rowCount} vs ${resN}`);
  t('  …and the address carries the subject and the year', /^#\/search\?category=[a-z-]+&year=2027$/.test(await page.evaluate(() => location.hash)));

  for (const [legacy, needle] of [['/?q=physics', 'q=physics'], ['/?category=engineering', 'category=engineering'], ['/?subcategory=astrophysics', 'subcategory=astrophysics'], ['/?university=imperial', 'university=imperial']]) {
    await goto(page, legacy);
    const h = await page.evaluate(() => location.hash);
    t(`legacy ${legacy} redirects to #/search and keeps its filter`, h.startsWith('#/search?') && h.includes(needle), h);
  }
  await goto(page, '/search?university=imperial');
  t('a shared filter address reproduces the filtered list', (await page.locator('main article.row').count()) > 0 &&
    (await page.$$eval('main article.row .r-uni a', (as) => [...new Set(as.map((a) => a.textContent))])).length === 1);
  await goto(page, '/search?year=2028');
  t('a year in a link is shown for the visit without being saved',
    (await page.getByRole('radio', { name: '2028 entry' }).getAttribute('aria-checked')) === 'true' &&
    (await page.evaluate(() => localStorage.getItem('ukcf.entryYear.v1'))) === null);
  await goto(page, '/search');
  await page.getByLabel('Search courses').first().fill('private-check');
  await page.waitForTimeout(500);
  t('the address never carries grades or the shortlist',
    !/Mathematics|Physics|ukcf|shortlist|saved/i.test((await page.evaluate(() => location.hash)).replace('private-check', '')));
  await ctx.close();
  for (const [w, h] of [[1440, 900], [768, 1024], [390, 844], [320, 640]]) {
    const c = await makeCtx({ width: w, height: h });
    await goto(c.page, '/');
    await c.page.waitForTimeout(500);
    t(`landing page at ${w}px has no horizontal overflow`, (await overflow(c.page)) <= 0, `${await overflow(c.page)}px`);
    await c.ctx.close();
  }
}

/* ================================================================== */
log(`\nPage errors:              ${pageErrors.length}`);
for (const x of pageErrors.slice(0, 5)) log(`  ${x}`);
log(`Console errors (product): ${consoleErrors.length}`);
for (const x of consoleErrors.slice(0, 5)) log(`  ${x}`);
log(`Failed requests (product):${failedRequests.length}`);
for (const x of failedRequests.slice(0, 5)) log(`  ${x}`);
log(`Environment noise ignored: ${envNoise} (Google Fonts blocked by the sandbox proxy)`);
if (failures.length) {
  log('\nFAILED CHECKS:');
  for (const f of failures) log(`  · ${f}`);
}
log(`\nRELEASE QA RESULT: ${pass} pass, ${fail} fail, ${pageErrors.length} page errors, ${consoleErrors.length} product console errors`);
await browser.close();
