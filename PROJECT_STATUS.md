# VΞRN — Project Status

**Snapshot:** 2026-12-16 (after Cloud & Infrastructure / Phase 11)
**Branch / HEAD:** `main` — Cloud & Infrastructure commits on top of M6
**Upstream:** `origin/main` at `https://github.com/NeonMC23/VERN.git`
**Working tree:** clean after the final Cloud & Infrastructure commit
**Primary deployment target:** GitHub Pages project page (`https://neonmc23.github.io/VERN/`)

This document describes what exists in the repository, not what is planned. It is intentionally
blunt: the purpose is to make the next decision obvious.

---

## 1. One-paragraph summary

VΞRN is a vanilla, static, JSON-driven technology knowledge base. Its **Library is mature**:
269 catalogued entries (211 resources and 58 technical components), a generic renderer, a
searchable/filterable catalog with separate category/type axes, component pages with backlinks,
reusable validation tooling and a passing language guard. **Digital Fundamentals** (six lessons),
**Programming Foundations** (twelve lessons ending in the Study Session Log project),
**Operating Systems & Linux** (twelve lessons ending in a workspace administration runbook),
**Computer Networking** (twelve lessons ending in a small network design and troubleshooting
portfolio) and **Cloud & Infrastructure** (ten lessons ending in a provider-neutral cloud deployment
architecture capstone) are complete public courses with learning objectives, explanations, examples,
multiple exercise types, recaps and transitions. The Tracks engine remains general-purpose and
dependency-free. The definitive curriculum (four families, thirteen Tracks, 144 lesson
specifications) is documented in `TRACKS-CURRICULUM.md`: 52 lessons across five Tracks are
implemented and eight Tracks are planned; no planned Track is published in the manifest yet.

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

- 269 catalogued entries in `data/library/`: 211 resources and 58 technical components.
- 269 IDs listed in `LIBRARY_RESOURCES`; no duplicate, missing or unlisted non-test file.
- 276 JSON files in `data/library/` (269 catalogued + 6 `test-*` development fixtures + generated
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
  `openssh`). The catalog held 261 entries at that point; M6 added the sourced `python` reference,
  Phase 2 added the sourced GNU `bash` reference, Phase 3 added sourced `tcp-ip` and `dhcp`
  references, and Cloud & Infrastructure added sourced `opentofu`, `kubernetes`, `ansible` and
  `prometheus` references, bringing the current total to 269.
- Added `component_type`, a Type filter, separate category/type labels in catalog rows and resource
  metadata, and a Component category colour.
- Added component-page backlinks from generated `_relations.json` and related-component links for
  both new and converted component entries.
- Added reusable read-only validators and reverse-index generator; regenerated shells use dynamic
  Library counts.

### Tracks

- Cloud & Infrastructure / Phase 11 (2026-12-16): complete 10-lesson Track (75 exercises across all
  five supported types) with official NIST/OpenTofu/Kubernetes/Ansible/Prometheus/OpenTelemetry and
  labelled provider-example sources, provider-neutral examples, read-only versus local-lab/conceptual
  guidance, no required commercial cloud account or paid resource, final Cloud Infrastructure
  Capstone project and sourced `opentofu`, `kubernetes`, `ansible` and `prometheus` Library
  references. Existing Track IDs/routes and renderer contracts were preserved.
- Phase 3 Computer Networking (2026-12-16): complete 12-lesson Track (79 exercises across all five
  supported types) with official RFC/IANA/vendor sources, read-only versus owned/authorised-lab
  command guidance, safe capture boundaries, final Small Network Design and Troubleshooting
  Portfolio project and sourced `tcp-ip` and `dhcp` Library references. Existing Track IDs/routes and
  renderer contracts were preserved.
- Phase 2 Operating Systems & Linux (2026-12-16): complete 12-lesson Track (76 exercises across all
  five supported types) with official sources, safe command-lab distinctions, final workshop runbook
  project and a sourced GNU `bash` Library reference. Existing Track IDs/routes and renderer contracts
  were preserved.
- Curriculum architecture (2026-12-15): `TRACKS-CURRICULUM.md` defines 13 Tracks across
  Foundations, Systems & Infrastructure, Software & Data, and Specialized Domains (144 lessons
  total: 52 implemented across Digital Fundamentals, Programming Foundations, Operating Systems &
  Linux, Computer Networking and Cloud & Infrastructure; 92 planned lesson specifications). It includes explicit prerequisites, cross-Track
  relationships, shared concept ownership, exercise standards compatible with the five frozen
  exercise types, final projects and verified Library reference anchors. Only implemented Tracks
  appear in the public manifest.
- M6 foundation cleanup (2026-12-15): fixed 13 silently dropped Digital Fundamentals text blocks;
  rendered missing prompts for `matching`/`ordering`; kept ordering keyboard focus on an enabled
  control after moving items; implemented the frozen D5 lesson provenance (`sources`/`source_ref`)
  and D6 `schema_version` guard; added `scripts/validate-tracks.py`; added the sourced `python`
  Library reference; refreshed generated lesson counts.
- Hash router with validated `track/lesson` grammar.
- In-memory data layer with per-session promise caching and retry after failure.
- Generic renderer dispatching on `block.type`.
- 12 content/structure blocks: `heading`, `text`, `code`, `list`, `definition`, `table`, `quote`,
  `image`, `callout`, `accordion`, `tabs`, `steps`.
- 5 exercise widgets: `choice`, `text_input`, `fill_blank`, `matching`, `ordering`; all five are
  used across Programming Foundations with visible prompts and feedback.
- Lesson provenance (D5): optional lesson `sources` and block `source_ref` render a Sources section
  with deterministic `src-N` anchors and graceful fallback for invalid/unknown entries. Schema
  version (D6): absent/1 renders normally; future integer versions are refused whole-lesson.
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
course. Library links are supplementary and point only at existing resource IDs. The M6 cleanup
repaired 13 previously nested text blocks so their intended prose and further-reading links render.

#### Programming Foundations course

Twelve public lessons under the stable track ID `programming`, with the original
`what-is-programming` and `variables` IDs expanded in place:

1. **What Is Programming?** — algorithms, Python source/interpreter, first program, precision and errors.
2. **Variables** — assignment, reassignment, readable snake_case names and tracing state.
3. **Values, Types and Expressions** — ints, floats, strings, booleans, None, conversions, operators, f-strings and float approximation.
4. **Decisions and Logic** — comparisons, and/or/not, `if`/`elif`/`else`, boundaries and clearer branches.
5. **Loops and Repetition** — `for`/`range`, accumulators, `while`, loop control, nesting and pitfalls.
6. **Functions and Reuse** — parameters/arguments, `return` vs `print`, scope, pure functions, docstrings and decomposition.
7. **Lists and Sequences** — indexing, mutation, iteration, slicing, aliasing/copies, strings and tuples.
8. **Dictionaries and Structured Data** — key/value lookup, `get`, updates, iteration, nested records and JSON text.
9. **Errors and Validation** — syntax/runtime/logic errors, tracebacks, exceptions, `try`/`except` and validation boundaries.
10. **Debugging and Testing** — evidence-based debugging, inspecting state, edge cases, assertions and regression tests.
11. **Files and Modules** — paths, safe `with open`, UTF-8, JSON files, file errors, imports and project layout.
12. **Building a Small Python Program** — full Study Session Log brief, requirements, data format, staged implementation, example interaction, validation expectations, rubric and optional extensions.

Exercise coverage across the Track: **65 exercises** using `choice`, `text_input`, `fill_blank`,
`matching` and `ordering`, each with explanatory feedback (some with hints and option feedback).
Every lesson has objectives, prerequisite reminders, worked examples, valid Python code, sources,
practice, recap and next-lesson transition. The final project is a local standard-library Python
program stored in a local JSON file; VΞRN does not execute or store learner code or project files.

#### Operating Systems & Linux course

Twelve public lessons under stable Track ID `operating-systems-linux`:

1. **Operating Systems Overview** — OS responsibilities, kernel/user space, OS families, distributions and boot-to-app path.
2. **Kernel and System Calls** — privilege modes, system calls, libraries, drivers, `/proc` and safe inspection.
3. **Processes and Scheduling** — process lifecycle, states, scheduling, signals, jobs and safe process control.
4. **Threads and Concurrency** — threads versus processes, races, mutexes, deadlocks and thread inspection.
5. **Memory Management** — virtual/physical memory, MMU/page tables, paging, page faults, address space and memory tools.
6. **Filesystems and Storage** — paths, inodes, hard/symbolic links, mounts, ext4/Btrfs/ZFS and storage inspection.
7. **Users, Groups and Permissions** — UIDs/GIDs, mode bits, octal permissions, umask, sudo, ACLs and least privilege.
8. **Shell and Command Line** — terminals, navigation, quoting, variables, pipelines, redirection and safe Bash scripts.
9. **Packages and Software Management** — package/repository trust, APT/dpkg, DNF/RPM/Zypper, pacman, apk, Flatpak/Snap/rpm-ostree and safe audits.
10. **Services and Boot** — firmware, boot loaders, initramfs, init systems, systemd units, journals and safe service changes.
11. **Administration and Troubleshooting** — evidence-based diagnosis, logs, resource tools, config change control, runbooks and escalation.
12. **Linux System Workshop** — complete workspace administration runbook project with requirements, safe command examples, expected results, validation, rubric and extensions.

Exercise coverage across the Track: **76 exercises** (`choice` 29, `text_input` 19, `matching` 12,
`ordering` 11, `fill_blank` 5) with explanatory feedback and hints. All lessons include objectives,
prerequisite reminders, definitions, progressive explanations, accurate Linux examples, official
sources, recap and transition. The project is intended for a disposable VM/container/live session or
a clearly documented conceptual workspace; VΞRN does not execute commands or store runbooks.

#### Computer Networking course

Twelve public lessons under stable Track ID `computer-networking`:

1. **Network Fundamentals** — hosts/links/LAN/WAN, protocols and layers, OSI vs TCP/IP, encapsulation/decapsulation, latency/bandwidth/throughput.
2. **Topologies, Devices and Media** — star/bus/ring/mesh, copper/fibre/coax/wireless trade-offs, hub/switch/router/access point/firewall roles, collision and broadcast domains.
3. **Ethernet and Data Link** — Ethernet frame fields, MAC addressing, switch learning/flooding, VLANs, ARP, CRC/FCS, MTU, local versus remote delivery.
4. **IPv4 Addressing and Subnets** — binary/dotted-decimal, masks/CIDR, network/broadcast/usable ranges, worked `/26` examples, splitting a `/24`, VLSM and same-subnet decisions.
5. **IPv6 and Address Planning** — 128-bit notation and `::` rules, global unicast/link-local/unique-local/multicast/loopback, `/64` subnet plans, NDP/SLAAC/DHCPv6 and dual stack.
6. **Routing and Gateways** — routing tables, longest-prefix match, default routes, hop-by-hop forwarding, TTL/hop limit, static versus dynamic routing, OSPF/BGP roles and traceroute.
7. **TCP, UDP and Ports** — ports/sockets/4-tuples, TCP three-way handshake, reliability/flow/congestion control, UDP trade-offs, common ports, QUIC/TLS context.
8. **DNS and Naming** — hierarchy/zones, recursive and authoritative roles, A/AAAA/CNAME/MX/TXT/NS/SOA, TTL caching, DNSSEC versus DoH/DoT and `dig`/`getent` diagnostics.
9. **DHCP, NAT and Network Services** — DHCPv4 DORA/leases/scopes/reservations, SLAAC/DHCPv6, NAT/PAT translation tables, port forwarding, NTP time sync and forward/reverse proxies.
10. **Encryption and Secure Network Connections** — TLS placement and certificates/trust chains, HTTPS metadata/endpoint boundaries, VPN tunnels versus anonymity, firewalls/ACLs, segmentation and safe inspection.
11. **Network Troubleshooting** — layered evidence gathering, link/IP/route/DNS/service checks, ping/traceroute interpretation, capture/display filters, MTU/PMTUD, incident reports and safe changes.
12. **Network Design Case Study** — full Small Network Design and Troubleshooting Portfolio: requirements, topology, worked IPv4/IPv6 plans, DHCP/DNS/NAT/NTP, security policy, packet-flow walkthrough, 4–5 troubleshooting scenarios, rubric and safe optional extensions.

Exercise coverage across the Track: **79 exercises** (`choice` 26, `text_input` 19, `matching` 12,
`ordering` 11, `fill_blank` 11) with explanatory feedback and hints. All lessons include objectives,
prerequisite reminders, definitions, progressive explanations, technically accurate networking
examples/diagnostics, official sources, recap and transition. Commands distinguish read-only inspection
from configuration/model changes; packet capture and network changes are restricted to owned or
authorised labs or conceptual alternatives. VΞRN never executes commands or stores project files.

#### Cloud & Infrastructure course

Ten public lessons under stable Track ID `cloud-infrastructure`:

1. **Cloud Computing and Service Models** — cloud characteristics, IaaS/PaaS/SaaS boundaries, public/private/hybrid/community deployment, on-premises/colocation, regions/AZs/edge, shared responsibility, SLAs, capex/opex and vendor lock-in.
2. **Virtualization and Virtual Machines** — type 1/type 2 hypervisors, KVM/QEMU/libvirt/bhyve/Proxmox VE, vCPU/memory/disk/NIC allocation, hardware-assisted isolation, overcommit, VM lifecycle, templates/clones, snapshots versus backups, live migration/HA and safe read-only inspection.
3. **Containers and Container Images** — VM versus container isolation, Linux namespaces and cgroup v2, rootless containers, OCI layers/images/manifests/tags/digests/registries, Containerfiles, volumes/bind mounts, port publishing, container networking, Compose/orchestration distinction and image supply-chain caution.
4. **Cloud Networking and Access Control** — virtual networks/VPCs, non-overlapping subnet planning across zones, route tables, Internet/NAT gateways, load balancers, security groups versus stateless network ACLs, least-privilege IAM roles/federation/MFA, service identities, secret management, metadata-service/SSRF risks and zero-trust thinking.
5. **Distributed Storage and Backups** — block/file/object storage and ephemeral disks, RAID/replication/snapshots/versioning/erasure coding versus independent backups, durability/availability/consistency, RPO/RTO, 3-2-1-1-0, immutability/encryption/key protection, lifecycle policies and consistent restore-tested SQLite lab example.
6. **Deployment and Infrastructure as Code** — reproducible deployments, imperative/declarative/idempotent concepts, OpenTofu/Terraform-style plan/apply, protected state and providers/modules, drift, CI versus continuous delivery versus continuous deployment, pipelines, immutable artifact promotion, environment isolation, secret handling, release/rollback strategies and migration caution.
7. **Infrastructure Management and Automation** — inventory/ownership metadata, safe SSH key/certificate and automation identity practices, Ansible configuration management with inventory/playbooks/modules, idempotence, package/patch management, systemd services/timers/logs, blast-radius controls, canary rollouts, runbooks, drift, secrets rotation, access reviews, audit logs and break-glass access.
8. **Monitoring, Logging and Observability** — monitoring versus observability, liveness/readiness/startup checks, structured logs/metrics/traces and correlation/request IDs, counters/gauges/histograms and cardinality, telemetry privacy/retention/sampling, SLIs/SLOs/SLAs/error budgets, symptom-based alerting and incident/postmortem workflow.
9. **Reliability, Scaling and Cost** — reliability/availability/durability/fault/failure distinctions, failure domains and single points of failure, active-passive/active-active redundancy, vertical versus horizontal scaling, stateful scaling, autoscaling/cold starts, caching/queues/backpressure, RTO/RPO disaster recovery, capacity planning, FinOps/right-sizing/pricing models and worked availability/cost arithmetic.
10. **Cloud Infrastructure Capstone** — provider-neutral Cloud Infrastructure Capstone: requirements/NFRs, architecture/component responsibilities, network/firewall and IAM/secrets matrices, storage/backup/RTO/RPO and restore runbook, IaC/CI-CD pipeline sketch, SLI/SLO/alert plan, capacity/cost worksheet, risks/shared responsibility, validation checklist, completion rubric, optional extensions and conceptual/local-lab alternatives.

Exercise coverage across the Track: **75 exercises** (`choice` 33, `text_input` 11, `matching` 10,
`ordering` 10, `fill_blank` 11) with explanatory feedback and hints. All lessons include objectives,
prerequisite reminders, definitions, progressive explanations, technically accurate provider-neutral
examples, official and trustworthy sources, recap and transition. Read-only inspection is separated
from local-lab/conceptual changes; no commercial cloud account or paid resource is required, and VΞRN
never provisions infrastructure, connects to cloud accounts or executes commands/Infrastructure as Code.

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
| Tracks content | Digital Fundamentals complete: 6 lessons; Programming Foundations complete: 12 lessons with 65 exercises and final project; Operating Systems & Linux complete: 12 lessons with 76 exercises and workshop runbook project; Computer Networking complete: 12 lessons with 79 exercises and design/troubleshooting portfolio; Cloud & Infrastructure complete: 10 lessons with 75 exercises and deployment architecture capstone; definitive 13-Track curriculum documented | 8 Tracks are specified in `TRACKS-CURRICULUM.md` but not yet authored or published. No progress or completion state is stored. |
| Tracks discovery | Track list, track page, lesson page | No progress indicator, no completion state, no recommended next lesson, no cross-links from Library. |
| Library discovery | Strong catalog | No topic landing pages, no curated entry points, no relation graph, no "start here" guidance. |
| About | Implemented introduction: purpose, philosophy, accessibility, privacy, current scope | No formal contribution guide or team/history page (deliberately not invented). |
| Tools | Honest planned-tools page with purpose and status | No tool implemented yet. |
| Documentation | README, DEVELOPMENT, design doc, status/architecture/inventory/audit/roadmap/test plan | No formal contribution guide; documentation must be kept in sync as content grows. |
| Validation | Language guard, syntax checks, Library validator, Tracks validator and reverse-index builder | No unit tests framework, no CI, no external link checker, no HTML validator. |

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
- A content index or compact catalog payload to avoid fetching 269 full JSON files.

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

7. **392 undocumented reference targets remain.** Of 1,232 component/relation references, 811 resolve
   to catalogued entries; 410 target 392 undocumented IDs and 11 relations are descriptive-only. The
   curated 58 components cover the reusable core; vendor-specific one-off targets still render inert
   by design.
8. **37 `relations` entries use the legacy `type` key** instead of the canonical `relation` key.
9. **Library coverage is uneven.** Operating systems (110) and components (58) dominate; only nine
   Application entries and six Web Technology entries are catalogued. The overhaul added the core
   component layer (init systems, package managers, display/audio, kernels, installers, desktop
   environments, browser engines), and M6 added the Python language reference.
10. **Some original entries still have no licence or platform metadata.** 71 entries lack `license`
    and 87 lack `platforms`, including most components.
11. **Six `test-*` fixtures remain in `data/library/`.** They are excluded from the catalog but remain
    directly routable.

### Performance and architecture

12. **The catalog fetches 269 full JSON documents on load.** The catalogued corpus is about 3.8 MB
    (before compression); search deliberately indexes full content, but there is no compact index.
13. **GitHub Pages serves Library routes with HTTP 404.** The page renders correctly but crawlers do not
    index it. This is a documented platform trade-off.
14. **Google Fonts is an external request.** It is the only runtime third-party request, but it is still
    a CDN dependency that a privacy-first project may prefer to remove.
15. **`_library-preview.html` is a 61 KB unused standalone preview** that duplicates CSS and is scanned
    by the language guard. It is not linked from the site.

### Interface

- **The full 269-row catalog still needs a real-browser interaction pass.** Logic was exercised with a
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
- **The catalog still fetches all 269 JSON documents** on load.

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
| JSON parse, all 269 catalogued Library files | Pass |
| Required fields, all 269 catalogued files | Pass |
| ID ↔ filename consistency, all 269 catalogued files | Pass |
| Catalog list ↔ files | 269 listed, 269 present, no duplicates |
| Reverse index freshness | Pass — `_relations.json` matches canonical relationships |
| Library validation (`scripts/validate-library.py`) | Pass — 0 errors; unresolved targets reported as warnings (strict mode fails on them) |
| Track manifest ↔ lesson files | 5 public tracks / 52 lessons; 1 development fixture hidden |
| Tracks validation (`scripts/validate-tracks.py`) | Pass — 0 errors, 0 warnings over 5 public tracks / 52 lessons plus hidden lab |
| `node --check`, all JS | Pass |
| `python3 -m py_compile`, all scripts | Pass |
| `node scripts/check-language.js --titles` | `CONFORME` — 269/269 rendered, 0 detections |
| Curriculum documentation validation | Pass — 13 Tracks, 144 unique lesson IDs, required lesson fields, required prerequisite graph acyclic, all Library anchors resolve; 52 lessons implemented across 5 Tracks |
| Generated shells reproducible | `build-pages.py` reproduces all six shells byte-for-byte |
| Catalog DOM harness | 269 rows render; 58 Component rows and 211 resources; Type filter works (browser 21, browser OR protocol 25); search, active chips, clear-all and empty state pass |
| Resource builder harness | Component (systemd/gecko) and resource pages render metadata, related links and backlinks; category/status presentation attributes present |
| Tracks renderer harness | All 52 public lessons render; 312 exercises with visible prompts; position/pager present; all five exercise types evaluate correctly; hidden widget lab isolated |
| Discord scan | All public occurrences use `VAK8RP43a9`; no obsolete invitation remains |
| CSS syntax balance | 530 opening / 530 closing braces |
| Automated unit/integration tests | Ad-hoc Node DOM harness for catalog/builder; no committed test framework |
| Working tree | Clean after the final Cloud & Infrastructure commit |

The codebase remains small and readable: a single stylesheet, a handful of vanilla JavaScript
modules, generated HTML shells and Python authoring tools. There is no runtime dependency graph to
manage and no build artifact to drift.

---

## 7. Current technical debt, ranked

1. **Remaining content debt** — Digital Fundamentals (6 lessons), Programming Foundations (12 lessons), Operating Systems & Linux (12 lessons), Computer Networking (12 lessons) and Cloud & Infrastructure (10 lessons) are complete. The 13-Track/144-lesson curriculum and phased delivery plan are documented in `TRACKS-CURRICULUM.md` and `ROADMAP.md` §1.1; eight Tracks remain planned (Phase 4 Web Development is next).
2. **Reference debt** — 392 undocumented component/relation targets remain inert (core components documented).
3. **Discovery debt** — no progress, no curated paths, weak cross-linking between Tracks and Library;
   the 818-value tag filter still needs scrolling rather than search.
4. **Validation debt** — Library and Tracks validators exist, but there is no CI or committed unit-test framework;
   dynamic catalog and Tracks interaction still need manual browser passes.
5. **Performance debt** — full-corpus catalog fetch.
6. **Privacy polish** — external fonts, no offline story.
7. **Housekeeping** — unused preview file, test fixtures still routable, legacy relation keys.

---

## 8. Document history

- **2026-12-16** — Cloud & Infrastructure (Phase 11 / M9) completed: 10 lessons, 75 exercises, provider-neutral cloud architecture content, official NIST/tooling/provider-example sources, safe read-only versus local-lab/conceptual guidance and the Cloud Infrastructure Capstone. Sourced `opentofu`, `kubernetes`, `ansible` and `prometheus` Library references added, raising the catalog to 269 entries / 52 public lessons across 5 Tracks. Existing Tracks, renderer contracts and D5/D6 behaviour preserved.
- **2026-12-16** — Phase 3 Computer Networking completed: 12 lessons, 79 exercises, layered protocol/subnet/routing/TLS/troubleshooting content, official RFC/IANA/vendor documentation sources, safe owned-lab and read-only command guidance, and the Small Network Design and Troubleshooting Portfolio final project. Sourced `tcp-ip` and `dhcp` Library references added, raising the catalog to 265 entries / 42 public lessons across 4 Tracks. Existing Tracks, renderer contracts and D5/D6 behaviour preserved.
- **2026-12-16** — Phase 2 Operating Systems & Linux completed: 12 lessons, 76 exercises, safe Linux command labs, official lesson sources and Linux System Workshop workspace runbook project; sourced GNU Bash Library reference added, raising the catalog to 263 entries / 30 public lessons. Existing Tracks, renderer contracts and D5/D6 behaviour preserved.
- **2026-12-15** — M6 completed: Tracks foundation cleanup (prompts, focus, provenance/schema-version contract, restored Digital Fundamentals blocks, Tracks validator) and Programming Foundations implemented with 12 lessons, 65 exercises, Study Session Log project and sourced Python Library entry. Generated shells refreshed to 262 Library entries / 18 lessons.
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
