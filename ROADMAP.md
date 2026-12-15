# VΞRN — Development Roadmap

**Basis:** `AUDIT.md` (2026-12-10), `PROJECT_STATUS.md`, `RESOURCE_INVENTORY.md`.  
**Rule:** this roadmap prioritises correctness, then missing core functionality, then educational
value, then UX, maintainability and optional features. It is not a wishlist.

---

## 1. Priority model

| Order | Principle | Consequence |
| --- | --- | --- |
| 1 | Correctness and stability | Public pages must not lie; broken states must be honest. |
| 2 | Missing core functionality | A learning platform without lessons or progress is incomplete. |
| 3 | Educational value | Content quality beats new widgets. |
| 4 | User experience | Onboarding, navigation and discovery. |
| 5 | Maintainability | Tests, validation, metadata, cleanup. |
| 6 | New features | Only after the core is credible. |

---

## 2. Improvement opportunities

Priority labels: **Essential**, **High value**, **Optional**, **Ambitious**.

### 2.1 User experience and interface

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **UX-A. Truth pass on all public pages** — correct home copy, add real About content, replace empty Tools copy with an honest “planned” statement or remove it from nav until defined, remove the dev lab from the public Tracks list. | Home says Tracks is empty; two nav items are dead; a dev fixture is public. | First impression determines whether anyone trusts the learning content. | Existing `build-pages.py`, CSS, page shells. | **Low** / low. |
| **UX-B. Onboarding block on the home page** — one primary “Start with Digital Fundamentals” action, one “Browse the Library” secondary action, and a short explanation of Learn → Explore → Build. | No newcomer knows where to begin. | Converts a catalog into a guided platform. | Tracks and Library already exist. | **Low** / low. |
| **UX-C. Fix 404 and resource errors** — distinguish real 404, unknown resource, and invalid ID; remove filesystem paths from user-facing copy; set a meaningful document title. | Internal-sounding errors leak implementation and confuse. | Trust and clarity. | `library-builder.js`, `404.html`. | **Low** / low. |
| **UX-D. Heading hierarchy and current-page semantics** — use `h2` for cards; make `aria-current` conditional on the actual section. | Skipped heading level; Library marked current on arbitrary 404. | Screen-reader navigation quality. | CSS classes already exist. | **Low** / low. |
| **UX-E. Cross-link Tracks and Library** — lesson blocks can reference a resource; resource pages can show “Learn this in …”. | The two pillars are disconnected. | Makes the Learn → Explore → Build model real. | `link` inline type, `relations` schema. | **Medium** / risk of duplicating content. |

### 2.2 Educational content and learning paths

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **EDU-A. Complete Digital Fundamentals** — 5–7 lessons with objectives, worked examples, exercises, recap and next step. | Two fragment lessons. | This is the product’s core promise. | All 17 blocks and 5 exercise widgets exist. | **Medium** / editorial effort, accuracy risk. |
| **EDU-B. Complete Programming foundations** — variables, types, control flow, functions, debugging; exercise after each concept. | Two fragment lessons. | A visible progressive path for beginners. | Same engine. | **Medium** / editorial effort. |
| **EDU-C. Track metadata and outcomes** — add duration, prerequisites, outcomes and difficulty to the manifest and track page. | No expectation-setting. | Helps learners choose. | `data/tracks/index.json`, `tracks-renderer.js`. | **Low–Medium** / schema change, backward compatible. |
| **EDU-D. Curated Library collections** — small hand-curated lists (“Privacy starters”, “Linux distributions”, “Browsers”) linked from home and tracks. | 261 entries are intimidating; no learning goals. | Turns reference volume into guided exploration. | Resource IDs already exist. | **Low** / curation time. |
| **EDU-E. Exercise coverage in real lessons** — use `choice`, `text_input`, `fill_blank`, `matching`, `ordering` deliberately. | The lab proves the engine; learners never see it. | Active recall is the main learning gain. | Engine complete. | **Low** once content is written. |

### 2.3 Practical exercises and interactive experiences

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **EXP-A. “Try it” blocks with copyable commands** — code + expected output + a short task. | Current code blocks are passive. | Practical experimentation is a project principle. | `code`, `steps`, `callout`; optional copy button. | **Low** / clipboard requires JS and permission, degrade gracefully. |
| **EXP-B. Scenario exercises** — “Which command would you run?” using existing exercise widgets. | No applied reasoning. | Tests understanding, not recall. | `choice`, `text_input`, `matching`. | **Low** / editorial. |
| **EXP-C. Project checkpoints** — a small end-of-track task with a checklist, not auto-graded. | No “Build” outcome. | Completes Learn → Explore → Build. | `steps`, `callout`, `list`. | **Low** / no code. |

### 2.4 Technical architecture and maintainability

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **TEC-A. Library validation script** — ✅ **Delivered 2026-12-15:** `scripts/validate-library.py` checks JSON, required fields, IDs, category/type enums, components, relationships, duplicates, source URLs, internal routes and reverse links; `scripts/build-library-relations.py` regenerates the derived index. | Validation happened only at render time; data errors were caught late. | Prevents regressions in 267 Library files. | Existing data conventions and checks in this audit. | **Low** / read-only, no dependencies. |
| **TEC-B. Minimal CI** — run JS syntax, Python compile, language guard and validation on push/PR. | No automated safety net. | Catches drift before deployment. | GitHub Actions, existing scripts. | **Low–Medium** / language guard needs Node. |
| **TEC-C. Compact catalog index** — generate or maintain a metadata-only index for the catalog; load full JSON only on the resource page. | 261 requests and 3.8 MB on first load. | Faster catalog, less bandwidth. | Existing `build-pages.py` or a new read-only generator. | **Medium** / risk of duplicating source of truth; must be generated, never hand-edited. |
| **TEC-D. Deduplicate helpers** — shared `el`, `siteBase`, `humanize`, `fold` utilities. | Three copies of DOM helpers. | Lower maintenance cost. | Existing code. | **Low** / avoid a module loader; a single global script is enough. |
| **TEC-E. Data cleanup** — normalize 37 legacy `relations.type` keys and document/test the canonical key. | Two key names for one concept. | Consistent schema. | Existing data. | **Low–Medium** / must not change values, only keys, with review. |
| **TEC-F. Dev fixture isolation** — exclude `widget-lab` from the public manifest, or move it behind an explicit dev flag/route. | A fixture is presented as content. | Credibility and clarity. | Manifest and renderer. | **Low** / keep the fixture for manual testing. |
| **TEC-G. Remove or archive `_library-preview.html`.** | 61 KB unused duplicate CSS; scanned by tooling. | Less confusion and dead weight. | Git history preserves it. | **Low** / confirm no external references first. |

### 2.5 Performance and accessibility

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **PERF-A. Catalog loading strategy** — compact index, pagination or progressive rendering. | 261 full fetches. | Mobile/slow-network usability. | `library-catalog.js`, existing search logic. | **Medium** / search over full content must be preserved or scoped. |
| **PERF-B. Self-host Inter and JetBrains Mono** — WOFF2 in `assets/fonts/`, `@font-face`, `font-display: swap`. | Google Fonts is the only third-party request. | Privacy and offline resilience. | CSS tokens already parameterized. | **Low–Medium** / font licensing and file size. |
| **PERF-C. Offline/service worker** — cache shells, CSS, JS and visited JSON. | Static site still needs network for every visit. | Genuine offline learning. | Plain service worker, no build. | **Medium** / cache invalidation and versioning. |
| **A11Y-A. Accessibility refinements** — heading levels, 404 titles, error announcements. | Small semantic gaps. | Inclusive by default. | Existing styles and ARIA. | **Low**. |

### 2.6 Privacy and user control

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **PRV-A. Explicit progress export/import** — a JSON file containing completed lessons and optional notes; download and import only on user action; never auto-saved. | No resume/progress at all. | Learning continuity without surveillance. | Tracks exercise state, File API, no backend. | **Medium** / schema versioning, import validation, no silent storage. |
| **PRV-B. Privacy page / statements in About** — explain no accounts, no tracking, no storage, external font request. | Privacy is a core promise but not explained to visitors. | Differentiator and trust. | About page. | **Low**. |
| **PRV-C. Self-host fonts** (same as PERF-B). | Third-party request. | Removes the last runtime third party. | — | **Low–Medium**. |
| **PRV-D. Outbound-link hygiene** — `rel="noopener noreferrer"` everywhere (mostly done); consider an interstitial for Discord? | Not a leak, but UX/privacy signalling. | Consistency. | Existing links. | **Low** / optional. |

### 2.7 Available resources and content expansion

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **RES-A. Document high-value dangling references** — start with concepts used by lessons (`apt`, `systemd`, `wayland`, `flatpak`, `btrfs` if present in the list). | 631 missing targets. | Strengthens the reference graph where learners actually click. | Existing schema and source rules. | **Medium** / research time; do not invent. |
| **RES-B. Balance the Library** — add kernel, package manager, init system, filesystem, display protocol and protocol entries. | Coverage is OS/application heavy. | Makes the Library a technology reference, not a distro list. | Existing schema. | **Medium** / editorial research. |
| **RES-C. Use existing media** — the working-directory SVG is the only lesson image; create diagrams only where a concept needs one. | Text-only explanations. | Visual learning. | Inline SVG, `image` block. | **Low–Medium**. |
| **RES-D. Curated collections** (same as EDU-D). | Discovery. | Reuse 261 existing entries. | — | **Low**. |

### 2.8 New features and ambitious ideas

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **NEW-A. Site-wide search** across Library and Tracks. | Two separate search experiences (catalog only). | Fast access to known topics. | Catalog search corpus; generate a small index. | **Medium–High**. |
| **NEW-B. “Tools” section** with genuinely local, privacy-preserving utilities (e.g. text/encoding converters, command reference, checksum helper) that run entirely in the browser. | Tools page is empty. | Completes the three pillars. | Vanilla JS, existing UI. | **Medium** / must not become a gimmick or external service. |
| **NEW-C. Learning paths across tracks** — a meta-path combining lessons and Library reading. | Tracks are isolated sequences. | Supports longer learning journeys. | Manifest + renderer. | **Medium**. |
| **NEW-D. Print/export lesson** — a clean printable view or Markdown download. | Offline study. | User control. | CSS print rules, JSON. | **Low**. |
| **NEW-E. Static site search index / sitemap** — generated at authoring time. | No discoverability/SEO. | Findability. | `build-pages.py`. | **Low–Medium**. |

---

## 3. Milestones

### M0 — Documentation and repository recovery ✅ (this mission)

**Objective:** restore a trustworthy understanding of the project and synchronise the repository.

**Deliverables**
- Fast-forward sync to `origin/main` without losing work.
- `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `RESOURCE_INVENTORY.md`, `AUDIT.md`, `ROADMAP.md`.
- Corrected `README.md`, `DEVELOPMENT.md`, `TRACKS-WIDGET-DESIGN.md` status.

**Acceptance criteria**
- Working tree clean apart from intentional doc changes.
- All documentation statements match the repository.
- Existing checks still pass.

**Complexity:** Low. **Status:** complete.

---

### M1 — Public surface correction and dev-fixture isolation ✅ (complete 2026-12-10)

**Objective:** make every public page truthful and remove development artifacts from the learner's view.

**Implemented:** homepage onboarding and accurate copy, full About page, honest planned Tools page,
`development: true` fixture filtering with local `?dev=1` opt-in, friendly 404/resource errors with
correct titles and navigation state, heading hierarchy fixes, regenerated shells and `TEST_PLAN.md`.

**Deliverables**
1. Home page: Tracks described accurately; add primary “Start with Digital Fundamentals” and
   secondary “Browse the Library” actions; keep the tone user-facing.
2. About page: real content — purpose, Learn → Explore → Build, privacy model, project links,
   status honesty.
3. Tools page: either an honest “planned” explanation of what Tools will contain, or remove it from
   primary navigation until a first tool exists. Do not leave a bare “no content”.
4. Public Tracks manifest: remove `widget-lab` from the learner-facing list; keep the fixture
   accessible only through an explicit development path or local file.
5. 404 and unknown-resource copy: friendly, non-technical, correct titles.
6. Heading hierarchy and `aria-current` fixes.

**Files:** `scripts/build-pages.py` and regenerated shells, `data/tracks/index.json`,
`assets/js/library-builder.js`, `assets/js/tracks/tracks-renderer.js`, `assets/css/vern.css` (only if
needed).

**Dependencies:** none.

**Complexity:** Low.

**Risks:** touching generated shells requires regenerating all six; forgetting to re-run
`build-pages.py` causes drift. Mitigate by editing the generator, never the output alone.

**Acceptance criteria**
- No public page claims that implemented content is absent.
- `widget-lab` does not appear in the normal Tracks list.
- A random invalid URL shows a real “Page not found” message.
- An unknown Library ID shows a friendly message without filesystem paths.
- Headings run `h1 → h2 → h3` on home and catalog.
- `check-language.js --titles` still returns `CONFORME`.
- Visual check at 1280 px and 390 px.

---

### M2 — Data integrity and validation tooling

**Objective:** make data regressions visible before they reach a browser.

**Deliverables**
1. `scripts/validate-library.py` (or `.js`) — read-only checks:
   JSON parse; required fields; ID/filename match; category and type enums; duplicate catalog IDs;
   listed-but-missing and present-but-unlisted files; dangling reference count; invalid URL schemes.
2. Same script validates `data/tracks/index.json` and lesson files (block types, required keys,
   answer consistency where cheap).
3. Minimal GitHub Actions workflow running syntax checks, validation and the language guard.
4. Document the commands in `DEVELOPMENT.md`.

**Files:** `scripts/`, `.github/workflows/`, `DEVELOPMENT.md`.

**Dependencies:** M0/M1 not strictly required; can run in parallel.

**Complexity:** Low–Medium.

**Risks:** a validator that is too strict blocks legitimate editorial work. Keep warnings separate
from errors, and make the dangling-reference count informational.

**Acceptance criteria**
- One command checks the whole corpus in under a few seconds.
- CI fails on invalid JSON, missing required fields, ID mismatch, duplicate IDs or missing lesson files.
- CI does not fail merely because references are dangling.
- Current corpus passes.

---

### M3 — Complete Digital Fundamentals track ✅ (2026-12-10)

**Objective:** prove the platform can teach, using the engine that already exists.

**Delivered:** six progressive lessons:
1. Understanding the Digital World — digital representation, hardware/software/data, system flow.
2. How Computers Work — CPU, RAM, storage, I/O and cooperation.
3. Understanding Operating Systems — processes, files, permissions and resource management.
4. Understanding the Internet — networks, clients/servers, IP, DNS and routing.
5. Understanding the Web — Internet vs Web, URLs, HTTP, HTTPS and page loading.
6. Digital Security and Privacy Foundations — identity, authentication, authorization, least
   privilege, encryption, personal data and habits.

Each lesson contains objectives, prerequisites, complete explanations, concrete examples, at least
one exercise, feedback and explanations, a recap and a clear transition. Exercise coverage spans all
five types: choice, matching, ordering, fill-in-the-blank and text input.

**Sequencing decision:** the original seven-part sketch was consolidated into six lessons. Hardware,
software and data representation became the foundation lesson; practical work is distributed across
the course instead of isolated in a separate lesson. The existing `hardware-and-software` lesson id
was retained after expanding its content into Understanding the Digital World, so existing hash links
still resolve.

**Files:** `data/tracks/index.json`, `data/tracks/digital-fundamentals/*.json`.

**Dependencies:** M1 (public Tracks list).

**Complexity:** Medium (editorial, not code).

**Acceptance criteria met**
- Every lesson is self-contained and understandable while the track progresses.
- Every lesson has at least one exercise with hint and explanation.
- Total rendered text is roughly 1,400–2,000 words per lesson including examples and exercises;
  prose-only sections are shorter, so each lesson remains a single sitting.
- Exercise data validates against the renderer schema; no widget is skipped.
- Language guard remains `CONFORME`.
- A beginner can complete the course without external material; Library links are supplementary.

---

### M4 — Complete website interface and visual redesign ✅ (2026-12-11)

**Objective:** make VΞRN a coherent, polished and usable product without changing Tracks content.

**Delivered**
- New design tokens, dark/light themes and shared shell.
- Reworked header, navigation, focus states, mobile menu and footer.
- Redesigned homepage with a clear entry point, platform status and three routes.
- Compact, full-width Library index with toolbar sorting, collapsible filters and controlled row
  geometry.
- Reading-oriented Library resource pages with metadata, tags, a bounded measure and generated
  on-page navigation.
- Redesigned About, honest planned Tools page and consistent error panels.
- Responsive checks at desktop, tablet and narrow mobile widths.

**Deferred at M4:** Tracks content, exercise, track-list and widget styling remained pre-M4. This was
completed in M5; the shared shell was the only part applied at M4.

**Files:** `assets/css/vern.css`, `assets/js/library-catalog.js`, `assets/js/library-builder.js`,
`scripts/build-pages.py`, generated HTML shells.

**Dependencies:** M1.

**Complexity:** Medium–High (design system and cross-page consistency).

**Acceptance criteria met**
- No framework, runtime dependency or browser storage introduced.
- Catalog search/sort/filter logic preserved; resource content preserved.
- Tracks JavaScript and content unchanged.
- Language guard, syntax checks and generated-shell reproducibility pass.
- Desktop/mobile/light/dark visual checks performed; remaining manual checks recorded in
  `TEST_PLAN.md`.

---

### M5 — Frontend polish and interface completion ✅ (2026-12-11)

**Objective:** finish the interface after M4 without expanding curriculum or changing learning logic.

**Delivered**
- Library filter panel with option counts, category/status dots, styled overflow, removable active
  filter chips, clear-all behaviour and a recovery-oriented empty state.
- Stable semantic colour system: category colours across rows, filter chips and resource headers;
  semantic status colours; neutral tags/platforms/licences; safe fallbacks for unknown values.
- Discord invitation updated repository-wide to `https://discord.gg/VAK8RP43a9`.
- Tracks track index, lesson overview, reading surface, content blocks and all five exercise types
  integrated with the M4 design system.
- Presentation-only lesson position and previous/next pager derived from existing metadata.
- Responsive and accessibility refinements across filters, track pages, tables and exercises.

**Preserved:** track JSON, lesson IDs, exercise IDs, router, data loading, evaluation logic,
development fixture behaviour and all block schemas.

**Files:** `assets/css/vern.css`, `assets/js/library-catalog.js`, `assets/js/library-builder.js`,
`assets/js/tracks/tracks-renderer.js`, `scripts/build-pages.py`, generated HTML shells.

**Dependencies:** M1, M4.

**Complexity:** Medium–High (cross-page visual consistency and interaction polish).

**Acceptance criteria met**
- Full 261-entry catalog logic exercised in a Node DOM harness, including combined filter/sort and
  active-chip removal.
- All six lessons render; all five exercise types render.
- No storage, analytics, backend or new dependency introduced.
- Language guard, syntax checks, build reproducibility and diff checks pass.
- Dark/light visual states and desktop/mobile layouts inspected; remaining manual checks recorded in
  `TEST_PLAN.md`.

---

### M6 — Programming foundations track and cross-links

**Objective:** extend the learning path and connect it to the Library.

**Deliverables**
1. Expand Programming to 6–8 lessons: what programming is, values and variables, types, control flow,
   functions, collections, errors/debugging, a small project.
2. Exercise coverage: at least one `fill_blank` and one `ordering` in a real lesson.
3. “Learn this in …” links from selected Library resources; “Reference” links from lessons.
4. Track metadata: estimated duration, prerequisites, outcomes.

**Files:** `data/tracks/programming/`, `data/tracks/index.json`, `tracks-renderer.js` (metadata display
only), selected Library JSON.

**Dependencies:** M3 patterns and style.

**Complexity:** Medium.

**Risks:** language choice (Python already used) and scope creep. Keep one language and one small
project.

**Acceptance criteria**
- A learner can go from “no programming” to a working small script.
- Every concept has practice, not just exposition.
- Cross-links resolve to existing resources or degrade cleanly.
- No new runtime dependency.

---

### M7 — User-controlled progress export/import

**Objective:** allow continuity without surveillance.

**Deliverables**
1. Define a versioned progress document, e.g.:
   ```json
   {
     "format": "vern-progress",
     "version": 1,
     "exported_at": "2026-12-10T12:00:00Z",
     "completed_lessons": ["programming/variables"],
     "notes": {}
   }
   ```
2. “Mark lesson complete” is explicit. State lives in memory for the session.
3. Export downloads the file; import reads a user-selected file, validates format/IDs, and reports
   invalid entries without crashing.
4. No automatic persistence. Reloading without importing loses session state by design.
5. UI shows completion in track lists, with a clear “export to keep this” message.

**Files:** `assets/js/tracks/*`, `tracks-renderer.js`, CSS, docs.

**Dependencies:** M3/M6 lessons; stable lesson IDs.

**Complexity:** Medium.

**Risks:** users expect auto-save; silent storage would violate the privacy principle. Make the
trade-off explicit. Validate imported files to avoid DOM/ID abuse.

**Acceptance criteria**
- No `localStorage`, `sessionStorage`, IndexedDB or cookies.
- Export produces a valid JSON file.
- Import restores completion and rejects malformed files with a readable message.
- A refresh without import is clearly explained as non-persistent.
- Progress never leaves the browser.

---

### M8 — Catalog performance and discovery

**Objective:** make 261+ entries fast to browse and easier to enter.

**Deliverables**
1. Decide between a generated metadata index, pagination, or progressive loading. Prefer a generated
   index that is never hand-edited.
2. Preserve search over content or clearly scope it (title/tags/summary) if full-body search is moved
   server-side at authoring time.
3. Add curated collections on the home page or a Library landing section.
4. Add “related lessons” and “related resources” where meaningful.

**Files:** `scripts/` (generator), `assets/js/library-catalog.js`, `library/index.html`, data files.

**Dependencies:** M2 validation; M3/M6 for cross-links.

**Complexity:** Medium.

**Risks:** introducing a build artifact that drifts from JSON. Generate it from the same source and
check it in CI. Do not create a second editable source of truth.

**Acceptance criteria**
- Catalog first load transfers substantially less than the full corpus.
- Search still finds a term that appears only in resource prose, or the limitation is documented.
- No duplicated hand-maintained metadata.
- 261 entries still appear and filter correctly.

---

### M9 — Privacy hardening and resilience

**Objective:** remove the last third-party runtime dependency and improve offline behaviour.

**Deliverables**
1. Self-host Inter and JetBrains Mono WOFF2 files with `@font-face`; remove Google Fonts links and
   preconnects from all shells and `build-pages.py`.
2. Add a privacy section to About: no accounts, no analytics, no storage, no backend, font handling.
3. Optional service worker caching the shells, CSS, JS, index and visited lessons/resources. Version
   the cache and provide an update path.
4. Verify no external request remains on a cold load (except user-clicked outbound links).

**Files:** `assets/fonts/`, `assets/css/vern.css`, `scripts/build-pages.py`, `about/index.html`,
`sw.js` (optional).

**Dependencies:** M1 (About).

**Complexity:** Low–Medium (fonts), Medium (service worker).

**Risks:** font licensing and file size; stale service-worker caches. Use `font-display: swap`, a
cache version and an update strategy.

**Acceptance criteria**
- Network panel shows zero third-party requests on first load.
- Typography remains correct with fonts blocked.
- Site still works without a service worker; offline mode is an enhancement, not a requirement.

---

### M10 — Tools, metadata and community

**Objective:** complete the third pillar and the project’s public identity.

**Deliverables**
1. Define what “Tools” means. Implement 1–3 genuinely local, privacy-preserving utilities using
   vanilla JS (e.g. encoding converter, checksum helper, command reference). No external API.
2. Add `LICENSE`, contribution guidance, issue/PR templates.
3. Add metadata: page descriptions, canonical URLs, Open Graph/Twitter tags, `robots.txt`, sitemap
   generated at authoring time.
4. Consider Cloudflare Pages deployment to fix soft-404 and enable indexing.
5. Add a changelog/phase log if the project continues its phase-based history.

**Files:** `tools/index.html`, new tool JS/CSS, `LICENSE`, `.github/`, `build-pages.py`, deployment
config.

**Dependencies:** M1, M2, M9.

**Complexity:** Medium.

**Risks:** Tools can become a distraction from learning content. Keep the first tool small and
genuinely useful. Licensing must be chosen deliberately.

**Acceptance criteria**
- Tools page contains at least one working, tested, offline-capable tool.
- No tool sends data anywhere.
- Metadata is present on every static shell.
- License is explicit.
- Deployment choice is documented.

---

## 4. Suggested execution order

```
M0  Documentation recovery            ✅ done
M1  Public surface truth pass          ✅ done (2026-12-10)
M2  Validation + CI                    ← run in parallel
M3  Digital Fundamentals track         ✅ done (2026-12-10)
M4  Interface and visual redesign      ✅ done (2026-12-11)
M5  Frontend polish and completion     ✅ done (2026-12-11)
M6  Programming track + cross-links    ← recommended next
M7  Progress export/import
M8  Catalog performance + discovery
M9  Privacy hardening + offline
M10 Tools + metadata + community
```

M2 and M6 can run in parallel. M6 builds on the content patterns and Library-link conventions
established by M3. M7 must not start before lesson IDs are stable (M3/M6). M8 should not start
before M2 provides validation.

---

## 5. Recommended next mission

**Mission: M6 — Complete the Programming foundations track.**

**Why next:** Digital Fundamentals and the interface are now complete enough to support a second
course. Programming remains a two-lesson seed track, and it is the natural next step for learners who
finish Digital Fundamentals.

**Scope**
- Expand Programming to 6–8 lessons: values and variables, types, expressions, control flow,
  functions, collections, errors/debugging and a small guided project.
- Give each lesson objectives, prerequisites, explanations, worked examples, at least one exercise,
  feedback, recap and a clear next step.
- Use the existing exercise types deliberately: fill-in-the-blank for syntax and concepts, ordering
  for execution flow, choice/matching for reasoning, text input sparingly.
- Add cross-links between Programming lessons and relevant Library entries where they exist.
- Keep Python as the single language used by the track; do not introduce a second language.

**Expected outcome:** a beginner can move from Digital Fundamentals into a complete introductory
programming track and finish with a small working script.

**Do not include in M6:** progress persistence, new widgets, a second programming language, catalog
re-architecture, font self-hosting, Tools implementation or unrelated refactoring. M2 can be done in
parallel.
