# VΞRN — Project Status

**Snapshot:** 2026-12-11 (after M5)
**Branch / HEAD:** `main` — M5 frontend polish commits on top of M4
**Upstream:** `origin/main` at `https://github.com/NeonMC23/VERN.git`
**Working tree:** clean after the final M5 commit
**Primary deployment target:** GitHub Pages project page (`https://neonmc23.github.io/VERN/`)

This document describes what exists in the repository, not what is planned. It is intentionally
blunt: the purpose is to make the next decision obvious.

---

## 1. One-paragraph summary

VΞRN is a vanilla, static, JSON-driven technology knowledge base. Its **Library is mature**:
210 catalogued resources, a generic renderer, a searchable/filterable catalog, 216 valid JSON files
and a passing language guard. **Digital Fundamentals is a complete six-lesson course** with learning
objectives, explanations, examples, multiple exercise types, recaps and transitions. The Tracks
engine remains general-purpose and dependency-free. Programming still has two short starter lessons.

M4 redesigned the public interface: shared shell and navigation, complete dark/light tokens, compact
Library index, reading-oriented resource pages, redesigned About/Tools and consistent error panels.
M5 completed the interface: the Library now has removable active filters, clear empty-state recovery,
toolbar sorting and a stable category/status colour system; tags remain deliberately neutral. Tracks
content, lesson reading and all five exercise types now use the same visual system, with lesson
position and previous/next navigation added at the presentation layer only. The Discord invitation was
updated repository-wide. The main remaining product gap is learning content and discovery, followed by
validation and reference debt.

---

## 2. Implemented and working

### Library

- 210 catalogued resources in `data/library/`, each a standalone JSON document.
- 210 IDs listed in `LIBRARY_RESOURCES`; no duplicate, missing or unlisted non-test file.
- 216 total JSON files (210 catalogued + 6 `test-*` development fixtures).
- Required-field validation in the builder (`id`, `name`, `type`, `summary`, `tags`, `status`,
  `content`, `sources`, `last_verified`).
- ID/filename consistency enforced at render time; invalid IDs rejected.
- Generic builder with no per-resource branches.
- Nested content rendering, cross-references, variants, links, articles and sources.
- Catalog search, five filter groups, five sort modes, result count, active-filter chips with per-chip
  removal, group counts, empty state and separate “clear filters” / “clear all” recovery.
- Diacritic-insensitive, word-prefix search; OR within a filter, AND between filters.
- Stable semantic colour system: category colours across rows, filter chips and resource headers;
  semantic status colours; neutral tags; explicit fallbacks for unknown values.
- Reference cards degrade to inert "Not documented yet" text when the target JSON is missing.
- All inserts use `createElement` / `textContent`; no `innerHTML`.
- Hash-free direct routes resolved by the generic shell.

### Tracks

- Hash router with validated `track/lesson` grammar.
- In-memory data layer with per-session promise caching and retry after failure.
- Generic renderer dispatching on `block.type`.
- 12 content/structure blocks: `heading`, `text`, `code`, `list`, `definition`, `table`, `quote`,
  `image`, `callout`, `accordion`, `tabs`, `steps`.
- 5 exercise widgets: `choice`, `text_input`, `fill_blank`, `matching`, `ordering`.
- Declarative answer checking with normalisation and `exact` / `ci` / `numeric` / `contains` modes,
  optional tolerance, hints, per-option feedback and explanations.
- Keyboard-accessible tabs, exercises, matching and ordering; no drag-and-drop.
- Focus moved to the new `h1` after navigation; loading and error states with retry.
- Lesson media resolved relative to the lesson file.
- Presentation-only lesson position (“Lesson X of Y”) and previous/next lesson pager derived from
  existing track metadata; routing and data loading are unchanged.
- Track index, lesson list, reading surface, technical blocks and all five exercise types use the
  same visual system as the rest of the website.

#### Digital Fundamentals course

Six public lessons, each with objectives, prerequisites, explanations, examples, exercises, recap
and a transition:

1. **Understanding the Digital World** — digital representation, hardware/software/data, system flow.
2. **How Computers Work** — CPU, RAM, storage, I/O and cooperation.
3. **Understanding Operating Systems** — OS responsibilities, processes, files, permissions, resources.
4. **Understanding the Internet** — networks, clients/servers, IP, DNS, packets and routing.
5. **Understanding the Web** — Internet vs Web, URLs, HTTP, HTTPS, page loading.
6. **Digital Security and Privacy Foundations** — identity, authn/authz, least privilege, encryption,
   personal data and practical habits.

Exercise coverage: choice, matching, ordering, fill-in-the-blank and text input all appear across the
course. Library links are supplementary and point only at existing resource IDs.

### Site chrome and infrastructure

- Shared header/footer generated by `scripts/build-pages.py`.
- Runtime `<base>` bootstrap so the same files work at a domain root and under `/VERN/`.
- Dark/light theme toggle (session-only, not persisted).
- Responsive mobile navigation with Escape handling.
- `404.html` serves as real 404, GitHub Pages fallback and Cloudflare rewrite target.
- Local Python dev server with the `/library/{id}/` rewrite and a diagnostic script.
- `scripts/check-language.js`: read-only language guard over rendered Library text, section labels,
  Tracks data, pages and interface strings.
- Reduced-motion support, visible focus styles, skip links, semantic landmarks.

### Public interface (M4)

- Shared shell: brand, primary navigation, quiet Discord link, theme toggle, mobile menu and footer.
- Complete dark and light theme token sets; theme remains session-only, with no storage.
- Home page: purpose, platform status, primary/secondary actions, route index and Learn → Explore →
  Build explanation.
- Library catalog: compact full-width rows, toolbar sorting, collapsible filters, live count, empty
  state and semantic category/status colours.
- Library resource pages: bounded reading column, metadata row, tags, generated “On this page”
  navigation on wide screens, document-style sections and clear back navigation.
- About: scannable at-a-glance facts, purpose, philosophy, privacy and current-state sections.
- Tools: honest planned-status panel; no invented tool.
- Error states: consistent terminal-influenced panels with codes, plain messages and navigation.
- Responsive layouts checked at desktop, tablet and narrow mobile widths; mobile navigation is
  keyboard-operable and closes on Escape.

### Frontend completion (M5)

- Library filter panel now shows option counts, category/status dots, neutral tags/platforms/licences
  and a subtle scrollbar for large groups.
- Active filters appear as removable chips with a clear-all action; clearing filters preserves search
  and sort, while the empty state clears both search and filters.
- The empty result state explains the combination and offers one recovery action.
- Category colour is stable across catalog rows, filter chips and resource headers; status colour is
  semantic; tags remain neutral. Unknown values fall back safely.
- Tracks track index, lesson overview, reading surface, tables, callouts, tabs, steps, quotes,
  matching, ordering, fill-in-the-blank, text input and choice exercises are integrated with the M4
  design system.
- Lesson pages show their position and previous/next navigation without adding progress persistence.
- The Discord invitation is now `https://discord.gg/VAK8RP43a9` in the header, footer, About, Tools and
  all generated shells.

---

## 3. Partially implemented

| Area | What exists | What is missing |
| --- | --- | --- |
| Tracks content | Digital Fundamentals complete: 6 lessons with exercises; Programming has 2 starter lessons | Programming remains a short seed track. No progress or completion state is stored. |
| Tracks discovery | Track list, track page, lesson page | No progress indicator, no completion state, no recommended next lesson, no cross-links from Library. |
| Library discovery | Strong catalog | No topic landing pages, no curated entry points, no relation graph, no "start here" guidance. |
| About | Implemented introduction: purpose, philosophy, accessibility, privacy, current scope | No formal contribution guide or team/history page (deliberately not invented). |
| Tools | Honest planned-tools page with purpose and status | No tool implemented yet. |
| Documentation | README, DEVELOPMENT, design doc, status/architecture/inventory/audit/roadmap/test plan | No formal contribution guide; documentation must be kept in sync as content grows. |
| Validation | Language guard, syntax checks | No unit tests, no JSON schema validator, no link checker, no HTML validation, no CI. |

---

## 4. Not implemented

- Any user-controlled progress export/import. Progress is not persisted at all today.
- Any notion of lesson completion, score history or resume state.
- Site-wide search across Library and Tracks.
- Sitemap, `robots.txt`, canonical URLs, Open Graph/Twitter metadata or structured data.
- RSS/Atom feed, changelog page or release notes.
- Service worker / offline mode.
- Self-hosted fonts; the site still requests Google Fonts.
- A license file (`LICENSE`) and a formal contribution guide.
- GitHub Actions or any automated deployment/validation pipeline.
- A “Tools” feature of any kind.
- A content index or compact catalog payload to avoid fetching 210 full JSON files.

---

## 5. Known limitations and defects

### Resolved in M1 (2026-12-10)

1. **Home page inaccuracy.** The homepage now describes 210 Library resources, the Tracks learning
   environment and the Tools plan, with a primary start action and a secondary Library action.
2. **Public development fixture.** `widget-lab` is marked `"development": true` and filtered from the
   public track list. It remains available on localhost with `/tracks/?dev=1#widget-lab`.
3. **Empty About and Tools.** About now contains a truthful project introduction, philosophy,
   accessibility, privacy and current-scope sections. Tools is a planned-tools page, not a dead end.
4. **404 and resource errors.** The builder now distinguishes “Page not found”, “Resource not found”
   and “Resource unavailable”, sets a matching document title, and keeps filesystem/HTTP details in
   the developer console.
5. **Incorrect current navigation on 404.** The generated 404 shell carries no `aria-current`;
   the builder marks Library only for real Library routes.
6. **Heading hierarchy.** Home uses `h1` with `h2` sections; catalog entries are `h2`; the sort
   label is no longer a stray `h3`.

### Resolved in M4 (2026-12-11)

- **Catalog density.** The card grid was replaced by a compact full-width row index with toolbar
  sorting, collapsible filters and controlled summary geometry.
- **Resource reading experience.** Resource pages now use a bounded reading column, metadata row,
  generated on-page navigation and document-style sections instead of stacked cards.
- **Shared shell and navigation.** Header, footer, mobile menu and active states were rebuilt as one
  system; the Discord link is quiet rather than a competing primary action.
- **Theme completeness.** Dark and light token sets are both defined and the home page was visually
  checked in both themes.
- **Error presentation.** Library and 404 errors use a consistent panel with a code, plain message
  and useful navigation, while retaining developer console diagnostics.
- **Visual noise.** Gradients, heavy shadows, excessive rounding and card-on-card layering were not
  introduced; pink is now concentrated on links, focus, active navigation and the primary action.

### Data

7. **631 of 1,044 component/relation references point at undocumented IDs.** They render inert by
   design, but this is a large visible gap in the reference graph.
8. **37 `relations` entries use the legacy `type` key** instead of the canonical `relation` key.
9. **Library coverage is uneven.** 109 operating systems and 68 applications dominate; only one
   desktop environment, one distribution, one protocol and no kernel/package-manager/init-system
   resources are catalogued as primary entries.
10. **Category vocabulary is web-heavy.** “Application” holds 122 resources; “Web Technology” holds 2.
11. **Six `test-*` fixtures remain in `data/library/`.** They are excluded from the catalog but remain
    directly routable.

### Performance and architecture

12. **The catalog fetches 210 full JSON documents on load.** The corpus is about 4.2 MB (before
    compression); search deliberately indexes full content, but there is no compact index.
13. **GitHub Pages serves Library routes with HTTP 404.** The page renders correctly but crawlers do not
    index it. This is a documented platform trade-off.
14. **Google Fonts is an external request.** It is the only runtime third-party request, but it is still
    a CDN dependency that a privacy-first project may prefer to remove.
15. **`_library-preview.html` is a 61 KB unused standalone preview** that duplicates CSS and is scanned
    by the language guard. It is not linked from the site.

### Interface

- **The full 210-row catalog still needs a real-browser interaction pass.** Logic was exercised with a
  full-dataset Node DOM harness, and the visual states with serialized previews using production CSS.
- **The tag filter has 818 values.** It is scrollable and has styled scrollbars, but has no in-filter
  search yet; finding a rare tag still takes scrolling.
- **Tags are intentionally neutral.** Category and status carry semantic colour; tags do not, to avoid
  a rainbow interface with competing meanings.
- **Tracks pager is presentation-only.** It derives position from loaded track metadata; it does not
  record completion or persist progress.
- **Light theme now needs a full-page pass**, including Tracks exercises and filter panels, not only
  the homepage.
- **Google Fonts remains the only third-party runtime service.**
- **The catalog still fetches all 210 JSON documents** on load.

### Process

16. **No automated tests or CI.** Regressions in routing, renderer shape handling or data integrity are
    caught only by manual checks and the language guard.
17. **Manual browser coverage is documented but not automated.** See `TEST_PLAN.md`.

### Fixed documentation defects

18. `DEVELOPMENT.md` no longer relies on the absent `research/verify/` tree.
19. `TRACKS-WIDGET-DESIGN.md` now states that the frozen widget set is implemented.

---

## 6. Technical condition

| Check | Result |
| --- | --- |
| JSON parse, all 216 Library files | Pass |
| Required fields, all 216 files | Pass |
| ID ↔ filename consistency, all 216 files | Pass |
| Catalog list ↔ files | 210 listed, 210 present, no duplicates |
| Track manifest ↔ lesson files | 2 public tracks / 8 lessons; 1 development fixture hidden |
| `node --check`, all JS | Pass |
| `python3 -m py_compile`, all scripts | Pass |
| `node scripts/check-language.js --titles` | `CONFORME` — 210/210 rendered, 0 detections |
| Generated shells reproducible | `build-pages.py` reproduces all six shells byte-for-byte |
| Catalog DOM harness | 210 rows render; search filters to 66; clearing restores 210; Browser filter returns 21; active chip removal restores 210; name sort reorders |
| Resource builder harness | Debian renders with layout, 12 sections, generated TOC and category/status presentation attributes |
| Tracks renderer harness | All six lessons render; position and previous/next pager present; all five exercise types render |
| Discord scan | All public occurrences use `VAK8RP43a9`; no obsolete invitation remains |
| CSS syntax balance | 530 opening / 530 closing braces |
| Automated unit/integration tests | None |
| Working tree | Clean after the final M5 commit |

The codebase remains small and readable: a single stylesheet, a handful of vanilla JavaScript
modules, generated HTML shells and Python authoring tools. There is no runtime dependency graph to
manage and no build artifact to drift.

---

## 7. Current technical debt, ranked

1. **Remaining content debt** — Programming still has two short lessons; Digital Fundamentals is complete.
2. **Reference debt** — 631 dangling component/relation targets.
3. **Discovery debt** — no progress, no curated paths, weak cross-linking between Tracks and Library;
   the 818-value tag filter still needs scrolling rather than search.
4. **Validation debt** — no tests or CI; dynamic catalog and Tracks interaction still need manual
   browser passes.
5. **Performance debt** — full-corpus catalog fetch.
6. **Privacy polish** — external fonts, no offline story.
7. **Housekeeping** — unused preview file, test fixtures still routable, legacy relation keys.

---

## 8. Document history

- **2026-12-10** — Repository synchronised from `517ecd2` to `e7b6a4e`; full audit and documentation
  recovery performed. This file created.
- **2026-12-10** — M1 completed: homepage, About, Tools, Tracks fixture isolation, 404/resource
  errors, heading hierarchy and navigation state corrected; shells regenerated; `TEST_PLAN.md` added.
- **2026-12-10** — M3 completed: Digital Fundamentals expanded from two notes to a six-lesson
  course with objectives, examples, exercises, recaps, transitions and supplementary Library links.
- **2026-12-11** — M4 completed: shared shell and navigation, complete dark/light design tokens,
  compact Library index, reading-oriented resource pages with on-page navigation, redesigned About,
  Tools and error panels. Tracks content styling deliberately preserved for a later mission.
- **2026-12-11** — M5 completed: active filter chips and recovery states, category/status semantic
  colour system, neutral tags, Discord invitation update, full Tracks visual integration with lesson
  position/pager, and all five exercise types restyled.
