# VΞRN — Manual Test Plan

**Purpose:** record the checks that matter for the public surface and the checks that still need a
real browser session. This is not an automated test suite.

**Last updated:** 2026-12-18 (Library Expansion P15 — Advanced Software Development & Infrastructure)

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

# Tracks manifest, lessons, widgets, exercises and provenance
python3 scripts/validate-tracks.py

# Language guard (must print CONFORME and exit 0)
node scripts/check-language.js --titles

# Generated shells must be reproducible
python3 scripts/build-pages.py
git diff --check
```

Expected current language-guard result: **2,744/2,744 entries rendered, 0 render errors, 0 detections,
exit 0** (with 40/40 approved section labels under `--titles`). Expected library validation: **0
errors**, 44 warnings (32 legacy HTTP source URLs, 11 descriptive-only relations and 1 aggregate
warning for 403 unresolved reference pairs across 385 target IDs). `--strict-refs` intentionally
fails while any target remains undocumented. Expected Tracks validation: **0 errors, 0 warnings**,
6 total tracks (5 public / 52 lessons, plus the hidden widget laboratory).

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
| `scripts/validate-library.py --strict-refs` | Expected failure — 385 undocumented target IDs remain inert (vendor-specific/one-off policy) |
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

### M6 Tracks cleanup and Programming Foundations validation (2026-12-15)

| Check | Result |
| --- | --- |
| Digital Fundamentals restored | Pass — 13 nested text blocks flattened; all six lessons still use stable IDs and render their intended prose/links |
| Matching/ordering prompts | Pass — prompts render in both widgets; 17 existing exercises + 65 Programming exercises all prompt-verified in DOM harness |
| Ordering keyboard focus | Pass — moving the first item down / boundary moves keeps focus on an enabled control instead of a disabled button |
| D5 lesson provenance | Pass — synthetic contract check: valid `sources`/`source_ref` render Sources and deterministic `src-N` markers; duplicate/missing ids drop; unsafe URLs degrade to plain text; unknown refs ignored |
| D6 schema version | Pass — `schema_version: 1`/absent renders; version `2` refuses whole lesson with “This lesson requires a newer version of the site.”; malformed version rejected |
| `scripts/validate-tracks.py` | Pass — 0 errors, 0 warnings over 3 manifest tracks / 19 manifest lessons (18 public + hidden lab); validates blocks, containers, exercises, inline links, provenance and local media |
| Programming manifest | Pass — track ID `programming`, display title Programming Foundations, 12 unique lesson IDs in contiguous order with stable original `what-is-programming` and `variables` |
| Programming lesson content | Pass — every lesson has objectives, prerequisite reminder, progressive examples, valid Python code blocks, exercises, recap, next transition and official sources; all five exercise types used (65 exercises) |
| Exercise interactions in renderer harness | Pass — all 82 public exercises render and evaluate correctly for a correct answer; no `undefined`/object text; all exercises have prompts |
| Digital Fundamentals regression | Pass — six lessons still render; 17 exercises; original IDs/routes preserved |
| Hidden fixture isolation | Pass — widget laboratory remains marked `development: true` and absent from public manifest view; manifest/DOM checks confirm two public Tracks |
| Library Python reference | Pass — `data/library/python.json` passes Library validator and catalog membership/link checks (262 entries, 54 components) |
| Language guard | Pass — `CONFORME`, 262/262 Library entries rendered, 0 detections (Tracks data scanned too) |
| Generated shell counts/copy | Pass — `build-pages.py` writes 262 Library entries, 2 public Tracks, 18 lessons and accurate Programming Foundations copy; reproducible |
| JS syntax, Python compile, `git diff --check` | Pass |
| No storage, tracking, backend or runtime dependency added | Pass |

Manual checks still required are recorded in §3 (real browser, screen-reader and visual review).

### Phase 2 Operating Systems & Linux validation (2026-12-16)

| Check | Result |
| --- | --- |
| Track manifest and identifiers | Pass — track ID `operating-systems-linux`, 12 unique contiguous lessons 1–12, files resolve; existing Digital Fundamentals and Programming Foundations entries/IDs unchanged |
| Lesson completeness | Pass — every lesson has learning objectives, prerequisite reminder, definition blocks, progressive explanations, accurate Linux command or conceptual examples, official sources, exercises, recap and next transition |
| Final project | Pass — lesson 12 contains workspace administration runbook brief, objectives, R1–R7 requirements, staged implementation plan, relevant commands/explanations, expected results, validation/troubleshooting guidance, rubric and optional extensions |
| Exercise schema and coverage | Pass — 76 exercises: 29 `choice`, 19 `text_input`, 12 `matching`, 11 `ordering`, 5 `fill_blank`; all validate against existing schemas and evaluate correct answers in renderer harness |
| Provenance and source refs | Pass — official Linux/kernel/man-pages/systemd/distribution/GNU sources resolve; all `source_ref` values match lesson source ids |
| Library integration | Pass — existing Linux/distribution/component references resolve; sourced `data/library/bash.json` added, catalog now 263 entries / 54 components; Library validator 0 errors |
| Real renderer harness | Pass — all 30 public lessons (158 exercises total) render, all prompts visible, all correct-answer checks pass; D5/D6 contract still passes |
| Existing Tracks regression | Pass — Digital Fundamentals (6) and Programming Foundations (12) still render with all IDs/routes and exercise counts intact |
| Hidden fixture isolation | Pass — manifest/data-layer harness confirms 3 public tracks with 6+12+12 lessons; `widget-lab` appears only on localhost with `?dev=1` |
| Language guard | Pass — `CONFORME`, 263/263 Library entries rendered, 0 detections; Tracks data scanned |
| Generated shells | Pass — reproducible; dynamic counts 263 Library entries / 3 public Tracks / 30 lessons, with updated copy |
| JS syntax, Python compile, `git diff --check` | Pass |
| No storage, tracking, backend, engine rewrite or runtime dependency | Pass |

Manual checks still required are listed in §3.

### Phase 3 Computer Networking validation (2026-12-16)

| Check | Result |
| --- | --- |
| Track manifest and identifiers | Pass — track ID `computer-networking`, order 4 between Operating Systems & Linux and the hidden widget lab, 12 unique contiguous lessons 1–12, files resolve; existing Track entries/IDs unchanged |
| Lesson completeness | Pass — every lesson has learning objectives, prerequisite reminder, definition/vocabulary blocks, progressive explanations, technically accurate networking examples/diagnostics, official sources, exercises, recap and next transition |
| Final project | Pass — lesson 12 contains the Small Network Design and Troubleshooting Portfolio brief, worked topology/requirements, IPv4/IPv6 address plans, protocols/services/security policy, packet-flow walkthrough, 4–5 troubleshooting scenarios, validation guidance, rubric and safe optional extensions |
| Exercise schema and coverage | Pass — 79 exercises: 26 `choice`, 19 `text_input`, 12 `matching`, 11 `ordering`, 11 `fill_blank`; all validate against existing schemas and evaluate correct answers in renderer harness |
| Networking accuracy | Pass — encapsulation/decapsulation, OSI vs TCP/IP, MAC/ARP/switching, progressive `/26` IPv4 math and VLSM, IPv6 notation/types/`/64` planning, longest-prefix match/TTL, TCP handshake/reliability vs UDP trade-offs, DNS hierarchy/records/TTL/DNSSEC vs DoH/DoT, DHCP DORA/NAT-PAT/NTP/proxies, TLS/certificates/VPN/firewall boundaries, layered troubleshooting and capture interpretation checked in authored content |
| Safety and authorization boundaries | Pass — read-only inspection versus configuration changes distinguished; DHCP/NAT/proxy/network changes and packet captures restricted to owned/authorised labs or conceptual alternatives; VΞRN never executes commands; no unauthorized scanning/capture guidance |
| Provenance and source refs | Pass — official RFC/IANA/vendor/man-page/project sources resolve; all `source_ref` values match lesson source ids; dates valid (`schema_version: 1`) |
| Library integration | Pass — all lesson links resolve to catalogued entries and curriculum anchors are covered; sourced `data/library/tcp-ip.json` and `data/library/dhcp.json` added, catalog now 265 entries / 54 components; Library validator 0 errors |
| Real renderer harness | Pass — all 42 public lessons (237 exercises total) render, all prompts visible, all correct-answer checks pass; D5/D6 contract still passes |
| Existing Tracks regression | Pass — Digital Fundamentals (6 lessons, 17 exercises), Programming Foundations (12 lessons, 65 exercises) and Operating Systems & Linux (12 lessons, 76 exercises) still render with original IDs/routes and exercise counts intact |
| Hidden fixture isolation | Pass — manifest/data-layer harness confirms 4 public tracks with 6+12+12+12 lessons; `widget-lab` appears only on localhost with `?dev=1` |
| Language guard | Pass — `CONFORME`, 265/265 Library entries rendered, 0 detections; Tracks data scanned |
| Generated shells | Pass — reproducible; dynamic counts 265 Library entries / 4 public Tracks / 42 lessons, with updated fourth-Track copy |
| JS syntax, Python compile, `git diff --check` | Pass |
| No storage, tracking, backend, engine rewrite or runtime dependency | Pass |

Manual checks still required are listed in §3.

### Phase 11 Cloud & Infrastructure validation (2026-12-16)

| Check | Result |
| --- | --- |
| Track manifest and identifiers | Pass — track ID `cloud-infrastructure`, order 5 after Computer Networking and before the hidden widget lab, 10 unique contiguous lessons 1–10, files resolve; existing Track entries/IDs unchanged |
| Lesson completeness | Pass — every lesson has learning objectives, prerequisite reminder, definition/vocabulary blocks, progressive explanations, accurate provider-neutral infrastructure examples/commands, official sources, exercises, recap and next transition |
| Final project | Pass — lesson 10 contains the provider-neutral Cloud Infrastructure Capstone brief, requirements/NFRs, architecture/component responsibilities, network/subnet/firewall and IAM/secrets designs, storage/backup/RTO/RPO plan, deployment/IaC/CI-CD sketch, monitoring/SLO/alert plan, scaling/cost worksheet, risks/shared responsibility, progressive stages, validation guidance, rubric, optional extensions and conceptual/local-lab alternatives |
| Exercise schema and coverage | Pass — 75 exercises: 33 `choice`, 11 `text_input`, 10 `matching`, 10 `ordering`, 11 `fill_blank`; all validate against existing schemas and evaluate correct answers in renderer harness |
| Infrastructure accuracy | Pass — service/deployment models and shared responsibility, hypervisors/VM isolation/snapshots vs backups, namespaces/cgroups/OCI images/volumes, virtual networking/stateful vs stateless filtering/IAM/secrets/metadata risks, block/file/object storage and 3-2-1-1-0 recovery, declarative IaC/state/drift/CI-CD/distinct delivery vs deployment, inventory/SSH/Ansible idempotence/blast radius, logs/metrics/traces/health checks/SLI/SLO/error budgets, reliability/availability/durability/scaling/FinOps and cost arithmetic checked in authored content |
| Safety and provider-neutral boundaries | Pass — read-only inspection versus local-lab/conceptual changes distinguished; no commercial cloud account or paid resource required; no provider chosen as mandatory; examples labelled; VΞRN never provisions, connects to cloud accounts or executes infrastructure code/commands |
| Provenance and source refs | Pass — official NIST, OpenTofu, Kubernetes, Ansible, Prometheus, OpenTelemetry, provider architecture examples (labelled), Linux/kernel/Podman/OCI, storage and SRE sources resolve; all `source_ref` values match lesson source ids; dates valid (`schema_version: 1`) |
| Library integration | Pass — all lesson links resolve to catalogued entries and curriculum anchors are covered; sourced `data/library/opentofu.json`, `data/library/kubernetes.json`, `data/library/ansible.json` and `data/library/prometheus.json` added, catalog now 269 entries / 58 components; Library validator 0 errors |
| Real renderer harness | Pass — all 52 public lessons (312 exercises total) render, all prompts visible, all correct-answer checks pass; D5/D6 contract still passes |
| Existing Tracks regression | Pass — Digital Fundamentals (6 lessons, 17 exercises), Programming Foundations (12, 65), Operating Systems & Linux (12, 76) and Computer Networking (12, 79) still render with original IDs/routes and exercise counts intact |
| Hidden fixture isolation | Pass — manifest/data-layer harness confirms 5 public tracks with 6+12+12+12+10 lessons; `widget-lab` appears only on localhost with `?dev=1` |
| Language guard | Pass — `CONFORME`, 269/269 Library entries rendered, 0 detections; Tracks data scanned |
| Generated shells | Pass — reproducible; dynamic counts 269 Library entries / 5 public Tracks / 52 lessons, with updated fifth-Track copy |
| JS syntax, Python compile, `git diff --check` | Pass |
| No storage, tracking, backend, engine rewrite or runtime dependency | Pass |

### Library Expansion P1 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Subcategory coverage | Pass — 383 new entries across all 15 scoped subcategories (52 languages, 20 editors, 27 IDEs, 13 forges, 11 VCS, 13 Git clients, 24 toolchains/runtimes, 37 build/package managers, 34 debug/quality tools, 33 testing tools, 20 API/database clients, 27 documentation/reference, 23 collaboration tools, 24 CI/CD tools, 25 learning/playgrounds) |
| Schema and catalog integrity | Pass — 652 entries (570 resources, 82 components), 652 catalog IDs with no duplicates/missing/unlisted non-test files; no schema/category/type changes; every new entry carries `development` plus exactly one canonical subcategory tag, licence and platform metadata |
| Structured relationships | Pass — 1,792 new outgoing relations use the canonical `relation` key and target catalogued IDs; reverse index regenerated with 899 targets and fresh; semantically loose alternative labels refined to `complementary_technology`, `part_of`, `successor`, `fork_of`, `related` and partial relations where appropriate |
| Sources | Pass — 934 new official sources (all new entries have at least two sources); 924 unique new source URLs probed over HTTP, and broken 404 documentation/home links in 20 entries were replaced with verified official alternatives or removed; second official repository sources added for Dev-C++, Positron and UBSan |
| Discontinued products | Pass — Phabricator, JetBrains Fleet, JetBrains Space and Gitpod Classic carry `status=discontinued` and status notes explaining retirement/rename context; Phorge is documented as the maintained Phabricator fork/successor and not duplicated as a generic active alternative |
| Existing anchors | Pass — 10 existing development entries enriched with development tags/relations without removing existing content or sources |
| Library validation | Pass — `validate-library.py` exit 0: 652 entries, 82 components, 0 errors, 44 warnings (32 legacy HTTP, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 406 unresolved pairs / 388 IDs (no new unresolved targets from the expansion) |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 652/652 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 652 |
| Manual/browser coverage | Not run for the 652-row catalog; full browser interaction pass and visual check remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P2 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Subcategory coverage | Pass — 205 new entries across all 15 scoped web subcategories: frontend frameworks/UI (29), full-stack/meta-frameworks (15), backend frameworks (18), CMS/publishing (19), browsers (3), engines/runtimes (5), devtools (15), accessibility/assistive tech (15), design/prototyping (16), standards/reference (10), build tooling (20), web testing/automation (8), hosting/deployment (20), extensions (6), performance/monitoring/analytics (16); 9 entries carry multiple justified P2 tags (tag sum 215) |
| Schema and catalog integrity | Pass — 857 entries (765 resources, 92 components), 857 catalog IDs with no duplicates/missing/unlisted non-test files; 864 JSON files; no schema/category/type changes; all 205 new entries have at least two sources, licence and platform metadata |
| Existing-entry enrichment | Pass — 65 existing entries enriched with P2 tags/relationships (21 browsers, 15 extensions, 6 testing tools, 3 HTTP proxies, 6 documentation/standards entries, 13 engines/runtimes, nginx) plus `web-platform` cross-links on JavaScript, TypeScript, HTML, CSS, WebAssembly and HTTP; no P2 duplicates |
| Structured relationships | Pass — 1,224 new outgoing relations use canonical `relation` keys and resolve to catalogued IDs (alternative, related, part_of, partial_alternative); enrichment/cross-linking added 265 more; total navigable relations 3,931; reverse index regenerated with 1,128 targets and fresh; misleading alternatives refined to related where scopes differ |
| Sources and URLs | Pass — 545 new official sources (2.66 per new entry; 3,667 total); HTTP sweep of 537 unique new URLs with broken 404 links in 19 entries repaired/removed; remaining temporary errors cleared on retry; bot-protected endpoints returned 403/406/429 while live |
| Licensing and status | Pass — source-available terms recorded accurately (Directus MSCL, Sentry FSL, WebPageTest PolyForm Shield, GoatCounter modified EUPL); core/enterprise splits noted (Strapi, PostHog, Requestly); Highlight.io discontinued; Adobe XD/tota11y maintained; Ladybird/Servo/LibWeb experimental; archived `webextension-polyfill` omitted |
| Library validation | Pass — `validate-library.py` exit 0: 857 entries, 92 components, 0 errors, 44 warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 405 unresolved pairs / 387 IDs (no new unresolved targets; one prior target resolved) |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 857/857 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 857 |
| Manual/browser coverage | Not run for the 857-row catalog; full browser interaction, visual, keyboard, console and performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P3 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Subcategory coverage | Pass — 290 new entries across all 15 data/AI subcategories (26 database systems, 15 database clients, 20 ORM/query/migration tools, 19 data engineering/orchestration, 17 processing/query engines, 14 notebooks, 22 BI/visualization, 24 ML frameworks, 22 AI development/app platforms, 23 local AI runtimes/interfaces, 22 serving/inference tools, 20 vector/retrieval tools, 13 model hubs/datasets, 22 MLOps/evaluation/observability tools, 25 data quality/governance/streaming tools); 14 entries carry two justified P3 tags (tag sum 304) |
| Schema and catalog integrity | Pass — 1,147 entries (1,054 resources, 93 components), 1,147 catalog IDs with no duplicates/missing/unlisted non-test files; 1,154 JSON files; no schema/category/type changes; all 290 new entries have at least two official sources, licence and platform metadata |
| Existing-entry enrichment | Pass — 24 existing entries enriched without duplication: 15 with P3 tags/relationships (DBeaver, Beekeeper Studio, TablePlus, DataGrip, pgAdmin, Adminer, DB Browser for SQLite, HeidiSQL, Django, DVC, RStudio, Positron, Spyder, VS Code, OpenTelemetry) plus SQL, Conda, Prometheus, Python, R, Julia, .NET SDK, Java and Ray cross-links |
| Structured relationships | Pass — 1,538 new outgoing relations use canonical `relation` keys and resolve to catalogued IDs (652 alternative, 876 related, 6 partial_alternative, 4 complementary_technology); enrichment added 98 more; total navigable relations 5,567; reverse index regenerated with 1,402 targets and fresh; no new unresolved targets |
| Sources and URLs | Pass — 778 new official sources (2.68 per new entry; 4,445 total; all 290 new entries have at least two sources); HTTP sweep of 762 unique new URLs with broken links in 17 entries repaired/replaced (BentoML, FerretDB, Candle, KServe, Semantic Kernel, Marquez, Neptune, SQLMesh, Fluvio, CloudBeaver, DeepEval, Quarto, DbVisualizer, NVIDIA NGC, SQLPro Studio, Flowise, Velox), plus 15 second README sources added and verified; transient failures cleared on retry; bot-protected endpoints returned 403/406/429 while live |
| Licensing and status | Pass — source-available/custom terms separated (CockroachDB, MongoDB SSPL, Dragonfly DSAL, ArangoDB/SurrealDB/Materialize BSL, Open WebUI/Dify/LobeChat custom/modified terms, Arize Phoenix/Soda/Airbyte ELv2, Redpanda Community, Redis 8 tri-license, TimescaleDB mixed license); Flowise, Neptune.ai, Amundsen, Papers with Code and TorchServe marked discontinued; PowerInfer experimental; Luigi/Apache Hadoop maintained; corrected Jan (Apache-2.0), KoboldCpp/llama-box/PowerInfer (MIT) |
| Local AI/inference accuracy | Pass — entries distinguish engines, model managers, desktop apps and chat UIs; formats/backends/quantization/API compatibility/hardware caveats recorded without universal CUDA/ROCm/Metal/GGUF claims; managed inference clouds separated from self-hosted serving; no models/datasets downloaded |
| Library validation | Pass — `validate-library.py` exit 0: 1,147 entries, 93 components, 0 errors, 44 warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 405 unresolved pairs / 387 IDs (unchanged from P2; no new unresolved targets) |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 1,147/1,147 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 1,147 |
| Manual/browser coverage | Not run for the 1,147-row catalog; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P4 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Discipline coverage | Pass — 175 new entries across 9 P4 disciplines (24 image editing/photography, 20 entries carrying vector/publishing/typography/colour, 23 new video entries tagged, 25 new audio entries tagged, 20 new 3D entries tagged, 20 animation/pixel art, 15 streaming/capture, 22 asset repositories/resources, 19 asset management); 13 entries carry two justified P4 tags (tag sum 188 across 175 entries) |
| Schema and catalog integrity | Pass — 1,322 entries (1,221 resources, 101 components), 1,322 catalog IDs with no duplicates/missing/unlisted non-test files; 1,329 JSON files; no schema/category/type/status changes; all 175 new entries have at least two distinct official sources, licence and platform metadata |
| Existing-entry enrichment | Pass — 20 existing entries touched without duplication: 9 pre-P4 anchors (PipeWire/RenderDoc tagged and linked; Figma, Penpot, Adobe XD, Sketch, Lunacy, Zeroheight and Storybook cross-linked) plus 11 earlier P4 entries given a second discipline tag/cross-links |
| Structured relationships | Pass — 799 new outgoing relations (356 alternative, 443 related) resolve to catalogued IDs; enrichment added 24 more; total navigable relations 6,390; reverse index regenerated with 1,568 targets and fresh; no new unresolved targets (legacy unresolved references fell 405/387 to 404/386) |
| Sources and URLs | Pass — 435 new official sources (2.49 per new entry; 4,880 total); HTTP sweep of 433 unique new URLs plus candidate replacements, dead/bot-blocked docs/home links repaired across 22 entries (including second sources for material-maker and sox); transient failures cleared on retry; bot-protected endpoints returned 403/429 while live |
| Licensing and asset accuracy | Pass — open source/source-available/proprietary/freemium/hosted distinctions recorded (Affinity Canva free proprietary app, Aseprite EULA source-available, Pimcore POCL, Streamlabs GPL core + proprietary services, ResourceSpace BSD-style + trademark clause, Fontshare ITF free licence, Rive SaaS + open runtimes, NDI freeware); asset repositories document per-item licences/attribution/redistribution (OpenGameArt mixed, Freesound CC0/CC-BY/CC-BY-NC, BBC RemArc non-commercial, Unsplash/Pexels/Pixabay not CC0, Free Music Archive mixed, Incompetech CC BY, Adobe Fonts subscription, Font Awesome mixed, Sketchfab/BlenderKit/Textures.com proprietary); Olive experimental, Peek maintained |
| Taxonomy audit | Pass — retained 9 categories, existing types and 5 statuses; rejected new Creative/Media category, asset_repository type and archived/beta statuses; documented P4 conventions in DEVELOPMENT.md; validator/UI unchanged |
| Library validation | Pass — `validate-library.py` exit 0: 1,322 entries, 101 components, 0 errors, 44 warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 404 unresolved pairs / 386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 1,322/1,322 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 1,322 |
| Manual/browser coverage | Not run for the 1,322-row catalog; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P5 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Discipline coverage | Pass — 194 new entries (161 resources, 33 components) across 18 canonical P5 tags: cad-mechanical 16, cad-bim 6, fabrication 9, EDA 12, circuit simulation 6, embedded 15, FPGA/HDL 14, mesh/visualization 5, FEA 11, CFD 6, multiphysics 6, scientific/numerical 10, robotics/control 12, GIS 20, web mapping 14, remote sensing 11, cartography 2, standards/formats 23; 4 entries carry two P5 tags (tag sum 198 across 194 entries); umbrella tags engineering 139 / geospatial 55 |
| Schema and catalog integrity | Pass — 1,516 entries (1,382 resources, 134 components), 1,516 catalog IDs with no duplicates/missing/unlisted non-test files; 1,523 JSON files; 134 components across 70 component types; all 194 new entries have at least two distinct official sources, licence and platform metadata |
| Taxonomy audit | Pass — added functional Standard category (validator, fixed filter, CSS indigo token, docs) and reclassified 7 existing standards from Web Technology; no new types/statuses/schema fields; 13 new component_type values; subject-domain categories and archived/beta statuses rejected/documented |
| Existing-entry enrichment | Pass — 13 pre-P5 entries touched without duplication (Python, Julia, MATLAB, PostgreSQL, SQLite, R, Blender, MeshLab, Arduino IDE, Fortran, Plotly, Spack tags/context/relations; pandas cross-links); 66 anchor relations plus 217 P5 cross-links; 1,261 total P5 outgoing relations (928 related, 333 alternative) all resolving |
| Structured relationships | Pass — navigable relations rose 6,390→7,717 (plus 11 descriptive-only); reverse index regenerated with 1,756 targets and fresh; no new unresolved targets (404 pairs / 386 IDs unchanged) |
| Sources and URLs | Pass — 479 new official sources (2.47 per new entry; 5,359 total); HTTP sweep of 471 unique new URLs found 24 404s, repaired/replaced along with dead/bot-blocked docs/home links across 34 entries; final sweep no 404/503; 37 bot-protected 403, 4 202, 2 429; 4 STMicroelectronics/Analog Devices URLs returned connection resets and remain flagged unverified; 3 GitHub URLs rechecked 200 after transient resets |
| Licensing and lifecycle | Pass — EAGLE discontinued (June 2026 EOL), Mbed OS discontinued (July 2026 EOL), gEDA discontinued/legacy with Lepton EDA notes; Qucs, Orocos, gvSIG Desktop, SAGA GIS maintained; OpenSees Regents/non-commercial distribution caveat, SpatiaLite tri-licence, OTB Apache-2.0, Mapbox GL JS v2 source-available vs MapLibre BSD-3, CoppeliaSim EDU non-commercial, Onshape free public docs, Isaac Sim Apache/NVIDIA split, LASzip LGPL-2.1, IPC paid standards documented |
| Library validation | Pass — `validate-library.py` exit 0: 1,516 entries, 134 components, 0 errors, 44 pre-existing warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 404 unresolved pairs / 386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 1,516/1,516 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 1,516 |
| Manual/browser coverage | Not run for the 1,516-row catalog or the new Standard category/P5 entries; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P6 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Domain coverage | Pass — 155 new entries (130 resources, 25 components) across 13 canonical P6 tags: enterprise databases 22, industrial automation/SCADA 18, industrial communications 11, industrial cybersecurity 5, semiconductor EDA 20, semiconductor PDKs 5, energy power systems 14, renewable/storage 7, building energy 6, earth/geology/mining 20, hydrology 9, GNSS/surveying 10, engineering data resources 8 |
| Schema and catalog integrity | Pass — 1,671 entries (1,512 resources, 159 components), 1,671 catalog IDs with no duplicates/missing/unlisted non-test files; 1,678 JSON files; 159 components across 85 component types; all 155 new entries have at least two distinct official sources, licence and platform metadata |
| Taxonomy audit | Pass — no new categories, types or statuses; reused P5 Standard category and existing protocol/component/application/service/website/framework types; 13 canonical P6 tags + domain umbrellas; 15 new component_type values; conventions documented in DEVELOPMENT.md |
| Existing-entry enrichment | Pass — 40 pre-P6 entries enriched without duplication (databases/clients/migration, OpenPLC/CODESYS/TwinCAT, OpenLane/OpenROAD/Yosys/HDL verification, Simulink/MATLAB/Scilab/OpenModelica/SPICE/OpenFOAM/Python, QGIS/GDAL/PROJ/EPSG/GRASS/point-cloud tools); 186 anchor relations added |
| Structured relationships | Pass — 936 new P6 outgoing relations (752 related, 184 alternative) resolve to catalogued IDs; navigable relations rose 7,717→8,839 (plus 11 descriptive-only); reverse index regenerated with 1,909 targets and fresh; no new unresolved targets (404 pairs / 386 IDs unchanged) |
| Sources and URLs | Pass — 347 new official sources (2.24 per new entry; 5,706 total); HTTP sweep of 337 unique P6 URLs found 33 404s and 21 connection failures; broken/unreachable documentation/product links repaired/replaced/removed; final sweep no 404/503, with 18 bot-protected 403, 3 HTTP 202, 2 redirects and 20 connection resets (GitHub transient/rate limited, plus NREL/PVWatts, CWLS, RTKLIB and COD official pages intermittently unreachable from this environment) |
| Licensing and lifecycle | Pass — proprietary/commercial/free editions, open-source/freeware, dual SOEM/OpenEMS, PDK/data/standard licences, GRASSMARLIN legacy maintained, USGS public-domain MODFLOW/FloPy, UCAR WRF-Hydro, GemPy EUPL-1.2, SAM/PySAM/PyBaMM/Cantera/CoolProp/OpenMC and per-dataset Battery Archive/PANGAEA/HydroShare/EarthScope/COD terms documented |
| Library validation | Pass — `validate-library.py` exit 0: 1,671 entries, 159 components, 0 errors, 44 pre-existing warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 404 unresolved pairs / 386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 1,671/1,671 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 1,671 |
| Manual/browser coverage | Not run for the 1,671-row catalog or P6 entries; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P7 validation (2026-12-17)

| Check | Result |
| --- | --- |
| Domain coverage | Pass — 178 new entries (145 resources, 33 components) across 14 canonical P7 tags: foundations/models 12, agents/orchestration 19, training/fine-tuning 18, model formats 4, inference/serving 8, RAG/retrieval 12, computer vision 16, audio/speech 11, video/multimodal 4, edge AI/acceleration 16, evaluation/observability 8, security/governance 27, datasets/research 14 and application infrastructure 9 |
| Schema and catalog integrity | Pass — 1,849 entries (1,657 resources, 192 components), 1,849 catalog IDs with no duplicates/missing/unlisted non-test files; 1,856 JSON files; 192 components across 100 component types; all 178 new entries have at least two distinct official sources, licence and platform metadata |
| Taxonomy audit | Pass — no new categories, types or statuses; reused existing functional categories/types (including P5 Standard for model formats, protocols, standards and governance frameworks); 14 canonical P7 tags + `ai` umbrella; 15 new component_type values; conventions documented in DEVELOPMENT.md |
| Existing-entry enrichment | Pass — 143 pre-P7 entries enriched without duplication (P3 AI/ML, RAG, serving, vector-database, hubs, MLOps/evaluation and adjacent development/simulation resources); 338 tag assignments and 757 related links added |
| Structured relationships | Pass — 1,124 new P7 outgoing relations (693 related, 431 alternative) resolve to catalogued IDs; with 757 anchor relations navigable relations rose 8,839→10,720 (plus 11 descriptive-only); reverse index regenerated with 2,088 targets and fresh; no new unresolved targets (404 pairs / 386 IDs unchanged) |
| Sources and URLs | Pass — 401 new official sources (2.25 per new entry; 6,107 total; 3.3 avg per entry); initial sweep repaired broken/unreachable links and renamed projects; final 399-URL sweep returned 392 2xx and no 404/503, with five bot-protected 403s (three ISO pages, two W3C TR pages—W3C also 200 on retry), one transient GitHub 429 resolved on retry and one ImageNet official-site connection failure supplemented by its arXiv paper source and flagged |
| Licensing, openness and lifecycle | Pass — open-weight vs open-source vs hosted distinctions (Llama/Gemma custom terms, Mistral/Qwen/OLMo/SmolLM/Phi MIT/Apache variants, Stable Diffusion custom/OpenRAIL, Whisper/CLIP/Mamba), proprietary/free hardware toolchains (CUDA/Metal/JetPack/Qualcomm), copyleft/dual/commercial tools (ComfyUI/A1111/Essentia/Piper, Ultralytics, E2B/Daytona/Portkey/Zep), dataset provenance/restrictions (LAION/LibriSpeech/Common Voice/COCO/ImageNet/Dolma) and standards terms documented; Apache MXNet and Demucs marked discontinued |
| Library validation | Pass — `validate-library.py` exit 0: 1,849 entries, 192 components, 0 errors, 44 pre-existing warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 404 unresolved pairs / 386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 1,849/1,849 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 1,849 |
| Manual/browser coverage | Not run for the 1,849-row catalog or P7 entries; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Library Expansion P8 validation (2026-12-18)

| Check | Result |
| --- | --- |
| Domain coverage | Pass — 177 new entries (144 resources, 33 components) across 12 canonical P8 tags: bioinformatics-genomics 42, biological-databases 19, lab-informatics 10, medical-imaging 15, clinical-interoperability 15, healthcare-information-systems 4, public-health-epidemiology 15, biomedical-engineering 11, life-science-datasets 11, clinical-research-evidence 10, laboratory-automation 13 and scientific-formats 25; 13 entries carry two canonical tags |
| Schema and catalog integrity | Pass — 2,026 entries (1,801 resources, 225 components), 2,026 catalog IDs with no duplicates/missing/unlisted non-test files; 2,033 JSON files; 225 components across 113 component types; all 177 new entries have at least two distinct official sources, licence and platform metadata |
| Taxonomy audit | Pass — no new categories, types or statuses; reused existing functional categories/types (Standard for formats/terminology/data models); 12 canonical P8 tags + `life-science`/`healthcare` umbrellas; 13 new component_type values; conventions documented in DEVELOPMENT.md |
| Existing-entry enrichment | Pass — 42 pre-P8 entries enriched without duplication (Python, R, JupyterLab, pandas, NumPy, SciPy, MATLAB, PostgreSQL, FEBio, VTK, PyTorch, OpenCV, SAM/SAM2, Zenodo/Figshare/OSF and related anchors); 37 tag/umbrella assignments and 103 additional links to existing entries, plus 35 deferred forward links on P8 entries |
| Structured relationships | Pass — 849 new P8 outgoing relations (518 related, 331 alternative) resolve to catalogued IDs; with 103 anchor links navigable relations rose 10,720→11,672 (plus 11 descriptive-only); reverse index regenerated with 2,257 targets and fresh; no new unresolved targets (404 pairs / 386 IDs unchanged) |
| Sources and URLs | Pass — 401 new official sources (2.27 per new entry; 6,508 total; 3.2 avg per entry); initial 397-URL sweep repaired dead/connectivity sources; final 397-URL sweep returned 384 HTTP 2xx and no 404/503/connection errors, with 13 bot-protected 403 pages (DrugBank, LabArchives help, Rayyan help, Agilent OpenLab, CDC/Epi Info, Cochrane Library, OECD) flagged for manual verification |
| Licensing and data access | Pass — open-source/proprietary/commercial distinctions (Benchling, LabArchives, RSpace, DrugBank, REDCap, Cochrane Library, Covidence, Rayyan, Aidbox, Firely, Agilent OpenLab, OpenClinica, RevMan), standard/terminology terms (DICOM, HL7/FHIR/v2/CDA, SNOMED CT, LOINC, ICD, RxNorm, openEHR, OMOP, IHE), controlled-access/public dataset distinctions and research-vs-clinical caveats documented; BioSPPy marked discontinued; ArrayExpress/BioStudies migration noted |
| Library validation | Pass — `validate-library.py` exit 0: 2,026 entries, 225 components, 0 errors, 44 pre-existing warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate warning), 0 duplicate display names, 404 unresolved pairs / 386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 2,026/2,026 rendered, 0 detections, 40 approved section labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors / 0 warnings over 6 total / 5 public tracks and 52 public lessons; Tracks files unchanged |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproduces the six generated shells byte-for-byte; `git diff --check` clean; dynamic counts updated to 2,026 |
| Manual/browser coverage | Not run for the 2,026-row catalog or P8 entries; full browser interaction, visual, keyboard, console and loading-performance checks remain in §3 |

Manual checks still required are listed in §3.

### Known visual-check limits

The full 2,744-row catalog was **not** rendered in a real browser session after the P15 expansion. The
pre-expansion 269-row baseline had its complete row markup and filter states serialized from the
real renderer into static previews, and its search/filter/sort logic exercised against all 269
documents in a Node DOM harness. The expanded 2,744-entry catalogue needs a fresh full-dataset
browser/DOM harness pass, especially for the P15 advanced software/infrastructure, P14 research/documentation, P13 static-web and P8 life-science/healthcare tags, filter panel, tag
scrolling, relationship/backlink cards for standards and components, licence/medical/dataset notes,
long descriptions and source links, light/dark themes, mobile layouts, keyboard focus, console errors
and loading/filtering performance.

The 3,241-value tag filter deliberately uses a scrollable chip area; an in-filter text search is not
implemented yet.

## 3. Still to verify in a full browser session

These were not automated. They should be checked manually after deployment or before release.

1. **Home call to action:** clicking “Start with Digital Fundamentals” opens the Digital Fundamentals
   track and the first lesson can be opened.
2. **Library catalog:** all 2,744 rows render after loading; search, every filter group (including
   Type, the P15 advanced software/infrastructure tags, P14 research/documentation tags, P8 life-science/healthcare tags, P7 AI tags and industrial/semiconductor/energy/earth-science tags), every
   sort mode, active-filter removal, Clear filters, Clear all filters, the filter panel open/close
   state and the empty state behave correctly.
3. **Tag filter:** scroll the 3,241-value list, select/remove a tag, and confirm the long licence chips’
   tooltips reveal their full value.
3a. **Expanded development catalogue (P1):** open representative entries across all 15 P1 subcategories
   (for example `rust`, `visual-studio-code`, `gitlab`, `cargo`, `pytest`, `dbeaver`, `mkdocs`,
   `linear`, `github-actions` and `stackblitz`), verify metadata, sections, sources, relationship
   cards and reverse-index backlinks; confirm discontinued entries display their status notes and
   that no new relationship target appears as “Not documented yet”.
3b. **Web catalogue search and filters (P2):** search representative products from all 15 web
   subcategories (for example React, Next.js, FastAPI, WordPress, Firefox, Gecko, Chrome DevTools,
   axe-core, Figma, MDN Web Docs, Vite, Playwright, Cloudflare Pages, uBlock Origin, Lighthouse) and
   filter by each new tag (`web-frontend-frameworks`, `web-fullstack-frameworks`,
   `web-backend-frameworks`, `web-cms-platforms`, `web-browsers`, `web-engines-runtimes`,
   `web-devtools`, `web-accessibility`, `web-design-tools`, `web-standards-reference`,
   `web-build-tooling`, `web-testing-automation`, `web-hosting-deployment`, `web-extensions`,
   `web-performance-monitoring`); combine search with category/type/status/tag/platform/licence
   filters and confirm counts and active chips behave correctly.
3c. **Web relationships and backlinks:** verify alternative/complementary/related/part_of cards on
   entries such as React↔Vue, Next.js↔Nuxt, Firefox↔Chromium, Blink↔Gecko↔WebKit, Figma↔Penpot,
   Vite↔webpack, Playwright↔Cypress, Vercel↔Netlify and Umami↔Plausible↔Matomo↔GoatCounter; check
   reverse-index backlinks on browser/engine, extension, hosting and analytics pages; confirm
   `highlight-io` displays discontinued status, `adobe-xd`/`tota11y` maintenance notes, Ladybird/
   Servo/LibWeb experimental notes, and `phorge`/Phabricator successor/fork presentation.
3d. **Web entry rendering and themes:** open long entries with detailed descriptions, multiple
   sources and many relationships (for example `directus`, `sentry`, `wordpress`, `mozilla-firefox`,
   `webflow`, `cloudflare-workers`, `axe-devtools`); verify source links, metadata, long text wrapping,
   light and dark themes, 390 px narrow viewport, keyboard navigation/visible focus, no browser
   console errors, and measure catalogue load/filter responsiveness at 2,744 entries.
3e. **Data/AI search and filters (P3):** search representative entries from all 15 P3 subcategories
   (for example PostgreSQL, DBeaver, Prisma, Apache Airflow, Polars, JupyterLab, Metabase, PyTorch,
   LangChain, llama.cpp, vLLM, Qdrant, Hugging Face Hub, MLflow, Apache Kafka) and filter by each P3
   tag (`database-systems`, `database-clients`, `database-development-tooling`, `data-engineering-etl`,
   `data-processing-query`, `data-notebooks`, `business-intelligence-visualization`,
   `machine-learning-frameworks`, `ai-development-frameworks`, `local-ai-runtimes`,
   `model-serving-inference`, `vector-databases-retrieval`, `model-hubs-datasets`,
   `mlops-evaluation-observability`, `data-quality-governance-streaming`); test combined search/filter
   states and active-chip removal.
3f. **Database, AI and inference relationships/status:** verify relationship cards for
   PostgreSQL↔MySQL, SQLite↔DuckDB, Redis↔Valkey, ClickHouse↔Druid↔Pinot, Airflow↔Dagster↔Prefect,
   pandas↔Polars↔Dask, Metabase↔Superset↔Redash, PyTorch↔TensorFlow↔JAX, LangChain↔LlamaIndex↔Haystack,
   llama.cpp↔Ollama↔LM Studio↔Jan, vLLM↔SGLang↔TGI, Qdrant↔Milvus↔Weaviate↔Chroma, MLflow↔W&B↔Aim and
   Kafka↔Redpanda↔Pulsar; verify local AI app vs inference-engine distinctions and reverse-index
   backlinks. Confirm `neptune`, `flowise`, `amundsen`, `papers-with-code` and `torchserve` show
   discontinued status/notes, `powerinfer` experimental, `luigi`/`apache-hadoop` maintained, and
   source-available/custom licence notes render clearly on long entries such as `sentry`, `dify`,
   `open-webui`, `arize-phoenix`, `soda-core`, `materialize`, `mongodb`, `redis`, `cockroachdb` and
   `bentoml`.
3g. **Creative/media search and filters (P4):** search representative entries from all 9 P4
   disciplines (for example GIMP, Inkscape, Kdenlive, Audacity, Blender, Aseprite, OBS Studio,
   Poly Haven, Adobe Bridge) and filter by each P4 tag (`creative-image-editing`,
   `creative-vector-publishing`, `creative-video-production`, `creative-audio-production`,
   `creative-3d-rendering`, `creative-animation-pixel-art`, `creative-streaming-capture`,
   `creative-assets-resources`, `creative-asset-management`); test combined search/filter states,
   active-chip removal and the `creative` umbrella tag.
3h. **Creative relationships, licences and assets:** verify relationship cards for GIMP↔Krita↔Photoshop,
   Inkscape↔Illustrator↔Affinity, Kdenlive↔Shotcut↔Resolve, Audacity↔Ardour↔REAPER, Blender↔Maya↔Cinema 4D,
   Aseprite↔LibreSprite↔Pixelorama, OBS↔Streamlabs, Poly Haven↔ambientCG and ResourceSpace↔Pimcore↔Nuxeo;
   confirm `olive` shows experimental and `peek` maintained, source-available EULA/POCL notes render on
   `aseprite`/`pimcore`, asset repository entries show per-asset licence/attribution distinctions
   (OpenGameArt, Freesound, BBC Sound Effects, Unsplash, Pexels, Pixabay, Font Awesome, Adobe Fonts),
   and reverse-index backlinks work for new components (Lottie, OpenTimelineIO, Fontconfig, Little CMS,
   JACK, MLT, Lucide, Font Awesome).
3i. **Engineering and geospatial search/filters (P5):** search representative entries from all 18
   P5 tags (for example FreeCAD, Revit, PrusaSlicer, KiCad, ngspice, Zephyr, Yosys, Gmsh, CalculiX,
   OpenFOAM, COMSOL, Octave, ROS 2, QGIS, MapLibre GL JS, ESA SNAP, EPSG Registry, STEP) and filter by
   each P5 tag plus the new `Standard` category; verify Standard category colour/filter chip, combined
   search/filters and active-chip removal.
3j. **Engineering/geospatial relationships, standards and lifecycle:** verify relationship cards for
   FreeCAD↔Open CASCADE↔STEP/IGES, KiCad↔ngspice↔Gerber, ROS 2↔Gazebo↔MoveIt, Gmsh↔CalculiX↔OpenFOAM,
   QGIS↔GDAL↔PostGIS, OpenDroneMap↔WebODM, MapLibre GL JS↔Mapbox GL JS, and standards linked to tools;
   confirm `autodesk-eagle`, `mbed-os` and `geda` show discontinued notes/status, `qucs`/`orocos`/
   `gvsig`/`saga-gis` maintained notes, OpenSees licence caveat, Mapbox/MapLibre licence distinction,
   and backlinks on new components (Open CASCADE, IfcOpenShell, GDAL, PROJ, PostGIS, PETSc, Trilinos,
   Gmsh/OpenFOAM/SNAP etc. components); test long engineering/geospatial entries on mobile and both themes.
3k. **Industrial/semiconductor/energy/earth search and filters (P6):** search representative entries
   from all 13 P6 tags (for example SQL Server, Oracle Database, Ignition, OPC UA, Claroty, Cadence
   Virtuoso, KLayout, SKY130 PDK, MATPOWER, PyPSA, EnergyPlus, Leapfrog Geo, MODFLOW 6, RTKLIB,
   Cantera) and filter by each P6 tag; test combined filters/active-chip removal and long labels.
3l. **P6 relationships, licences and lifecycle:** verify cards for PostgreSQL↔PostGIS/backup/CDC tools,
   OpenPLC↔Ignition↔OPC UA/Modbus, OpenLane↔SKY130/open_pdks↔KLayout/Magic/Netgen, Simulink↔PLECS/
   PSIM/OpenModelica, QGIS↔MODFLOW/HEC-RAS/GemPy/RTKLIB, Trimble/Leica↔Civil 3D and HydroShare↔PANGAEA/
   EarthScope; check maintained/legacy `grassmarlin`, proprietary/free edition wording (SQL Server
   Express, Oracle XE, Db2 Community, Ignition trial, commercial EDA/SCADA/energy/geology suites),
   dual-licence SOEM/OpenEMS, PDK/data licences and component backlinks on new components; test long
   P6 entries on mobile and both themes.
3m. **AI search and filters (P7):** search representative entries from all 14 P7 canonical tags
   (for example Llama, Mistral AI Models, LangGraph, Google ADK, PEFT, Axolotl, Safetensors, GGUF,
   vLLM, FlashInfer, Docling, GraphRAG, FlashRank, OpenCV, Ultralytics, Diffusers, faster-whisper,
   Piper, Coqui TTS, AnimateDiff, ExecuTorch, LiteRT, CUDA, ROCm, WebGPU, NVIDIA JetPack, LM
   Evaluation Harness, Garak, PyRIT, NIST AI RMF, OWASP Top 10 for LLM Applications, LAION, LibriSpeech,
   ComfyUI, Gradio, Streamlit, FastMCP) plus the `ai` umbrella and each P3 AI tag; test combined
   search/filter states, active-chip removal, renamed entries (OGX, LiteRT Torch, NVIDIA Model
   Optimizer, NVIDIA NeMo) and long tag/label wrapping.
3n. **P7 relationships, licences and lifecycle:** verify relationship cards for Llama↔llama.cpp↔GGUF↔vLLM,
   Transformers↔PEFT↔TRL↔Unsloth, LangGraph↔OpenAI Agents SDK↔Google ADK↔MCP↔FastMCP, Qdrant↔LightRAG↔
   GraphRAG↔Ragas, Whisper↔faster-whisper↔whisper.cpp, CUDA↔ROCm↔Metal↔WebGPU↔WebNN,
   MLflow↔W&B↔Langfuse↔Opik↔AgentOps, Garak↔PyRIT↔Giskard↔Guardrails AI↔Presidio and NIST AI RMF↔
   ISO/IEC 42001↔MITRE ATLAS↔OWASP Top 10↔EU AI Act; check open-weight vs open-source/custom model
   licence wording (Llama/Gemma/Stable Diffusion/Mistral/Phi), proprietary/free hardware toolchains,
   dataset provenance/restriction notes (LAION, COCO, ImageNet, Common Voice, Dolma), discontinued
   `apache-mxnet`/`demucs`, archived `demucs` and component backlinks on new components.
3o. **P7 rendering and themes:** open long P7 entries and renamed/dataset/standards entries (for
   example `llama-stack`, `tensorrt-modelopt`, `ai-edge-torch`, `nemo`, `laion`, `eu-ai-act`,
   `openhands`, `vllm`) on desktop and 390 px mobile in both themes; verify sources,
   metadata, relationship cards, long prose/tables wrapping, keyboard focus and no console errors.

3p. **Life-science/healthcare search and filters (P8):** search representative entries from all 12 P8
   tags (for example Biopython, Galaxy, BWA, SAMtools, AlphaFold, NCBI, UniProt, RCSB PDB, openBIS,
   eLabFTW, Orthanc, DICOM, 3D Slicer, MONAI, HL7 FHIR, HAPI FHIR, SNOMED CT, OpenMRS, OpenEMR,
   EpiNow2, OpenSAFELY, DHIS2, MNE-Python, OpenSim, PubChem, ChEMBL, PhysioNet, ClinicalTrials.gov,
   Cochrane Library, PyLabRobot, Micro-Manager, OpenMS, FASTA, SAM/BAM/CRAM, mzML, NIfTI) plus the
   `life-science` and `healthcare` umbrella tags; test combined search/filter states and active-chip
   removal.
3q. **P8 relationships, licences and clinical distinctions:** verify cards for Biopython↔Pysam↔SAMtools↔
   SAM/BAM/CRAM, BWA↔minimap2↔samtools, AlphaFold↔OpenFold↔PDB/mmCIF, Galaxy↔Nextflow↔Snakemake↔
   nf-core↔CWL, DICOM↔Orthanc↔dcm4che↔OHIF Viewer↔3D Slicer↔MONAI, HL7 FHIR↔HAPI FHIR↔Medplum↔
   OpenMRS↔OpenEMR↔SNOMED CT/LOINC, OpenSAFELY↔DHIS2↔REDCap↔EpiNow2, OpenSim↔SimVascular↔SOFA↔FEBio↔VTK,
   PyLabRobot↔PyVISA↔QCoDeS↔Bluesky and ClinicalTrials.gov↔WHO ICTRP↔EU CTIS↔PROSPERO↔Cochrane Library;
   check open-source vs proprietary/commercial/licence notes, controlled-access dataset warnings
   (SRA/GTEx/HCA/gnomAD/PhysioNet), research-vs-clinical caveats, `biosppy` discontinued status and
   component backlinks on new P8 components.
3r. **P8 rendering and themes:** open long P8 entries and standards/dataset/consent-heavy entries (for
   example `dicom`, `hl7-fhir`, `snomed-ct`, `gtex`, `pubchem`, `drugbank`, `openmrs`,
   `openemr`, `mne-python`, `openms`, `clinicaltrials-gov`) on desktop and 390 px mobile in both themes;
   verify source links, metadata, long tables/prose wrapping, keyboard focus and no console errors.

4. **Library heading outline:** catalog rows are `h2` and the filter controls do not introduce a
   skipped heading.
5. **Tracks list:** exactly five public tracks appear; Digital Fundamentals shows six lessons,
   Programming Foundations shows twelve, Operating Systems & Linux shows twelve, Computer Networking
   shows twelve and Cloud & Infrastructure shows ten; the widget laboratory is absent.
6. **Lesson navigation:** opening all 52 public lessons, using Back/Forward, returning to the track,
   moving between lessons, and following previous/next pager links work; “Lesson X of Y” is correct
   (for example Programming lesson 12 of 12, Operating Systems & Linux lesson 12 of 12, Computer
   Networking lesson 12 of 12, Cloud & Infrastructure lesson 10 of 10 and Digital Fundamentals
   lesson 2 of 6).
7. **Exercise interaction:** every exercise type renders with its prompt, accepts input, reports
   correct and incorrect answers, shows hints and displays explanations on both outcomes; matching
   and ordering prompts are visible; ordering Up/Down buttons preserve keyboard focus after a move;
   feedback states are backed by text and remain distinguishable in both themes.
7a. **Lesson provenance:** on a lesson with sources (for example Programming Foundations lesson 1,
    Operating Systems & Linux lesson 1 or Computer Networking lesson 1), superscript source markers
    link to the Sources list without changing the hash route; long source titles wrap cleanly at
    desktop and mobile widths.
7b. **Operating Systems & Linux readability:** command blocks and tables in all 12 lessons wrap or
    scroll without horizontal page overflow at 390 px; read-only versus modifying-command warnings
    and the lesson 12 runbook rubric are clear; no example encourages unsafe execution.
7c. **Computer Networking readability:** packet-flow/subnet tables and command blocks in all 12
    lessons wrap or scroll without horizontal page overflow at 390 px; read-only versus
    configuration/lab labels, capture-authorization cautions and the lesson 12 design/troubleshooting
    rubric are clear; no example encourages unsafe scanning, capture or production changes.
7d. **Cloud & Infrastructure readability:** configuration tables, code examples, subnet/IAM/backup
    matrices and the capstone rubric in all 10 lessons wrap or scroll without horizontal page overflow
    at 390 px; read-only versus local-lab/conceptual warnings are clear; no example requires a paid
    cloud account or encourages unsafe provisioning; optional local-lab commands remain clearly
    bounded.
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
- Automated external citation link checking (P2 source URLs were checked ad hoc; no ongoing link checker).
- Full screen-reader certification.
- Performance measurement of the 2,744-document catalog fetch.
- Progress persistence or completion tracking.

### Library Expansion P9 validation (2026-12-18)

| Check | Result |
| --- | --- |
| Domain coverage | Pass — 113 new entries across 15 canonical security tags: foundations 18, network 13, application 16, offensive/research 10, cloud/container 13, IAM 11, cryptography/PKI 11, security operations 7, threat intelligence 9, vulnerability management 8, digital forensics 6, privacy 4, hardware 4, GRC 8, education 5 (multi-tag entries account for tag sum 148) |
| Schema and catalog integrity | Pass — 2,302 entries (1,914 resources, 225 components), 2,139 catalog IDs, 2,146 JSON files; 225 components across 113 component types; all 113 new entries have ≥2 official sources, licence and platform metadata |
| Taxonomy audit | Pass — no new categories, types, statuses or component types; 15 canonical tags + `cybersecurity` umbrella; reused Standard/application/website types; conventions documented |
| Enrichment/relationships | Pass — 55 anchors/deferred relationships enriched (71 related links to existing entries plus deferred forward links); P9 outgoing 424 relations; navigable 11,672→12,167 (+11 descriptive); reverse index 2,368 targets; zero new unresolved targets (404 pairs/386 IDs unchanged) |
| Sources and URLs | Pass — 273 new official sources (6,781 total); initial 271-URL sweep repaired 4 broken URLs; final sweep retains 9 bot-protected 403 official pages with no 404/connection errors; responsible-use/licence/standards distinctions documented |
| Library validation | Pass — `validate-library.py` exit 0: 2,302 entries, 225 components, 0 errors, 44 pre-existing warnings (32 legacy HTTP, 11 descriptive-only, 1 aggregate), 0 duplicate names, 404 unresolved pairs/386 IDs |
| Language guard | Pass — `check-language.js --titles` exit 0: `CONFORME`, 2,139/2,139 rendered, 0 detections, 40/40 labels |
| Tracks regression | Pass — `validate-tracks.py` 0 errors/0 warnings over 6 total/5 public tracks, 53/52 lessons |
| Syntax and generated shells | Pass — all JS syntax checks and `py_compile` pass; `build-pages.py` reproducible; `git diff --check` clean; counts updated to 2,139 |
| Manual/browser coverage | Not run for 2,302-row catalog/P9 entries; manual checks remain in §3 |

Manual checks still required: review P9 canonical tags/umbrellas and dual-use/authorized-use wording, standards/framework and licence notes, commercial/open-source distinctions, bot-protected 403 source links and long relationship cards on desktop/mobile/both themes.

### Library Expansion P10 validation (2026-12-18)

- Domain coverage: 84 new entries across 14 telecom/network tags; 79 resources, 5 components; all active.
- Schema/sources: 2,302 entries, 230 components, 2,230 JSON files; all 84 new entries have ≥2 official sources, licence and platform metadata; 200 new sources (6,981 total).
- Relationships: 22 existing anchors enriched; navigable relations 12,167→12,210 (+11 descriptive); reverse index 2,386 targets; unresolved legacy references 403 pairs/385 IDs (improved by 1; zero new unresolved P10 targets).
- Taxonomy: no new categories/types/statuses; 14 canonical tags + `telecommunications` umbrella; no validator/renderer/Tracks changes.
- URL caveat: P10 URL sweep found 404/connection/SSL issues; removed/replaced where alternate sources remained; several official project/wiki/standards URLs remain flagged for manual verification (e.g., ONOS, Nephio, OpenROADM, PTP/IEEE, LACNIC, LoRa Alliance, GNPy, gNMI).
- Validation: `validate-library.py` exit 0; 44 warnings unchanged; Tracks 0 errors/warnings; JS/Python syntax pass; language guard `CONFORME` 2,223/2,223; generated shells reproducible; manual browser checks remain §3.

### Library Expansion P11 validation & post-P11 audit (2026-12-18)

- Domain coverage: 79 new resources across 15 robotics tags; 0 new components; archived AirSim marked discontinued (overall discontinued 20); all other P11 entries active.
- Schema/sources: 2,302 entries, 230 components, 2,309 JSON files; 189 new official sources (7,170 total); all 79 entries have ≥2 sources, licence and platform metadata. URL sweep of 183 URLs: 153 2xx, 13 bot-protected 403, 8 connection errors, 22 4xx; broken/duplicate URLs removed/replaced where alternates remained; residual unreachable/403 official URLs flagged for manual verification.
- Relationships/taxonomy: 28 anchors enriched; navigable relations 12,210→12,511; reverse index 2,449 targets; unresolved legacy 403 pairs/385 IDs; zero new unresolved P11 targets; no new categories/types/statuses/component types.
- Validation: validate-library exit 0; 44 warnings (32 legacy HTTP, 11 descriptive-only, 1 aggregate); language guard `CONFORME` 2,302/2,302; generated shells refreshed; manual browser checks remain §3.
- Post-P11 global audit documented in PROJECT_STATUS/AUDIT/ROADMAP; prioritized expansions Sciences & Instrumentation, Mathematics & Scientific Computing, Research & Technical Documentation, Advanced Software/Infrastructure; technical refactor deferred/not started.


### Library Expansion P12 validation (2026-12-18)

**Automated checks executed (data + docs pass).** Manual browser checks remain NOT TESTED.

- Domain coverage: 104 new entries (78 resources, 26 components) across 11 canonical P12 tags under the `science` umbrella (physics 9, chemistry 10, materials 10, instruments 9, metrology 10, facilities 9, control 10, sensors 8, imaging 9, formats 9, environmental/geophysics 11); all P12 entries active; 26 components reuse existing component_type values (`scientific_library` 15, `instrument_control_library` 9, `scientific_data_format_library` 2), vocabulary unchanged at 117.
- Schema/sources: Library now 2,406 entries (2,150 resources, 256 components); catalog list/files 2,406; JSON files 2,413 (2,406 catalogued + 6 fixtures + `_relations.json`); P12 adds 255 official sources (7,414 total; 57 entries with 2 sources, 47 with 3); all 104 entries have ≥2 distinct official sources, licence and platform metadata; no single-source exceptions. Duplicate display names: 0.
- Source URL sweep: initial 262 URLs found 7 obsolete 404 documentation/repository URLs and 3 connection errors; 7 broken duplicates removed where two authoritative sources remained; final 255-URL sweep returned 246 HTTP 2xx, 7 bot-protected 403s (OpenHantek, ESRF ×2, Fermilab ×2, IUCr CIF ×2), 2 connection errors (ILAC publications page, openPMD site) and no 404s. Residual 403/connection-error official URLs flagged for manual verification; no auto-deletion of 403s. Licence/standards repairs documented (CS-Studio EPL-1.0, TomoPy UChicago Argonne, Lab Streaming Layer subprojects, wradlib mixed, openPMD CC BY 4.0, SDI-12/SCPI/LXI/SiLA/GUM).
- Relationships/taxonomy: 34 anchors enriched; P12 adds 386 outgoing relations on new entries plus 73 anchor relations; navigable relations 12,511→12,970 (plus 11 descriptive-only); reverse index 2,545 targets; unresolved legacy references 403 pairs/385 IDs unchanged with zero new P12 unresolved targets; no new categories/types/statuses/component_type values.
- Validation: `scripts/build-library-relations.py` regenerated reverse index; `scripts/validate-library.py` exit 0, 0 errors, 44 warnings unchanged (32 legacy HTTP, 11 descriptive-only, 1 aggregate), 403 unresolved pairs/385 IDs; `scripts/build-pages.py` reproducible (no unexpected shell diff); `git diff --check` clean; JS syntax (`node --check`) and `python3 -m py_compile scripts/*.py` pass; `scripts/validate-tracks.py` 0 errors/0 warnings, Tracks unchanged; language guard `node scripts/check-language.js --titles` `CONFORME` 2,406/2,406, 0 detections, 40/40 labels.
- Manual/browser coverage: **NOT TESTED** for P12. Manual scenarios still required: open `/library/` and filter by each P12 tag (`physics-experimental`, `chemistry-analytical`, `materials-characterization`, `scientific-instrumentation`, `metrology-calibration`, `research-facilities`, `instrumentation-software`, `scientific-sensors`, `scientific-imaging-spectroscopy`, `scientific-data-formats`, `environmental-geophysical-instrumentation`) and `science`; verify counts/search/sort/chips/empty-state; inspect several P12 resource pages (software, component, standard, facility, metrology institute) at desktop/mobile and light/dark themes; confirm source/relationship links render and external links open safely; review long relationship lists and source cards wrap without horizontal overflow; manually open residual 403/connection-error source URLs (OpenHantek, ESRF, Fermilab, IUCr CIF, ILAC, openPMD) from a normal browser/network and repair only if confirmed dead; verify Tracks pages/resources links unchanged and no runtime/network/control functionality was added.


### Historical strategic audit note (2026-12-18)

A documentation-only Nullsec alignment audit was previously completed and its backend-oriented
P13–P16 roadmap proposal was withdrawn/not approved. Its findings remain historical context in
`AUDIT.md` with a withdrawal notice; it is not part of current validation targets or roadmap.
VERN remains fully static and no backend/account/database resources were added.

### Library Expansion P13 validation (2026-12-18)

**Automated checks executed for P13; manual browser checks remain NOT TESTED.**

- Domain coverage: 75 new entries (68 resources, 7 components) across web standards/fundamentals
  (15), accessibility (8), static web security (17), automated QA/browser testing (12), static
  hosting/caching/workflows (8), performance/browser optimization (9) and JSON/content validation
  (6). All new entries active; 82 existing anchors enriched.
- Schema/sources: Library now 2,481 entries (2,218 resources, 263 components); catalog list/files
  2,481; JSON files 2,488 (2,481 catalogued + 6 fixtures + `_relations.json`); 2–3 distinct official
  sources per new entry (162 new source entries; total 7,576, 7,442 unique URLs); all new entries
  have licence/platform metadata; 0 duplicate display names; 0 new unresolved targets.
- Taxonomy: no new categories/types/statuses; reused existing canonical tags plus one umbrella tag
  `static-web-platform`; added 4 precise component types (`sanitization_library`,
  `web_performance_library`, `image_optimization_library`, `schema_validation_library`) for 7 new
  components, total component types 121; no validator/renderer/Tracks changes.
- Relationships: 82 anchors enriched; 473 new-entry outgoing relations +312 enrichment relations =
  +785 navigable relations (12,970→13,755), reverse index 2,545→2,624 targets; unresolved legacy
  403 pairs/385 IDs unchanged; isolated `mozilla-observatory`/`securityheaders` linked to security
  standards; HTML/CSS/JS, accessibility, testing, CI and hosting nodes connected; JSON Schema tools
  linked.
- Source URL sweep: 159 unique new URLs; final sweep **159/159 HTTP 200** (155 with a standard
  Firefox UA/Accept header; 4 W3C/Codeberg endpoints answered 403 to that UA and 200 with a curl UA,
  reflecting UA-based bot filtering); two docs links switched earlier to raw official docs verified
  200; no 404s or connection errors remained. Automated UA fallback is not manual browser
  verification; existing P11/P12 residual source caveats remain flagged.
- Validation: `python3 scripts/build-library-relations.py` wrote 2,624 targets; `python3
  scripts/validate-library.py` exit 0 (2,481 entries, 263 components, 0 errors, 44 warnings, 403
  unresolved pairs/385 IDs, 0 duplicate names); `python3 scripts/validate-tracks.py` exit 0
  (0 errors/warnings, Tracks unchanged); `python3 scripts/build-pages.py` exit 0 and regenerated six
  shells reproducibly with 2,481 count; `node scripts/check-language.js --titles` exit 0
  (`CONFORME`, 2,481/2,481, 0 detections, 40/40 labels); JS `node --check` and Python `py_compile`
  pass; `git diff --check` clean. No Library schema/validator/application architecture changes; no
  backend/Supabase/PostgREST/PostgreSQL/account/auth resources or runtime dependencies added.
- Manual/browser coverage: **NOT TESTED** for P13. Manual scenarios required: open `/library/` and
  filter/search by new P13 tags/entries (e.g., `static-web-platform`, `web-standards-reference`,
  `web-accessibility`, `web-security`, `web-testing-automation`, `web-hosting-deployment`,
  `web-performance-monitoring`, `schema-validation`); verify counts/cards/links/relationships at
  desktop/mobile and light/dark themes; inspect representative standards, accessibility, security,
  validator, hosting, performance, JSON Schema and component pages; verify source/relationship
  navigation, no horizontal overflow, no console errors, and generated shells update counts
  correctly; manually verify residual/transient external source URLs from a browser/network.
- Roadmap status at P13 completion: P13 complete; **P14 Research & Technical Documentation** and
  **P15 Advanced Software Development & Infrastructure** were recorded as the next proposed
  expansions. P14 has since been completed (see the P14 validation below) and P15 has since been
  completed (see the P15 validation at the end). Broad Mathematics & Scientific Computing is not
  reintroduced; technical refactor remains deferred/not started. Manual scenarios above remain
  NOT TESTED/not begun.


### Library Expansion P14 validation (2026-12-18)

**Automated checks executed for P14; manual browser checks remain NOT TESTED.**

- Domain coverage: 136 new durable resources (136 resources, 0 new components) across standards organizations and open-source foundations (26), official technical documentation ecosystems (25), research institutions and laboratories (15), research/scholarly knowledge infrastructures (18), documentation and knowledge-management tools (23), educational platforms (15) and technical editorial platforms (14). No individual articles, blog posts, papers, books, tutorials, videos or talks were added as standalone entries; all 136 entries remain active.
- Schema/sources: Library now 2,617 entries (2,354 resources, 263 components); catalog list/files 2,617; JSON files 2,624 (2,617 catalogued + 6 fixtures + `_relations.json`); 272 new source entries (2 distinct official HTTPS sources per entry; 271 unique URLs because one ACM URL is shared by two entries); all new entries have licence and platform metadata; 0 duplicate display names; 0 new unresolved targets.
- Taxonomy: no new categories, types, statuses or component types. P14 categories: Website 105, Application 19, Web Service 10, Standard 2; types: website 105, application 19, service 10, standard 1, framework 1. Added umbrella tag `research-documentation` plus nine reusable domain tags (`technical-blog`, `research-institution`, `open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`); other tags reuse existing vocabulary. Library totals: 3,239 unique tags (18,110 tag instances), 10 categories, 12 types, 121 component_type values.
- Relationships/enrichment: 157 existing anchors enriched (all gained `research-documentation`; 156 gained new forward links); new entries add 748 outgoing relations and enrichment adds 262, raising navigable relations 13,755→14,765 (+11 descriptive-only); reverse index 2,624→2,765 targets; unresolved legacy references remain 403 pairs/385 IDs unchanged with zero new P14 unresolved targets; no duplicate relationship target IDs within entries.
- Source URL sweep: 271 unique new source URLs; final sweep returned 253 HTTP 200, 3 HTTP 202 challenge responses (`iec.ch` ×2, `ieee.org`), 14 HTTP 403 bot-protected endpoints (ISO ×2, ANSI ×2, MITRE ×2, Alan Turing Institute ×2, OpenLearn ×2, Netflix Technology Blog, ACM Queue, CACM, `acm.org`), and 1 HTTP 429 rate-limited homepage (`ror.org`); some endpoints were reachable through a curl UA fallback, and ROR's alternate official documentation URLs verified 200. No 404 or connection errors were observed; HTTP status is not full content verification and UA fallback is not manual browser testing.
- Validation: `python3 scripts/build-library-relations.py` wrote 2,765 targets; `python3 scripts/validate-library.py` exit 0 (2,617 entries, 263 components, 0 errors, 44 pre-existing warnings, 403 unresolved pairs/385 IDs, 0 duplicate names); `python3 scripts/validate-tracks.py` exit 0 (0 errors/0 warnings, 6 tracks/5 public, 53/52 lessons, Tracks unchanged); `python3 scripts/build-pages.py` exit 0 and regenerated six shells reproducibly with count 2,617; `node scripts/check-language.js --titles` exit 0 (`CONFORME`, 2,617/2,617 rendered, 0 render errors, 0 detections, 40/40 labels); JS `node --check` and Python `py_compile` pass; `git diff --check` clean. No schema, validator, renderer, Tracks or application behavior changed.
- Manual/browser coverage: **NOT TESTED** for P14. Manual scenarios required: open `/library/` and filter/search by new P14 tags/entries (e.g., `research-documentation`, `technical-blog`, `research-institution`, `open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`); verify counts/cards/links/relationships at desktop/mobile and light/dark themes; inspect representative standards organizations, documentation portals, research labs, scholarly infrastructures, educational/editorial platforms and documentation tools; verify source/relationship navigation, no horizontal overflow, no console errors, and generated shells update counts correctly; manually verify bot-protected/rate-limited sources (ISO, ANSI, MITRE, Alan Turing Institute, OpenLearn, ACM pages, Netflix Technology Blog, ROR) from a normal browser/network and confirm access restrictions/paywalls.
- Roadmap status: P14 complete; **P15 — Advanced Software Development & Infrastructure** was the next proposed expansion at P14 completion and has since been completed (see the P15 validation below). Broad Mathematics & Scientific Computing remains withdrawn; technical refactor remains deferred/not started. Any final-audit or manual scenarios above remain NOT TESTED/not begun.


### Library Expansion P15 validation (2026-12-18)

**Automated checks executed for P15; manual browser checks remain NOT TESTED.**

- Domain coverage: 127 new durable resources (110 resources, 17 components) across compiler engineering/language toolchains (17), build systems and reproducible builds (13), distributed systems (18), storage and filesystem engineering (22), operating-system internals (13), formal methods and software verification (20) and advanced software engineering (24). All 127 entries are active and cover the nine requested P15 subject areas.
- Schema/sources: Library now 2,744 entries (2,464 resources, 280 components); catalog list/files 2,744; JSON files 2,751 (2,744 catalogued + 6 fixtures + `_relations.json`); 254 new source entries (254 unique URLs; every entry has exactly two distinct official HTTPS sources); all new entries have licence/platform metadata; 0 duplicate names; 0 new unresolved targets. 10 P15-relevant legacy entries received verified licence/platform metadata, reducing missing licence/platform counts to 61/77.
- Taxonomy: no new categories, types, statuses or component types. P15 categories: Application 77, Component 17, Standard 16 (14 standard + 2 framework), Website 16, Operating System 1; types: application 77, component 17, website 16, standard 14, framework 2, operating_system 1. Added only umbrella `software-infrastructure` and reusable `binary-format`; other new-entry tags normalized onto existing vocabulary. Library totals: 3,241 unique tags (19,132 tag instances), 10 categories, 12 types, 121 component_type values (17 new components reuse eight existing component types: filesystem 5, library 3, compiler_framework 2, hypervisor 2, container_engine 2, toolchain 1, kernel 1, testing_library 1).
- Relationships/enrichment: 121 existing anchors enriched (all gained `software-infrastructure`; 256 added relations); new entries add 676 outgoing relations and enrichment adds 256, raising navigable relations 14,765→15,697 (+11 descriptive-only); reverse index 2,765→2,897 targets; unresolved legacy references remain 403 pairs/385 IDs unchanged with zero new P15 unresolved targets; no duplicate relationship target IDs within entries.
- Source URL sweep: 254 unique new source URLs; final sweep 252 HTTP 200 (244 direct Firefox-UA + 8 curl-UA fallback), 2 HTTP 403 bot-protected OSDev Wiki URLs (`wiki.osdev.org/` and `/Getting_Started`), no 404/429/202/connection errors. `xfs.org` produced intermittent 000/301/200 results and was replaced with the stable official `git.kernel.org` XFS documentation repository; HTTP status/UA fallback are not full content verification.
- Validation: `python3 scripts/build-library-relations.py` wrote 2,897 targets; `python3 scripts/validate-library.py` exit 0 (2,744 entries, 280 components, 0 errors, 44 pre-existing warnings, 403 unresolved pairs/385 IDs, 0 duplicate names); `python3 scripts/validate-tracks.py` exit 0 (0 errors/0 warnings, 6 tracks/5 public, 53/52 lessons, Tracks unchanged); `python3 scripts/build-pages.py` exit 0 and regenerated six shells reproducibly with count 2,744; `node scripts/check-language.js --titles` exit 0 (`CONFORME`, 2,744/2,744 rendered, 0 render errors, 0 detections, 40/40 labels); JS `node --check` and Python `py_compile` pass; `git diff --check` clean. No schema, validator, renderer, Tracks or application behavior changed.
- Manual/browser coverage: **NOT TESTED** for P15. Manual scenarios required: open `/library/` and filter/search by new P15 tags/entries (e.g., `software-infrastructure`, `binary-format`, `compiler`, `toolchain`, `build-system`, `distributed-systems`, `storage`, `filesystem`, `kernel`, `formal-verification`, `architecture`, `supply-chain`); verify counts/cards/links/relationships at desktop/mobile and light/dark themes; inspect representative compiler/parser/linker, build/reproducibility, distributed-system, storage/filesystem, OS-internals, formal-method and advanced-engineering entries; verify source/relationship navigation, no horizontal overflow, no console errors, and generated shells update counts correctly; manually verify bot-protected OSDev Wiki and other access-restricted sources from a normal browser/network.
- Roadmap status: P15 complete as the last currently planned Library expansion; no P16 is planned or started. A separate final Library-wide audit is recommended next (not started): coverage gaps, duplicates, legacy unresolved refs, missing licence/platform metadata, legacy HTTP/inaccessible sources, taxonomy consistency, relationship graph integrity, catalog loading/performance and compact-index justification, documentation consistency and validation limitations. Broad Mathematics & Scientific Computing remains withdrawn; technical refactor remains deferred/not started. Any final-audit or manual work above remains NOT TESTED/not begun.
