# VΞRN — Manual Test Plan

**Purpose:** record the checks that matter for the public surface and the checks that still need a
real browser session. This is not an automated test suite.

**Last updated:** 2026-12-11 (M4)

---

## 1. Commands that are run for every change

```bash
# JavaScript syntax
for f in assets/js/*.js assets/js/tracks/*.js scripts/check-language.js; do node --check "$f"; done

# Python syntax
python3 -m py_compile scripts/build-pages.py scripts/dev-server.py scripts/diagnose.py
rm -rf scripts/__pycache__

# Language guard (must print CONFORME and exit 0)
node scripts/check-language.js --titles

# Generated shells must be reproducible
python3 scripts/build-pages.py
git diff --check
```

Expected current language-guard result: **210/210 resources rendered, 0 render errors, 0 detections,
exit 0**.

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

### Known visual-check limits

The full 210-row catalog was **not** rendered in a browser screenshot: the asynchronous catalog
shows its loading state at first paint. Its row markup and CSS were inspected through a representative
static preview, and its search/render logic through a Node DOM harness. A real-browser pass over the
full dataset, filters, sorting and theme toggling remains in the manual list below.

## 3. Still to verify in a full browser session

These were not automated. They should be checked manually after deployment or before release.

1. **Home call to action:** clicking “Start with Digital Fundamentals” opens the Digital Fundamentals
   track and the first lesson can be opened.
2. **Library catalog:** all 210 rows render after loading; search, every filter group, every sort mode,
   Clear filters, the filter panel open/close state and the empty state behave correctly.
3. **Library heading outline:** catalog rows are `h2` and the filter controls do not introduce a
   skipped heading.
4. **Tracks list:** exactly two public tracks appear; Digital Fundamentals shows six lessons and
   Programming shows two; the widget laboratory is absent.
5. **Lesson navigation:** opening each of the six lessons, using Back/Forward, returning to the track,
   and moving between lessons work.
6. **Exercise interaction:** every exercise type renders, accepts input, reports correct and incorrect
   answers, shows hints and displays explanations on both outcomes.
7. **Keyboard-only pass:** skip link, desktop and mobile navigation, theme toggle, mobile menu (Escape
   closes and restores focus), catalog search/filters, lesson tabs/accordion/steps and exercise controls.
8. **Header and footer:** active navigation states are correct; the Discord link keeps an accessible
   name when its visible label is hidden on mobile; the footer status line remains readable.
9. **Resource detail page with real data:** a known resource renders with its metadata, tags, sections,
   generated TOC and back link; TOC links scroll to the correct section under `/VERN/`.
10. **Error states:** unknown Library resource, arbitrary missing page and real 404 fallback show the
    correct title, panel, actions and `aria-current` state.
11. **Light theme:** check home, Library catalog, a resource page, About, Tools, error states and the
    mobile menu, not just the homepage.
12. **Tracks visual check:** content, exercises and track list remain usable and visually stable; only
    the shared header/footer should differ from the pre-M4 Tracks page.
13. **Screen-reader pass:** page titles for home, About, Tools, a Library resource, an unknown
    resource and a missing page; main landmark and heading outline.
14. **Screen-reader title announcement:** confirm the corrected error titles are announced as expected
    in a real screen-reader session.
15. **Arbitrary 404 on the deployment host:** GitHub Pages serves `404.html` for a missing path; verify
    the page and title in production, because the local Python server does not apply that fallback for
    non-Library paths.
16. **Reduced motion:** confirm animations and transitions are removed where requested.
17. **Mobile 390 px:** home, About, Tools, catalog and a long resource page should have no horizontal
    overflow; code blocks and tables should scroll inside their containers.
18. **Course completion:** the final lesson shows the completion message and the Programming/Library
    next-step links work.

---

## 4. Not in scope for M1/M3/M4

- Automated unit or integration tests.
- External citation link checking.
- Full screen-reader certification.
- Performance measurement of the 210-document catalog fetch.
- Progress persistence or completion tracking.
