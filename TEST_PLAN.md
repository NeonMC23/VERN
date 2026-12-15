# VΞRN — Manual Test Plan

**Purpose:** record the checks that matter for the public surface and the checks that still need a
real browser session. This is not an automated test suite.

**Last updated:** 2026-12-15 (Library overhaul and Tracks curriculum architecture)

---

## 1. Commands that are run for every change

```bash
# JavaScript syntax
for f in assets/js/*.js assets/js/tracks/*.js scripts/check-language.js; do node --check "$f"; done

# Python syntax
python3 -m py_compile scripts/*.py
rm -rf scripts/__pycache__

# Library data: regenerate derived index, validate schema/links/backlinks
python3 scripts/build-library-relations.py
python3 scripts/validate-library.py

# Language guard (must print CONFORME and exit 0)
node scripts/check-language.js --titles

# Generated shells must be reproducible
python3 scripts/build-pages.py
git diff --check
```

Expected current language-guard result: **261/261 entries rendered, 0 render errors, 0 detections,
exit 0**. Expected library validation: **0 errors**, warnings for 32 HTTP source URLs, 11
descriptive-only relations and 393 undocumented reference targets. `--strict-refs` intentionally
fails while any target remains undocumented.

---

## 2. Executed during M1

### Static pages

| Check | Result |
| --- | --- |
| Home renders at 1280 px with primary and secondary actions | Pass (headless Firefox screenshot) |
| Home renders at 390 px without horizontal overflow | Pass (headless Firefox screenshot) |
| Home heading order: `h1` → `h2` sections → `h3` cards | Pass (DOM inspection) |
| About renders with all sections | Pass (headless Firefox screenshot) |
| Tools renders the planned status and is not empty | Pass (headless Firefox screenshot) |
| Home, About and Tools show the correct `aria-current` nav item | Pass (DOM inspection) |

### Error pages

| Check | Result |
| --- | --- |
| `/404.html` shows “Page not found” with Home/Library actions | Pass (headless Firefox screenshot) |
| `/library/not-a-real-id/` shows “Resource not found” with Back to Library | Pass (headless Firefox screenshot) |
| Unknown Library route marks Library current | Pass (headless Firefox screenshot) |
| Arbitrary missing page does not mark any nav item current | Pass (headless Firefox screenshot) |
| Error copy contains no filesystem paths or HTTP status | Pass (DOM inspection) |
| Error titles: “Page not found — VΞRN”, “Resource not found — VΞRN”, “Resource unavailable — VΞRN” | Pass (Node minimal-DOM harness executing `library-builder.js`) |

### Tracks fixture isolation

| Check | Result |
| --- | --- |
| Production hostname, no query → only `digital-fundamentals`, `programming` | Pass (Node harness executing `tracks-data.js`) |
| Localhost, no query → only the two public tracks | Pass (same harness) |
| Localhost with `?dev=1` → widget lab is available | Pass (same harness) |
| Production hostname with `?dev=1` → widget lab remains hidden | Pass (same harness) |

### Data and generated files

| Check | Result |
| --- | --- |
| 210 catalogued Library resources still render | Pass (language guard) |
| Generated shells reproduce byte-for-byte | Pass |
| All JS syntax checks | Pass |
| All Python files compile | Pass |
| `git diff --check` | Pass |

### M3 course validation

| Check | Result |
| --- | --- |
| Six Digital Fundamentals lessons parse as JSON | Pass |
| Manifest entries resolve to files; IDs and filenames match | Pass |
| Every lesson has title, description and content array | Pass |
| Every lesson has objectives, prerequisites, recap and next step | Pass |
| Every lesson has at least one exercise | Pass |
| Exercise data matches renderer rules (options, answers, pairs, ordering, blanks) | Pass (ad-hoc structural validator) |
| All five exercise types appear across the course | Pass: choice, matching, ordering, fill_blank, text_input |
| All six lessons render through the real `tracks-renderer.js` in a minimal DOM | Pass (Node harness): no exceptions, no `undefined` or `[object Object]` in rendered text |
| All Library links point at existing resource IDs | Pass |
| No development fixture appears in the public manifest or data layer | Pass (Node harness) |
| Language guard remains `CONFORME` | Pass — 210/210 Library resources |
| No new third-party asset or dependency introduced | Pass |

---

### M4 interface validation

| Check | Result |
| --- | --- |
| Home, About, Tools and error page screenshots at 1280 px | Pass |
| Home at 390 px and 820 px | Pass |
| About and Tools at 390 px | Pass |
| Home in light theme at 1280 px | Pass (visual contrast check) |
| Mobile navigation panel layout with the menu open | Pass (static preview without JS; JS closes it on load) |
| Catalog row index desktop and mobile | Pass (representative static preview using the production CSS/markup classes) |
| Resource reading layout desktop and mobile | Pass (representative static preview using the production CSS/markup classes) |
| Catalog DOM harness: 210 rows render; search filters to 66; clearing restores 210 | Pass |
| Catalog DOM harness: Browser filter returns 21; name sort reorders correctly | Pass |
| Resource builder harness: layout, 12 sections, generated TOC | Pass |
| Resource error harness: panel class, titles and plain text | Pass |
| Tracks renderer harness after shared CSS changes | Pass (all six lessons, no exceptions) |
| Tracks static preview: track cards, lesson list, prose, callout, exercise | Pass (preserved styles visible under the new shell) |
| Generated shells reproduce byte-for-byte | Pass |
| No new dependency, storage, analytics or external request | Pass |

### M5 interface completion validation

| Check | Result |
| --- | --- |
| Catalog DOM harness: 210 rows render | Pass |
| Search filters to 66; clear restores 210 | Pass |
| Browser category filter returns 21 | Pass |
| Active filter chip appears; removing it restores 210 | Pass |
| Name sort reorders the filtered rows | Pass |
| Filter panel opens with option counts and category/status dots | Pass (serialized production markup, dark and light screenshots) |
| Filter option overflow no longer clips chips | Pass (11.75rem option viewport with subtle scrollbars) |
| Empty-state and active-filter text/actions present | Pass (DOM inspection) |
| Category/status colour attributes present on catalog rows | Pass |
| Resource header carries category/status presentation attributes | Pass (builder harness) |
| Tracks track index and track overview render with new styles | Pass (actual renderer, serialized previews) |
| All 6 Digital Fundamentals lessons render | Pass |
| All 5 exercise types render | Pass (widget laboratory through the real renderer) |
| Lesson 2 shows “Lesson 2 of 6”, previous and next links | Pass |
| Tracks mobile index and lesson layouts | Pass (390 px screenshots) |
| Discord scan | Pass: all public occurrences use `VAK8RP43a9`; no old invitation remains |
| JS syntax, Python compile, language guard | Pass |
| CSS brace balance | Pass: 530 / 530 |
| No storage, analytics or new dependency | Pass |

### Library overhaul validation (2026-12-15)

| Check | Result |
| --- | --- |
| Classification audit of all pre-existing entries | Pass — OS category/type split, browsers/extensions typed separately, web engines converted to components, search engines/websites and standard corrected |
| Reference alias normalisation | Pass — 22 references mapped to existing IDs (e.g. `plasma-desktop` → `kde-plasma`, `linux` → `linux-kernel`, `*‑base` → distribution entries, `mate` → `mate-desktop`) |
| Curated components added | Pass — 46 new component entries + 8 converted existing component-like entries = 54 components across 33 component types |
| Foundational resources added | Pass — `http`, `tls`, `dns`, `git`, `openssh` |
| `scripts/build-library-relations.py` | Pass — `_relations.json` indexes 536 targets |
| `scripts/validate-library.py` | Pass — 0 errors; checks JSON, required fields, IDs, category/type enums, component metadata, duplicates, source URLs, references, reverse index and generated internal routes |
| `scripts/validate-library.py --strict-refs` | Expected failure — 393 undocumented targets remain inert (vendor-specific/one-off policy) |
| Catalog DOM harness | Pass — 261 rows render, 54 Component rows, Type filter OR logic, category filter, active chips, search, clear-all, empty state, category/type labels |
| Component builder harness | Pass — systemd page renders metadata, related component links (`systemd-boot`, etc.) and backlinks (`arch-linux`, `fedora`, …); gecko renders browser backlinks and SpiderMonkey relation |
| Resource builder harness | Pass — Firefox page links to Gecko and SpiderMonkey components; category/type metadata present |
| Language guard | Pass — `CONFORME`, 261/261 rendered, 0 detections |
| Generated shell counts | Pass — `build-pages.py` writes dynamic counts (261) into home/about/library shells |
| No storage, analytics, backend, dependency or Tracks behavior change | Pass |

### Tracks curriculum architecture validation (2026-12-15)

This was a documentation/curriculum-architecture mission: no Tracks manifest, lesson JSON, renderer,
router, CSS or runtime behavior was changed.

| Check | Result |
| --- | --- |
| Portfolio coverage | Pass — exactly 13 Tracks across four families (Foundations; Systems & Infrastructure; Software & Data; Specialized Domains) |
| Lesson inventory | Pass — 144 unique stable lesson ID proposals; 6 existing Digital Fundamentals IDs preserved verbatim; 2 existing Programming IDs preserved |
| Lesson order | Pass — contiguous numbering 1..N within every Track (counts: 6, 12, 11, 12, 12, 12, 10, 12, 11, 11, 12, 11, 12) |
| Lesson specification completeness | Pass — every lesson has ID, position, objective, core concepts/vocabulary, prior-knowledge assumptions, examples, practice aligned with supported exercise types, outcome/next transition and Library line |
| Track specification completeness | Pass — every Track has identity/purpose, explicit required/recommended/optional prerequisites, audience, level/effort, scope boundaries, lesson sequence, exercise progression, final project/assessment and Library integration |
| Required prerequisite graph | Pass — acyclic; required edges only Programming → Algorithms, Software Engineering, AI, Embedded; OS + Networking → Cloud. Digital Fundamentals recommended, not required |
| Shared concepts and duplication | Pass — canonical owner table and duplication watch-list included; knowledge gaps documented |
| Library references | Pass — every backticked Library ID in lesson/anchor lines and the summary table exists in `data/library/` (261 entries); missing subjects are recommendations only |
| Documentation links | Pass — root-relative Markdown links resolve to existing repository files |
| Existing implementation preserved | Pass — `data/tracks/index.json` and all existing lesson JSON files unchanged; public list still two Tracks / eight lessons plus hidden dev fixture |
| Generated pages/JS/Python/language guard/Library validation | Pass — unchanged repository checks remain green |
| Git diff hygiene | Pass — `git diff --check` |

Future manual review for each Track implementation is listed in §3 below; no real-browser Tracks
change was required for this documentation mission.

### Known visual-check limits

The full 261-row catalog was **not** rendered in a browser screenshot: the asynchronous catalog
shows its loading state at first paint. Its complete row markup and filter states were serialized
from the real renderer into static previews, and its search/filter/sort logic was exercised against
all 261 documents in a Node DOM harness. A real-browser pass over the full dataset, filter panel,
tag scrolling, theme toggling, component backlink layout and exercise feedback states remains in the
manual list below.

The 818-value tag filter deliberately uses a scrollable chip area; an in-filter text search is not
implemented yet.

## 3. Still to verify in a full browser session

These were not automated. They should be checked manually after deployment or before release.

1. **Home call to action:** clicking “Start with Digital Fundamentals” opens the Digital Fundamentals
   track and the first lesson can be opened.
2. **Library catalog:** all 261 rows render after loading; search, every filter group (including
   Type), every sort mode, active-filter removal, Clear filters, Clear all filters, the filter panel
   open/close state and the empty state behave correctly.
3. **Tag filter:** scroll the 818-value list, select/remove a tag, and confirm the long licence chips’
   tooltips reveal their full value.
4. **Library heading outline:** catalog rows are `h2` and the filter controls do not introduce a
   skipped heading.
5. **Tracks list:** exactly two public tracks appear; Digital Fundamentals shows six lessons and
   Programming shows two; the widget laboratory is absent.
6. **Lesson navigation:** opening each of the six lessons, using Back/Forward, returning to the track,
   moving between lessons, and following previous/next pager links work; “Lesson X of Y” is correct.
7. **Exercise interaction:** every exercise type renders, accepts input, reports correct and incorrect
   answers, shows hints and displays explanations on both outcomes; feedback states are backed by
   text and remain distinguishable in both themes.
8. **Keyboard-only pass:** skip link, desktop and mobile navigation, theme toggle, mobile menu (Escape
   closes and restores focus), catalog search/filters, lesson tabs/accordion/steps and exercise controls.
9. **Header and footer:** active navigation states are correct; the Discord link keeps an accessible
   name when its visible label is hidden on mobile; the footer status line remains readable.
10. **Resource detail page with real data:** a known resource and a component page render with
    metadata, tags, sections, generated TOC, related links, back link and component “Referenced by”
    section; TOC links scroll to the correct section under `/VERN/`.
11. **Error states:** unknown Library resource, arbitrary missing page and real 404 fallback show the
    correct title, panel, actions and `aria-current` state.
12. **Light theme:** check home, Library catalog, filter panel, a resource page, About, Tools, error
    states, Tracks index, lesson blocks, exercises and the mobile menu.
13. **Tracks visual check:** content, exercises and track list remain usable and visually stable;
    check the track index, overview, real lesson, pager and widget laboratory at desktop and mobile.
14. **Screen-reader pass:** page titles for home, About, Tools, a Library resource, an unknown
    resource and a missing page; filters, active-filter chips, track/lesson navigation and exercise
    controls; main landmark and heading outline.
15. **Screen-reader title announcement:** confirm the corrected error titles are announced as expected
    in a real screen-reader session.
16. **Arbitrary 404 on the deployment host:** GitHub Pages serves `404.html` for a missing path; verify
    the page and title in production, because the local Python server does not apply that fallback for
    non-Library paths.
17. **Reduced motion:** confirm animations and transitions are removed where requested.
18. **Mobile 390 px:** home, About, Tools, catalog, filters, resource page, Tracks index and a long
    lesson should have no horizontal overflow; code blocks and tables should scroll inside their
    containers.
19. **Course completion:** the final lesson shows the completion message and the Programming/Library
    next-step links work.
20. **Future Track implementation (when authored):** verify the public manifest lists only Tracks
    with complete lessons, every lesson renders without skipped unknown blocks/exercises, exercise
    feedback is correct, project checklists remain usable, all Library links resolve, and the
    prerequisite/relationship model in `TRACKS-CURRICULUM.md` is accurately reflected without
    introducing hidden prerequisites.

---

## 4. Not in scope for M1/M3/M4/M5/Library overhaul

- Automated unit or integration tests.
- External citation link checking.
- Full screen-reader certification.
- Performance measurement of the 261-document catalog fetch.
- Progress persistence or completion tracking.
