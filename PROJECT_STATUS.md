# VΞRN — Project Status

**Snapshot:** 2026-12-15 (after Library overhaul and Tracks curriculum architecture)
**Branch / HEAD:** `main` — Library overhaul and curriculum documentation commits on top of M5
**Upstream:** `origin/main` at `https://github.com/NeonMC23/VERN.git`
**Working tree:** clean after the curriculum documentation commit
**Primary deployment target:** GitHub Pages project page (`https://neonmc23.github.io/VERN/`)

This document describes what exists in the repository, not what is planned. It is intentionally
blunt: the purpose is to make the next decision obvious.

---

## 1. One-paragraph summary

VΞRN is a vanilla, static, JSON-driven technology knowledge base. Its **Library is mature**:
261 catalogued entries (207 resources and 54 technical components), a generic renderer, a
searchable/filterable catalog with separate category/type axes, component pages with backlinks,
reusable validation tooling and a passing language guard. **Digital Fundamentals is a complete six-lesson course** with learning
objectives, explanations, examples, multiple exercise types, recaps and transitions. The Tracks
engine remains general-purpose and dependency-free. Programming still has two short starter lessons.
The definitive Tracks curriculum (four families, thirteen Tracks, 144 lesson specifications) is
documented in `TRACKS-CURRICULUM.md`: Digital Fundamentals is implemented, Programming is a seed and
eleven Tracks are planned; no planned Track is published in the manifest yet.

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

- 261 catalogued entries in `data/library/`: 207 resources and 54 technical components.
- 261 IDs listed in `LIBRARY_RESOURCES`; no duplicate, missing or unlisted non-test file.
- 268 JSON files in `data/library/` (261 catalogued + 6 `test-*` development fixtures + generated
  `_relations.json`).
- Categories (`Operating System`, `Application`, `Browser`, `Extension`, `Website`, `Web Service`,
  `Web Tool`, `Web Technology`, `Component`) and technical types are separate controlled
  vocabularies; components also carry `component_type`.
- Dedicated component pages use the same generic schema and `/library/{id}/` route. Component pages
  show related components and a generated “Referenced by” backlink list.
- `data/library/_relations.json` is regenerated from canonical relationships by
  `scripts/build-library-relations.py`.
- Required-field validation in the builder (`id`, `name`, `type`, `summary`, `tags`, `status`,
  `content`, `sources`, `last_verified`).
- ID/filename consistency enforced at render time; invalid IDs rejected.
- Generic builder with no per-resource branches.
- Nested content rendering, cross-references, variants, links, articles and sources.
- Catalog search, six filter groups (Category, Type, Status, Tags, Platforms, License), five sort
  modes, result count, active-filter chips with per-chip removal, group counts, empty state and
  separate “clear filters” / “clear all” recovery.
- Catalog rows show category and technical type separately; component rows append their component
  type. Components are discoverable in the same catalog and category filter.
- Reusable validation in `scripts/validate-library.py`: JSON, required fields, IDs, category/type
  enums, component metadata, duplicate entries/source URLs, references, missing targets, reverse
  index freshness, URL formats and generated internal routes. `--strict-refs` makes missing targets
  fatal; default mode reports counts/warnings so curated core components can coexist with inert
  vendor-specific references.
- Diacritic-insensitive, word-prefix search; OR within a filter, AND between filters.
- Stable semantic colour system: category colours across rows, filter chips and resource headers;
  semantic status colours; neutral tags; explicit fallbacks for unknown values.
- Reference cards degrade to inert "Not documented yet" text when the target JSON is missing.
  Known aliases were normalised to existing IDs instead of remaining dangling.
- All inserts use `createElement` / `textContent`; no `innerHTML`.
- Hash-free direct routes resolved by the generic shell.

### Library overhaul (2026-12-15)

- Audited all 210 pre-existing entries; corrected category/type classifications and normalized
  reference aliases to existing IDs.
- Added 46 curated technical component entries, converted 8 pre-existing component-like entries to
  the component model, and added 5 foundational protocol/tool entries (`http`, `tls`, `dns`, `git`,
  `openssh`). Catalog now holds 261 entries.
- Added `component_type`, a Type filter, separate category/type labels in catalog rows and resource
  metadata, and a Component category colour.
- Added component-page backlinks from generated `_relations.json` and related-component links for
  both new and converted component entries.
- Added reusable read-only validators and reverse-index generator; regenerated shells use dynamic
  Library counts.

### Tracks

- Curriculum architecture (2026-12-15): `TRACKS-CURRICULUM.md` defines 13 Tracks across
  Foundations, Systems & Infrastructure, Software & Data, and Specialized Domains (144 lessons
  total, 6 implemented in Digital Fundamentals, 2 existing seed lessons in Programming, 136 planned
  lesson specifications). It includes explicit prerequisites, cross-Track relationships, shared
  concept ownership, exercise standards compatible with the five frozen exercise types, final
  projects, and verified Library reference anchors. This is documentation only; no planned Track or
  lesson file was added to the public manifest.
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
| Tracks content | Digital Fundamentals complete: 6 lessons with exercises; Programming has 2 starter lessons; definitive 13-Track curriculum documented | Programming remains a short seed track; 11 Tracks are specified but not yet authored or published. No progress or completion state is stored. |
| Tracks discovery | Track list, track page, lesson page | No progress indicator, no completion state, no recommended next lesson, no cross-links from Library. |
| Library discovery | Strong catalog | No topic landing pages, no curated entry points, no relation graph, no "start here" guidance. |
| About | Implemented introduction: purpose, philosophy, accessibility, privacy, current scope | No formal contribution guide or team/history page (deliberately not invented). |
| Tools | Honest planned-tools page with purpose and status | No tool implemented yet. |
| Documentation | README, DEVELOPMENT, design doc, status/architecture/inventory/audit/roadmap/test plan | No formal contribution guide; documentation must be kept in sync as content grows. |
| Validation | Language guard, syntax checks, Library validator and reverse-index builder | No unit tests, no CI, no external link checker, no HTML validator. |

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
- A content index or compact catalog payload to avoid fetching 261 full JSON files.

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

7. **393 undocumented reference targets remain.** Of 1,215 component/relation references, 793 resolve
   to catalogued entries and 11 relations are descriptive-only. The curated 54 components cover the
   reusable core; vendor-specific one-off targets still render inert by design.
8. **37 `relations` entries use the legacy `type` key** instead of the canonical `relation` key.
9. **Library coverage is uneven.** Operating systems (110) and components (54) dominate; only seven
   Application entries and four Web Technology entries are catalogued. The overhaul added the core
   component layer (init systems, package managers, display/audio, kernels, installers, desktop
   environments, browser engines).
10. **Some original entries still have no licence or platform metadata.** 69 entries lack `license`
    and 85 lack `platforms`, including most components.
11. **Six `test-*` fixtures remain in `data/library/`.** They are excluded from the catalog but remain
    directly routable.

### Performance and architecture

12. **The catalog fetches 261 full JSON documents on load.** The catalogued corpus is about 3.8 MB
    (before compression); search deliberately indexes full content, but there is no compact index.
13. **GitHub Pages serves Library routes with HTTP 404.** The page renders correctly but crawlers do not
    index it. This is a documented platform trade-off.
14. **Google Fonts is an external request.** It is the only runtime third-party request, but it is still
    a CDN dependency that a privacy-first project may prefer to remove.
15. **`_library-preview.html` is a 61 KB unused standalone preview** that duplicates CSS and is scanned
    by the language guard. It is not linked from the site.

### Interface

- **The full 261-row catalog still needs a real-browser interaction pass.** Logic was exercised with a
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
- **The catalog still fetches all 261 JSON documents** on load.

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
| JSON parse, all 261 catalogued Library files | Pass |
| Required fields, all 261 catalogued files | Pass |
| ID ↔ filename consistency, all 261 catalogued files | Pass |
| Catalog list ↔ files | 261 listed, 261 present, no duplicates |
| Reverse index freshness | Pass — `_relations.json` matches canonical relationships |
| Library validation (`scripts/validate-library.py`) | Pass — 0 errors; unresolved targets reported as warnings (strict mode fails on them) |
| Track manifest ↔ lesson files | 2 public tracks / 8 lessons; 1 development fixture hidden |
| `node --check`, all JS | Pass |
| `python3 -m py_compile`, all scripts | Pass |
| `node scripts/check-language.js --titles` | `CONFORME` — 261/261 rendered, 0 detections |
| Curriculum documentation validation | Pass — 13 Tracks, 144 unique lesson IDs, required lesson fields, required prerequisite graph acyclic, all Library anchors resolve |
| Generated shells reproducible | `build-pages.py` reproduces all six shells byte-for-byte |
| Catalog DOM harness | 261 rows render; 54 Component rows; Type filter works (browser 21, browser OR protocol 24); search, active chips, clear-all and empty state pass |
| Resource builder harness | Component (systemd/gecko) and resource pages render metadata, related links and backlinks; category/status presentation attributes present |
| Tracks renderer harness | All six lessons render; position and previous/next pager present; all five exercise types render |
| Discord scan | All public occurrences use `VAK8RP43a9`; no obsolete invitation remains |
| CSS syntax balance | 530 opening / 530 closing braces |
| Automated unit/integration tests | Ad-hoc Node DOM harness for catalog/builder; no committed test framework |
| Working tree | Clean after the final Library overhaul commit |

The codebase remains small and readable: a single stylesheet, a handful of vanilla JavaScript
modules, generated HTML shells and Python authoring tools. There is no runtime dependency graph to
manage and no build artifact to drift.

---

## 7. Current technical debt, ranked

1. **Remaining content debt** — Programming still has two seed lessons; Digital Fundamentals is complete. The 13-Track/144-lesson curriculum and phased delivery plan are documented in `TRACKS-CURRICULUM.md` and `ROADMAP.md` §1.1; eleven Tracks remain planned.
2. **Reference debt** — 393 undocumented component/relation targets remain inert (core components documented).
3. **Discovery debt** — no progress, no curated paths, weak cross-linking between Tracks and Library;
   the 818-value tag filter still needs scrolling rather than search.
4. **Validation debt** — Library validator exists, but there is no CI or committed test framework;
   dynamic catalog and Tracks interaction still need manual browser passes.
5. **Performance debt** — full-corpus catalog fetch.
6. **Privacy polish** — external fonts, no offline story.
7. **Housekeeping** — unused preview file, test fixtures still routable, legacy relation keys.

---

## 8. Document history

- **2026-12-15** — Tracks curriculum architecture documented (`TRACKS-CURRICULUM.md`): 13 Tracks, 144 lesson specifications, prerequisite/relationship model, final projects and Library mapping; `ROADMAP.md` gained the phased delivery plan. Existing Tracks data/renderer unchanged.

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
