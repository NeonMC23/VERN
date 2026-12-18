# VΞRN — Library Expansion P15 Audit (2026-12-18)

> **Mission outcome: COMPLETE WITH LIMITATIONS.** P15 — Advanced Software Development &
> Infrastructure added **127 durable resources** (110 resources and 17 components) and enriched
> **121 existing anchors** across compiler engineering/toolchains, build systems/reproducible
> builds, distributed systems, storage/filesystems, OS internals, formal methods/verification and
> advanced software engineering. VERN remains **fully static** (HTML/CSS/vanilla JS/JSON/static
> hosting/local scripts/Git); no backend, database, accounts/auth, remote API, tracking, storage or
> runtime dependency was added.
>
> **Final planned expansion:** P15 was the last currently planned Library expansion. No P16 is
> planned or started. A separate final Library-wide audit is recommended next (not started).
> Manual browser validation remains **NOT TESTED**.

## 1. Coverage audit and P15 delivery

The initial P15 baseline was recalculated from the repository at 2,617 entries (2,354 resources,
263 components), 2,624 JSON files, ~18.8 MB, 3,239 unique tags (18,110 instances), 7,848 source
entries (7,691 unique URLs), 14,765 navigable relations, 2,765 reverse-index targets, 403 unresolved
pairs/385 IDs, 44 warnings, 71 missing licences and 87 missing platforms. Existing coverage already
included GCC, Clang/LLVM, GDB, LLDB, Valgrind, perf, sanitizers, fuzzers, Bazel, Buck2, CMake,
Meson, Ninja, GNU Make/Autotools, Gradle, Maven, MSBuild, Cargo, Nix, Guix, Spack, Kafka, Pulsar,
RabbitMQ, NATS, ZeroMQ, Temporal, Ray, Erlang, Elixir, PostgreSQL/MySQL/SQLite/Redis, ZFS, Btrfs,
Linux kernel/OS distributions, KVM, QEMU, podman, eBPF tools and selected security/testing tools.
Major gaps remained in compiler infrastructure/parsers/linkers/binary/debug formats, reproducible-
build and supply-chain tooling, distributed coordination/consensus/mesh/testing, storage/filesystem
breadth, OS boot/hypervisor/container/tracing internals, formal methods/verification, and advanced
engineering guidance/architecture/testing/supply-chain practices.

| P15 group (requested areas) | Entries | Representative resources |
| --- | ---: | --- |
| Compiler engineering & language toolchains (A/B) | 17 | MLIR, Cranelift, ANTLR 4, Tree-sitter, GNU Flex/Bison/Binutils, Mold, Binaryen, wasm-tools, Capstone, libffi, wasm-bindgen, Itanium C++ ABI, ELF, DWARF, WASI |
| Build systems & reproducible builds (C) | 13 | SCons, Waf, just, sccache, ccache, BuildKit, Reproducible Builds, in-toto, diffoscope, BitBake, Buildroot, Dune, GN |
| Distributed systems (D) | 18 | Raft site, etcd, Apache ZooKeeper, HashiCorp Consul/Nomad, Dapr, Envoy, Istio, Linkerd, TiKV, OpenRaft, HashiCorp Raft, Jepsen, Microservices.io, CloudEvents, Apache BookKeeper, Akka, Orleans |
| Storage systems & filesystems (E/F) | 22 | Ceph, GlusterFS, Lustre, MinIO, SeaweedFS, Samba, NFSv4, NVM Express, nvme-cli, fio, smartmontools, mdadm, LVM2, FUSE, ext4, XFS, F2FS, NTFS3, APFS, exFAT, Restic, BorgBackup |
| Operating-system internals (G) | 13 | eBPF, BCC, OSDev Wiki, xv6, Xen, Firecracker, runc, containerd, Open Container Initiative, coreboot, U-Boot, drgn, SystemTap |
| Formal methods & verification (H) | 20 | TLA+, Alloy, Rocq Prover, Lean, Isabelle, Dafny, SPIN, CBMC, Frama-C, Z3, CVC5, Why3, Boogie, seL4, angr, KLEE, Apalache, F*, Verus, Kani |
| Advanced software engineering (I) | 24 | OpenAPI Specification, AsyncAPI, GraphQL, gRPC, Protocol Buffers, SemVer, Conventional Commits, Twelve-Factor App, C4 model, arc42, ADRs, Google Engineering Practices, Google SRE, Infer, Stryker, Chaos Mesh, Toxiproxy, Loom, herdtools7, OpenSSF Best Practices Badge, CycloneDX, REUSE, NIST SSDF, SEI CERT Coding Standards |

No articles, papers, books, posts or single release notes were added as standalone entries; entries
are standards, official docs/portals, tools, libraries, foundations/communities, educational
references and durable guidance.

## 2. Metrics, taxonomy, relationships and metadata

- Library: **2,617→2,744 entries** (+127; 2,464 resources, 280 components), 2,751 JSON files,
  ~19.6 MB, **3,241 unique tags** (19,132 tag instances), **8,102 source entries** (7,945 unique
  URLs), **15,697 navigable relations** (+11 descriptive-only) and **2,897 reverse-index targets**.
- P15 categories: Application (77), Component (17), Standard (16: 14 standard + 2 framework),
  Website (16), Operating System (1); types: application (77), component (17), website (16),
  standard (14), framework (2), operating_system (1). All 127 entries are active; each has exactly
  two distinct official HTTPS sources plus licence/platform metadata.
- **No new categories, types, statuses or component types.** Added only two reusable tags:
  umbrella `software-infrastructure` and `binary-format`; all other new descriptive tags were
  normalized onto the existing vocabulary. The 17 new components reuse existing `component_type`
  values: `filesystem` (5), `library` (3), `compiler_framework` (2), `hypervisor` (2),
  `container_engine` (2), `toolchain` (1), `kernel` (1) and `testing_library` (1); vocabulary
  remains 121 values. No schema, validator, renderer or Tracks changes were required.
- **Relationships:** 121 existing entries enriched with `software-infrastructure` and 256 added
  relations; new entries contribute 676 outgoing relations, taking navigable relations
  14,765→15,697 and reverse targets 2,765→2,897. Links connect compilers/toolchains to standards,
  formats and runtimes; builds to caches/reproducibility/CI; distributed systems to consensus,
  messaging/mesh and observability; storage/filesystems to kernel/backup/hardware anchors; OS tools
  to virtualization/containers/tracing; formal methods to specs/solvers and systems anchors; and
  advanced engineering resources to API/architecture/testing/supply-chain anchors. Zero new
  unresolved targets; 403 pairs/385 IDs legacy baseline unchanged.
- **Metadata closure:** verified licence/platform metadata filled on 10 P15-relevant existing
  entries (btrfs, busybox, gcc, glibc, grub, kvm, linux-kernel, podman, systemd-boot, zfs), reducing
  legacy missing licences 71→61 and missing platforms 87→77.

## 3. Source verification and quality findings

- 254 new source entries covering **254 unique HTTPS URLs** (exactly two distinct official sources
  per entry); no URL/display-name/schema validation errors.
- Final source sweep (Firefox UA with retry and curl-UA fallback): **252 HTTP 200** (244 direct
  Firefox + 8 requiring curl-UA fallback for sourceware.org/dwarfstd.org bot filtering) and
  **2 HTTP 403** bot-protected OSDev Wiki URLs (`wiki.osdev.org/` and `/Getting_Started`). No 404,
  429, 202 or connection errors.
- `xfs.org` gave intermittent HTTP 000/301/200 results and was replaced as a source with the stable
  official `git.kernel.org` XFS documentation repository. HTTP 200/status/UA fallback are **not**
  full content verification; bot-protected/access-restricted sources require manual browser
  verification. Access boundaries (BSL/source-available HashiCorp/Akka, commercial/enterprise tiers,
  membership/academic/paid resources, etc.) are documented per entry.
- Manual browser/assistive-technology validation remains **NOT TESTED**.

## 4. Validation executed

- `python3 scripts/build-library-relations.py` → wrote `_relations.json` with **2,897 targets**.
- `python3 scripts/validate-library.py` → exit 0: 2,744 entries, 280 components, **0 errors**,
  44 pre-existing warnings, 403 unresolved pairs/385 IDs, 0 duplicate names.
- `python3 scripts/validate-tracks.py` → exit 0: 6 total / 5 public tracks, 53/52 lessons,
  0 warnings, 0 errors; Tracks unchanged.
- `python3 scripts/build-pages.py` → six shells reproducibly regenerated with count 2,744; diff only
  count lines in `index.html`, `about/index.html`, `library/index.html`.
- `node scripts/check-language.js --titles` → exit 0: `CONFORME`, 2,744/2,744 rendered, 0 render
  errors/empty pages/detections/problems, 40/40 labels, read-only confirmed over 2,820 hashed files.
- `node --check` all JS and `python3 -m py_compile scripts/*.py` pass; `git diff --check` clean.
- Custom checks: all 127 new IDs unique/non-colliding; 0 duplicate names; required new fields
  present; 0 duplicate relation target IDs; catalog 2,744 IDs match files; no scripts/renderers/
  Tracks/schema/application behavior changes; no Nullsec modifications or runtime dependencies.

## 5. Remaining debt and recommended final Library-wide audit

Legacy debt remains open and is not hidden: 403 unresolved reference pairs/385 IDs; 61 missing
licences; 77 missing platforms; 37 legacy relation `type` keys; 11 descriptive-only relations;
32 legacy HTTP source URLs; 44 warnings; no compact catalog index (2,744 JSON fetches/~19.6 MB);
no committed browser test suite/CI; manual browser validation NOT TESTED.

**Recommended next step (separate mission, not started):** conduct a final Library-wide audit to
assess: (1) coverage and remaining meaningful gaps; (2) duplicate/near-duplicate resources;
(3) legacy unresolved relationship pairs; (4) missing licence/platform metadata; (5) legacy HTTP
and inaccessible sources; (6) taxonomy consistency; (7) relationship graph integrity; (8) catalog
loading/performance and whether a generated compact catalog/search index is justified; (9)
documentation consistency; (10) outstanding validation limitations. Do not start P16 or the
deferred technical refactor automatically; broad Mathematics & Scientific Computing remains
withdrawn; no backend/account architecture is part of the roadmap.

---

# VΞRN — Library Expansion P14 Audit (2026-12-18; historical record)

> **Historical expansion audit:** preserved below as the completed P14 record. P15 Advanced
> Software Development & Infrastructure has since been completed; see the P15 audit at the top of
> this file and `ROADMAP.md` §2.7.5. P15 was the final planned expansion; no P16 is planned and a
> separate final Library-wide audit is recommended next.


> **Mission outcome: COMPLETE WITH LIMITATIONS.** Library Expansion P14 — Research & Technical
> Documentation added **136 durable resources** (136 entries, 0 new components) across standards
> organizations and open-source foundations, official technical documentation ecosystems, research
> institutions and laboratories, research/scholarly knowledge infrastructures, educational
> platforms, technical editorial platforms and documentation/knowledge-management tools. It also
> enriched **157 existing anchors** with the `research-documentation` umbrella tag and meaningful
> relationships. VERN remains **fully static** (HTML/CSS/vanilla JS/JSON/static hosting/local
> scripts/Git); no backend, database, account/auth, remote API, analytics/tracking or runtime
> dependency was added.
>
> **Content rule verified:** every new entry is a durable organization, portal, institution,
> infrastructure, tool, platform or editorial publication treated as a whole—not an individual
> article, blog post, paper, book, tutorial, video or conference talk. No single publication is
> catalogued as a standalone entry.
>
> **Roadmap:** P1–P14 complete; **P15 — Advanced Software Development & Infrastructure** (compilers,
> toolchains, build systems, distributed systems, storage systems, filesystems, OS internals, formal
> methods and advanced software engineering) is the next proposed Library expansion, not started.
> Broad Mathematics & Scientific Computing remains withdrawn and is not reintroduced; technical
> refactor remains deferred/not started. Manual browser validation remains **NOT TESTED**.

## 1. Coverage audit and P14 delivery

Before authoring, the Library was recalculated at 2,481 entries (2,218 resources and 263
components) and searched for existing standards bodies, documentation portals, research
institutions/platforms, educational resources, editorial sites and documentation tools. Existing coverage already included W3C, WHATWG,
IETF, NIST, IEEE 802, ETSI, ITU, CERN, DESY, Fermilab, SLAC, NIST metrology bodies, MDN Web Docs,
Python/Rust/Go/Java documentation, DevDocs, Sphinx, MkDocs, Docusaurus, mdBook, Read the Docs,
GitBook, Doxygen, TypeDoc, Pandoc, Quarto, Mermaid-adjacent diagramming, arXiv, Semantic Scholar,
OpenReview, Zenodo, Figshare, OSF, Dataverse, Dryad, OpenML, PhysioNet, freeCodeCamp, Exercism and
PortSwigger Web Academy. The audit identified gaps in standards governance bodies, official
language/system documentation portals, public research laboratories, scholarly identifier/metadata
infrastructure, OER platforms, technical editorial ecosystems and documentation/KM tooling.

| P14 group | New entries | Representative resources |
| --- | ---: | --- |
| Standards organizations & open-source foundations | 26 | ISO, IEC, IEEE Standards Association, ANSI, Ecma International, OASIS Open, Unicode Consortium, Open Geospatial Consortium, Khronos Group, PCI-SIG, USB-IF, JEDEC, SAE International, FIDO Alliance, OpenID Foundation, Open Source Initiative, Linux Foundation, Apache Software Foundation, Eclipse Foundation, OpenJS Foundation, CNCF, Free Software Foundation, Python Software Foundation, Rust Foundation, CVE Program, SPDX |
| Official technical documentation ecosystems | 25 | TypeScript, Node.js, PHP Manual, Ruby, PostgreSQL, SQLite, Redis, nginx, Git, Linux Kernel, GNU Manuals, Debian, freedesktop.org, Swift, Kotlin, Julia, R, Docker, Kubernetes, GitHub, Firefox Source Docs, Chromium, Cloudflare, GitLab, Deno |
| Research institutions & laboratories | 15 | MIT CSAIL, Berkeley AI Research, Microsoft Research, Google Research, Google DeepMind, OpenAI Research, Allen Institute for AI, MITRE, CMU Software Engineering Institute, Inria, Max Planck Institute for Informatics, IBM Research, Nokia Bell Labs, Alan Turing Institute, Mila |
| Research & scholarly knowledge infrastructures | 18 | OpenAlex, Crossref, DataCite, ORCID, ROR, DOAJ, CORE, BASE, OpenAIRE, FAIRsharing, re3data, PubMed, bioRxiv, Software Heritage, Wikidata, NASA NTRS, OSTI, CORDIS |
| Documentation & knowledge-management tools | 23 | Mermaid, PlantUML, Graphviz, Vale, Antora, Asciidoctor, Docutils, MyST Markdown, JSDoc, Redoc, DITA-OT, Diátaxis, Write the Docs, The Good Docs Project, MediaWiki, BookStack, Wiki.js, Zotero, JabRef, Zettlr, Logseq, TiddlyWiki, Binder |
| Educational platforms | 15 | MIT OpenCourseWare, CS50, edX, Khan Academy, OpenLearn, OpenStax, LibreTexts, The Carpentries, Real Python, Cisco Networking Academy, TryHackMe, CyLab Security Academy, OverTheWire, Nand2Tetris, Open Source Society University |
| Technical editorial platforms | 14 | Cloudflare Blog, Netflix Technology Blog, Uber Engineering Blog, GitHub Engineering Blog, Stripe Engineering Blog, Meta Engineering Blog, Mozilla Hacks, WebKit Blog, Trail of Bits Blog, PortSwigger Research, LWN.net, ACM Queue, Communications of the ACM, IEEE Spectrum |

No individual chapters, lessons, papers, videos or articles were added as separate entries; for
example, multiple official docs or blog posts are represented by one portal/platform entry, and
CyLab Security Academy records the verified Carnegie Mellon CyLab successor status to picoCTF.

## 2. Metrics, taxonomy and relationships

- Library: **2,481→2,617 entries** (+136; 2,354 resources, 263 components), 2,624 JSON files,
  ~18.8 MB, **3,239 unique tags** (18,110 tag instances; +10 unique tags, +1,136 instances),
  **7,848 source entries** (7,691 unique URLs; +272 source entries, +249 net unique URLs),
  **14,765 navigable relations** (+11 descriptive-only) and **2,765 reverse-index targets**.
- P14 categories: Website (105), Application (19), Web Service (10), Standard (2); types: website
  (105), application (19), service (10), standard (1), framework (1). All 136 entries are active and
  each has exactly two distinct official HTTPS sources plus licence/platform metadata.
- **No new categories, types, statuses or component_type values.** Added one umbrella tag
  `research-documentation` and nine reusable domain tags (`technical-blog`, `research-institution`,
  `open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`,
  `knowledge-management`, `software-engineering`, `systems`); other tags were normalized onto the
  existing vocabulary. No schema, validator, renderer or Tracks changes were required.
- **Relationships:** 157 existing entries enriched (all gained `research-documentation`; 156 gained
  new forward relations); new entries contribute 748 outgoing relations and enrichment contributes
  262, taking navigable relations 13,755→14,765 and reverse targets 2,624→2,765. Links connect
  standards bodies to standards, documentation portals to technologies, research institutions to
  outputs, scholarly infrastructures to repositories/identifiers, educational platforms to
  subjects, editorial platforms to domains and documentation tools to formats/workflows. Zero new
  unresolved targets; legacy unresolved references remain 403 pairs/385 IDs.
- **Pre-existing Library debt unchanged:** 403 unresolved pairs/385 IDs; 44 validator warnings
  (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate); 71 missing licences;
  87 missing platforms; 37 legacy relation `type` keys; 11 descriptive-only relations; no compact
  catalog index (2,617 full JSON fetches/~18.8 MB); manual browser validation pending.

## 3. Source quality, access and verification findings

- 272 new source entries cover 271 unique URLs (two entries share `https://www.acm.org/`). Each
  new entry has two distinct official sources; no invented URLs, licences, capabilities or
  maintenance claims; 136 entries carry licence and platform metadata.
- Final new-source sweep (271 unique URLs, Firefox UA with curl UA fallback and retries):
  **253 HTTP 200**, **3 HTTP 202** challenge responses (`iec.ch` ×2 and `ieee.org`), **14 HTTP 403**
  bot-protected endpoints (ISO ×2, ANSI ×2, MITRE ×2, Alan Turing Institute ×2, OpenLearn ×2,
  Netflix Technology Blog, ACM Queue, CACM and shared `acm.org`), and **1 HTTP 429** rate-limited
  homepage (`ror.org`). Some blocked endpoints resolved through a curl UA fallback; alternate
  official ROR documentation URLs verified 200. **No 404 or connection errors** were observed.
- HTTP status and UA fallback are **not** full content verification. The bot-protected/rate-limited
  sources remain live official portals but require manual browser verification; paywall/membership/
  certificate boundaries were recorded honestly in each entry (for example standards bodies,
  MITRE, ACM publications, Real Python memberships, edX/Cisco/TryHackMe access tiers, LWN
  subscriber early access and IEEE Spectrum mixed access).
- Access/current facts checked during authoring: picoCTF.org announces its 2026 transition to
  CyLab Security Academy (catalogued as `cylab-security-academy` using `cylabacademy.org` and
  `cylab.cmu.edu`); PCI-SIG canonical URLs moved to `pcisig.com`; Firefox Source Docs resolves to
  `source.firefox.dev`; ROR/Fairsharing/re3data licensing and bioRxiv author licence options were
  checked; ROR's homepage was rate-limited while its official documentation remained accessible.
- Manual browser validation, assistive-technology checks and live external-link verification from
  a real browser session remain **NOT TESTED**. Source URL sweeps do not test site usability,
  accessibility, interactive exercises or account-gated content.

## 4. Validation executed

- `python3 scripts/build-library-relations.py` → wrote `_relations.json` with **2,765 targets**.
- `python3 scripts/validate-library.py` → exit 0: 2,617 entries, 263 components, **0 errors**,
  44 pre-existing warnings, 403 unresolved pairs/385 IDs unchanged, 0 duplicate names.
- `python3 scripts/validate-tracks.py` → exit 0: 6 total / 5 public tracks, 53/52 lessons,
  0 warnings, 0 errors; Tracks unchanged.
- `python3 scripts/build-pages.py` → regenerated six shells reproducibly with count 2,617; shell
  diff is limited to the count update in `index.html`, `about/index.html`, `library/index.html`.
- `node scripts/check-language.js --titles` → exit 0: `CONFORME`, 2,617/2,617 rendered, 0 render
  errors, 0 empty pages, 0 detections, 0 problems, 40/40 labels, read-only check confirmed.
- `node --check` across all JS and `python3 -m py_compile scripts/*.py` passed; `git diff --check`
  clean. No application scripts, validators, renderers, schemas, Tracks, dependencies or backend
  code changed. No Nullsec repository was modified.

## 5. Remaining gaps and next work

- **P14 coverage gaps:** the resource-not-publication boundary intentionally excludes individual
  articles/papers/posts; coverage of emerging technical blogs, local/national standards bodies and
  domain-specific OER platforms remains selective; bot-protected/paywalled sources require manual
  browser checks; several platforms offer commercial tiers that need ongoing access-cost review.
- **Library-wide legacy debt:** 403 unresolved reference pairs/385 IDs, 71 missing licences,
  87 missing platforms, 37 legacy relation `type` keys, 11 descriptive-only relations, 32 legacy
  HTTP source URLs, 44 warnings, no compact index, 2,617 full JSON fetches (~18.8 MB) and no
  committed browser test suite/CI.
- **Next proposed expansion:** **P15 — Advanced Software Development & Infrastructure** covering
  compilers, toolchains, build systems, distributed systems, storage systems, filesystems, OS
  internals, formal methods and advanced software engineering. Do not reintroduce broad
  Mathematics & Scientific Computing or backend/account architecture; do not begin P15 automatically.
  The transversal technical refactor remains deferred until after P15 and a later audit, with a
  bounded, separately approved scope.

---

# VΞRN — Library Expansion P13 Audit (2026-12-18; historical record)

> **Historical expansion audit:** preserved below as the completed P13 record. P14 Research &
> Technical Documentation has since been completed; see the P14 audit at the top of this file and
> `ROADMAP.md` §2.7.4. P15 remains the next proposed Library expansion.

> **Mission outcome: COMPLETE.** Library Expansion P13 — Static Web Platform Engineering &
> Quality added **75 entries** (68 resources, 7 components) and enriched **82 existing anchors**
> for static web standards, accessibility, security, automated QA, hosting/deployment,
> performance and JSON/content validation. VERN remains **fully static** (HTML/CSS/vanilla
> JS/JSON/static hosting/local scripts/Git); no backend, server-side database, account/auth,
> remote API, analytics/tracking or runtime dependency was added.
>
> **Previous proposal withdrawn:** the earlier 2026-12-18 Nullsec-oriented strategic proposal
> (including a backend/identity-oriented P13–P16 sequence) was **not approved and is withdrawn**;
> it is retained below only as historical context with a withdrawal notice. Roadmap at P13
> completion: P1–P13 complete; **P14 Research & Technical Documentation** and **P15 Advanced
> Software Development & Infrastructure** were recorded as the next proposed Library expansions;
> P14 has since been completed and P15 remains next; broad Mathematics & Scientific Computing is
> not reintroduced; technical refactor remains deferred/not started.

## 1. P13 scope audit and delivered coverage

Existing coverage was audited first. The Library already held P2 web tools/standards, browser
testing/accessibility/performance tools, P9 security guidance and P1 Git/CI/docs tooling, but
lacked current authoritative standards and practical validation resources in key static-web
gaps. P13 added only distinct, official-source-backed resources across the approved scope:

| Scope area | New entries | Delivered resources |
| --- | ---: | --- |
| Web platform standards & fundamentals | 15 | ECMAScript, DOM, Fetch, URL, MIME Sniffing, Encoding, CSS Grid, Flexbox, Container Queries/Containment, Cascade Layers, Custom Properties, Media Queries, Nesting, Baseline, Browserslist |
| Accessibility engineering | 8 | WCAG 2.2, WAI-ARIA 1.2, ARIA Authoring Practices, WCAG-EM, ARIA in HTML, W3C WAI, WebAIM, WebAIM Contrast Checker |
| Static web security | 17 | OWASP Cheat Sheet Series, CSP Level 3, CSP Evaluator, Subresource Integrity, Referrer Policy, Permissions Policy, HSTS, Same-Origin Policy, CORS, Cross-Origin Isolation (COOP/COEP/CORP), Trusted Types, DOMPurify, CSRF prevention, XSS prevention, Clickjacking protection, OpenSSF Scorecard, SLSA |
| Automated QA/browser testing/validation | 12 | html-validate, HTMLHint, W3C Markup Validator/Nu, W3C CSS Validator, Stylelint, markdownlint-cli2, lychee, Linkinator, Lighthouse CI, sitespeed.io, BackstopJS, @axe-core/playwright |
| Static hosting, caching & workflows | 8 | HTTP Caching (RFC 9111), HTTP Redirects (RFC 9110), Codeberg Pages, actionlint, zizmor, EditorConfig, commitlint, Lefthook |
| Performance & browser optimization | 9 | Core Web Vitals, web-vitals, Resource Hints, CSS Containment, native lazy loading, CSS Fonts/font-display, Fontsource, Sharp, webpack-bundle-analyzer |
| JSON, content integrity & validation | 6 | JSON (RFC 8259/ECMA-404), JSON Schema, Ajv, Zod, SchemaStore, check-jsonschema |

No generic frontend framework/CMS expansion, offensive-security expansion, cloud/backend
architecture, account/authentication or AI expansion was added; existing entries were enriched
rather than duplicated.

## 2. Metrics and taxonomy changes

- Library: **2,406→2,481 entries** (2,218 resources, 263 components), 2,488 JSON files, ~18.0 MB,
  3,229 unique tags (16,974 tag instances), 7,576 source entries (7,442 unique URLs),
  13,755 navigable relations (+11 descriptive-only), reverse index 2,624 targets.
- P13 categories: Application (17), Standard (31), Website (10), Component (7), Web Service (1),
  Web Tool (4), Web Technology (5); types: standard (31), application (20), website (10),
  component (7), service (2), technology (5). All 75 entries active, all with 2–3 distinct official
  sources, licence and platform metadata; 162 new source entries (no single-source exceptions).
- **Taxonomy changes documented:** no new categories, types or statuses. Reused existing canonical
  tags plus **one reusable umbrella tag** `static-web-platform`. Added **4 component_type values**
  for genuine JavaScript libraries: `sanitization_library` (DOMPurify),
  `web_performance_library` (web-vitals), `image_optimization_library` (Sharp) and
  `schema_validation_library` (Ajv, Zod); reused existing `testing_library` (@axe-core/playwright)
  and `font_library` (Fontsource). Component types rose 117→121; validator/renderer/Tracks needed
  no changes.
- **Enrichment/relationships:** 82 existing entries gained `static-web-platform` and meaningful
  links. P13 adds 473 new-entry outgoing relations + 312 enrichment relations = +785 navigable
  relations (12,970→13,755); reverse targets 2,545→2,624. Previously isolated
  `mozilla-observatory`/`securityheaders` now link to CSP/header/security standards; HTML/CSS/JS
  connect to relevant specs/accessibility/security/validation; Playwright/axe/Lighthouse connect to
  CI/hosting/audits; Playwright/axe integration and JSON Schema tooling are linked. No new
  unresolved references were introduced (legacy 403 pairs/385 IDs unchanged).

## 3. Issues resolved vs outstanding

**Resolved/improved in P13:** missing WCAG/ARIA specifications, JSON Schema/Ajv/Zod/SchemaStore/
check-jsonschema validation references, HTML/CSS/link/visual/performance validation tools,
CSP/SRI/referrer/permissions/HSTS/same-origin/CORS/Trusted Types/DOM security references, HTTP
caching/redirects, static-host/workflow references and browser-platform standards are now
documented and connected. Isolated security-header tools received meaningful relationships.
Taxonomy decisions are documented above. New entries all have ≥2 official sources and
licence/platform metadata.

**Outstanding/pre-existing debt (unchanged, not hidden):** 403 unresolved reference pairs/385
unique IDs; 71 entries missing licences; 87 missing platforms; 37 legacy relation `type` keys;
11 descriptive-only relations; 32 legacy HTTP source URLs; 44 validator warnings (32 legacy HTTP,
11 descriptive-only, 1 aggregate); no compact catalog index (2,481 full JSON fetches/~18.0 MB);
manual browser validation NOT TESTED. P13 source URL sweep of 159 unique URLs returned **159/159
HTTP 200** in the final sweep (155 with a standard Firefox UA/Accept header; 4 W3C/Codeberg
endpoints answered 403 to that UA and 200 with a curl UA, reflecting UA-based bot filtering); two
docs links were replaced earlier with raw official docs verified 200; no 404s or connection errors
remained. Existing P11/P12 residual 403/connection-error caveats remain documented. No backend/Supabase/PostgREST/
PostgreSQL/account/auth resources were added; framework/CMS expansion is intentionally excluded
by the static architecture.

**Validation executed:** `build-library-relations.py` (2,624 targets); `validate-library.py` exit
0 (2,481 entries, 263 components, 0 errors, 44 warnings, 403/385 unresolved, 0 duplicate names);
`validate-tracks.py` exit 0 (0 errors/warnings, Tracks unchanged); `build-pages.py` regenerated six
shells reproducibly with count 2,481; `node scripts/check-language.js --titles` exit 0 (`CONFORME`,
2,481/2,481, 0 detections, 40/40 labels); JS `node --check` and `python3 -m py_compile` pass;
`git diff --check` clean. Manual browser checks remain **NOT TESTED**; no browser automation was
claimed.

**Next proposed work at P13 completion (historical):** P14 Research & Technical Documentation and
P15 Advanced Software Development & Infrastructure were recorded as the next proposed expansions.
P14 has since been completed (see the P14 audit at the top of this file); P15 remains next proposed
and not started. Technical refactor remains deferred.

---

# VΞRN — Strategic Audit & Nullsec Alignment (2026-12-18)

> **Mission scope:** strategic audit and documentation realignment only. No Library entry,
> schema, script, renderer, Tracks curriculum, application code or generated shell was changed;
> no Nullsec repository was modified; no new expansion mission was started.
>
> **Audit status:** completed (historical). **Roadmap proposal:** withdrawn/not approved.
> **Superseding outcome:** this audit's backend-oriented P13–P16 sequence was not approved and is
> superseded by the completed P13 Static Web Platform Engineering & Quality expansion recorded
> above. This file is retained only as historical evidence; VERN remains fully static and no
> backend/account architecture is a VERN roadmap item.

> **Historical/withdrawn-proposal notice (2026-12-18):** The analysis below is retained as
> historical context only. Its backend/identity/resource proposal is not approved, is not VERN
> architecture and is not a roadmap item. VERN remains fully static. The approved P13 Static Web
> Platform Engineering & Quality completion and current next proposal are documented above.

## A. Executive verdict

The existing VΞRN Library is a broad, well-curated technology corpus, but it was not prioritised
for Nullsec's actual engineering requirements. Against Nullsec's real architecture (a static
vanilla HTML/CSS/JS learning platform backed by Supabase/PostgreSQL/PostgREST/RPC, RLS, custom
username/password + recovery-key accounts, aggregated community statistics and privacy-first
public content), the strategic classification is:

| Relevance class | Entries | Share | Meaning |
| --- | ---: | ---: | --- |
| **A — Directly relevant** | 15 | 0.6% | Direct platform/runtime/security requirements |
| **B — Enabling technology** | 355 | 14.8% | Development, testing, deployment, security and maintenance enablers |
| **C — Strategic / domain / future** | 354 | 14.7% | Nullsec's editorial/community topic domains and plausible future needs, not current core engineering |
| **D — General technical knowledge** | 812 | 33.7% | Useful general technical reference without a clear current or planned Nullsec engineering link |
| **E — Outside current scope** | 870 | 36.2% | No credible connection to Nullsec's purpose or foreseeable engineering needs |
| **Total** | **2,406** | **100%** | |

Only **370 entries (15.4%)** are A or B. **1,682 entries (69.9%)** are general knowledge or
outside scope. This is not a quality judgement: P4 creative media, P7 general AI/ML, P8 life
sciences, P11 robotics and P12 sciences/instrumentation remain valid educational content, but
they should not drive the next expansion cycle. The Library should retain them and stop
expanding them by default.

**Immediate strategic gap:** Nullsec's actual backend stack is almost absent from the Library's
direct coverage. The Library contains PostgreSQL, SQL, HTTP, TLS, OWASP standards and generic
security tools, but **no entries for Supabase, PostgREST, PostgreSQL Row-Level Security, pgcrypto/
bcrypt password hashing, JSON Schema/Ajv/Zod, or WCAG/HTML/link-validation standards**. It also
has missing relationship links between the relevant resources it already owns (for example,
`mozilla-observatory` and `securityheaders` have zero relations; `playwright` and `axe-core` are
not linked to `github-actions`; `postgresql` relations point heavily at health/geospatial/EHR
communities while Supabase/RLS/pgcrypto are absent).

**Historical recommendation status:** this proposed Nullsec-oriented backend/identity P13–P16
sequence was **not approved** and is **withdrawn**. It is superseded by the approved
**P13 — Static Web Platform Engineering & Quality** mission (completed; see audit above), with
**P14 Research & Technical Documentation** and **P15 Advanced Software Development & Infrastructure**
as the next proposed Library expansions. VERN remains fully static; no backend, database, account/
auth or remote API architecture or resource expansion is part of the current roadmap.

## B. Nullsec project understanding (evidence-based)

### B.1 Repository location and uncertainty

- **No local Nullsec repository was present** under the accessible workspace
  (`/home/neon/Documents/CODE LOCAL`), `/home/neon/Documents`, `/mnt/ssd-2tb`, `/mnt`, `/media`,
  `/opt` or `/srv`. A workspace-wide grep found no local Nullsec checkout; no local repository was
  modified.
- The canonical project was identified from the user's GitHub account metadata and live site:
  **`NeonMC23/NullSec-Website`** — “The official website for NullSec, a community focused on
  privacy, cybersecurity, digital rights, Linux, open source, artificial intelligence,
  self-hosting, and technology.”
  - Repository: `https://github.com/NeonMC23/NullSec-Website`
  - Default branch inspected: `main`, commit **`0c08fcedbb5abd2773662683f2c387721bed1d78`**
    (2026-08-21, “M61: account data and navigation consistency”); gh-pages branch exists.
  - Inspected via a temporary **read-only clone** at `/tmp/nullsec-audit` (never the original
    repository; neither the clone nor any Nullsec checkout was modified).
- Related repository **`NullSec-Community/NullSec-Tools`** (`6d44ab4`) is only a README listing
  links (to NullSec-Website and a community phone guide); it is not the platform architecture.
  **`W1CHMANOW/NullSec-Phone`** is a separate Xiaomi Redmi Note 5A (ugglite) privacy/custom-ROM
  guide, linked by NullSec-Tools; it is a community resource, not the NullSec platform repository.
- **Limitation:** the live Supabase project host `kjgzfxviopkpykkowdbj.supabase.co` could not be
  resolved from this audit environment (DNS lookup failed), so live backend behaviour was not
  independently re-tested. Backend deployment/verification evidence comes from the repository's
  M46 report and backend/deployment documents. The live GitHub Pages site returned HTTP 200 and
  served the same public bootstrap configuration present in the repository.
- **Documentation inconsistency found (Nullsec):** `README.md` still says the Supabase backend is
  prepared but not deployed, and several docs/reports label real deployment as BLOCKED; later
  reports/commits (M46–M47, `M46-PRODUCTION-DEPLOYMENT-REPORT.md`, `.github/workflows/
  supabase-deploy.yml`, `assets/js/__supabase_bootstrap.js` with `enabled: true`) document a
  deployed and verified backend with 19 migrations and 20 RPCs. The repository state is the
  authority: treat backend deployment as **implemented/verified per repository reports**, while
  documentation must be reconciled as Nullsec engineering debt.

### B.2 Purpose, users and current stage

- **Purpose:** NullSec is a privacy-first community learning platform: learn → act → return. It
  curates privacy/cybersecurity/digital-rights/Linux/open-source/AI/self-hosting tools, publishes
  long-form articles, offers a 30-mission learning journey organised into campaigns, and displays
  aggregated community activity without a social network.
- **Users:** privacy-conscious learners, cybersecurity enthusiasts, Linux/self-hosting users and
  the NullSec community. The product deliberately avoids email accounts, OAuth/social login,
  follows/followers/likes/DMs/feeds, individual analytics, IP/GPS tracking, and public account
  directories.
- **Stage:** live static frontend plus a server-backed Supabase account/progression/community
  backend. The repo has progressed through M61 with extensive local/static/mock tests and
  Chromium audits; M46 records a real Supabase deployment and real browser validation (guest
  31/31; E2E account flow 12/13 with a benign `no_country` expectation). Remaining work is
  operational hardening, documentation reconciliation, CI/browser validation coverage and
  targeted product polish rather than architectural expansion.

### B.3 Actual architecture and technology stack

| Layer | Implemented evidence |
| --- | --- |
| Frontend | Semantic HTML5 pages (9 root pages + 15 article pages), CSS3 token/component design system (`assets/css/`), vanilla ES6 IIFE JavaScript (no framework, no build step), local Fuse.js search, no runtime CDN; zero external fonts after M53. |
| Static hosting | GitHub Pages (live at `https://neonmc23.github.io/NullSec-Website/`), Cloudflare Pages-compatible `_redirects`; relative paths; `.nojekyll`. |
| Backend | Supabase (PostgreSQL + PostgREST + SQL RPC functions) is the production backend; backend/legacy-express is archived reference; `backend/supabase/legacy-ts` is archived reference. |
| API / data flow | Frontend `ApiClient` is the single fetch layer; public reads via PostgREST on explicitly public aggregate tables; sensitive writes/auth via `SECURITY DEFINER` SQL RPCs (`ns_register`, `ns_login`, `ns_recover`, `ns_logout`, `ns_validate_session`, `ns_change_password`, `ns_reset_progress`, `ns_sync_pull`, `ns_sync_push`, `ns_country_metrics`, `ns_metrics`, `ns_record_activity`, `ns_update_profile`, `ns_update_public_profile`, etc.). |
| Database | Supabase PostgreSQL 17.6 per M46 report; 19 migrations (`0001`–`0019`) including schema, RLS, privilege revokes/grants, views, activity-event pipeline, username/password auth, public-profile fields and nullable legacy `identity_id`; 17 tables with RLS per M46/deployment docs. |
| Storage | Account data (identity/profile/settings/progress) is authoritative in Supabase. Browser `localStorage` is restricted to `ns:theme` + migration marker (and legacy purge); `sessionStorage` holds short-lived auth session token and recovery key; no account data in localStorage; no IndexedDB. |
| Authentication | Custom username + password (no email); password sent as SHA-256 transport hash and stored as bcrypt `crypt(gen_salt('bf',10))` in Supabase; recovery key (NSK1) used only for recovery (`ns_recover`), stored as bcrypt hash server-side; opaque session tokens stored as SHA-256 hash, 7-day expiry, revocation on logout/password change; generic credential errors avoid user enumeration. |
| Authorization/privacy | RLS on all tables; private tables deny anon/authenticated direct access; aggregate tables are SELECT-only for anon; `SECURITY DEFINER` RPCs with pinned `search_path` (`public` or `public, extensions`); internal helpers revoked from PUBLIC/anon/authenticated; no service-role key in frontend. Country is an explicit user choice, never inferred from IP/GPS/locale; `community_activity_events` private, only aggregates exposed. |
| Community metrics | Aggregated participants, mission/tool/community activity, propagation, Europe country metrics, rankings, challenges, inline SVG Europe map; no social graph or individual leaderboard. |
| Deployment / tooling | `backend/supabase/scripts/deploy.sh` + `apply-sql.sh` use the Supabase Management API; GitHub Actions workflow `.github/workflows/supabase-deploy.yml` runs on pushes touching `backend/supabase/**`; public Supabase URL + anon key injected through committed `assets/js/__supabase_bootstrap.js` with `enabled: true`; no build step for frontend; Python `http.server` for local development. |
| Testing | `tests/run-all.sh` runs JS syntax, SQL static security audit, M14–M61 static/mock suites (51 stages), production preflight; Playwright/Chromium browser harnesses (`tests/browser-validation.cjs`, `tests/browser-e2e.cjs`) and reports document real Chromium audits; no committed all-in-one CI test workflow was found (the visible GitHub workflow deploys backend only). |
| Dependencies | Frontend runtime code has no external framework/CDN; Fuse.js vendored locally; development/verification uses Node.js, Python 3 (static server), and Playwright/Chromium when available; backend dependencies are managed through Supabase/Postgres SQL rather than a local Node server. |
| Observability / operations | No analytics/tracking by design. Error/loading states and network efficiency were audited (M53–M57); Supabase/database operations and deployment verification are scripted. No application-level rate limiter/WAF is implemented (documented as future recommendation); no documented uptime/error-monitoring pipeline or backup/restore runbook was found; M46 reports no automatic rollback. |

### B.4 Capability status: implemented, partial, planned, unconfirmed

**Implemented and evidenced:**

- Static multi-page learning/community site with 30 missions across 4 campaigns + weekly mission,
  50 curated tools, 15 articles (5 published, 10 in-progress at audit time), global Fuse search,
  theme toggle, modals, reading progress, TL;DR, responsive/accessibility improvements.
- Server-backed accounts with username/password, recovery key, session lifecycle, password change,
  progress reset, cross-device progression, opt-in public learning profiles with bio/interests/
  achievements and privacy-preserving aggregated community dashboard/Europe map.
- Supabase PostgreSQL/SQL RPC/RLS/privilege architecture, Management API deployment script,
  GitHub Actions backend deploy workflow, static/mock test suite, frontend/accessibility/performance
  hardening commits M50–M61, and M46 real-deployment/browser validation reports.

**Partially implemented / operational caveats:**

- M46 reports frontend hosting as BLOCKED, yet the repository contains an active committed
  bootstrap (`enabled: true`) and live GitHub Pages serves it; documentation is stale/inconsistent.
- Mobile/app-level rate limiting/abuse protection is explicitly not implemented; deployment docs
  recommend an API gateway/WAF or future RPC counter (not in place).
- Browser E2E/Chromium harnesses exist but no committed CI workflow was found running tests or
  browser validation; the only visible workflow deploys Supabase backend changes.
- Legacy `backend/legacy-express/` and `backend/supabase/legacy-ts/` remain archived; some docs
  still describe the legacy Express API or earlier, undeployed states.
- The M46 report itself records one benign E2E deviation: `ns_record_activity` returns
  `400 no_country` when a user has not opted into a country; documented as expected privacy
  behaviour.

**Planned / documented future work:**

- Rate-limiting/recommended API gateway/WAF hardening (documented recommendation, not implemented).
- Legacy cleanup: remove or finish cleanup of archived Express/Supabase TS scaffolds, unused
  MissionDiscovery/legacy UI observations and other M31/M43/M45 notes (documented future cleanup).
- Real-browser validation workflow when infrastructure is available; current docs retain a
  manual validation protocol.
- No accepted roadmap or product requirement was found for social features, analytics/tracking,
  email/OAuth identity providers, PWA/service worker, AI product features, compilers, OS internals,
  scientific computing, or a framework/CMS rewrite. These are **not** confirmed requirements;
  several are explicitly excluded by existing product constraints.

**Long-term engineering ambition (evidence-supported):** privacy-first, dependency-light,
static-hosted learning/community platform with reliable server-backed private accounts, strong
RLS/privacy guarantees, aggregated community metrics, accessible/responsive UI, low runtime cost,
and maintainable Supabase/SQL operations. The privacy/anti-tracking/no-social-network
boundaries are core invariants, not temporary gaps.

## C. VΞRN Library coverage audit (actual current state)

Recalculated from `data/library/*.json` and generated `_relations.json` (no data modified):

- **2,406 entries**: 2,150 resources + 256 technical components; 2,413 JSON files including
  6 test fixtures and generated `_relations.json`.
- **10 categories**, **11 technical types**, **5 allowed statuses** (currently active 2,370,
  discontinued 20, experimental 5, maintained 11), **117 component_type values**, **157 Standard
  entries**.
- **3,165 unique tags / 16,392 tag instances**.
- **7,414 source entries** (7,286 unique URLs); ~17.4 MB catalogued JSON.
- **12,970 navigable relations** + **11 descriptive-only relations**; reverse index
  **2,545 targets**; validator reports **403 unresolved pairs / 385 IDs** and 44 warnings
  (32 legacy HTTP source URLs, 11 descriptive-only, 1 aggregate) — unchanged by this audit.
- **71 entries missing licence metadata**; **87 missing platform metadata**; **37 legacy relation
  `type` keys**; **32 legacy HTTP URLs** — legacy debt, unchanged.
- P12 remains the latest completed expansion: **104 entries** (78 resources, 26 components)
  across 11 sciences/instrumentation tags; it is complete and documented historically.

### C.1 Relevance classification method

Every one of the 2,406 entries was classified with a deterministic, reviewable heuristic using
entry ID, tags, category/type and primary purpose, then spot-checked against representative
entries. Borderline entries may serve more than one role; the counts below use a **primary**
strategic classification and are not a quality ranking.

- **A — Directly relevant:** required by Nullsec's actual runtime/product or security/privacy
  requirements. A = 15: `cloudflare-pages`, `css`, `dns`, `github-pages`, `html`, `http`,
  `javascript`, `nist-privacy-framework`, `owasp-api-top-10`, `owasp-asvs`, `owasp-top-10`,
  `postgresql`, `sql`, `tls`, `typescript`. This is deliberately conservative: testing, CI and
  security tooling is classified B (enabling), not A.
- **B — Enabling technology:** supports development, testing, deployment, security, operation or
  maintenance without being the product itself: version control/Code hosting, test and browser
  automation, accessibility/performance auditing, CI/CD, API/database clients, migration/backup
  tooling, static analysis/security testing, secrets/crypto tooling, documentation references and
  general dev utilities. Examples: `git`, `github-actions`, `playwright`, `axe-core`, `lighthouse`,
  `webpagetest`, `sentry`, `glitchtip`, `opentelemetry`, `prometheus`, `grafana`, `semgrep`,
  `trivy`, `renovate`, `dependabot`, `sops`, `pgadmin`, `pgbouncer`, `pgbackrest`, `patroni`,
  `jwt`/token tooling where present, `mdn-web-docs`, `w3c`, `whatwg`, `web-platform-tests`.
- **C — Strategic / domain / future:** Nullsec's editorial/community domain (privacy/cybersecurity
  education, digital rights/governance, Linux/self-hosting, privacy tools, local AI/AI governance)
  and plausible future capabilities not currently part of the product. Includes most P9 security
  content/research/governance entries, Linux distributions, privacy browsers/extensions/search/
  mail/DNS tools, AI governance/local AI, and documented future hardening topics. It does not
  mean Nullsec needs to implement these tools.
- **D — General technical knowledge:** general web frameworks/CMS/design tools (deliberately not
  used by Nullsec), general programming languages/toolchains, data engineering/BI/notebooks,
  non-PostgreSQL database engines/ORMs, general AI/ML platforms/frameworks/model hubs, generic OS
  internals/desktop tools, networking outside the platform's requirements, mathematical/scientific
  computing and formats.
- **E — Outside current scope:** creative/media production, CAD/engineering/electronics/EDA/GIS,
  industrial/semiconductor/energy/earth sciences, life sciences/healthcare, robotics and most
  experimental/scientific instrumentation, physics/chemistry/materials/metrology/facilities/imaging.
  These remain catalogued and must not be bulk-deleted or hidden.

### C.2 Coverage profile by Library family (tag-based, overlapping)

| Family / tag basis | Entries (overlap possible) | A | B | C | D | E | Strategic read |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| P1 development (`development`) | 928 | 8 | 295 | 50 | 556 | 19 | Broad dev corpus; much is general languages/frameworks, not Nullsec stack |
| P2 web canonical/legacy web | 270 | 2 | 85 | 49 | 134 | 0 | Strong testing/a11y/perf/web ecosystem; many frameworks/CMS are not used |
| P3 data/database/AI anchors | 305 | 1 | 27 | 0 | 266 | 11 | Postgres present; data/AI breadth mostly general, not Nullsec-specific |
| P4 creative | 177 | 0 | 0 | 0 | 0 | 177 | Outside current scope; retain educational content |
| P6 industrial/semiconductor/energy/earth | 182 | 1 | 4 | 11 | 28 | 138 | Mostly outside scope; few cyber/database overlaps |
| P7 AI (`ai`) | 326 | 1 | 2 | 28 | 281 | 14 | Content/community topic; not a product subsystem |
| P8 life sciences/healthcare | 196 | 1 | 1 | 0 | 0 | 194 | Outside current scope |
| P9 cybersecurity (`cybersecurity`) | 142 | 5 | 43 | 89 | 5 | 0 | Strongest relevant coverage; shift from generic cyber content to app/backend/privacy operations |
| P10 telecommunications | 105 | 2 | 16 | 34 | 53 | 0 | HTTP/DNS/TLS core present; most telecom/satellite/optical is not relevant |
| P11 robotics | 96 | 0 | 0 | 0 | 0 | 96 | Outside current scope; retain |
| P12 science (`science`) | 143 | 0 | 0 | 0 | 12 | 131 | Mostly outside current scope; formats/numerical are general knowledge |
| Operating System category | 114 | 0 | 1 | 100 | 9 | 4 | Linux/privacy-OS content domain, not platform engineering |

The family figures include cross-tagged anchors and are deliberately shown as an overlapping
coverage profile rather than a partition; the A–E table in §A is the authoritative partition.

### C.3 Strong, weak, missing and overrepresented areas

**Strong / adequate existing coverage (use first; enrich rather than duplicate):**

- Web platform fundamentals and docs: `html`, `css`, `javascript`, `typescript`, `http`, `tls`,
  `dns`, `mdn-web-docs`, `w3c`, `whatwg`, `web-platform-tests`.
- Web quality/testing/accessibility/performance: Playwright, Cypress, Selenium, Puppeteer,
  WebdriverIO, TestCafe, Jest/Vitest/Mocha, axe-core/axe-devtools, Pa11y, WAVE, Lighthouse,
  WebPageTest, Webhint, accessibility-insights, browser devtools.
- Deployment/hosting/CI: GitHub Pages, Cloudflare Pages, GitHub Actions, GitLab CI, Jenkins,
  Buildkite/CircleCI and many alternatives; Git/GitHub and version-control corpus.
- Security/application security: OWASP Top 10/ASVS/API Top 10, NIST Privacy Framework, GDPR,
  TLS/crypto/secrets tools, Semgrep/Trivy/CodeQL/ZAP/Renovate/Dependabot, GitHub Actions supply
  chain options; strong generic P9 breadth.
- Privacy/community editorial domains: privacy browsers/extensions/DNS/email/search tools,
  Linux/privacy OS content, local AI/AI governance references; useful for Nullsec's content
  domain but not a substitute for platform engineering resources.
- Observability/database operations: Sentry/GlitchTip/OpenTelemetry/Prometheus/Grafana and
  PostgreSQL admin/backup/pooling tools are present as enabling options, with privacy caveats.

**Weak / missing for Nullsec's actual platform:**

- **Absent or effectively absent specific resources:** Supabase (platform, JS/API usage,
  Management API, auth/RPC/storage model), PostgREST, PostgreSQL Row-Level Security/policy design,
  `pgcrypto`/bcrypt/Argon2 password-hashing implementation guidance, JSON Schema/Ajv/Zod/data
  validation, explicit accessibility standard/ARIA authoring practices (WCAG entry), HTML
  validation/link-checking tools, API-gateway/WAF/rate-limiting/abuse controls (only documented
  future need), Supabase backup/PITR/restore operations guidance, privacy-preserving error/
  uptime observability patterns.
- **Missing relationships / integration:** `mozilla-observatory` and `securityheaders` have zero
  relations (isolated relevant tools); `playwright` and `axe-core` are not connected to
  `github-actions`; `github-actions` is connected to CI alternatives/GitHub but not to browser
  tests, accessibility/performance audits or security scanners; `html`/`css` relations foreground
  React/Vue/Angular/Tailwind/Bootstrap frameworks rather than Nullsec's vanilla/WCAG/testing/CI
  stack; `postgresql` has 37 relations but they skew toward alternative engines, healthcare/EHR
  and geospatial integrations rather than Supabase/PostgREST/RLS/pgcrypto; observability tools
  connect to session-replay/analytics-adjacent products (`posthog`, `highlight-io`) that conflict
  with Nullsec's privacy model and lack privacy-context links.
- **Content/domain resources hidden under generic categories/tags:** useful resources such as
  `nist-privacy-framework`, `owasp-top-10/asvs`, `securityheaders`, `web-platform-tests`, and
  `github-pages` are spread across generic Application/Web Tool/Standard categories and tags;
  relevant security-header/perf tools are not discoverable from core deployment/security entries.
- **No direct evidence that Nullsec needs** compilers, OS kernel internals, distributed systems
  internals, formal methods, robotics, CAD/EDA, life sciences, experimental science or generic
  AI/ML model infrastructure. Those Library domains are overrepresented relative to Nullsec.

**Overrepresented relative to current Nullsec engineering:**

- Creative/media production (177 entries, all E), robotics (95–96 E), life/health (~194 E), broad
  engineering/industrial/semiconductor/energy/earth domains (mostly E), and the just-completed P12
  sciences/instrumentation set (mostly E/D).
- Generic web frameworks/CMS/design tools and general programming languages/ecosystems (D): useful
  knowledge, but Nullsec explicitly uses vanilla HTML/CSS/JS and no build step/CMS.
- General AI/ML/model-serving/agent frameworks (D) and generic security research/tooling beyond
  the platform's needs (C/D): Nullsec's AI/security interest is editorial/community content plus
  a narrow application-security need, not an AI runtime or SOC product.

### C.4 Relationship graph findings (actual edges inspected)

- 0 relation/components missing for A entries; A entries average 9.9 outgoing edges; B entries
  average 5.1, C 3.4, D 6.1, E 5.6. 14 B entries and 56 C entries have no outgoing
  relation/components; relevant B isolates include `mozilla-observatory`, `securityheaders`,
  `ssl-labs-server-test`, `librenms`, `zabbix`, `ripe-atlas`, `smokeping`, `containerlab`, `onap`,
  `nephio`, `netbox`, `nornir`, `batfish`, `napalm`.
- `html` → `{angular,astro,css,htmx,javascript,react,svelte,vue,webassembly}`; `css` →
  `{bootstrap,bulma,daisyui,html,javascript,less,lightningcss,postcss,sass,stylus,tailwindcss}`.
  The core web entries foreground frameworks/design alternatives (not Nullsec's stack) and do not
  relate directly to WCAG/accessibility tests, HTTP/TLS security headers, or CI.
- `postgresql` → 37 relations dominated by alternative DBs and health/EHR/geospatial anchors;
  `sql` → languages/engines/ORMs; no Supabase/PostgREST/RLS/pgcrypto nodes exist to link.
- `github-actions` → `{act,buildkite,circleci,github,gitlab-ci-cd,jenkins}`; missing links to
  `playwright`, `axe-core`, `lighthouse`, `semgrep`/`trivy`, `github-pages`, and `supabase`
  (absent).
- `playwright` → browser/test alternatives and JS/TS; missing direct `github-actions`/`axe-core`
  links. `axe-core`/`lighthouse` → audit/performance alternatives; not linked to CI/deployment.
- `nist-privacy-framework` → `{gdpr,opendp,opacus}` conceptual privacy links; no data-layer,
  aggregation/RLS or Supabase implementation links.
- `sentry`/`opentelemetry` → observability tools plus session-replay/analytics/AI-observability
  products (`posthog`, `highlight-io`, `langfuse`, etc.); privacy constraints and Nullsec's
  no-tracking model are not captured in relationships.
- Existing unresolved relation IDs are 13 distinct legacy targets (mostly OS distro aliases such
  as `garuda-linux`, `mepis`, `arch-linux-arm`, `lxd`, `multipass`) — not Nullsec core gaps; keep
  the existing legacy-debt policy.

## D. Nullsec ↔ VΞRN capability matrix

| Nullsec capability | Current state | Required knowledge | Existing Library coverage | Coverage quality | Missing resources / integration | Priority | Recommended action | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Static vanilla frontend delivery (HTML/CSS/JS, no build) | **Implemented** (24 HTML pages; no framework; GitHub Pages live) | HTML/CSS/JS/TS, DOM safety, browser compatibility, HTTP/static hosting | `html`, `css`, `javascript`, `typescript`, `http`, `github-pages`, `cloudflare-pages`, `mdn-web-docs`, `w3c`, `whatwg`, browsers | Strong core; noisy generic framework/GUI edges | Missing direct links among core web ↔ accessibility/security/test/CI; WCAG/HTML validation standard absent | P1 | Enrich core relationships; add only missing standards/validators within P14 | `README.md`, M48–M61 commits; VERN A/B coverage |
| Accessibility, responsive UX, performance | **Implemented/active** (M53–M59 audits; 320–1440 Chromium checks; no external fonts) | WCAG/ARIA, a11y/perf testing, responsive CSS, Lighthouse/WebPageTest/axe | `axe-core`, `axe-devtools`, `pa11y`, `wave`, `lighthouse`, `webpagetest`, `webhint`, `accessibility-insights`, `playwright`, `cypress` | Strong tool breadth; weak integration/standard reference | No explicit WCAG/ARIA standard entry; audit tools not linked to CI/Playwright; isolated `securityheaders`/`mozilla-observatory` | P1 | Enrich links; add WCAG/a11y standards and CI/validation guidance in P14 | commits M52–M59; `docs/browser-validation.md`; `docs/production-validation.md` |
| Supabase / PostgREST API & RPC layer | **Implemented/deployed per M46**; bootstrap enabled; live host not reachable here | Supabase architecture, Management API, PostgREST, RPC API design, client calls | Generic HTTP/API/Postgres/security; **no Supabase/PostgREST entry** | **Absent/weak for actual provider** | Add Supabase, PostgREST, Management API/RPC patterns, anon/service-role boundary, client usage; link to PostgreSQL/HTTP/GitHub Actions | **P0** | Make proposed **P13** first mission; add focused official resources | `backend/README.md`, `docs/supabase-architecture.md`, `backend/supabase/*`, M46 report |
| PostgreSQL schema, migrations, data integrity | **Implemented** (19 idempotent migrations; views/triggers/privileges) | PostgreSQL, SQL, migrations, roles/grants, RLS, pgcrypto, backup | `postgresql`, `sql`, `pgadmin`, `pgcli`, `dbeaver`, `pgbackrest`, `pgbouncer`, `patroni`, `libpq`, migration tools | Adequate generic; weak Nullsec-specific | Missing RLS/pgcrypto/bcrypt/JSON Schema; Postgres relations polluted by unrelated domains; no Supabase migration path | **P0** | Enrich PostgreSQL/SQL; add RLS/pgcrypto/SQL-hardening and migration/validation resources in P13 | migrations `0001`–`0019`, `rpc_privileges.sql`, `docs/database-schema.md` |
| Username/password + recovery-key account lifecycle | **Implemented/verified** (no email/OAuth; generic errors; cross-device; sessionStorage only) | Secure password/recovery hashing, session tokens/expiry/revocation, account recovery, enumeration protection, secure RPCs | `owasp-top-10`, `owasp-asvs`, `tls`, crypto/secrets tools, `openid-connect`/`webauthn`/OAuth tools (not used) | Partial: crypto/security concepts present; Nullsec's exact password/recovery/RPC model absent | Add bcrypt/pgcrypto/Postgres RPC security resources; link OWASP/TLS to auth implementation; do **not** prioritise OAuth/IdP/email | **P0** | Fold into P13; enrich existing auth/security entries, avoid irrelevant SSO expansion | `docs/authentication.md`, `rpc_auth.sql`, `M46-PRODUCTION-DEPLOYMENT-REPORT.md` |
| RLS, privilege hardening and tenant/user isolation | **Implemented/verified** (17 RLS tables, private/aggregate split, helpers revoked, service-role absent from frontend) | PostgreSQL RLS policies, roles/grants, `SECURITY DEFINER`, search_path, data isolation testing | P9 security standards/tools + generic Postgres; no RLS-specific entry | Weak specific; generic security adequate | Missing Postgres RLS/policy/role resources and Supabase RLS conventions; add links from Postgres/OWASP/security entries | **P0** | Fold into P13; add targeted official docs/patterns and enrich core entries | migrations `0002_rls*`, `0003_rls_functions`, `0004_rls_privileges`, `rpc_privileges.sql`; M46 security checks |
| Aggregated community metrics, map and privacy model | **Implemented** (explicit country opt-in, aggregate RPCs, private events, no user/PII exposure; Europe SVG map) | Privacy engineering, data minimisation/aggregation, SQL views, privacy-preserving ops, accessible data viz | `nist-privacy-framework`, `gdpr`, `opendp`, privacy tools, Postgres, web visualization | Adequate concepts; weak implementation linkage | Missing direct links between privacy frameworks and Supabase/Postgres aggregation/RLS; no privacy-review checklist; do not add analytics/tracking | P1/P2 | Enrich `nist-privacy-framework` ↔ Postgres/Supabase/OWASP links; include privacy checklist in P15; add no tracking resources | `docs/privacy-model.md`, `docs/community-architecture.md`, `docs/community-api.md`, `0009`–`0016` migrations |
| Learning journey, tools library, articles and public profiles | **Implemented/active** (30 missions, 50 tools, 15 articles, public profile opt-in) | Content schemas/validation, HTML/JS authoring, documentation/knowledge workflows, accessibility/SEO | Strong P1/P2 docs/a11y/testing and content-domain C resources | Strong editorial domain; weak content-operations/validation tooling | Missing JSON Schema/Ajv/Zod, HTML/link validators, content-QA/CI links; no Nullsec-specific integration | P2/P3 | Fold into proposed **P16** (P3) after P13/P14; no individual article/paper/blog entries; no CMS rewrite | `data/missions.json`, `data/tools.json`, `data/articles.json`; `README.md`; M40–M43 reports |
| CI/CD, deployment, secrets and release workflow | **Implemented/partial** (Supabase deploy workflow + fail-fast script; static GitHub Pages; no committed test/browser CI workflow) | GitHub Actions/Pages, Cloudflare Pages, Supabase Management API, secrets, migrations/rollback, release checks | `github-actions`, `github-pages`, `cloudflare-pages`, many CI/CD alternatives, SOPS/Vault/secrets, migration tools | Adequate/strong breadth; missing integration + Supabase deploy guidance | Missing Supabase Management API/deployment resources; GitHub Actions not linked to tests/security/a11y/pages; legacy docs stale | P1/P2 | Enrich GitHub Actions/Pages/CI links; add Supabase deploy docs in P13; Nullsec should wire tests/CI itself | `.github/workflows/supabase-deploy.yml`, `backend/supabase/scripts/deploy.sh`, `M46` report |
| Testing, browser E2E and quality gates | **Implemented/partial** (51-stage Node static/mock suite + browser harnesses; no all-tests CI workflow in repo) | Node test runners, Playwright/Chromium, accessibility/perf audits, SQL static security tests, regression strategy | Playwright, Cypress, Selenium, Puppeteer, WebdriverIO, TestCafe, Jest/Vitest/Mocha, axe/Lighthouse/WebPageTest, test tools | Strong B breadth; missing CI/link integration | Link Playwright/axe/Lighthouse to GitHub Actions/Pages; add HTML/link validation if needed; integrate in Nullsec CI (engineering task) | P1 | Enrich relationships in P13/P14; implement Nullsec test CI separately, not via Library | `tests/run-all.sh`, `tests/browser-validation.cjs`, `tests/browser-e2e.cjs`, M46/M55–M61 |
| Security testing, headers, supply chain and abuse protection | **Partial** (M46 security checks passed; no rate limiting/WAF implemented; headers tools present in VERN but isolated) | OWASP/ASVS, security headers/CSP, dependency/secret scanning, WAF/rate limits, privacy-safe abuse controls | OWASP/TLS, Semgrep/Trivy/Renovate/Dependabot/Checkov/SOPS/Vault; `mozilla-observatory`/`securityheaders` isolated | Strong generic tools; weak integration/specific gaps | Missing WAF/rate-limit/API-gateway guidance; link isolated header tools and scanners to deployment/CI; document privacy constraints | P2 | Add focused operations resources within P15; Nullsec must implement rate limiting/abuse protection itself if desired | `docs/deployment-guide.md` (§ rate limiting non implémenté), docs/security; VERN zero-relation findings |
| Observability, reliability, error handling and performance | **Partial** (extensive loading/error UX audits; Sentry/GlitchTip/OpenTelemetry/Prometheus/Grafana in VERN; no documented Nullsec error/uptime pipeline) | Privacy-preserving error/uptime monitoring, performance budgets, structured logs/redaction, incident reporting | Sentry, GlitchTip, OpenTelemetry, Prometheus, Grafana, Lighthouse/WebPageTest; privacy tools | Adequate B breadth; missing privacy-preserving operational guidance | Sentry/PostHog/Highlight links include session-replay/analytics surfaces conflicting with Nullsec privacy; no Nullsec runbook/monitoring resource; avoid tracking | P2 | Enrich observability entries with privacy constraints; add uptime/error-monitoring/runbook guidance in P15; do not add analytics/tracking | M53–M57 commits; `docs/privacy-model.md`; VERN relations |
| Backup, recovery, incident and data lifecycle | **Unconfirmed/not documented** (migration history non-destructive; no documented Supabase backup/restore drill; no auto rollback per docs) | PostgreSQL/Supabase backup/PITR, restore drills, migration rollback, incident runbook | pgBackRest, migration tools, Vault/SOPS, Postgres admin tools; no Supabase ops guide | Weak/absent specific | Add Supabase backup/PITR/restore and incident-runbook references in P15 after scope approval; distinguish from implementation | P2/P3 | Defer to P15 operations scope; Nullsec engineering gap to verify/implement, not assume VERN solves it | `docs/production-deployment.md` (§ rollback none), migrations/docs absence |
| Documentation, contributor knowledge and content operations | **Partial/active** (contributor page, extensive docs/reports, manual static content; no CMS; content data in JSON) | Documentation/knowledge systems, content validation, link/HTML checks, accessibility authoring, reproducible editorial workflow | `developer-documentation`, docs tools, Markdown/HTML standards, dev learning platforms, docs platforms; content domain C | Adequate generic; weak Nullsec content-operation integration | Missing JSON Schema/validation, HTML/link checks, content CI/QA integration; exclude individual articles/papers/publications/blog posts and generic scientific publishing | P2/P3 | Proposed **P16** (P3) narrow content/knowledge operations after P13/P14; do not promote old P14 wholesale | README, `docs/`, M40–M43; VERN P1/P2/P14-related entries |
| Editorial/community topic coverage (privacy, cybersecurity, Linux, self-hosting, local AI, digital rights) | **Implemented/active** (articles/tools/missions content capability) | Privacy/security/Linux/self-hosting/local AI references | Large P9/Linux/privacy content coverage (C), 28 AI governance/local AI, privacy browsers/extensions/mail/DNS | Strong editorial domain; avoid duplicating Nullsec's own tools/articles | Not a substitute for platform engineering; no need to mirror Nullsec's 50 tools/15 articles; map only targeted editorial needs | Low/P3 | Do nothing broad; retain existing C content; integrate selective enrichment into P16 if needed | `data/articles.json`, `data/tools.json`, `data/missions.json`; VERN P9/OS C counts |

## E. Missing knowledge vs implementation vs Library vs integration

1. **Missing knowledge (platform engineering):** Supabase/PostgREST operation, PostgreSQL RLS/
   policy design, pgcrypto/bcrypt password and recovery-key handling, SECURITY DEFINER/search_path
   hardening, Supabase Management API deployment/rollback, JSON Schema/data contract validation,
   privacy-preserving operational monitoring. These justify P13/P15.
2. **Missing Nullsec implementation (not solvable by adding Library entries):** app-level rate
   limiting/WAF/abuse protection; CI workflow covering tests/browser/accessibility checks;
   documented backup/restore/incident runbooks; cleanup/reconciliation of stale docs and archived
   legacy backend references; any future product features (not approved by this audit).
3. **Missing Library resources:** concrete entries listed in §C.3; no Library data was added
   because this mission is audit-only.
4. **Missing integration between existing resources:** add relationships (not duplicate entries)
   among core web/a11y/testing/CI/security/observability/Postgres resources; fix isolated entries
   (`mozilla-observatory`, `securityheaders`, etc.); add privacy-context links to observability
   tools; link `nist-privacy-framework`/OWASP to Postgres/Supabase/aggregation topics.

## F. Withdrawn proposal status

The four-mission Nullsec-oriented proposal that occupied this section (backend/identity P13,
web P14, security/ops P15, content P16) was **withdrawn and not approved**. It is not VERN
architecture or roadmap. The approved P13 Static Web Platform Engineering & Quality scope is
complete and documented in §1 of this file and in `ROADMAP.md` §2.7.3; P14 Research & Technical
Documentation and P15 Advanced Software Development & Infrastructure are the next proposed
expansions, awaiting approval and not started.

## G. Technical debt separation and refactor timing

1. **Library technical debt (VERN, unchanged):** 403 unresolved relation pairs/385 IDs; 71 missing
   licences; 87 missing platforms; 37 legacy relation `type` keys; 11 descriptive-only relations;
   32 legacy HTTP source URLs; 2,406 full JSON fetches (~17.4 MB) with no compact index;
   3,165 unique tags/filter discoverability; manual browser validation pending; residual P11/P12
   403/connection-error source URLs. No data cleanup was performed in this audit.
2. **Nullsec-related knowledge gaps (Library content/integration):** missing Supabase/PostgREST/
   RLS/pgcrypto/bcrypt/JSON Schema/WCAG/HTML-link-validation/rate-limit/WAF/backup-ops resources;
   missing relationships around core web/CI/a11y/security/observability/Postgres; noisy
   relations/no-privacy-context on observability; no Nullsec-oriented curated entry path.
3. **Nullsec engineering debt (evidence-based, not to be fixed by VERN):** stale README/docs
   claiming backend not deployed vs live bootstrap/M46 report; legacy Express/Supabase TS scaffold
   remnants; no committed test/browser CI workflow; missing implemented rate limiting/WAF;
   undocumented backup/restore/incident and observability runbooks; no auto rollback; one expected
   `no_country` activity edge case; legacy cleanup notes/MissionDiscovery cleanup.
4. **Long-term optional improvements:** withdrawn broad domains, global VERN technical refactor,
   curated collections/tags and content-domain expansion (P14/P15 remain next proposed missions).

**Refactor timing recommendation:** do not start the global refactor now. After proposed P14/P15
are approved/completed and a later audit, consider a **bounded, separately approved** improvement
such as a generated compact catalog/search index (avoid 2,481 full fetches/~18.0 MB), curated
views/filter strategies, or targeted relationship corrections. Broader migration/accessibility
rework or bulk legacy cleanup remains deferred; do not confuse Library debt with external product work.

## H. Audit validation and limitations

- This mission changed documentation only; no `data/library/*.json`, scripts, renderers, Tracks
  or generated HTML shells were modified. No Nullsec repository or workspace file was modified.
- Recalculated Library counts directly from the JSON; no new unresolved targets were introduced.
- Temporary read-only Nullsec clone at commit `0c08fcedbb5abd2773662683f2c387721bed1d78`
  remained clean; original `NeonMC23/NullSec-Website` was only read via GitHub/curl/clone to `/tmp`.
- Backend status evidence is from repository reports, SQL/RLS files and live GitHub Pages public
  bootstrap; live Supabase DNS was unavailable from this audit environment, and no authenticated
  production test or data access was attempted. Unconfirmed items are labelled as such.
- Manual browser validation of VERN and Nullsec production flows was not performed; no claim of
  completed manual browser validation is made.

---

> **Historical expansion banner (P12 completion record preserved):** The former statement that P13 Mathematics & Scientific Computing was next is superseded by the completed P13 Static Web Platform Engineering & Quality expansion (see P13 audit above and `ROADMAP.md` §2.7.3).

> **Library Expansion P12 update (2026-12-18):** added 104 sciences & instrumentation entries (78 resources and 26 components) across 11 canonical tags under the `science` umbrella—physics-experimental (9), chemistry-analytical (10), materials-characterization (10), scientific-instrumentation (9), metrology-calibration (10), research-facilities (9), instrumentation-software (10), scientific-sensors (8), scientific-imaging-spectroscopy (9), scientific-data-formats (9) and environmental-geophysical-instrumentation (11). Thirty-four existing anchors were enriched with `science`/P12 tags and related links. Library now has 2,406 entries (2,150 resources, 256 components), 157 Standard entries, 3,165 unique tags (16,392 tag instances), 12,970 navigable relations (plus 11 descriptive-only), reverse index 2,545 targets, 403 unresolved pairs/385 IDs, 255 new official sources (7,414 total; all 104 entries have 2–3 distinct sources, licence and platform metadata; no single-source exceptions). No new categories/types/statuses or component types were added (26 components reuse `scientific_library`, `instrument_control_library`, `scientific_data_format_library`); no renderer/Tracks/validation changes. Initial 262-URL sweep removed 7 obsolete 404 documentation/repository duplicates; final 255-URL sweep returned 246 2xx, 7 bot-protected 403s (OpenHantek, ESRF ×2, Fermilab ×2, IUCr CIF ×2) and 2 connection errors (ILAC publications page, openPMD site), with no 404s; residual URLs flagged for manual verification. Licence/standards repairs include CS-Studio EPL-1.0, TomoPy UChicago Argonne licence, Lab Streaming Layer subproject licences and wradlib mixed licence; openPMD standard is CC BY 4.0. P12 completes Sciences & Instrumentation; **P13 Mathematics & Scientific Computing is next**, then P14 Research & Technical Documentation (resource websites/platforms/infrastructures only; no direct entries for individual articles, papers, publications or isolated blog posts), P15 Advanced Software Development & Infrastructure, post-P15 global audit and only then the deferred technical refactor. Data-quality debt unchanged: 71 missing licences, 87 missing platforms, 37 legacy type keys, 11 descriptive-only relations, 32 legacy HTTP URLs, 403/385 unresolved refs; full 2,406-row browser validation remains manual.

> **Library Expansion P11 & post-P11 audit update (2026-12-18):** added 79 robotics/autonomous-systems entries (all resources; 0 new components) across 15 canonical tags, enriching 28 anchors; Library now 2,302 entries (2,072 resources, 230 components), 3,026 tags, 12,511 navigable relations, reverse index 2,449 targets, 403 unresolved pairs/385 IDs, 189 new official sources (7,170 total). No new categories/types/statuses/component types or renderer/Tracks changes. Post-P11 global audit identifies Sciences & Instrumentation, Mathematics & Scientific Computing, Research & Technical Documentation and Advanced Software/Infrastructure as prioritized additional content groups before the deferred technical refactor; data-quality debt unchanged (71 missing licences, 87 missing platforms, 37 legacy type keys, 11 descriptive-only relations, 32 legacy HTTP URLs, 403/385 unresolved refs). Residual P11 URL caveats flagged; full 2,302-row browser validation remains manual.

> **Library Expansion P10 update (2026-12-18):** added 84 telecommunications/network infrastructure entries across 14 canonical tags (standards/governance bodies, Internet protocols, routing/switching, SDN/NFV, mobile networks, radio/SDR, optical transport, satellite/NTN, real-time communications, monitoring, simulation, OSS/BSS and automation). Library now 2,223 entries (1,993 resources, 230 components), 200 new official sources (6,981 total), 12,210 navigable relations, 2,386 reverse-index targets, unresolved legacy 403 pairs/385 IDs, no new taxonomy categories/types/statuses; 22 existing anchors enriched. Residual URL/403 caveats remain for manual verification. Full 2,223-row browser validation remains manual.

> **Library Expansion P9 update (2026-12-18):** the Cybersecurity & Information Security catalogue was expanded with 113 new entries across 15 canonical tags covering security foundations/frameworks/governance/regulations (NIST CSF/RMF/800-53/800-171, CIS Controls, MITRE ATT&CK/D3FEND, ISO/IEC 27001/27002/27005, ISO 22301, SOC 2, PCI DSS, IEC 62443, CSA CCM, FIPS 140-3, NIS2/DORA/CRA, ENISA, ANSSI, OWASP SAMM, BSIMM, SABSA, OSA, Common Criteria), network monitoring/VPN/scanning, application/supply-chain security, authorized offensive/education labs, cloud/container policy/runtime/secrets, IAM/OAuth/OIDC/SAML/WebAuthn/SPIFFE, cryptography/PKI/signing, SOC/SIEM/case management, threat intelligence/vulnerability management, digital forensics/reverse engineering, privacy engineering and hardware/firmware security. The Library now has 2,139 entries (1,914 resources, 225 components; 125 Standard entries), with 55 enriched anchors/deferred relationships, 424 new P9 outgoing relations, 12,167 navigable relations (plus 11 descriptive-only), 2,368 reverse-index targets, 273 new official sources (6,781 total) and unchanged legacy 404 unresolved pairs/386 IDs. No new categories/types/statuses/component types or renderer/Tracks changes were made. Four broken URLs were repaired and the final 271-URL sweep retains 9 bot-protected 403 official pages with no 404/connection errors. Dual-use tools are framed around authorized/isolated use with no attack playbooks or site functionality; full 2,139-row browser validation remains manual.

# VΞRN — Website and Technical Audit

**Audit date:** 2026-12-10  
**Repository:** `main` at `e7b6a4e` (2026-11-27), synchronised from `origin/main`  
**Auditor scope:** repository, generated pages, JSON corpus, renderers, routing, privacy posture,
accessibility implementation, documentation and developer tooling  
**Method:** source inspection + local server + headless rendering + data analysis + existing checks

> **Historical note:** this audit records the repository **before M1**. The public-surface findings
> were resolved by M1 on 2026-12-10; see *M1 resolution status* below. The content, reference,
> performance, privacy-polish and testing findings remain current unless marked otherwise.

> **Tracks curriculum addendum (2026-12-15):** the Tracks portfolio is now specified in
> `TRACKS-CURRICULUM.md`: four families, thirteen Tracks and 144 lesson specifications (6
> implemented in Digital Fundamentals, 2 existing Programming seed lessons, 136 planned). The
> curriculum defines explicit prerequisite relationships, canonical concept ownership, exercise
> standards compatible with the five frozen exercise types, final projects and verified Library
> anchors. No Tracks renderer, manifest entry or existing lesson was changed by that documentation
> mission; all planned Tracks remain unimplemented.
>
> **M6 implementation update (2026-12-15):** Programming Foundations is now implemented with 12
> lessons (including the Study Session Log project) and 65 exercises; Digital Fundamentals remains
> complete with 6 lessons. A Tracks foundation cleanup fixed silently dropped Digital Fundamentals
> text blocks, rendered missing matching/ordering prompts, kept ordering keyboard focus on enabled
> controls, implemented frozen D5 provenance and D6 schema-version checks, and added
> `scripts/validate-tracks.py`. The [Python Library reference](data/library/python.json) was added,
> bringing the catalog to 262 entries. The remaining 11 Tracks are still planned.
>
> **M7 implementation update (2026-12-16):** Operating Systems & Linux is implemented with 12 lessons, 76 exercises and the Linux System Workshop administration runbook project. The Library gained a sourced GNU Bash reference, bringing the catalog to 263 entries; the remaining 10 Tracks are still planned. Existing Tracks, renderer contracts and D5/D6 behaviour were preserved.

> **M8 / Phase 3 implementation update (2026-12-16):** Computer Networking is implemented as the fourth public Track with 12 lessons, 79 exercises and the Small Network Design and Troubleshooting Portfolio final project. Its lessons cover layered models, topologies/devices/media, Ethernet/ARP/switching, IPv4/IPv6 addressing and planning, routing, TCP/UDP/ports, DNS, DHCP/NAT/NTP/proxies, TLS/certificates/VPN/firewall boundaries, troubleshooting and design. The Library gained sourced TCP/IP and DHCP protocol references, bringing the catalog to 265 entries (211 resources and 54 components). The remaining 9 Tracks are still planned; existing Tracks, renderer contracts and D5/D6 behaviour were preserved.

> **M9 / Phase 11 implementation update (2026-12-16):** Cloud & Infrastructure is implemented as the fifth public Track with 10 lessons, 75 exercises and the provider-neutral Cloud Infrastructure Capstone final project. Its lessons cover cloud service/deployment models and shared responsibility, virtualization and virtual machines, containers and OCI images, cloud networking and access control, distributed storage and backups, Infrastructure as Code and CI/CD, infrastructure management and automation, monitoring/logging/observability, reliability/scaling/cost and a complete deployment architecture capstone. The Library gained sourced component references for OpenTofu, Kubernetes, Ansible and Prometheus, bringing the catalog to 269 entries (211 resources and 58 components). The remaining 8 Tracks are still planned; existing Tracks, renderer contracts and D5/D6 behaviour were preserved.

> **Library Expansion P8 update (2026-12-18):** the Life Sciences, Healthcare & Laboratory Informatics catalogue was expanded with 177 new entries (144 resources and 33 components) across 12 canonical P8 tags covering bioinformatics/genomics/workflows, biological reference databases, LIMS/ELN, medical imaging/DICOM/PACS/pathology, clinical interoperability/terminology/FHIR and EHR platforms, public health/epidemiology, biomedical engineering/signals/biomechanics/neurotechnology, chemical/drug and life-science datasets/repositories, clinical research/evidence synthesis, laboratory automation/instrumentation/microscopy and bio/health formats. The Library now has 2,026 entries (1,801 resources and 225 components; 93 entries in the Standard category; 113 component_type values). Forty-two pre-P8 entries (Python, R, JupyterLab, pandas, NumPy, SciPy, MATLAB, PostgreSQL, FEBio, VTK, PyTorch, OpenCV, SAM/SAM2, Zenodo/Figshare/OSF and related anchors) were enriched with P8 tags/umbrellas and 103 related links; 35 deferred forward links were applied to P8 entries. P8 adds 849 outgoing relations (518 related, 331 alternative); with 103 anchor links, navigable relations total 11,672 (plus 11 descriptive-only), reverse-index targets 2,257, and unresolved legacy references remain 404 pairs/386 IDs. P8 adds 401 official sources (6,508 total; all new entries have at least two distinct sources plus licence/platform metadata). No new categories, types or statuses were added; P8 used existing Standard/application/component/website types plus 12 canonical tags, two umbrellas (`life-science` 125, `healthcare` 92) and 13 new component_type values. An initial 397-URL sweep repaired dead/connection-error sources with verified official repositories/documentation or accessible alternates; the final 397-URL sweep returned 384 HTTP 2xx and no 404/503/connection errors, with 13 bot-protected 403 pages (DrugBank, LabArchives, Rayyan, Agilent OpenLab, CDC/Epi Info, Cochrane Library, OECD) flagged. Licensing/access distinctions cover open-source vs proprietary/commercial ELN/EHR/imaging/evidence tools, NEMA DICOM, HL7 FHIR/v2/CDA, SNOMED CT/LOINC/ICD/RxNorm/openEHR/OMOP/IHE terms, public vs controlled-access human/health datasets, and research-vs-clinical caveats (no validated medical device or patient-data processing claims); archived BioSPPy is marked discontinued and ArrayExpress is noted as integrated into BioStudies. Full 2,026-row browser validation remains manual; schema, renderer contracts, Tracks and architecture are unchanged.

> **Library Expansion P7 update (2026-12-17):** the Artificial Intelligence & Intelligent Systems catalogue was expanded with 178 new entries (145 resources and 33 components) across 14 canonical P7 AI tags covering open-weight/foundation model families and architectures, agents/multi-agent frameworks/protocols/memory/sandboxes/coding agents, training/fine-tuning/alignment/distributed training/data curation, inference engines/formats/serving, RAG/document parsing/embeddings/reranking/graph retrieval, computer vision/OCR/diffusion, audio/speech/music, video/multimodal, edge AI/hardware acceleration and web inference standards, evaluation/benchmarks/observability, AI security/red teaming/guardrails/privacy/fairness/interpretability and governance standards (NIST AI RMF, ISO/IEC 42001/23894, OWASP LLM Top 10, MITRE ATLAS, EU AI Act), datasets/research repositories/documentation frameworks and application UIs/gateways/MCP tooling. The Library now has 1,849 entries (1,657 resources and 192 components; 67 entries in the Standard category; 100 component_type values). One hundred forty-three pre-P7 entries (including P3 AI/ML, RAG, serving, vector-database, model-hub, MLOps/evaluation and adjacent development/simulation resources) were enriched with P7 tags, the `ai` umbrella, 338 tag assignments and 757 related links. P7 adds 1,124 outgoing relations (693 related, 431 alternative); with 757 anchor relations, navigable relations total 10,720 (plus 11 descriptive-only), reverse-index targets 2,088, and unresolved legacy references remain 404 pairs/386 IDs. P7 adds 401 official sources (6,107 total; all new entries have at least two distinct sources plus licence/platform metadata). No new categories, types or statuses were added; P7 used existing Standard/protocol/framework/application/component/service/website types plus 14 canonical tags, the `ai` umbrella and 15 new component_type values. Initial URL verification repaired dead/unreachable links and updated renamed projects (Llama Stack→OGX, AI Edge Torch→LiteRT Torch, NVIDIA Model Optimizer and NeMo repositories); the final 399-URL sweep had no 404/503, with five bot-protected 403s (ISO and W3C pages; W3C also returned 200 on retry), one transient GitHub 429 resolved on retry and one ImageNet official-site connection failure supplemented by its arXiv paper and flagged. Open-weight/model/software/dataset licences, local versus hosted inference, proprietary/free hardware toolchains and discontinued Apache MXNet/Demucs are documented. Full 1,849-row browser validation remains manual; schema, renderer contracts, Tracks and architecture are unchanged.

> **Library Expansion P6 update (2026-12-17):** the Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences catalogue was expanded with 155 new entries (130 resources and 25 components) across 13 canonical P6 tags covering enterprise databases/HA/backup/drivers, industrial automation/SCADA/PLC/DCS, industrial communications/OPC UA/fieldbus, OT cybersecurity, semiconductor EDA/verification/PDKs, power systems/renewables/storage/building energy/power electronics, geology/mining, hydrology/water resources, GNSS/geodesy/surveying and cross-domain engineering data. The Library now has 1,671 entries (1,512 resources and 159 components; 51 entries in the Standard category). Forty pre-P6 entries (including PostgreSQL/MySQL/MariaDB/MongoDB, database clients/migration tools, OpenPLC/CODESYS/TwinCAT, OpenLane/OpenROAD/Yosys/HDL/verification tools, Simulink/OpenModelica/SPICE/openfoam/Python, QGIS/GDAL/PROJ/EPSG/GRASS/point-cloud tools) were enriched with P6 tags, context and relationships. P6 adds 936 outgoing relations; with 186 anchor relations, navigable relations total 8,839 (plus 11 descriptive-only), reverse-index targets 1,909, and unresolved legacy references remain 404 pairs/386 IDs. P6 adds 347 official sources (5,706 total; all new entries have at least two distinct sources). No new categories, types or statuses were added; P6 used existing Standard/protocol/component/application types plus 13 tags and 15 new component_type values. A 337-URL sweep repaired 33 404s and unreachable documentation/product links; the final sweep found no 404/503 responses, with bot-protected 403 endpoints and some official vendor domains (NREL, CWLS, RTKLIB, COD) returning connection resets. Licensing/lifecycle/restrictions (proprietary SQL/Oracle/Db2/EDA/SCADA/energy tools, free editions, dual SOEM/OpenEMS, PDK/data licences, GRASSMARLIN legacy maintained) are documented. Full 1,671-row browser validation remains manual; schema, renderer contracts, Tracks and architecture are unchanged.

> **Library Expansion P5 update (2026-12-17):** the CAD, Engineering, Electronics, Simulation & GIS catalogue was expanded with 194 new entries (161 resources and 33 components) across 18 canonical P5 tags covering mechanical/parametric CAD, BIM/architecture, additive manufacturing, EDA/PCB, circuit simulation, embedded systems, FPGA/HDL, mesh/visualization, FEA, CFD, multiphysics/EM/acoustics, scientific/numerical computing, robotics/control/automation, desktop GIS/spatial databases/processing, web mapping, remote sensing/photogrammetry, cartography/surveying and engineering/geospatial standards. The Library now has 1,516 entries (1,382 resources and 134 components; 34 standards across the new `Standard` category). Thirteen pre-P5 entries (Python, Julia, MATLAB, PostgreSQL, SQLite, R, Blender, MeshLab, Arduino IDE, Fortran, Plotly, Spack and pandas cross-links) were enriched without duplication. P5 adds 1,261 structured relations (navigable relations 7,717; 11 descriptive-only) and 479 official sources (5,359 total; all new entries have at least two distinct sources). The taxonomy audit added one functional `Standard` category and reclassified seven existing standards from Web Technology, retaining existing technical types and five statuses; subject-domain categories and archived/beta statuses were rejected and documented. Lifecycle/licence corrections cover EAGLE (discontinued June 2026), Mbed OS (EOL July 2026), gEDA (discontinued legacy), OpenSees Regents/non-commercial distribution caveat, Mapbox GL JS vs MapLibre, SpatiaLite tri-licence, OTB Apache-2.0 and standards licensing. A 471-URL HTTP sweep repaired 24 404s and other dead/bot-blocked docs across 34 entries; final sweep had no 404/503, with 4 STMicroelectronics/Analog Devices URLs unverified due connection resets. Unresolved legacy targets remain 404 pairs/386 IDs; full 1,516-row browser validation remains manual. No schema, renderer contract, Tracks or architecture changes were made beyond the compatible Standard category enum/filter/CSS/docs update.

> **Library Expansion P4 update (2026-12-17):** the Creative & Media Production catalogue was expanded with 175 new entries across 9 disciplines (image editing/photography, vector/publishing/typography/colour, video production/post-production, audio production/sound design, 3D creation/rendering/animation, 2D animation/motion graphics/pixel art, streaming/recording/capture, creative asset/font/media repositories and creative asset management/interchange), bringing the Library to 1,322 entries (1,221 resources and 101 components across 57 component types). Twenty existing entries were enriched without duplication (9 pre-P4 anchors plus 11 earlier P4 entries). New entries add 799 structured relations and 435 official sources (all new entries have at least two distinct sources); enrichment added 24 relations (6,390 navigable total). The taxonomy audit retained the nine categories, existing technical types and five statuses; rejected a new Creative/Media category, asset_repository type and archived/beta statuses; and documented P4 tags/per-asset licence conventions in DEVELOPMENT.md. Open source, source-available, proprietary, freemium and hosted distinctions and per-asset licence/attribution/redistribution rules were documented (Affinity Canva app, Aseprite EULA, Pimcore POCL, Streamlabs GPL core + proprietary services, ResourceSpace BSD-style + trademark clause, Fontshare ITF licence, asset repositories with mixed/non-commercial/non-CC0 licences). A 433-URL HTTP sweep plus candidate replacements repaired/replaced links across 22 entries and added second sources for material-maker and sox; unresolved legacy targets fell from 405 pairs/387 IDs to 404 pairs/386 IDs. No schema, category, type, status, renderer or Tracks changes were made; full 1,322-row browser validation remains manual.

> **Library Expansion P3 update (2026-12-17):** the Data, Databases & AI/ML catalogue was expanded with 290 new entries across 15 subcategories (database systems, database clients, ORM/query/migration tooling, data engineering/ETL, data processing/query engines, notebooks, BI/visualization, ML frameworks, AI development/app platforms, local AI runtimes/interfaces, model serving/inference, vector databases/retrieval, model hubs/datasets, MLOps/evaluation/observability and data quality/governance/streaming), bringing the Library to 1,147 entries (1,054 resources and 93 components). Twenty-four existing entries were enriched with P3 tags or cross-links. New entries add 1,538 structured relations and 778 official sources (all new entries have at least two sources); enrichment added 98 relations (5,567 navigable total). No schema, category, type or renderer changes were made. Local AI/inference roles, hardware/model-format/API caveats, source-available licences and discontinued products (Flowise, Neptune.ai, Amundsen, Papers with Code, TorchServe) are documented. A 762-URL HTTP sweep repaired/replaced links in 17 entries plus 15 second README sources verified; unresolved legacy targets remain 405 pairs/387 IDs. Tracks and existing behaviour are unchanged; full 1,147-row browser validation remains manual.

> **Library Expansion P2 update (2026-12-17):** the Web Development, Browsers & Accessibility catalogue was expanded with 205 new entries across 15 subcategories (frontend and UI libraries, full-stack/meta-frameworks, backend frameworks, CMS/publishing/site builders, browsers, engines/runtimes, browser devtools, accessibility/assistive technology, design/prototyping, standards/reference, build tooling, web testing/automation, hosting/deployment, extensions and performance/monitoring/analytics), bringing the Library to 857 entries (765 resources and 92 components). Sixty-five existing entries were enriched with P2 tags and relationships without duplication, and JavaScript/TypeScript/HTML/CSS/WebAssembly/HTTP received platform cross-links. New entries add 1,224 structured relations and 545 official sources; enrichment added 265 more navigable relations (3,931 total). No schema, category, type or renderer changes were made. A 537-URL HTTP sweep repaired/removed broken new source URLs; unresolved legacy reference targets decreased from 406 pairs/388 IDs to 405/387. Highlight.io is marked discontinued, Adobe XD/tota11y maintained, Ladybird/Servo/LibWeb experimental, and source-available licences are distinguished from OSI open source. Tracks and existing behaviour are unchanged; full 857-row browser validation remains manual.

> **Library Expansion P1 update (2026-12-17):** the Development & Programming catalogue was expanded with 383 new entries across 15 subcategories (programming languages, code editors, IDEs, source hosting/forges, version control, Git clients, compilers/runtimes/toolchains, build/package managers, debugging/profiling/code quality, testing, API/database tools, developer documentation, collaboration/issue tracking, CI/CD automation and learning/playgrounds), bringing the Library to 652 entries (570 resources and 82 components). Ten existing development-related entries were enriched with development tags and structured relationships. New entries add 1,792 relations and 934 official sources; no schema, category, type or renderer changes were made. Official source URLs were swept and broken 404 targets repaired or removed. Unresolved reference targets decreased from 410 pairs/392 IDs to 406 pairs/388 IDs. Remaining 8 Tracks and existing Tracks content are unchanged.

> **Library overhaul addendum (2026-12-15):** all 210 pre-existing entries were reclassified so
> category and technical type are distinct controlled axes; 46 curated component entries were added
> (54 components total including 8 converted pre-existing entries), 5 foundational resources
> (`http`, `tls`, `dns`, `git`, `openssh`) were added, reference aliases were normalised, and the
> catalog reached 261 entries with a Type filter, component labels and backlinks. Reusable validation
> (`scripts/validate-library.py`) and the derived `_relations.json` index were added, closing the
> validation-script roadmap item for the Library. The historical 210-entry counts and 631 dangling
> references below describe the pre-overhaul baseline; counts after the overhaul were 261 entries,
> 54 components and 393 undocumented reference targets (411 raw references; 11 descriptive-only
> relations), before M6 added Python to reach 262 entries.

---

## 1. Executive assessment

VΞRN has a **strong technical foundation and a weak public surface**. The Library is a genuine
asset: 210 structured resources, safe generic rendering, a useful catalog and a passing language
guard. The Tracks engine is also well built, with more pedagogical widgets than most small learning
sites ever implement.

The problem is that the site does not yet present that reality:

- the home page says Tracks has no content;
- the public Tracks list includes a development fixture;
- About and Tools are empty;
- four real lessons total roughly 120 words;
- the documentation previously described an older, Library-only project;
- 631 references point at pages that do not exist.

This is a **recoverable mismatch**, not a failed architecture. The highest-value work is content and
truthful presentation, not a rewrite.

### Scorecard (pre-M1 baseline)

| Dimension | Rating | Comment |
| --- | --- | --- |
| Architectural clarity | Strong | Small, coherent, documented after this audit. |
| Privacy | Strong | No tracking, no accounts, no storage, no backend. Google Fonts is the only external service. |
| Security | Strong | `textContent` only, URL allow-lists, no `eval`. |
| Accessibility implementation | Good | Strong focus/reduced-motion/keyboard work; a few heading-level and 404-copy issues. |
| Library UX | Good | Search, filters, sort, empty state, clear cards. |
| Tracks UX | Fair | Clean engine and routing; almost no content to navigate. |
| Educational value | Weak | Four fragment-length lessons; no exercises in real lessons. |
| Onboarding | Weak | Home is developer-facing; no “start here”. |
| Information architecture | Fair | Clear top-level sections; Library and Tracks are disconnected. |
| Performance | Fair | 210 full JSON fetches; no index. |
| Maintainability | Good | Vanilla and readable; duplicated helpers; no tests. |
| Documentation accuracy before audit | Poor | README/DEVELOPMENT/design doc had drifted from reality. |
| Documentation accuracy after audit | Good | New status/architecture/inventory/audit/roadmap documents. |

### M1 resolution status (2026-12-10)

The findings below describe the repository **before M1**. M1 resolved the public-surface items; the
rest remain valid.

| Finding | Status | Resolution |
| --- | --- | --- |
| UX-01 Home misstates Tracks | **Resolved** | Home rewritten around the actual Library, Tracks and Tools status. |
| UX-02 About and Tools are dead ends | **Resolved** | About is a full introduction; Tools is an honest planned-tools page. |
| UX-03 No onboarding | **Resolved** | Primary “Start with Digital Fundamentals” and secondary “Browse the Library” actions added. |
| UX-04 Library/Tracks disconnected | Open | Deferred to a later discovery/content milestone. |
| UX-05 Dev fixture publicly listed | **Resolved** | `development: true` tracks are filtered; local `?dev=1` opt-in retained. |
| UX-06 Heading hierarchy | **Resolved** | Home uses `h2` sections + `h3` cards; catalog cards are `h2`; sort label is no longer a heading. |
| UX-07 Wrong 404 copy | **Resolved** | Arbitrary missing page now says “Page not found”. |
| UX-08 Resource error leaks paths | **Resolved** | Visitor sees plain copy; diagnostics go to `console.error`. |
| UX-09 Developer-facing home copy | **Resolved** | Public copy now describes purpose and next action. |
| A11Y-01/02 Heading levels | **Resolved** | See UX-06. |
| A11Y-03 404 marks Library current | **Resolved** | 404 shell emits no `aria-current`; builder marks Library only for Library routes. |
| A11Y-04 Error title | **Resolved** | Error states set “Page not found”, “Resource not found” or “Resource unavailable” titles. |
| TEC-06 Dev fixtures publicly routable/present | **Partially resolved** | Public track list fixed; six `test-*` Library fixtures remain routable. |

### M3 content update (2026-12-10)

Digital Fundamentals was expanded from two short notes to a six-lesson course with objectives,
examples, exercises, recaps and transitions. The audit finding “four fragment-length lessons; no
exercises in real lessons” now applies only to the Programming track, which still has two short
starter lessons. The engine itself did not need modification.

### M4 interface update (2026-12-11)

The public interface findings were addressed by M4: the Library catalog is now a compact row index
rather than a dense card grid; resource pages use a reading column with metadata and generated
on-page navigation; the shell, navigation and footer are rebuilt; both themes are complete token
sets; About and Tools are scannable; and error states use a consistent panel.

Tracks content styling remained deferred at M4.

### M5 frontend completion (2026-12-11)

M5 closed the remaining interface gap:

- Library filters now expose removable active chips, option counts, clear-all and a recovery-oriented
  empty state; clearing filters preserves search and sort.
- Category and status colours are explicit semantic axes across catalog rows, filter chips and
  resource headers. Tags, platforms and licences stay neutral; unknown values fall back safely.
- The Discord invitation was updated repository-wide.
- Tracks track index, lesson overview, reading surface, technical blocks and all five exercise types
  now use the M4 visual system. Lesson position and previous/next navigation were added as
  presentation-only markup; data, routing and scoring are unchanged.

Remaining interface limitations are the 818-value tag filter’s scroll-only discovery and the manual
browser pass over the full dynamic catalog and exercise feedback states.

Everything else in this audit — remaining content depth, reference debt, catalog performance, fonts,
tests, metadata, license — remains open and is carried into `ROADMAP.md`.

---

## 2. Method and evidence

### 2.1 Repository and runtime inspection

- Inspected every HTML shell, all seven JavaScript modules, the stylesheet, all Python/shell scripts
  and the Tracks design document.
- Parsed all 216 Library JSON files and the Tracks manifest.
- Served the site locally with `scripts/dev-server.py` and requested `/`, `/library/`, `/tracks/`,
  `/tools/`, `/about/`, `/library/fedora/`, `/library/debian/` and an unknown Library ID.
- Captured desktop and mobile screenshots with headless Firefox. Dynamic views show their loading
  state at first paint; content rendering was verified by source inspection and the language guard's
  minimal-DOM renderer.

### 2.2 Checks performed

```bash
node --check assets/js/*.js assets/js/tracks/*.js scripts/check-language.js
python3 -m py_compile scripts/build-pages.py scripts/dev-server.py scripts/diagnose.py
node scripts/check-language.js --titles
```

Results:

- all JavaScript syntax checks passed;
- all Python files compiled;
- language guard `CONFORME`: **210/210 resources rendered, 0 rendering errors, 0 empty pages,
  0 detections**, 40/40 label-table entries valid, 237 input files hashed before and after.

### 2.3 Data checks performed

- JSON parse: 216/216 valid.
- Required fields: 216/216 complete.
- ID/filename match: 216/216.
- Catalog list: 210 entries, 210 unique, 210 files present, no non-test file unlisted.
- Tracks manifest: 3 tracks, 5 lesson entries, every file exists.
- References: 1,044 total; 631 target a missing JSON file.
- Relation key usage: 37 entries still use the legacy `type` key.
- External URL schemes in data: 2,156 checked, 0 invalid schemes.

### 2.4 Limits

- No automated link-rot check was run over the 3,444 external citation URLs.
- Visual inspection concentrated on the home page, catalog, Tracks, lesson and resource views; not
  every one of the 210 resource pages was opened in a browser.
- No screen-reader session was run; accessibility findings come from markup, ARIA and keyboard-code
  inspection plus the rendered checks.
- No production deployment was modified.

---

## 3. User experience audit

### 3.1 Navigation and information architecture

**Strengths**

- Four clear top-level destinations: Tracks, Library, Tools, About.
- Current page is marked with `aria-current` and a visible underline.
- Brand links home; footer repeats the same navigation.
- Mobile menu is keyboard-operable, closes on Escape, and restores focus to the toggle.
- Theme toggle and Discord link are consistently placed.

**Weaknesses**

| ID | Finding | Evidence | Impact |
| --- | --- | --- | --- |
| UX-01 | Home page misstates Tracks | `index.html` card says “No content yet.” | Users skip a working section. |
| UX-02 | About and Tools are dead ends | Both pages say “This section has no content yet.” | Two of four nav items lead nowhere; trust cost. |
| UX-03 | No onboarding or “start here” | Home has three generic cards and a developer-centric lede. | A newcomer has no recommended first action. |
| UX-04 | Library and Tracks are disconnected | No lesson links to a Library resource; no resource links to a lesson. | The “Learn → Explore → Build” model is not expressed in navigation. |
| UX-05 | Tracks exposes a dev fixture | `data/tracks/index.json` includes `widget-lab`; public list shows “Widget Laboratory (dev)”. | Confuses learners and undermines credibility. |
| UX-06 | Heading hierarchy skips levels | Home and catalog use `h1` then `h3` cards; no `h2`. | Screen-reader outline is less clear. |
| UX-07 | 404 copy is wrong for non-Library paths | `library-builder.js` returns “Resource not specified” when no `library` segment exists; `404.html` title is “Library — VΞRN”. | A mistyped URL produces an internal-sounding error. |
| UX-08 | Unknown resource error leaks internals | Error text includes `data/library/...` and the HTTP error. | Not beginner-friendly; exposes implementation. |
| UX-09 | Generic home copy is developer-facing | “Library content is stored as JSON and rendered client-side.” | Describes implementation, not value. |

### 3.2 Visual hierarchy and readability

**Strengths**

- Restrained dark palette, strong pink accent, clear typographic scale.
- Max content width and prose measure are sensible.
- Cards have consistent geometry; summary line-clamping keeps the catalog scannable.
- Code blocks are monospace, scrollable and keyboard-focusable.
- Light theme tokens are defined, not an afterthought.

**Weaknesses**

- Very large empty areas on short pages (home, placeholders) because the footer is pushed to the
  viewport bottom but content is sparse. Not a bug, but it amplifies the “unfinished” impression.
- Home uses three cards while navigation has four sections; About is absent from the main content.
- The catalog’s first paint is a plain “Loading catalog…” line; on a slow connection this can persist.

### 3.3 Responsive behaviour

- Breakpoints cover header collapse, card grids, resource layout, filters, tables and exercises.
- Mobile nav uses 44 px targets.
- Long code and tables scroll horizontally instead of forcing page overflow.
- No viewport-specific defect was found in source; headless mobile home render was correct.

### 3.4 Empty, loading and error states

| State | Implementation | Assessment |
| --- | --- | --- |
| Catalog loading | “Loading catalog…” | Plain but clear; no skeleton. |
| Catalog empty after filtering | “No resources match your search.” + Clear filters | Good. |
| Catalog fetch failure | Resources whose JSON fails are dropped; if all fail, “No resources available.” | Silent partial failure; no retry. |
| Tracks index loading | “Loading Tracks…” | Good. |
| Tracks index failure | Error view + Try again + Back | Good. |
| Lesson loading/failure | Loading text, then error + retry | Good. |
| Unknown track/lesson | Specific error view | Good. |
| Unknown Library resource | Technical “Resource unavailable” with paths | Needs friendlier copy. |
| Arbitrary 404 | “Resource not specified” | Wrong message. |
| Tools/About | “This section has no content yet.” | Honest but unfinished. |

### 3.5 Discoverability of educational content

- Library search is effective for known terms but offers no browsing by learning goal.
- No featured resources, collections or “beginner path”.
- Tracks has only two real topics and no indication of length, difficulty or prerequisites.
- The catalog has 210 entries but no curated entry point, which is intimidating for a beginner.

---

## 4. Educational experience audit

### 4.1 What exists

- **Digital Fundamentals:** 2 lessons, 3–4 blocks each, ~43 words of prose total.
- **Programming:** 2 lessons, 4–6 blocks each, ~80 words of prose total.
- **Widget Laboratory:** 63 blocks, 25 sections, all 17 widget types, 5 exercise types — but explicitly
  a development fixture.
- No real lesson contains an exercise, callout, table, quote, image, accordion, tab or step sequence.
- No lesson states prerequisites, duration, outcomes or a recap.
- No track has an introduction, completion criteria or next-step guidance.

### 4.2 Assessment against the project’s educational principles

| Principle | Assessment |
| --- | --- |
| Beginner-readable | The pre-M3 four lessons were readable but too compressed to teach; Digital Fundamentals has since been rebuilt. |
| Complete explanations | Weak: concepts are asserted, not developed. |
| Progressive difficulty | Weak: two lessons per track, no practice ladder. |
| No unnecessary repetition | Good: there is almost no repetition because there is almost no content. |
| Practical experimentation | Absent from real lessons; present only in the lab. |
| Technical accuracy | The sampled lessons are accurate but shallow. |
| Transitions between concepts | Weak: “Variables” jumps from definition to a three-item list. |
| Hands-on learning | Engine supports it; content does not use it. |

### 4.3 Example

`what-is-programming.json` contains:

1. a heading;
2. one sentence defining programming;
3. a three-line Python loop;
4. one sentence saying the computer repeats it.

There is no explanation of what a loop is, what `range(3)` means, what `print` does, how to run the
code, or what the learner should try. The lesson is a note, not a lesson.

### 4.4 Opportunity

The renderer already supports everything a proper lesson needs: prose, code, lists, definitions,
tables, callouts, accordions, tabs, steps, images, quotes and five exercise types with hints,
feedback and explanations. **No new engine work is required to raise educational quality.** This is
the single most important conclusion of the audit.

---

## 5. Privacy and architecture audit

### 5.1 Requirements

| Requirement | Status | Evidence |
| --- | --- | --- |
| Static-first | Pass | No server runtime; all content served as files. |
| No mandatory accounts | Pass | No auth anywhere. |
| No backend dependency for learning | Pass | Library and Tracks read static JSON. |
| No analytics or tracking | Pass | No analytics script, pixel, beacon or cookie. |
| No unnecessary external services | Mostly pass | Google Fonts is the only third-party runtime service. |
| No CDN dependency where avoidable | Partial | Fonts could be self-hosted; no JS CDN. |
| No localStorage progress | Pass | No storage API is used. |
| Progress only via explicit export/import | Not implemented | There is no progress model at all. |

### 5.2 Findings

- **PRV-01 (positive):** No `localStorage`, `sessionStorage`, IndexedDB, cookies, analytics or
  telemetry. Search/filter/theme/exercise state are in memory only.
- **PRV-02 (medium):** Google Fonts receives the visitor's IP and referrer on every page load. For a
  privacy-first project, self-hosting the two font families would remove the last third-party request.
- **PRV-03 (low):** Discord is promoted in the header. It is an outbound link, not an embedded widget,
  but it is the most prominent call to action on a privacy-focused site. Consider whether that is the
  intended first impression.
- **PRV-04 (design gap):** There is no user-controlled progress state. This is privacy-safe but means
  there is no way to resume a track. Any future progress feature must use downloadable/importable
  JSON, not silent storage.

No privacy-compromising implementation was found in the current code.

---

## 6. Technical quality audit

### 6.1 Strengths

- Small, dependency-free codebase (~6,300 lines including CSS and docs).
- Clear module responsibilities (router/data/renderer/app; catalog/builder/UI).
- Generic rendering by shape/type, with no per-resource branches.
- Careful DOM safety (`createElement`, `textContent`, URL allow-lists).
- Robust widget validation: malformed data is skipped rather than crashing the page.
- Async race protection in Tracks (`renderToken`).
- Retryable failures; failed promises are evicted from cache.
- Base-path handling is well thought through for project pages.
- Existing language guard is unusually thorough for a project of this size.

### 6.2 Weaknesses and debt

| ID | Finding | Severity | Evidence |
| --- | --- | --- | --- |
| TEC-01 | Catalog fetches 210 full JSON files on load | High | `library-catalog.js` `Promise.all(ids.map(fetch))` |
| TEC-02 | No automated tests or CI | High | No test files, no `.github/`, no package manifest |
| TEC-03 | No JSON schema validator | Medium | Builder validates required fields only at render time |
| TEC-04 | 37 legacy `relations.type` keys | Medium | Data analysis |
| TEC-05 | 631 dangling references | Medium | 1,044 refs, 631 missing targets |
| TEC-06 | Dev fixtures are publicly routable/present | Medium | `test-*` data, `widget-lab` track |
| TEC-07 | Duplicated helper functions | Low | `el`, `siteBase`, `normalizeId` repeated across modules |
| TEC-08 | Unused 61 KB preview file | Low | `_library-preview.html` not linked |
| TEC-09 | Google Fonts dependency | Low/Medium | External stylesheet in every shell |
| TEC-10 | Soft-404 on GitHub Pages | Medium | Documented platform behaviour |
| TEC-11 | No metadata/SEO layer | Medium | No description, canonical, OG, sitemap, robots |
| TEC-12 | Partial catalog failure is silent | Low | Failed resources are dropped without notice |
| TEC-13 | No license file | Medium | Repository has no `LICENSE` |

### 6.3 Performance notes

- Library catalog: ~4.2 MB of JSON, 210 requests, all executed in parallel from the browser's
  connection pool. Parse and memory cost is modest, but first load is not lightweight.
- Tracks: index plus one lesson per view; appropriate lazy loading and caching.
- CSS: single 1,533-line file, no critical-path split, but small enough not to matter.
- Fonts: render-blocking third-party stylesheet; `display=swap` and preconnect mitigate.
- No images beyond a favicon and one SVG; excellent by default.

### 6.4 Security notes

- No injection sink was found in application code.
- `library-builder.js` allows `http:` and `mailto:` links from data. This is acceptable for citations,
  but an `https:`-only policy with explicit exceptions would be stricter.
- The Tracks renderer correctly rejects protocol-relative, control-character and non-HTTP(S) URLs.
- No secrets, tokens or credentials are present.
- No server-side code is exposed beyond a development-only static server.

---

## 7. Accessibility audit

### 7.1 Implemented well

- Skip links on every shell.
- Semantic landmarks: `header`, `nav`, `main`, `footer`.
- `aria-current="page"` on the active nav item.
- Visible `:focus-visible` styles throughout.
- Mobile nav reports `aria-expanded` and has an accessible label that changes with state.
- Tabs implement the ARIA tab pattern with roving tabindex and Arrow/Home/End keys.
- Exercises use native `fieldset`/`legend`, real labels and `aria-live="polite"` verdicts.
- Verdicts use text and symbols, never colour alone.
- Matching/ordering avoid drag-only interaction.
- Code blocks and table wrappers are keyboard-focusable with group labels.
- `prefers-reduced-motion` removes animation and hover transforms.
- Images require `alt`; lazy loading and async decoding are used.
- Language guard verifies that public text is English.

### 7.2 Issues

| ID | Finding | Impact |
| --- | --- | --- |
| A11Y-01 | `h1` → `h3` on home/catalog cards | Heading outline skips a level. |
| A11Y-02 | Catalog cards use `h3` regardless of context | Same issue on a catalog page with no `h2`. |
| A11Y-03 | 404 page always marks Library as current | Incorrect current-page signal on a non-Library 404. |
| A11Y-04 | Unknown-resource error lacks a useful page title | Screen-reader/tab title stays “Library — VΞRN”. |
| A11Y-05 | No `aria-busy` removal path if a non-Promise error occurs? | Minor; `finally` handles fetch path. |
| A11Y-06 | Catalog partial-failure has no announcement | Users may not know resources are missing. |

No critical accessibility blocker was found. These are refinements, not a rebuild.

---

## 8. Content and data audit

### 8.1 Strengths

- Every catalogued resource has required fields, sources and a verification date.
- Content is neutral, sourced and structured; the schema forces advantages, disadvantages, audience
  and verdict rather than marketing copy.
- Section keys are stable; headings are centralized.
- French-derived keys have approved English headings.
- References degrade gracefully instead of breaking pages.

### 8.2 Weaknesses

- **Coverage bias:** 109 operating systems and 68 applications, but only 1 desktop environment,
  1 distribution, 1 protocol and no primary kernel/package-manager/init-system/filesystem resources.
- **Reference debt:** 631 missing targets; some are important concepts (`apt`, `systemd`, `wayland`,
  `flatpak`, `btrfs` may appear among them).
- **Category vocabulary:** “Application” absorbs 122 resources; the web-oriented categories are
  narrow. The fixed eight-category list may not fit a general technology corpus.
- **No content lifecycle:** `last_verified` exists, but nothing flags resources older than a threshold.
- **No summaries/collections:** 210 entries without curated paths.
- **Test fixtures mixed with production data:** excluded from the catalog but present in the tree.

---

## 9. Documentation audit

### 9.1 Before this audit

| Document | Problem |
| --- | --- |
| `README.md` | Claimed only Library was implemented; Tracks/Tools placeholders; architecture tree omitted all Tracks code and data. |
| `DEVELOPMENT.md` | Stated 110 resources/137 files; referenced a missing `research/verify/` tree. |
| `TRACKS-WIDGET-DESIGN.md` | Opened with “no widget described here is implemented yet” while later revisions recorded them as shipped. |
| No status/architecture/audit/roadmap documents | The project had no reliable current-state or planning layer. |

### 9.2 After this audit

Created: `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `RESOURCE_INVENTORY.md`, `AUDIT.md`, `ROADMAP.md`.
Updated: `README.md` status, architecture tree, Tracks section, schema, validation and principles;
`DEVELOPMENT.md` counts and missing-path note; `TRACKS-WIDGET-DESIGN.md` status banner.

The existing detailed README Library schema and editorial rules were preserved rather than replaced.

---

## 10. Consolidated findings

### Critical / essential

1. **Public copy does not match the product** (home, docs, Tracks fixture).
2. **Real learning content is effectively absent** (four fragment lessons).
3. **About and Tools are empty**, leaving half the navigation unfinished.

### High value

4. Build one complete, progressive track using the existing widget engine.
5. Add a progress model with explicit export/import (privacy-safe).
6. Add data validation and a minimal CI check.
7. Replace the 210-document catalog fetch with a compact index or staged loading.
8. Curate the Library into learning-oriented collections/paths.

### Medium

9. Resolve or prioritize the 631 missing reference targets.
10. Normalize 37 legacy relation keys.
11. Add metadata, sitemap, canonical and social preview.
12. Self-host fonts; add offline consideration.
13. Improve 404 copy and error states.
14. Fix heading hierarchy and current-page semantics.
15. Remove/relocate dev fixtures and the unused preview file.

### Low / optional

16. Deduplicate DOM helper functions.
17. Add source-link checking.
18. Add a changelog and license.
19. Add service-worker offline mode.
20. Add site-wide search.

---

## 11. Strengths to preserve

- Static-first, backend-free architecture.
- JSON as the single source of truth.
- Generic, branch-free renderers.
- Strong DOM-safety and URL-safety habits.
- No analytics, accounts or silent persistence.
- Accessible interaction patterns (focus, live regions, keyboard alternatives).
- Existing language guard and editorial discipline.
- Small codebase with no dependency churn.
- Clear visual identity and a coherent design system.

---

## 12. Audit conclusion

VΞRN does not need a redesign. It needs **completion and truthfulness**. The infrastructure and
Library are good enough to support a real learning platform; the missing piece is a small number of
carefully written, exercise-backed lessons, connected to a curated set of existing resources, behind
public pages that accurately describe what exists.

The recommended sequence is in `ROADMAP.md`.
