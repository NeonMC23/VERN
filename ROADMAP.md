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

## 1.1 Definitive Tracks curriculum and delivery phases (2026-12-15)

The definitive curriculum architecture lives in **[TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md)**.
That document contains all thirteen Track specifications, 144 lesson outlines, prerequisite and
cross-Track relationship matrices, shared-concept ownership, exercise progressions, final projects
and Library integration. This roadmap section is the condensed portfolio and delivery plan; it does
not duplicate the curriculum itself.

### Portfolio at a glance

| Family | Track ID | Official title | Current status | Lessons | Effort |
| --- | --- | --- | --- | --- | --- |
| Foundations | `digital-fundamentals` | Digital Fundamentals | **Implemented** | 6 | 4–6 h |
| Foundations | `programming` | Programming Foundations | **Implemented** | 12 | 12–16 h |
| Foundations | `algorithms-data-structures` | Algorithms & Data Structures | **Planned** | 11 | 14–18 h |
| Systems & Infrastructure | `computer-architecture` | Computer Architecture & Digital Systems | **Planned** | 12 | 12–16 h |
| Systems & Infrastructure | `operating-systems-linux` | Operating Systems & Linux | **Implemented** | 12 | 14–18 h |
| Systems & Infrastructure | `computer-networking` | Computer Networking | **Implemented** | 12 | 14–18 h |
| Systems & Infrastructure | `cloud-infrastructure` | Cloud & Infrastructure | **Implemented** | 10 | 12–16 h |
| Software & Data | `web-development` | Web Development | **Planned** | 12 | 15–20 h |
| Software & Data | `software-engineering` | Software Engineering | **Planned** | 11 | 12–16 h |
| Software & Data | `data-databases` | Data & Databases | **Planned** | 11 | 12–16 h |
| Specialized Domains | `cybersecurity-privacy` | Cybersecurity & Privacy | **Planned** | 12 | 14–18 h |
| Specialized Domains | `artificial-intelligence` | Artificial Intelligence Foundations | **Planned** | 11 | 12–16 h |
| Specialized Domains | `electronics-embedded-systems` | Electronics & Embedded Systems | **Planned** | 12 | 14–18 h |

Digital Fundamentals, Programming Foundations, Operating Systems & Linux, Computer Networking and
Cloud & Infrastructure are complete today (6, 12, 12, 12 and 10 lessons). The original Programming
seed IDs `what-is-programming` and `variables` were expanded in place and kept stable. The other eight
Tracks are **not** in the public manifest; do not create empty/placeholder public Track entries.

### Ordering evaluation

The originally proposed sequence is retained as the primary delivery order because it satisfies the
required prerequisite graph, puts Programming early to unlock four dependent Tracks, reuses
Operating Systems and Networking for Cloud and Cybersecurity, and places Cloud and AI last where
they synthesise earlier concepts. Required edges are only: Programming → Algorithms, Software
Engineering, AI and Embedded; Operating Systems + Networking → Cloud. Digital Fundamentals is a
recommended orientation, never a hidden required gate. Computer Architecture is independent enough
to be authored in parallel with Operating Systems/Networking, but should be delivered before
Electronics as recommended preparation.

### Delivery phases

Each phase is a separate implementation mission or cluster of parallel missions. No phase publishes
placeholder Tracks, scripts, analytics or new widgets.

**Phase 0 — Maintain Digital Fundamentals and freeze curriculum conventions**

- **Scope:** Keep Digital Fundamentals as the entry-level implemented Track; define the lesson
  template/checklist, content review expectations and the planned Track metadata limitations from
  `TRACKS-CURRICULUM.md`. No new public Tracks.
- **Deliverables:** curriculum link in docs; frozen existing IDs and lesson filenames; validation
  checklist in `TEST_PLAN.md`; a baseline renderer/manifest check for the two current public Tracks.
- **Prerequisites:** none beyond the existing repository.
- **Dependencies on previous work:** existing M1/M3/M5 content and shell contracts.
- **Definition of done:** at the Phase 0 baseline, six Digital Fundamentals lessons and two
  Programming seed lessons rendered unchanged and docs/checks passed; Phase 1 later expanded
  Programming in place while preserving those stable IDs.

**Phase 1 — Complete Programming Foundations (12 lessons) — ✅ done (2026-12-15)**

- **Scope:** Expand `programming` into the full 12-lesson Python curriculum in
  `TRACKS-CURRICULUM.md` §5.2, preserving existing IDs `what-is-programming` and `variables` and
  expanding them in place. Use standard-library Python only; include exercises and final project.
- **Deliverables:** 12 lesson JSON files; updated public manifest name/description if approved
  (keep Track ID); all five exercise types represented; final-project checklist; verified Library
  references (`git`, `archivebox` as relevant); updated `PROJECT_STATUS.md`/`RESOURCE_INVENTORY.md`.
- **Prerequisites:** learner-facing none; author must follow curriculum and lesson standard.
- **Dependencies on previous work:** Phase 0 conventions and existing Tracks renderer; M6 seed
  decisions; no new renderer feature required.
- **Definition of done:** all 12 lessons parse/render; each has objectives/prerequisites/core
  concepts/examples/practice/recap/next; IDs and routes stable; exercises match taught concepts;
  final project rubric present; Library references resolve; language guard `CONFORME`; no Tracks
  behavior change or storage added.
- **Delivered 2026-12-15:** all 12 lessons (including expanded seed lessons and Study Session Log
  project), 65 exercises using all five exercise types, official lesson sources and the sourced
  `python` Library reference; `scripts/validate-tracks.py` validates the complete Track. Tracks
  cleanup also fixed dropped Digital Fundamentals blocks and matching/ordering prompts and completed
  D5/D6 renderer contract support. See `PROJECT_STATUS.md` for details.

**Phase 2 — Operating Systems & Linux (12 lessons) — ✅ done (2026-12-16)**

- **Scope:** Author the 12-lesson OS/Linux Track specified in §5.5, including safe local/simulated
  command-line and administration practice and the workspace runbook project.
- **Deliverables:** 12 lesson JSON files, manifest entry, exercise progression, safe-lab guidance,
  runbook project rubric and verified anchors (`linux-kernel`, `systemd`, package managers,
  filesystems, etc.).
- **Prerequisites:** learner recommended Digital Fundamentals + Architecture; author familiarity with
  Linux administration and safe lab boundaries.
- **Dependencies on previous work:** Phase 1 lesson pattern and validation workflow; may run in
  parallel with Phase 3/8 if terminology (process, kernel, file, service, protocol) is coordinated.
- **Definition of done:** all 12 lessons render/validate; every command-lab is explicitly safe and
  local/owned; no destructive defaults; project rubric checks permissions/troubleshooting; docs and
  manifest updated; no placeholder Tracks.
- **Delivered 2026-12-16:** all 12 lessons with 76 exercises using all five exercise types, safe
  command-lab distinctions, official lesson sources and the Linux System Workshop runbook project;
  sourced GNU Bash Library reference added; `scripts/validate-tracks.py` passes with zero errors. See
  `PROJECT_STATUS.md` and `RESOURCE_INVENTORY.md` for details.

**Phase 3 — Computer Networking (12 lessons) — ✅ done (2026-12-16)**

- **Scope:** Author the 12-lesson networking Track (§5.6), including IPv4/IPv6 addressing, routing,
  TCP/UDP, DNS/DHCP/NAT, TLS placement, troubleshooting and network design capstone.
- **Deliverables:** 12 lesson JSON files, manifest entry, subnet/routing exercises, packet-flow and
  troubleshooting checklists, network-design rubric, verified Library anchors (`dns`, `http`, `tls`,
  `wireshark`, `curl`, `openssh`, router/firewall resources).
- **Prerequisites:** learner recommended Digital Fundamentals + OS/Linux; author networking accuracy
  review.
- **Dependencies on previous work:** Phase 1 lesson standard; coordinate with Phase 2 on socket/
  service terminology and with Phase 8 on binary/hex math.
- **Definition of done:** all lessons render; subnet math examples checked; no unsafe network scanning;
  design project rubric complete; Library IDs verified; docs/test plan updated; no runtime change.
- **Delivered 2026-12-16:** all 12 lessons with 79 exercises using all five exercise types, threaded
  learning objectives, prerequisite reminders, definitions, worked subnet/IPv6/routing/DNS/DHCP/TLS
  examples, official RFC/IANA/vendor documentation sources, read-only versus authorised-lab command
  guidance, safe/owned traffic capture boundaries, the Small Network Design and Troubleshooting
  Portfolio project and sourced TCP/IP and DHCP Library references; `scripts/validate-tracks.py`
  passes with zero errors. See `PROJECT_STATUS.md` and `RESOURCE_INVENTORY.md` for details.

**Phase 4 — Web Development (12 lessons)**

- **Scope:** Author the 12-lesson client-side Web Development Track (§5.8), from semantic HTML/CSS and
  accessibility through JavaScript/DOM/forms/APIs/fetch, web security/privacy basics, testing and
  complete site project.
- **Deliverables:** 12 lesson JSON files, manifest entry, code/DevTools examples, accessible
  responsive site project rubric, verified anchors (`http`, `tls`, `mozilla-firefox`, engines,
  `playwright`, `web-platform-tests`, `nginx`), optional static preview/media if useful.
- **Prerequisites:** learner optionally Programming Foundations/Networking; author knowledge of
  standards-based HTML/CSS/JS; no backend required.
- **Dependencies on previous work:** Phase 1 JavaScript pedagogy alignment; Phase 3 HTTP/DNS/TLS
  canonical wording; recommended Library/HTML/CSS/JS gap research if scheduled.
- **Definition of done:** all lessons render; examples avoid unsafe `innerHTML`/hardcoded secrets;
  accessibility and responsive checks included; project rubric achievable offline; Library IDs
  verified; no CDN/framework/dependency added; language guard passes.

**Phase 5 — Algorithms & Data Structures (11 lessons)**

- **Scope:** Author the 11-lesson Algorithms & Data Structures Track (§5.3) in Python, with
  complexity intuition, search/sort, recursion, stacks/queues, hashing, linked structures, trees,
  graphs, design studio and project.
- **Deliverables:** 11 lesson JSON files, manifest entry, trace/ordering/fill-in exercises, Python
  code examples and complexity notes, data-structure-backed capstone rubric, verified anchors.
- **Prerequisites:** required Programming Foundations (Phase 1); learner algebra comfort recommended.
- **Dependencies on previous work:** Phase 1 Python conventions; may run in parallel with Phase 4
  after Phase 1 if editors share complexity/collection vocabulary.
- **Definition of done:** all lessons render; code examples internally consistent; exercises
  require only prior/current concepts; complexity statements accurate; project rubric includes
  tests/edge cases; Library references verified; no code-execution claim or engine change.

**Phase 6 — Software Engineering (11 lessons)**

- **Scope:** Author the 11-lesson Software Engineering Track (§5.9): lifecycle, requirements,
  architecture/modularity, Git, testing, debugging, refactoring, docs, collaboration and delivery
  project.
- **Deliverables:** 11 lesson JSON files, manifest entry, Git/test-plan/README/review templates,
  delivery-package rubric, verified anchors (`git`, `openssh`, testing/tooling references).
- **Prerequisites:** required Programming Foundations (Phase 1); learner can write/run small Python
  programs.
- **Dependencies on previous work:** Phase 1 project patterns; can run in parallel with Web/Data/
  Architecture after Phase 1.
- **Definition of done:** all lessons render; Git/workflow examples safe and non-destructive by
  default; tests/criteria align with Python standard library; project rubric covers requirements,
  tests, docs and review; Library IDs verified; no persistence added.

**Phase 7 — Data & Databases (11 lessons)**

- **Scope:** Author the 11-lesson Data & Databases Track (§5.10), using SQLite-compatible SQL and
  paper/table exercises, covering modelling, SQL, joins/aggregation, normalization, integrity,
  transactions, indexes, security/operations and case study.
- **Deliverables:** 11 lesson JSON files, manifest entry, sample tables/queries and transcripts,
  SQLite/local-lab checklist, database project rubric, verified anchors.
- **Prerequisites:** learner no required Track; author SQL/relational design review. Recommended
  Programming/Digital Fundamentals.
- **Dependencies on previous work:** Phase 1 lesson standard; coordinate with Phase 11 storage and
  Phase 12 data concepts; recommended future Library SQL/database reference research.
- **Definition of done:** all lessons render; SQL examples consistent with SQLite/local-lab notes;
  normalization/join/aggregation answer keys correct; transaction/index/privacy rationale sound;
  project rubric complete; Library IDs verified.

**Phase 8 — Computer Architecture & Digital Systems (12 lessons)**

- **Scope:** Author the 12-lesson Architecture Track (§5.4): binary/Boolean/gates, data
  representation, combinational/sequential circuits, CPU/ISA/simple CPU, memory/caches, storage/I/O,
  performance/parallelism and architecture investigation.
- **Deliverables:** 12 lesson JSON files, manifest entry, truth-table/timing/trace exercises, optional
  repository-hosted diagrams, simple-CPU design rubric, verified anchors (kernel/toolchain/
  filesystem/component links).
- **Prerequisites:** learner none required; Digital Fundamentals recommended. Author technical
  accuracy review for logical/architecture models.
- **Dependencies on previous work:** Phase 1 lesson standard; may run in parallel with OS/Networking
  but should precede Electronics (Phase 10) as recommended preparation; coordinate binary/memory
  terminology with OS.
- **Definition of done:** all lessons render; circuits/truth tables/instruction traces checked;
  simplified models labelled; no hardware purchase required; project rubric complete; Library IDs
  verified; no engine changes.

**Phase 9 — Cybersecurity & Privacy (12 lessons)**

- **Scope:** Author the 12-lesson defensive security/privacy Track (§5.11): risk/threat model,
  identity/authz, hardening, cryptography concepts, network/web security, privacy/data protection,
  monitoring/IR, safe assessment, recovery and case study.
- **Deliverables:** 12 lesson JSON files, manifest entry, defensive scenarios, privacy impact and
  threat-model templates, safe-lab/authorized-assessment policy, assessment dossier rubric, verified
  anchors.
- **Prerequisites:** learner recommended Digital Fundamentals + OS/Linux + Networking (Web helpful);
  author defensive-ethics review.
- **Dependencies on previous work:** canonical recaps from Phases 2/3/4; coordinate cloud/AI privacy
  points with Phases 11/12. Can begin drafting after Phases 2/3, but publish after canonical OS/
  Networking concepts exist.
- **Definition of done:** all lessons render; no offensive exploit/unauthorized scanning instructions;
  labs restricted to owned/local/hypothetical systems; cryptography/network/web claims accurate;
  project rubric covers privacy/resilience; Library IDs verified; no storage/tracking added.

**Phase 10 — Electronics & Embedded Systems (12 lessons)**

- **Scope:** Author the 12-lesson Electronics & Embedded Track (§5.13), with low-voltage safety,
  components/circuits, analog/digital, logic, microcontrollers, embedded programming, sensors/
  actuators/power, protocols, interrupts/low-power, debugging, system design and project studio.
- **Deliverables:** 12 lesson JSON files, manifest entry, circuit calculations/truth tables, safe
  wiring and simulator/paper fallback guidance, code examples, sensor-to-output project rubric,
  verified anchors.
- **Prerequisites:** required Programming Foundations (Phase 1); recommended Computer Architecture
  (Phase 8) and Digital Fundamentals; author hardware safety review.
- **Dependencies on previous work:** Phase 1 programming concepts; Phase 8 digital logic/CPU
  vocabulary; Phase 3 networking context for connected devices; hardware/simulator access review.
- **Definition of done:** all lessons render; no mains-voltage instructions; all activities have
  low-voltage kit or simulator/paper path; code/pin/power examples checked; protocol boundaries
  accurate (UART/I2C/SPI vs IP); project rubric complete; Library IDs verified.

**Phase 11 — Cloud & Infrastructure (10 lessons) — ✅ done (2026-12-16)**

- **Scope:** Author the 10-lesson Cloud & Infrastructure Track (§5.7): service models, virtualization,
  containers, cloud networking/IAM, storage/backups, deployment/IaC, operations, observability,
  reliability/scaling/cost and capstone.
- **Deliverables:** 10 lesson JSON files, manifest entry, provider-neutral diagrams/templates,
  optional local Podman/KVM lab checklist, architecture capstone rubric, verified anchors.
- **Prerequisites:** required Operating Systems & Linux (Phase 2) + Computer Networking (Phase 3);
  recommended Programming/Software Engineering/Data/Security.
- **Dependencies on previous work:** Phases 2 and 3 required; beneficial reuse from Phases 6/7/9;
  no paid provider or account may be required.
- **Definition of done:** all lessons render; examples provider-neutral; required prerequisites
  clearly stated/recapped; architecture rubric covers network/IAM/storage/backup/observability/
  scaling/cost; security/shared-responsibility claims accurate; Library IDs verified.
- **Delivered 2026-12-16:** all 10 lessons with 75 exercises using all five exercise types, threaded
  learning objectives, prerequisite reminders, definitions, provider-neutral technical examples,
  safe read-only versus local-lab/conceptual guidance, official NIST/vendor-neutral/vendor-example
  sources, the Cloud Infrastructure Capstone project and sourced OpenTofu, Kubernetes, Ansible and
  Prometheus Library references; `scripts/validate-tracks.py` passes with zero errors. Completed
  after Phase 3 as the M9 mission without requiring a commercial cloud account or paid resources.

**Phase 12 — Artificial Intelligence Foundations (11 lessons)**

- **Scope:** Author the 11-lesson AI Foundations Track (§5.12), with problem framing, data/features,
  applied math intuition, supervised/unsupervised learning, neural networks/deep learning, language
  models/generative AI, evaluation/bias/limitations, responsible AI and small project.
- **Deliverables:** 11 lesson JSON files, manifest entry, calculation/trace exercises, small tabular
  Python/offline experiment or LLM evaluation rubric with model card, source review dates, verified
  anchors (and future Library gap proposals noted separately).
- **Prerequisites:** required Programming Foundations (Phase 1); recommended Algorithms & Data
  Structures (Phase 5), Data & Databases (Phase 7); cybersecurity/privacy context helpful.
- **Dependencies on previous work:** Phase 1 Python conventions; Phases 5/7 concepts; Phase 9
  privacy/security framing; coordinate with Phase 11 for optional inference/serving context.
- **Definition of done:** all lessons render; math intuition accurate and clearly simplified; no
  false sentience/AGI claims; dataset/evaluation/privacy/security limitations covered; project works
  offline/local without paid API or accounts; sources dated; Library IDs/anchors verified; no
  storage/analytics added.

### Parallel development opportunities

- After Phase 1: **OS & Linux**, **Web Development**, **Algorithms**, **Software Engineering** and
  **Data & Databases** have limited cross-dependencies and can be co-authored in pairs if editors
  share canonical terminology and IDs. **Computer Architecture** can run alongside OS/Networking but
  should land before Electronics.
- **Computer Networking** must be complete before Cloud; **OS & Linux** must be complete before
  Cloud. Cybersecurity should follow the canonical OS/Networking/Web concepts it recaps. AI should
  follow Programming and preferably Algorithms/Data.
- Parallel work must not publish placeholder public Tracks; each Track lands only when its full
  lesson set, exercises, rubric and validation are complete.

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
| **EDU-B. Complete Programming foundations** — ✅ **Delivered 2026-12-15:** 12 lesson Python course with 65 exercises, final project and Python Library reference. | Seed lessons were fragment-length. | A visible progressive path for beginners. | Same engine. | **Medium** / editorial effort. |
| **EDU-C. Track metadata and outcomes** — add duration, prerequisites, outcomes and difficulty to the manifest and track page. | No expectation-setting. | Helps learners choose. | `data/tracks/index.json`, `tracks-renderer.js`. | **Low–Medium** / schema change, backward compatible. |
| **EDU-D. Curated Library collections** — small hand-curated lists (“Privacy starters”, “Linux distributions”, “Browsers”) linked from home and tracks. | 2,744 entries are intimidating; no learning goals. | Turns reference volume into guided exploration. | Resource IDs already exist. | **Low** / curation time. |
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
| **TEC-A. Library validation script** — ✅ **Delivered 2026-12-15:** `scripts/validate-library.py` checks JSON, required fields, IDs, category/type enums, components, relationships, duplicates, source URLs, internal routes and reverse links; `scripts/build-library-relations.py` regenerates the derived index. `scripts/validate-tracks.py` adds Tracks manifest/lesson/widget validation. | Validation happened only at render time; data errors were caught late. | Prevents regressions in Library and Tracks JSON. | Existing data conventions and checks in this audit. | **Low** / read-only, no dependencies. |
| **TEC-B. Minimal CI** — run JS syntax, Python compile, language guard and validation on push/PR. | No automated safety net. | Catches drift before deployment. | GitHub Actions, existing scripts. | **Low–Medium** / language guard needs Node. |
| **TEC-C. Compact catalog index** — generate or maintain a metadata-only index for the catalog; load full JSON only on the resource page. | 2,744 requests and 19.6 MB on first load. | Faster catalog, less bandwidth. | Existing `build-pages.py` or a new read-only generator. | **Medium** / risk of duplicating source of truth; must be generated, never hand-edited. |
| **TEC-D. Deduplicate helpers** — shared `el`, `siteBase`, `humanize`, `fold` utilities. | Three copies of DOM helpers. | Lower maintenance cost. | Existing code. | **Low** / avoid a module loader; a single global script is enough. |
| **TEC-E. Data cleanup** — normalize 37 legacy `relations.type` keys and document/test the canonical key. | Two key names for one concept. | Consistent schema. | Existing data. | **Low–Medium** / must not change values, only keys, with review. |
| **TEC-F. Dev fixture isolation** — exclude `widget-lab` from the public manifest, or move it behind an explicit dev flag/route. | A fixture is presented as content. | Credibility and clarity. | Manifest and renderer. | **Low** / keep the fixture for manual testing. |
| **TEC-G. Remove or archive `_library-preview.html`.** | 61 KB unused duplicate CSS; scanned by tooling. | Less confusion and dead weight. | Git history preserves it. | **Low** / confirm no external references first. |

### 2.5 Performance and accessibility

| Proposal | Problem | Why it matters | Reuse | Complexity / risk |
| --- | --- | --- | --- | --- |
| **PERF-A. Catalog loading strategy** — compact index, pagination or progressive rendering. | 2,744 full fetches. | Mobile/slow-network usability. | `library-catalog.js`, existing search logic. | **Medium** / search over full content must be preserved or scoped. |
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
| **RES-A. Document high-value dangling references** — start with concepts used by lessons (`apt`, `systemd`, `wayland`, `flatpak`, `btrfs` if present in the list). | 385 missing target IDs remain (403 reference pairs). | Strengthens the reference graph where learners actually click. | Existing schema and source rules. | **Medium** / research time; do not invent. |
| **RES-B. Balance the Library** — add kernel, package manager, init system, filesystem, display protocol and protocol entries. | Coverage is OS/application heavy. | Makes the Library a technology reference, not a distro list. | Existing schema. | **Medium** / editorial research. |
| **RES-C. Use existing media** — the working-directory SVG is the only lesson image; create diagrams only where a concept needs one. | Text-only explanations. | Visual learning. | Inline SVG, `image` block. | **Low–Medium**. |
| **RES-D. Curated collections** (same as EDU-D). | Discovery. | Reuse 2,744 existing entries. | — | **Low**. |


### 2.7.1 Agreed Library content-expansion roadmap (updated 2026-12-18)

The Library content expansion remains priority work before any transversal performance/discovery/
loading architecture refactor. **P1–P15 are complete**: Development & Programming; Web Development, Browsers & Accessibility; Data,
Databases & AI/ML; Creative & Media Production; CAD, Engineering, Electronics, Simulation & GIS;
Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences; Artificial Intelligence &
Intelligent Systems; Life Sciences, Healthcare & Laboratory Informatics; Cybersecurity &
Information Security; Telecommunications & Network Infrastructure; Robotics & Autonomous Systems;
Sciences & Instrumentation; Static Web Platform Engineering & Quality; Research & Technical
Documentation; and Advanced Software Development & Infrastructure. **The historical P1–P15 record
is preserved.**

**P13 — Static Web Platform Engineering & Quality is complete.** Earlier 2026-12-18 planning
(including the proposed Nullsec-oriented backend/identity P13–P16 sequence) was withdrawn/not
approved and is superseded by the approved static-web P13 scope below. VERN remains a **fully
static application** (HTML, CSS, vanilla JavaScript, JSON, static hosting, local validation/build
scripts, Git); no backend, server-side database, account/auth, remote API, tracking, mandatory
external runtime service or CDN dependency is part of the architecture or roadmap.

**P14 — Research & Technical Documentation is complete** (136 durable resources; 157 anchors enriched; details in §2.7.4). **P15 — Advanced Software Development & Infrastructure is complete** (127 durable resources; 121 anchors enriched; details in §2.7.5). P15 was the last currently planned Library expansion.

| Milestone | Domain | Status / priority |
| --- | --- | --- |
| P6 | Industrial systems, semiconductor engineering, energy, earth sciences and related engineering resources | **Completed** (Library Expansion P6, 155 entries) |
| P7 | Artificial Intelligence & Intelligent Systems | **Completed** (Library Expansion P7, 178 entries) |
| P8 | Life Sciences, Healthcare & Laboratory Informatics | **Completed** (Library Expansion P8, 177 entries) |
| P9 | Cybersecurity & Information Security | **Completed** (Library Expansion P9, 113 entries) |
| P10 | Telecommunications & Network Infrastructure | **Completed** (Library Expansion P10, 84 entries) |
| P11 | Robotics & Autonomous Systems | **Completed** (Library Expansion P11, 79 entries) |
| P12 | Sciences & Instrumentation | **Completed** (Library Expansion P12, 104 entries) |
| P13 | Static Web Platform Engineering & Quality | **Completed** (Library Expansion P13, 75 entries; 82 anchors enriched) |
| P14 | Research & Technical Documentation | **Completed** (Library Expansion P14, 136 entries; 157 anchors enriched) |
| P15 | Advanced Software Development & Infrastructure | **Completed** (Library Expansion P15, 127 entries; 121 anchors enriched) |
| Follow-up | Separate final Library-wide audit (coverage, duplicates, legacy debt, taxonomy, relationship graph, catalog performance, documentation, validation limits) | **Recommended next; not started** (no P16 planned) |
| Final phase | Transversal technical refactor (loading/index, discovery, accessibility, data normalization/validation) | **Deferred and not started** — separate decision after the final audit |

**Current decision state:** P1–P15 complete. P15 was the last currently planned Library expansion;
**no P16 is planned or started**. A separate final Library-wide audit is recommended next (not
started) to review coverage gaps, duplicates, unresolved references, metadata, legacy HTTP
sources, taxonomy, relationship integrity, catalog loading/performance and compact-index
justification, documentation consistency and validation limitations. The withdrawn broad
Mathematics & Scientific Computing expansion is **not** reintroduced. No backend architecture,
P16 or technical refactor has begun; the technical refactor remains deferred and is not triggered
by P15.

### 2.7.2 Historical post-P11 global Library coverage audit (2026-12-18; superseded by §2.7.3)

> Historical record only: the prioritized list below reflects the pre-P12 plan. It is superseded
> by the completed P13–P15 expansions in §2.7.3–§2.7.5 and `AUDIT.md`; the interim
> Nullsec-oriented proposal was withdrawn/not approved, and none of the old post-P12 expansion items
> below is an approved next mission. P15 was the final planned expansion; no P16 is planned.

**Completed scope:** 2,302 entries across Programming/development, web/accessibility, data/databases/AI-ML, creative/media, CAD/electronics/engineering, industrial/semiconductor/energy/earth sciences, AI/intelligent systems, life sciences/healthcare/lab informatics, cybersecurity, telecommunications/network infrastructure and robotics/autonomous systems, plus foundational/platform entries.

**Remaining gaps and prioritized expansion groups:**
1. **Sciences & Instrumentation** — physics, chemistry, materials science, scientific instruments, measurement/acquisition/lab hardware, research facilities and experimental reproducibility. Priority: High; depth: deep domain expansion.
2. **Mathematics & Scientific Computing** — numerical analysis, optimization, applied mathematics, symbolic/statistical computing, computational physics/chemistry and mathematical modelling. Priority: High; overlaps with existing Python/R/Julia/SciPy/simulation anchors.
3. **Research & Technical Documentation** — scientific publishing/repositories, reproducible research workflows, documentation/knowledge systems and academic reference infrastructure. Priority: Medium-High; reuse existing repositories/research data entries.
4. **Advanced Software Development & Infrastructure** — compilers/toolchains, language implementation, distributed systems, storage/filesystems, OS internals, observability and formal verification. Priority: Medium-High; overlaps P1/P3 anchors.

**Taxonomy/data-quality audit at post-P11 (superseded by §2.7.3 after P12):** 10 categories, 11 types, 5 statuses, 117 component types and 3,026 tags remained coherent but require duplicate/near-duplicate tag review; 37 legacy relation `type` keys and 11 descriptive-only relations remain. Debt: 403 unresolved relation pairs/385 IDs, 71 missing licences, 87 missing platforms, 32 legacy HTTP source URLs, residual unreachable/403 URLs, 2,302 individual JSON fetches (~16.8 MB), no compact index, manual browser validation pending.

**Deferred technical refactor (NOT started):** 1) generated compact catalog/search index and loading/pagination strategy; 2) tag/filter scalability and relationship/backlink loading; 3) accessibility/mobile/theme/performance verification; 4) data normalization/validation automation/CI; 5) generated shell/version consistency and documentation traceability. Begin only after prioritized content expansions are complete or explicitly deferred.

### 2.7.3 Library Expansion P13 — Static Web Platform Engineering & Quality (2026-12-18; historical record)

**Status: COMPLETE.** P13 added **75 new entries** (68 resources and 7 components) across static
web standards/fundamentals (15), accessibility engineering (8), static web security (17), automated
quality assurance/browser testing (12), static hosting/deployment workflows (8), performance/browser
optimization (9) and JSON/content/data validation (6). The Library grew from **2,406 to 2,481
entries** (2,218 resources and 263 components), 2,488 JSON files, **3,229 unique tags** (16,974 tag
instances), **7,576 source entries** (7,442 unique URLs), **18.0 MB** catalogued JSON, **13,755
navigable relations** (+11 descriptive-only) and **2,624 reverse-index targets**. Unresolved legacy
references remain **403 pairs / 385 IDs** (zero new P13 unresolved targets), warnings remain **44**,
and pre-existing missing licences/platforms remain 71/87. Full details are in `AUDIT.md` and
`RESOURCE_INVENTORY.md` §1.1.14.

**Scope delivered:** WHATWG/W3C/ECMA standards and browser-compat references (ECMAScript, DOM,
Fetch, URL, MIME Sniffing, Encoding, CSS Grid/Flexbox/Container Queries/Cascade Layers/Custom
Properties/Media Queries/Nesting/Containment/Fonts, Baseline, Browserslist); W3C WAI accessibility
standards and guidance (WCAG 2.2, WAI-ARIA 1.2, ARIA Authoring Practices, WCAG-EM, ARIA in HTML,
WAI, WebAIM tools); static-web security (CSP, CSP Evaluator, SRI, Referrer-Policy, Permissions
Policy, HSTS, Same-Origin Policy, CORS, Cross-Origin Isolation, Trusted Types, DOMPurify, OWASP
Cheat Sheet Series, CSRF/XSS/clickjacking prevention, OpenSSF Scorecard, SLSA); quality/testing
and validation (html-validate, HTMLHint, W3C Markup/CSS validators, Stylelint, markdownlint-cli2,
lychee, Linkinator, Lighthouse CI, sitespeed.io, BackstopJS, @axe-core/playwright); hosting/caching/
workflows (HTTP caching/redirects, Codeberg Pages, actionlint, zizmor, EditorConfig, commitlint,
Lefthook); performance (Core Web Vitals, web-vitals, Resource Hints, native lazy loading, Fontsource,
Sharp, webpack-bundle-analyzer); and data validation (JSON RFC/ECMA, JSON Schema, Ajv, Zod,
SchemaStore, check-jsonschema).

**Relationships and enrichment:** 82 existing entries were enriched with the `static-web-platform`
umbrella and meaningful relationships; new entries add 473 outgoing relations and enrichment adds
312, taking navigable relations 12,970→13,755. Previously isolated `mozilla-observatory` and
`securityheaders` now link to CSP/header/security standards; HTML/CSS/JavaScript now connect to
relevant specs, accessibility, security and validators; Playwright/axe/Lighthouse now connect to CI,
hosting and audit resources; JSON Schema/Ajv/Zod/SchemaStore/check-jsonschema are linked. No generic
offensive-security, backend, database, account/auth or AI expansion was added.

**Taxonomy:** no new categories, types or statuses. Reused existing canonical tags (`web-standards-reference`,
`web-accessibility`, `web-security`, `web-testing-automation`, `web-hosting-deployment`,
`web-performance-monitoring`, `schema-validation`, `cicd-automation`, `developer-documentation`,
`debugging-and-code-quality`, `version-control`, etc.) plus one new reusable umbrella tag
`static-web-platform`; reused existing component types (`testing_library`, `font_library`) and added
4 precise component types for genuine JS libraries: `sanitization_library` (DOMPurify),
`web_performance_library` (web-vitals), `image_optimization_library` (Sharp) and
`schema_validation_library` (Ajv, Zod), raising 117→121 values.

**Validation:** `validate-library.py` exit 0 (2,481 entries, 263 components, 0 errors, 44 pre-existing
warnings, 403 unresolved pairs/385 IDs, 0 duplicate names); `build-library-relations.py` regenerated
2,624-target reverse index; `validate-tracks.py` exit 0 (0 errors/warnings, Tracks unchanged);
`build-pages.py` regenerated six shells reproducibly with count 2,481; `check-language.js --titles`
`CONFORME` 2,481/2,481 (0 detections, 40/40 labels); JS/Python syntax passes; `git diff --check`
clean. New-source sweep: all **159/159 unique URLs returned HTTP 200** in the final sweep (155 with
a standard Firefox UA/Accept header; 4 W3C/Codeberg endpoints answered 403 to that UA and 200 with
a curl UA, reflecting UA-based bot filtering); 2 documentation URLs were replaced earlier with raw
official docs verified 200; no 404s or connection errors remained. Manual browser validation
remains **NOT TESTED**.

**Remaining gaps/limitations:** no backend/runtime service/account/auth resources were introduced
(by design); no framework/CMS expansion (static vanilla constraint); manual browser/assistive-
technology interaction checks for P13 remain NOT TESTED; legacy Library debt (403 unresolved pairs/
385 IDs, 71 missing licences, 87 missing platforms, 37 legacy relation `type` keys, 11 descriptive-
only relations, 32 legacy HTTP source URLs, no compact index, 2,481 full JSON fetches/18.0 MB) stays
open and is not hidden.

#### Upcoming proposed Library expansions at P13 completion (historical)

1. **P14 — Research & Technical Documentation** was the next proposed expansion at P13 completion;
   it has since been completed in §2.7.4 (136 durable entries; 157 anchors enriched).
2. **P15 — Advanced Software Development & Infrastructure** was next proposed at P13 completion and has since been completed in §2.7.5. Scope:
   compilers, toolchains, build systems, distributed systems, storage systems, filesystems, OS
   internals, formal methods and advanced software engineering, as a Library knowledge expansion
   only. Exclude backend architecture, cloud orchestration deployment, accounts or runtime services
   for VERN.
3. **Deferred/withdrawn:** broad Mathematics & Scientific Computing remains withdrawn and is not
   reintroduced. The earlier backend-oriented Nullsec strategic proposal is withdrawn/not approved;
   it is retained only as historical context in `AUDIT.md`. The transversal technical refactor
   remains deferred and not started; no refactor or schema migration was begun.

### 2.7.4 Library Expansion P14 — Research & Technical Documentation (2026-12-18)

**Status: COMPLETE.** P14 added **136 new durable resources** (136 entries, 0 new components) across
approved P14 groups: standards organizations and open-source foundations (26), official technical
documentation ecosystems (25), research institutions and laboratories (15), research/scholarly
knowledge infrastructures (18), documentation and knowledge-management tools (23), educational
platforms (15) and technical editorial platforms (14). Every entry catalogues a durable resource—
an organization, portal, institution, infrastructure, tool, platform or editorial publication
treated as a whole—not an individual article, paper, post, book, tutorial, video or talk. The
Library grew from **2,481 to 2,617 entries** (2,354 resources and 263 components), 2,624 JSON files,
**3,239 unique tags** (18,110 tag instances), **7,848 source entries** (7,691 unique URLs), **18.8 MB**
catalogued JSON, **14,765 navigable relations** (+11 descriptive-only) and **2,765 reverse-index
targets**. Unresolved legacy references remain **403 pairs / 385 IDs** (zero new P14 unresolved
targets), warnings remain **44**, and pre-existing missing licences/platforms remain 71/87.

**Scope delivered:** ISO/IEC/IEEE SA/ANSI/Ecma/OASIS/Unicode/OGC/Khronos/PCI-SIG/USB-IF/JEDEC/SAE/
FIDO/OpenID/OSI/Linux Foundation/Apache/Eclipse/OpenJS/CNCF/FSF/PSF/Rust Foundation/CVE Program/SPDX;
official documentation for TypeScript, Node.js, PHP, Ruby, PostgreSQL, SQLite, Redis, nginx, Git,
Linux Kernel, GNU, Debian, freedesktop.org, Swift, Kotlin, Julia, R, Docker, Kubernetes, GitHub,
Firefox Source Docs, Chromium, Cloudflare, GitLab and Deno; research labs including MIT CSAIL, BAIR,
Microsoft Research, Google Research/DeepMind, OpenAI Research, Ai2, MITRE, CMU SEI, Inria, MPI
Informatics, IBM Research, Nokia Bell Labs, Alan Turing Institute and Mila; scholarly/research-data
infrastructure including OpenAlex, Crossref, DataCite, ORCID, ROR, DOAJ, CORE, BASE, OpenAIRE,
FAIRsharing, re3data, PubMed, bioRxiv, Software Heritage, Wikidata, NASA NTRS, OSTI and CORDIS;
documentation/knowledge tools including Mermaid, PlantUML, Graphviz, Vale, Antora, Asciidoctor,
Docutils, MyST Markdown, JSDoc, Redoc, DITA-OT, Diátaxis, Write the Docs, The Good Docs Project,
MediaWiki, BookStack, Wiki.js, Zotero, JabRef, Zettlr, Logseq, TiddlyWiki and Binder; educational
platforms including MIT OpenCourseWare, CS50, edX, Khan Academy, OpenLearn, OpenStax, LibreTexts, The
Carpentries, Real Python, Cisco Networking Academy, TryHackMe, CyLab Security Academy, OverTheWire,
Nand2Tetris and OSSU; and technical editorial platforms including Cloudflare Blog, Netflix Technology
Blog, Uber Engineering Blog, GitHub Engineering Blog, Stripe Engineering Blog, Meta Engineering Blog,
Mozilla Hacks, WebKit Blog, Trail of Bits Blog, PortSwigger Research, LWN.net, ACM Queue, CACM and
IEEE Spectrum. CyLab Security Academy records CMU CyLab's verified successor status to picoCTF.

**Taxonomy and enrichment:** no new categories, types, statuses or component types. P14 categories:
Website (105), Application (19), Web Service (10), Standard (2); types: website (105), application
(19), service (10), standard (1), framework (1). Reused existing tags plus one umbrella tag
`research-documentation` and nine reusable domain tags (`technical-blog`, `research-institution`,
`open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`,
`knowledge-management`, `software-engineering`, `systems`); other tags were normalized onto the
existing vocabulary. **157 existing anchors** were enriched with `research-documentation` and
meaningful relationships (156 gained new forward links); new entries add **748** outgoing relations
and enrichment adds **262**, taking navigable relations 13,755→14,765. Relationships connect
governing bodies to standards, documentation portals to technologies, research institutions to
outputs, scholarly infrastructures to repositories/identifiers, educational platforms to subjects,
editorial platforms to domains and documentation tools to formats/workflows; no new unresolved targets.

**Sources and validation:** 272 new source entries (2 distinct official HTTPS sources per entry; 271
unique URLs because `acm.org` is shared by ACM Queue and CACM). New-source sweep: 253 HTTP 200, 3
HTTP 202 challenge responses (IEC ×2, IEEE), 14 HTTP 403 bot-protected endpoints (ISO ×2, ANSI ×2,
MITRE ×2, Alan Turing Institute ×2, OpenLearn ×2, Netflix Technology Blog, ACM Queue, CACM,
`acm.org`) and 1 HTTP 429 rate-limited `ror.org`; some resolved via curl UA fallback and alternate
official ROR documentation URLs returned 200; no 404 or connection errors observed. HTTP status and
UA fallback are not full content verification. `validate-library.py` exit 0 (2,617 entries, 263
components, 0 errors, 44 pre-existing warnings, 403/385 unresolved, 0 duplicate names);
`build-library-relations.py` wrote 2,765 targets; `validate-tracks.py` exit 0; `build-pages.py`
reproduced six shells with count 2,617; `check-language.js --titles` `CONFORME` 2,617/2,617; JS/Python
syntax pass and `git diff --check` clean. No schema, validator, renderer, Tracks, backend, account,
remote API, tracking or runtime dependency was introduced. Manual browser validation remains
**NOT TESTED**.

**Remaining gaps/limitations:** no individual articles, papers, posts or other publications were
catalogued; bot-protected/paywalled sources and the full 2,617-row catalog still need manual browser
verification; legacy Library debt remains unchanged (403 unresolved pairs/385 IDs, 71 missing
licences, 87 missing platforms, 37 legacy relation `type` keys, 11 descriptive-only relations, 32
legacy HTTP source URLs, 44 warnings, no compact index, 2,617 full JSON fetches/~18.8 MB).

#### Upcoming Library expansion at P14 completion (historical)

**P15 — Advanced Software Development & Infrastructure** was the next proposed expansion at P14
completion; it has since been completed in §2.7.5 (127 durable entries; 121 anchors enriched). No P16
is planned. Broad Mathematics & Scientific Computing remains withdrawn; the transversal technical
refactor remains deferred and not started.

### 2.7.5 Library Expansion P15 — Advanced Software Development & Infrastructure (2026-12-18)

**Status: COMPLETE.** P15 was the last currently planned Library expansion. It added **127 new
durable resources** (110 resources, 17 components) across the nine requested subject areas: compiler
engineering and language toolchains (17), build systems and reproducible builds (13), distributed
systems (18), storage and filesystem engineering (22), operating-system internals (13), formal
methods and software verification (20) and advanced software engineering (24). All entries are
active. The Library grew from **2,617 to 2,744 entries** (2,464 resources and 280 components), 2,751
JSON files, **3,241 unique tags** (19,132 tag instances), **8,102 source entries** (7,945 unique
URLs), **19.6 MB** catalogued JSON, **15,697 navigable relations** (+11 descriptive-only) and
**2,897 reverse-index targets**. Unresolved legacy references remain **403 pairs / 385 IDs** (zero
new P15 unresolved targets), warnings remain **44**, and legacy missing metadata improved from
71→61 licences and 87→77 platforms after verified metadata was filled on 10 P15-relevant anchors.

**Scope delivered:** MLIR, Cranelift, ANTLR 4, Tree-sitter, GNU Flex/Bison/Binutils, Mold, Binaryen,
wasm-tools, Capstone, libffi, wasm-bindgen, Itanium C++ ABI, ELF, DWARF and WASI; SCons, Waf, just,
sccache, ccache, BuildKit, Reproducible Builds, in-toto, diffoscope, BitBake, Buildroot, Dune and GN;
Raft, etcd, Apache ZooKeeper, HashiCorp Consul/Nomad, Dapr, Envoy, Istio, Linkerd, TiKV, OpenRaft,
HashiCorp Raft, Jepsen, Microservices.io, CloudEvents, Apache BookKeeper, Akka and Microsoft
Orleans; Ceph, GlusterFS, Lustre, MinIO, SeaweedFS, Samba, NFSv4, NVM Express, nvme-cli, fio,
smartmontools, mdadm, LVM2, FUSE, ext4, XFS, F2FS, NTFS3, APFS, exFAT, Restic and BorgBackup; eBPF,
BCC, OSDev Wiki, xv6, Xen, Firecracker, runc, containerd, OCI, coreboot, U-Boot, drgn and SystemTap;
TLA+, Alloy, Rocq Prover, Lean, Isabelle, Dafny, SPIN, CBMC, Frama-C, Z3, CVC5, Why3, Boogie, seL4,
angr, KLEE, Apalache, F*, Verus and Kani; OpenAPI Specification, AsyncAPI, GraphQL, gRPC, Protocol
Buffers, SemVer, Conventional Commits, Twelve-Factor App, C4 model, arc42, ADRs, Google Engineering
Practices, Google SRE, Infer, Stryker, Chaos Mesh, Toxiproxy, Loom, herdtools7, OpenSSF Best
Practices Badge, CycloneDX, REUSE, NIST SSDF and SEI CERT Coding Standards.

**Taxonomy and enrichment:** no new categories, types, statuses or component types. P15 categories:
Application (77), Component (17), Standard (16: 14 standard + 2 framework), Website (16) and
Operating System (1); types: application (77), component (17), website (16), standard (14),
framework (2) and operating_system (1). Added only two reusable tags (`software-infrastructure`
umbrella and `binary-format`); all other descriptive tags normalized onto the existing vocabulary.
The 17 new components reuse existing component types (`filesystem` 5, `library` 3,
`compiler_framework` 2, `hypervisor` 2, `container_engine` 2, `toolchain` 1, `kernel` 1,
`testing_library` 1), leaving 121 values. **121 existing anchors** were enriched with 256 added
relations; new entries add 676 outgoing relations, taking navigable relations 14,765→15,697 and the
reverse index 2,765→2,897.

**Sources and validation:** 254 new source entries (254 unique HTTPS URLs; two distinct official
sources per entry). Final sweep: 252 HTTP 200 (244 direct Firefox-UA + 8 curl-UA fallback), 2 HTTP
403 bot-protected OSDev Wiki URLs, no 404/429/202/connection errors. `xfs.org` was replaced with
the stable official `git.kernel.org` XFS documentation repository after intermittent responses.
`validate-library.py` exit 0 (2,744 entries, 280 components, 0 errors, 44 pre-existing warnings,
403/385 unresolved, 0 duplicate names); `build-library-relations.py` wrote 2,897 targets;
`validate-tracks.py` exit 0 (Tracks unchanged); `build-pages.py` reproduced six shells with count
2,744; `check-language.js --titles` `CONFORME` 2,744/2,744; JS/Python syntax pass and `git diff
--check` clean. No schema, validator, renderer, Tracks, backend, account, remote API, tracking or
runtime dependency was introduced. Manual browser validation remains **NOT TESTED**.

**Remaining gaps and final-audit recommendation:** P15 completes the current expansion sequence; no
P16 is planned. A separate final Library-wide audit is recommended to assess: (1) coverage and
remaining meaningful gaps; (2) duplicate/near-duplicate resources; (3) legacy unresolved relationship
pairs; (4) missing licence and platform metadata; (5) legacy HTTP and inaccessible sources;
(6) taxonomy consistency; (7) relationship graph integrity; (8) catalog loading/performance and
whether a generated compact catalog/search index is justified; (9) documentation consistency;
(10) outstanding validation limitations. Legacy debt remains open (403 unresolved pairs/385 IDs,
61 missing licences, 77 missing platforms, 37 legacy relation `type` keys, 11 descriptive-only
relations, 32 legacy HTTP URLs, 44 warnings, no compact index, 2,744 full JSON fetches/~19.6 MB).
Broad Mathematics & Scientific Computing remains withdrawn; the technical refactor remains deferred
and not started.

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
- Full 263-entry catalog logic exercised in a Node DOM harness, including combined filter/sort and
  active-chip removal.
- All six lessons render; all five exercise types render.
- No storage, analytics, backend or new dependency introduced.
- Language guard, syntax checks, build reproducibility and diff checks pass.
- Dark/light visual states and desktop/mobile layouts inspected; remaining manual checks recorded in
  `TEST_PLAN.md`.

---

### M6 — Programming foundations track and cross-links

> **Completed 2026-12-15 (extended scope):** Phase 1 delivered Programming Foundations with **12
> lessons** per [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md) §5.2; the track ID `programming` and
> original lesson IDs `what-is-programming` and `variables` remain stable. The original M6 planning
> notes below are preserved as history.

**Objective:** extend the learning path and connect it to the Library.

**Deliverables**
1. Expand Programming to the 12 lessons specified in the curriculum: what programming is, values and
   variables, types/expressions, decisions, loops, functions, lists, dictionaries/JSON, errors,
   debugging/testing, files/modules, and a small project.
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

**Objective:** make 2,744+ entries fast to browse and easier to enter.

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
- 2,744 entries still appear and filter correctly.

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
M6  Programming track + cross-links    ✅ done (2026-12-15) — Phase 1, 12 lessons
M7  Progress export/import
M8  Catalog performance + discovery
M9  Privacy hardening + offline
M10 Tools + metadata + community
```

The content execution sequence is the phased curriculum plan in §1.1 (Phases 0–12). Phases completed:
Phase 1 Programming Foundations (2026-12-15), Phase 2 Operating Systems & Linux (2026-12-16),
Phase 3 Computer Networking (2026-12-16) and Phase 11 Cloud & Infrastructure (2026-12-16, delivered
after Phase 3 as the M9 mission). The
historical M-milestones above remain for platform work and are preserved; Phase 1 corresponds to the
expanded M6 scope, while validation/CI (M2), progress (M7), performance/discovery (M8),
privacy/offline (M9) and Tools (M10) remain separate platform decisions.

M2 and M6 can run in parallel. M6 builds on the content patterns and Library-link conventions
established by M3. M7 must not start before lesson IDs are stable (M3/M6). M8 should not start
before M2 provides validation.

---

## 5. Recommended next mission

**Next mission: Phase 4 — Web Development (12 lessons).**

**Why next:** Digital Fundamentals, Programming Foundations, Operating Systems & Linux, Computer
Networking and Cloud & Infrastructure are complete. Web Development has high practical value,
consumes the HTTP/DNS/TLS concepts now canonical in Computer Networking, and follows Programming
Foundations for client-side JavaScript and project structure. Its full specification is in
[TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md) §5.8.

**Scope**
- Author the 12 lessons for track ID `web-development`, covering how the Web works in practice,
  semantic HTML, CSS and the box model, responsive/accessible layout, JavaScript, the DOM and events,
  forms/input, HTTP APIs/JSON, fetch/asynchronous UI, web security/privacy basics, testing/debugging/
  performance and a complete website project.
- Preserve the lesson standard, use only existing blocks/exercises, teach standards-based
  HTML/CSS/JavaScript without a framework or CDN dependency, include the accessible/responsive site
  project rubric and verify Library anchors such as `http`, `tls`, `dns`, `mozilla-firefox`, `curl`,
  `nginx`, browser engines and testing tools.
- Validate all content with `scripts/validate-tracks.py`, the language guard and the renderer
  harness; do not publish placeholder Tracks or add persistent progress.

**Do not include in Phase 4:** new widgets, backend/server-side app hosting requirements, accounts,
browser storage, hidden analytics, framework/CDN dependencies, unrelated Library overhauls, or later
Tracks before their prerequisites are complete.

### Completed mission record — Phase 11 Cloud & Infrastructure (2026-12-16)

**Why it was next:** Operating Systems & Linux and Computer Networking were complete, and Cloud &
Infrastructure synthesizes virtualization, containers, networking, identity, storage, automation,
observability, reliability and cost into a realistic deployment architecture. The mission was
delivered after Phase 3 as the M9 mission without requiring any commercial cloud account or paid
resource. The 10-lesson Track (75 exercises), the provider-neutral Cloud Infrastructure Capstone and
four sourced Library references (OpenTofu, Kubernetes, Ansible and Prometheus) are complete; scope
and delivery are recorded above and in `PROJECT_STATUS.md`.

### Completed mission record — Phase 3 Computer Networking (2026-12-16)

**Why it was next:** Computer Networking is a required prerequisite for Cloud & Infrastructure,
strongly supports Cybersecurity & Privacy and Web Development, and gives learners practical
addressing, protocol, troubleshooting and design skills. The 12-lesson Track (79 exercises) and the
Small Network Design and Troubleshooting Portfolio are complete; scope and delivery are recorded
above and in `PROJECT_STATUS.md`.

### Completed mission record — Phase 2 Operating Systems & Linux (2026-12-16)

**Why it was next:** Programming Foundations was complete and OS/Linux supplies a required foundation
for Cloud & Infrastructure, supports Cybersecurity & Privacy and provides practical administration
skills. The mission is complete; scope and delivery are recorded above and in `PROJECT_STATUS.md`.

### Completed mission record — M6 Programming Foundations (2026-12-15)

**Why it was next:** Digital Fundamentals and the interface were complete enough to support a second
course, and Programming was a two-lesson seed Track needed by Algorithms, Software Engineering, AI
and Embedded Systems. The mission is complete; the historical scope is preserved below.

**Scope**
- Expand Programming to the 12 lessons defined in [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md)
  §5.2: values/variables, types/expressions, decisions, loops, functions, lists,
  dictionaries/structured data, errors/validation, debugging/testing, files/modules and a small
  guided project. Keep `programming`, `what-is-programming` and `variables` as stable IDs.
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
