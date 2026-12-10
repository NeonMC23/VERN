# VΞRN — Manual Test Plan

**Purpose:** record the checks that matter for the public surface and the checks that still need a
real browser session. This is not an automated test suite.

**Last updated:** 2026-12-10 (M1)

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

---

## 3. Still to verify in a full browser session

These were not automated in M1. They should be checked manually after deployment or before release.

1. **Home call to action:** clicking “Start with Digital Fundamentals” opens the Digital Fundamentals
   track and the first lesson can be opened.
2. **Library catalog:** all 210 cards render after loading; search, each filter group, each sort mode,
   Clear filters and the empty state behave correctly.
3. **Library card heading outline:** catalog cards are `h2` and the filter controls do not introduce
   a skipped heading.
4. **Tracks list:** exactly two public tracks appear, with “2 lessons” each; the widget laboratory is
   absent.
5. **Lesson navigation:** opening a lesson, using Back/Forward, and returning to the track work.
6. **Keyboard-only pass:** skip link, header navigation, theme toggle, mobile menu (Escape closes and
   restores focus), catalog search/filters, and lesson exercise controls.
7. **Screen-reader pass:** page titles for home, About, Tools, a Library resource, an unknown
   resource and a missing page; main landmark and heading outline.
8. **Screen-reader title announcement:** confirm the corrected error titles are announced as expected
   in a real screen-reader session.
9. **Arbitrary 404 on the deployment host:** GitHub Pages serves `404.html` for a missing path; verify
   the page and title in production, because the local Python server does not apply that fallback for
   non-Library paths.
10. **Reduced motion and light theme:** confirm both still behave after the copy and layout changes.
11. **Mobile 390 px:** About and Tools should have no horizontal overflow.

---

## 4. Not in scope for M1

- Automated unit or integration tests.
- External citation link checking.
- Full screen-reader certification.
- Performance measurement of the 210-document catalog fetch.
