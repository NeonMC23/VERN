# VΞRN — Definitive Tracks Curriculum

**Status:** curriculum architecture specification — 2026-12-15 (implementation status updated 2026-12-16)
**Repository convention:** documentation lives at the repository root; this file is the Tracks curriculum index and detailed specification.  
**Companion documents:** [ROADMAP.md](ROADMAP.md) (phased delivery), [ARCHITECTURE.md](ARCHITECTURE.md) (engine constraints), [TEST_PLAN.md](TEST_PLAN.md) (validation), [PROJECT_STATUS.md](PROJECT_STATUS.md) (current implementation), [RESOURCE_INVENTORY.md](RESOURCE_INVENTORY.md) (existing assets), [TRACKS-WIDGET-DESIGN.md](TRACKS-WIDGET-DESIGN.md) (frozen widget contract).

> **Scope note (updated 2026-12-16):** this curriculum began as a documentation-only architecture mission. Phases 1–3 and Phase 11 have since implemented Programming Foundations, Operating Systems & Linux and Computer Networking with twelve lessons each and Cloud & Infrastructure with ten lessons, while preserving the original seed IDs and stable Track/lesson IDs. This document contains the authoritative Track specifications; the implemented/planned status per Track is recorded below and in [PROJECT_STATUS.md](PROJECT_STATUS.md).

---

## 1. Purpose and status of the portfolio

VΞRN is a privacy-first, static knowledge platform. The Tracks curriculum introduces beginners to the major areas of computing and digital technology, then develops practical understanding to a solid intermediate level. It is broader than a programming course: it covers digital foundations, software and algorithms, systems and infrastructure, data, security and privacy, AI, and electronics/embedded systems.

The portfolio contains **four families and thirteen Tracks**. Status labels in this document are precise:

- **Implemented** — the Track exists in `data/tracks/index.json` and its lessons are real, renderable content.
- **Seed** — the Track exists with stable public IDs, but its current lessons are short starters; the full curriculum below is a future implementation plan.
- **Planned** — the Track does not exist in the public manifest yet. Its ID and lessons below are proposals for future implementation, not current routes.
- **Development fixture** — `widget-lab` is hidden manual-test content and is **not** part of the curriculum.

| # | Family | Stable Track ID | Official title | Status | Lessons | Estimated effort |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Foundations | `digital-fundamentals` | Digital Fundamentals | **Implemented** | 6 | 4–6 hours |
| 2 | Foundations | `programming` | Programming Foundations | **Implemented** | 12 | 12–16 hours |
| 3 | Foundations | `algorithms-data-structures` | Algorithms & Data Structures | **Planned** | 11 | 14–18 hours |
| 4 | Systems & Infrastructure | `computer-architecture` | Computer Architecture & Digital Systems | **Planned** | 12 | 12–16 hours |
| 5 | Systems & Infrastructure | `operating-systems-linux` | Operating Systems & Linux | **Implemented** | 12 | 14–18 hours |
| 6 | Systems & Infrastructure | `computer-networking` | Computer Networking | **Implemented** | 12 | 14–18 hours |
| 7 | Systems & Infrastructure | `cloud-infrastructure` | Cloud & Infrastructure | **Implemented** | 10 | 12–16 hours |
| 8 | Software & Data | `web-development` | Web Development | **Planned** | 12 | 15–20 hours |
| 9 | Software & Data | `software-engineering` | Software Engineering | **Planned** | 11 | 12–16 hours |
| 10 | Software & Data | `data-databases` | Data & Databases | **Planned** | 11 | 12–16 hours |
| 11 | Specialized Domains | `cybersecurity-privacy` | Cybersecurity & Privacy | **Planned** | 12 | 14–18 hours |
| 12 | Specialized Domains | `artificial-intelligence` | Artificial Intelligence Foundations | **Planned** | 11 | 12–16 hours |
| 13 | Specialized Domains | `electronics-embedded-systems` | Electronics & Embedded Systems | **Planned** | 12 | 14–18 hours |

**Total lesson count: 144 across 13 Tracks** (52 implemented across Digital Fundamentals, Programming Foundations, Operating Systems & Linux, Computer Networking and Cloud & Infrastructure; 92 planned lesson specifications await future phases).

### Current implementation versus proposed curriculum

Five public Tracks are complete today: **Digital Fundamentals** (six lessons), **Programming Foundations** (twelve lessons, including the Study Session Log project), **Operating Systems & Linux** (twelve lessons, including the Linux workspace administration runbook project), **Computer Networking** (twelve lessons, including the Small Network Design and Troubleshooting Portfolio) and **Cloud & Infrastructure** (ten lessons, including the provider-neutral Cloud Infrastructure Capstone). All use objectives, worked explanations, examples, interactive checks, recaps and transitions. The remaining eight Tracks are planned architecture until future phases implement them. This document remains the curriculum specification for maintenance and future authoring rather than a substitute for lesson or project files.

### Track ID and route conventions

- Track IDs and lesson IDs use lowercase letters, digits and single hyphens (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), matching the router and Library conventions.
- Existing stable IDs must never be renamed: `digital-fundamentals`, `programming`, and all current lesson IDs in those Tracks.
- Proposed IDs in this document are reserved by convention; once published they become stable.
- The public manifest title for track `programming` is now **Programming Foundations**; the track ID `programming` and the original lesson IDs `what-is-programming` and `variables` remain stable.
- A Track is a sequence of lessons, not a new route family. Lessons stay at `#track-id/lesson-id` and continue to be lazy-loaded from `data/tracks/<track-id>/<lesson-id>.json` (or the manifest's `file` path).

---

## 2. Educational principles and curriculum standards

### 2.1 Core principles

1. **Beginner-friendly** — each lesson introduces vocabulary before using it and never assumes unexplained technical knowledge.
2. **Progressive** — concepts build from concrete examples to abstractions, with difficulty increasing within and across lessons.
3. **Complete** — essential foundations are included even when that makes a Track longer; lesson counts are educational, not arbitrary.
4. **Practical** — every lesson includes examples and application; every Track ends in a meaningful project, investigation or design activity.
5. **Accurate** — distinguish established facts, implementation details and simplified teaching models. State when a model is useful but incomplete (for example OSI vs TCP/IP, fetch–decode–execute, relational models vs physical storage, or “neural network” vs general intelligence).
6. **Connected** — explicitly link ideas within a Track, across Tracks and to Library references. A connection is a short explanation or boundary note, not a repeated lesson.
7. **Non-repetitive** — each concept has a canonical home for in-depth teaching; other Tracks recap only what they need and apply it.
8. **Independent where possible** — only include a required prerequisite when the target Track genuinely assumes mastery; otherwise use recommended or optional related knowledge.
9. **Maintainable** — stable IDs, consistent lesson sections, reusable exercise formats and explicit implementation notes make future authoring predictable.

### 2.2 Difficulty and effort conventions

| Label | Meaning in this curriculum |
| --- | --- |
| **Beginner → Foundational** | No prior knowledge assumed; exit means the learner can explain core concepts, apply them with guidance and complete small structured tasks. |
| **Beginner → Intermediate** | Begins accessibly, but builds toward designing, diagnosing or building non-trivial small systems independently by the end. |
| **Foundational → Intermediate** | A small amount of prior familiarity or one required foundation Track is assumed; exit means solid independent intermediate work in the domain. |
| **Intermediate** | Requires named prerequisite Tracks; exit means designing and evaluating a small system or investigation with justified trade-offs. |

**Effort assumptions:** estimates cover reading, worked examples, interactive exercises and the Track's final project for a self-directed learner. They are planning ranges, not credit hours or tracked time. VΞRN does not store progress, timers or completion state, so estimates are advisory. A standard lesson is roughly 20–35 minutes of active study; a project adds 1–4 hours depending on the Track.

### 2.3 Reusable lesson design standard

Every future lesson should normally contain, in a clear heading structure:

1. **Learning objectives** — two to five observable outcomes using verbs such as explain, trace, classify, calculate, design, debug or evaluate.
2. **Prerequisites or knowledge reminder** — either a brief reminder of relevant prior concepts or a callout naming what is assumed.
3. **Why it matters / introduction** — a concrete problem or real system that motivates the topic.
4. **Progressive core explanations** — a small number of coherent concepts, from concrete to formal; definitions introduced before use.
5. **Concrete examples / demonstrations** — worked traces, short code snippets, tables, diagrams or comparisons; label simplifications explicitly.
6. **Exercises and feedback** — at least two checks distributed through the lesson, using formats that test previously taught material and give explanatory feedback.
7. **Recap** — concise synthesis of the essential ideas, not a fresh topic.
8. **Meaningful transition** — name what was learned and how the next lesson extends it; the final lesson transitions to the project and related Tracks.

Recommended progression within a lesson and across a Track: **Discover → Understand → Observe → Practice → Build → Connect**. Theoretical and design-oriented lessons may substitute a worked investigation or case study for “Build”, but still require active practice.

### 2.4 Exercise and media constraints of the current engine

Curriculum activities must fit the **frozen renderer** (`assets/js/tracks/tracks-renderer.js`). The engine supports:

| Category | Supported formats | Constraints |
| --- | --- | --- |
| Leaf blocks | `heading`, `text`, `code`, `list`, `definition`, `table`, `quote`, `image` | Inline text supports strings, `inline_code`, `strong`, `emphasis`, `link`. Links use HTTP(S), with localhost HTTP allowed; JSON is rendered as text, never HTML. Images must be repository-hosted media with alt text and optional caption. |
| Containers | `callout`, `accordion`, `tabs`, `steps` | Containers accept **leaf blocks only**; containers cannot nest inside containers. |
| Exercises | `choice` (single/multiple, option feedback), `text_input` (`exact`, `ci`, `numeric` with optional tolerance, `contains`), `fill_blank` (inline blanks; exact default), `matching`, `ordering` | Exercises are top-level only and may carry a leaf-only `stem`. State is transient and never stored or transmitted. |
| Not available | Free-form essay grading, code execution, file upload, drag-and-drop, persistent scoring, per-question analytics, branching lesson paths | Do not plan lessons that require these. Use guided `steps`/`code` demonstrations, self-check lists and project rubrics instead; document the limitation rather than changing the engine in this mission. |

Exercise design rules:

- Every auto-checked exercise must be answerable from prior or current lesson content; avoid trivia and trick wording.
- Use `choice`/`matching` for recognition and classification, `ordering` for processes and sequences, `fill_blank` for syntax/terminology with short deterministic answers, `text_input` sparingly with explicit accepted answers (or `contains` for a named key idea), and `numeric` for calculations.
- For code, use short `code` examples, `fill_blank` for one or two syntactic slots, `ordering` for execution order, and `choice` for predicting output. Never imply that code is executed by the platform.
- Practical activities and final projects are authored as clear `steps`, checklists, code/design templates and **self-assessment criteria**. The platform can present them and provide model checks, but it cannot grade submitted files or remember progress.
- Each lesson should include a recall check from an earlier lesson and a current-concept application check; exercises must not assume a later lesson's vocabulary.

### 2.5 Vocabulary, examples, diagrams and sources

- **Vocabulary:** the first use in a lesson gives a plain-language definition; later lessons reuse the same term consistently. Keep a short per-lesson vocabulary list in the authored JSON as `definition` blocks or explicit text. Terms defined in the shared-concept table (§3) must keep the canonical meaning.
- **Examples:** prefer concrete, inspectable artifacts (a Python snippet, a URL, a subnet calculation, a table, a trace) over abstract assertions. If a simplification is used, label it as a teaching model.
- **Diagrams:** schematic ASCII/tables or repository-hosted SVG media can clarify flows; every image needs meaningful alt text, caption and credit where applicable. Do not rely on colour alone.
- **Sources and accuracy:** future lesson implementation should cite authoritative official documentation or specifications (for example RFCs, vendor-neutral standards, official manual pages) in `link` inline elements or Library references. Avoid unverified claims, mutable marketing statements and unsourced statistics. When a topic changes quickly (AI, cloud, security), include a “last reviewed” editorial note in the lesson metadata or source list.
- **Accessibility and privacy:** descriptive headings, readable code contrast, no time limits, no tracking and no external account requirement. Activities should be completable with local tools or paper; optional online tools must never be required silently.

### 2.6 Current manifest metadata limitation (future recommendation)

The current track manifest normalises only `id`, `name`, `description`, `order`, `lessons[]` and development flags; each lesson entry currently carries `id`, `title`, `description`, `order` and `file`. The Tracks data layer discards unknown fields, and the renderer does not display prerequisites, difficulty, effort or outcomes. Therefore this document records those fields as **curriculum architecture metadata**, not as a claim that they are rendered today.

Future implementation should extend manifest/lesson metadata only after an explicit, backward-compatible renderer and data-layer change: optional `family`, `level`, `estimated_minutes`, `prerequisites`, `outcomes`, `status` and `version`/`reviewed` fields could be added later. Until then, implementers should place prerequisite reminders and objectives inside lesson content (as Digital Fundamentals does) and avoid adding public empty Tracks or changing the engine in a content mission.

---

## 3. Shared concepts and canonical teaching locations

This table prevents duplicated in-depth teaching. The **canonical owner** is the Track responsible for the full explanation and practice; other Tracks may include a short reminder or apply the idea in context.

| Shared concept | Canonical owner (in-depth) | Other Tracks: recap or application only | Notes |
| --- | --- | --- | --- |
| Digital representation, bits/bytes and survey of hardware/software/data | `computer-architecture` | `digital-fundamentals` introduces the survey; `programming` uses values; `electronics-embedded-systems` applies signals and data representation | Digital Fundamentals is the beginner map; Architecture teaches number bases and representation formally. |
| Boolean logic, gates and digital circuits | `computer-architecture` (abstract logic) and `electronics-embedded-systems` (physical circuits) | `operating-systems-linux` and `programming` use binary/conditions without reteaching gates | Architecture owns truth tables and CPU use; Electronics owns voltage, components and circuit implementation. |
| CPU, instruction cycle, memory hierarchy and I/O | `computer-architecture` | `digital-fundamentals` previews; `operating-systems-linux` applies to virtual memory/scheduling; `cloud-infrastructure` uses virtualisation; `electronics-embedded-systems` applies microcontrollers | Keep hardware mechanisms in Architecture; OS owns resource management abstractions. |
| Programming constructs in Python (values, variables, control flow, functions, collections, errors, files) | `programming` | `algorithms-data-structures` assumes Python fluency; `web-development` recaps JavaScript syntax; `software-engineering` applies practices; `artificial-intelligence` assumes Python; `electronics-embedded-systems` applies concepts to embedded C-like code | Do not teach a second introductory programming course inside other Tracks. Language-specific syntax still gets a focused application lesson where needed. |
| Algorithm analysis, complexity and core data structures | `algorithms-data-structures` | `programming` introduces basic lists/dictionaries; `data-databases` applies indexes; `artificial-intelligence` applies complexity/collections; `cloud-infrastructure` applies scaling trade-offs | Programming teaches how to use collections; Algorithms teaches why/when and asymptotic cost. |
| Operating system processes, threads, memory, filesystems, permissions, shell and services | `operating-systems-linux` | `digital-fundamentals` previews; `computer-networking` uses sockets/services; `web-development` uses local files and processes; `cybersecurity-privacy` applies hardening; `cloud-infrastructure` builds on Linux administration | OS Track owns kernel/process/memory depth; other Tracks refer back rather than redefining. |
| Network layers, Ethernet, IP addressing/subnets, routing, TCP/UDP, ports, DNS/DHCP, TLS placement | `computer-networking` | `digital-fundamentals` previews Internet/DNS/Web; `web-development` applies HTTP/HTTPS; `cybersecurity-privacy` defends networks; `cloud-infrastructure` designs virtual networks; `electronics-embedded-systems` introduces device buses/IP connectivity only as needed | Web Development teaches browser-facing HTTP, not subnetting; Cybersecurity recaps network layers before attacks. |
| Web platform: HTML, CSS, responsive/accessibility, DOM/events, forms, HTTP APIs, JSON, browser security basics | `web-development` | `digital-fundamentals` previews Web; `software-engineering` uses a web project as delivery context; `cybersecurity-privacy` owns in-depth web security; `artificial-intelligence` may consume APIs | Web Development owns building pages; Cybersecurity owns vulnerability analysis and defence. |
| Version control, requirements, design, testing, refactoring, documentation and collaboration | `software-engineering` | `programming` uses simple project folders and may mention Git; `web-development` uses a repository workflow; `cloud-infrastructure` applies IaC/review; every Track uses documentation practices | Git is introduced in Programming only as a tool mention; systematic engineering practice is owned by Software Engineering. |
| Data modelling, relational tables/keys, SQL, joins, aggregation, transactions, indexes, integrity | `data-databases` | `web-development` uses JSON/APIs; `cloud-infrastructure` applies storage/backups; `artificial-intelligence` uses datasets/features; `cybersecurity-privacy` applies access control and data protection | Data Track owns relational depth; other Tracks do not reteach SQL joins. |
| Security, privacy and anonymity distinctions; threat modelling, authentication, access control, cryptography, network/web/OS security, privacy protection | `cybersecurity-privacy` | `digital-fundamentals` introduces vocabulary; `operating-systems-linux` applies permissions/hardening; `computer-networking` applies TLS/VPN/firewall; `web-development` applies secure coding basics; `cloud-infrastructure` applies shared responsibility; `artificial-intelligence` applies responsible AI/privacy | Every Track includes only the security practices it needs; canonical depth belongs to Cybersecurity & Privacy. |
| Cloud service models, virtualisation, containers, distributed storage, deployment, operations, monitoring, reliability, scaling | `cloud-infrastructure` | `operating-systems-linux` previews virtualisation/containers; `computer-networking` provides network foundations; `software-engineering` applies delivery/testing; `data-databases` applies backups/replication; `cybersecurity-privacy` applies cloud threat models | Cloud Track owns operational architecture and trade-offs. |
| AI/ML problem framing, data/features, supervised/unsupervised learning, neural networks, language models, evaluation, responsible AI | `artificial-intelligence` | `programming` provides Python; `algorithms-data-structures` provides search/complexity; `data-databases` provides data discipline; `cybersecurity-privacy` provides security/privacy frameworks; `web-development` may build an interface | AI Track embeds essential applied mathematics because no standalone mathematics Track exists (gap noted in §8). |
| Electricity, electronic components, analog/digital signals, circuits, microcontrollers, sensors, embedded protocols and firmware | `electronics-embedded-systems` | `computer-architecture` teaches abstract gates/CPU; `programming` supplies control-flow concepts; `computer-networking` supplies IP/TCP context for connected devices | Electronics owns physical circuits and embedded implementation; it must not reteach general networking or OS theory. |
| Problem decomposition, algorithmic thinking and debugging habits | `algorithms-data-structures` (algorithmic reasoning) and `software-engineering` (engineering debugging process); `programming` introduces both at beginner level | All Tracks apply decomposition/debugging in context | Three levels are intentional: Programming introduces, Algorithms deepens reasoning, Software Engineering formalises team/process practice. |

### 3.1 Potential duplication watch-list

- **Binary numbers and two's complement** appear in Digital Fundamentals (preview), Computer Architecture (canonical), Programming (integer behaviour), and Electronics (logic/signals). Only Architecture and Electronics need worked binary arithmetic; Programming uses it only to explain values/limits, and Digital Fundamentals remains conceptual.
- **HTTP/TLS/DNS** appear in Digital Fundamentals, Web Development, Networking, Cloud and Cybersecurity. Networking owns protocols, Web owns browser/API use, Cybersecurity owns attacks/defence, Cloud owns infrastructure exposure; each later Track recaps in a short callout.
- **Processes, files and permissions** appear in Digital Fundamentals, OS, Web, Cloud, Cybersecurity and Software Engineering. Only OS teaches process states, scheduling, virtual memory and permission models in depth.
- **Git** appears in Software Engineering as a full workflow, with brief tool mentions in Programming/Web projects. Do not duplicate branch/merge theory elsewhere.
- **Data structures** appear in Programming (use lists/dicts), Algorithms (analyse/design), Data (indexes/tables), AI (tensors/feature matrices) and Cloud (scaling). Only Algorithms teaches implementation and complexity.
- **AI math** is intentionally embedded in AI rather than repeated elsewhere; Algorithms and Data provide only the discrete logic they need.

### 3.2 Known knowledge gaps between Tracks

1. **No standalone mathematics Track** for algebra, probability/statistics, discrete mathematics or linear algebra. The current portfolio embeds the needed intuition in `algorithms-data-structures` and `artificial-intelligence`, with basic arithmetic in architecture/electronics/data. A future “Mathematics for Computing” Track or shared math modules is recommended; it must not silently become a hidden prerequisite until authored.
2. **No dedicated hardware lab/cloud account path.** Electronics and Cloud projects must offer paper/local/simulator options and never require paid accounts or silent external services.
3. **No persistent assessment or progress model.** Projects are self-guided with rubrics; future progress/tracking requires a separate privacy-preserving decision and must not be added implicitly here.
4. **No formal English/academic-writing Track.** Documentation standard in Software Engineering covers technical communication only.
5. **Fast-moving domains** (AI, security, cloud) need explicit review dates and source maintenance; this is an editorial risk, not a prerequisite gap.

---

## 4. Cross-Track dependency and relationship model

### 4.1 Required prerequisite graph

Required edges are deliberately minimal and form a **directed acyclic graph** (no cycles). Recommended and related edges are listed separately and never create a hidden prerequisite chain.

```text
programming ──required──► algorithms-data-structures
programming ──required──► software-engineering
programming ──required──► artificial-intelligence
programming ──required──► electronics-embedded-systems
operating-systems-linux ──required──► cloud-infrastructure
computer-networking ──required──► cloud-infrastructure
```

All other Tracks can be started independently with the recommended knowledge noted in their specifications. In particular, Digital Fundamentals is a valuable orientation but is not a required gate for any Track: Programming starts from first principles, and the systems Tracks either teach their foundations or use recommended preparation.

### 4.2 Full relationship matrix

Relationship types: **Required** (target assumes mastery), **Recommended** (strongly useful preparation, target still teaches or recaps the needed part), **Related** (useful context, both directions or optional enrichment). Direction is stated as source → target; where a relationship is useful in both directions it is marked reciprocal.

| Source Track | Target Track | Type | Concepts that justify the relationship | Direction / note |
| --- | --- | --- | --- | --- |
| `digital-fundamentals` | `programming` | Recommended | Hardware/software/data vocabulary, input-process-output, why instructions execute | One-way; Programming starts independently for complete beginners. |
| `digital-fundamentals` | `computer-architecture` | Recommended | Bits and bytes preview, computer components, CPU/RAM/storage overview | One-way; Architecture teaches binary and logic from scratch. |
| `digital-fundamentals` | `operating-systems-linux` | Recommended | OS layer, processes, files/directories, users/permissions, resource management | One-way; OS Track provides Linux practice from first principles. |
| `digital-fundamentals` | `computer-networking` | Recommended | LAN/Internet, clients/servers, IP addresses, DNS, packets and routing overview | One-way; Networking owns addressing, protocols and troubleshooting depth. |
| `digital-fundamentals` | `web-development` | Recommended | Internet vs Web, URLs, HTTP/HTTPS, browser loading a page | One-way; Web Development owns building with HTML/CSS/JS. |
| `digital-fundamentals` | `cybersecurity-privacy` | Recommended | Security vs privacy vs anonymity, identity/authn/authz, least privilege, encryption preview | One-way; Cybersecurity owns threat models and defence. |
| `digital-fundamentals` | `data-databases` | Recommended | Data as a distinct concept, digital representation, everyday information systems | One-way; Data Track starts with data fundamentals. |
| `programming` | `algorithms-data-structures` | **Required** | Python functions, lists/dicts, loops, conditionals, errors and basic modular code | One-way; Algorithms assumes fluency with the Programming track's language and constructs. |
| `programming` | `software-engineering` | **Required** | Modular functions, errors/debugging, files/modules, a working small program | One-way; Software Engineering assumes a learner can implement and run a small program. |
| `programming` | `artificial-intelligence` | **Required** | Python, functions, collections, files/data handling, testing/debugging habits | One-way; AI Track assumes Python comfort but embeds its own math/data lessons. |
| `programming` | `electronics-embedded-systems` | **Required** | Variables, decisions, loops, functions, data types and program structure | One-way; Embedded introduces C-like/embedded syntax but assumes programming concepts. |
| `programming` | `web-development` | Recommended | Values, control flow, functions, errors; JavaScript lessons adapt these concepts | One-way; Web introduces JavaScript in context, so not required. |
| `programming` | `data-databases` | Recommended | Variables, data types, expressions and logical conditions for data work and APIs | One-way; SQL and modelling start from first principles. |
| `programming` | `cloud-infrastructure` | Recommended | Scripting, files/modules, automation and debugging for infrastructure work | One-way; Cloud's required prerequisites are OS and Networking; scripting is helpful. |
| `algorithms-data-structures` | `artificial-intelligence` | Recommended | Search, complexity, collections, trees/graphs and trade-offs when choosing representations | One-way; AI can be started with Programming alone if data structures are recapped. |
| `algorithms-data-structures` | `data-databases` | Related | Hashing, ordered structures, search and complexity explain indexes and query plans | Reciprocal context; Data owns relational modelling and SQL, Algorithms owns data-structure analysis. |
| `algorithms-data-structures` | `software-engineering` | Related | Complexity and data-structure choice inform design and performance reviews | Reciprocal context; SE does not reteach algorithm internals. |
| `computer-architecture` | `operating-systems-linux` | Recommended | CPU/memory/I/O, caches, privilege and instruction execution context | One-way; OS teaches OS abstractions from first principles. |
| `computer-architecture` | `electronics-embedded-systems` | Recommended | Digital logic, gates, CPU/instruction cycle, memory and buses | One-way; Electronics implements circuits and microcontrollers physically. |
| `computer-architecture` | `cloud-infrastructure` | Related | Virtualisation depends on CPU privilege levels, memory and I/O; hardware refresher only | Reciprocal context via virtualization; Cloud's required prerequisites remain OS + Networking. |
| `operating-systems-linux` | `computer-networking` | Recommended | Processes/sockets, services, local ports, filesystem configuration for network hosts | One-way; Networking does not require Linux administration but benefits from it. |
| `operating-systems-linux` | `software-engineering` | Related | Shell, files, services and environment used in repositories, testing and deployments | Reciprocal workflow context; SE teaches engineering practices. |
| `operating-systems-linux` | `cybersecurity-privacy` | Recommended | Users/groups/permissions, processes/services, hardening, audit/log concepts | One-way; Security teaches threat-driven defence. |
| `operating-systems-linux` | `cloud-infrastructure` | **Required** | Linux administration, processes, filesystems, packages, services, permissions and shell | One-way; Cloud builds on this operational base. |
| `operating-systems-linux` | `electronics-embedded-systems` | Related | OS concepts vs embedded/RTOS constraints, tasks and resource limits | Reciprocal context; Embedded does not require OS Track. |
| `computer-networking` | `cloud-infrastructure` | **Required** | IP addressing/subnets, routing, TCP/UDP ports, DNS, TLS placement and troubleshooting | One-way; Cloud designs virtual networks and distributed services. |
| `computer-networking` | `cybersecurity-privacy` | Recommended | Network layers, protocols/ports, TLS, firewalls, segmentation, traffic analysis | One-way; Security owns threat modelling and attack/defence depth. |
| `computer-networking` | `web-development` | Recommended | HTTP/HTTPS, DNS resolution, TLS and client-server communication context | One-way; Web teaches browser-side building and API use. |
| `computer-networking` | `electronics-embedded-systems` | Related | Connected devices use network stacks; embedded buses (UART/I2C/SPI) differ from Ethernet/IP | Reciprocal boundary note; do not reteach TCP/IP in Embedded. |
| `web-development` | `cybersecurity-privacy` | Related | Same-origin, XSS/CSRF, HTTPS, cookies/tracking, security headers and input handling | Reciprocal context; Web introduces safe basics, Security owns vulnerability/defence depth. |
| `web-development` | `software-engineering` | Recommended | Full web project practice with HTML/CSS/JS, testing, accessibility and maintainability | One-way; SE uses project delivery practices and can apply them to a web app. |
| `web-development` | `data-databases` | Related | Forms, JSON APIs and user data connect browser interaction to persistence | Reciprocal context; Web does not teach SQL or relational design. |
| `software-engineering` | `cloud-infrastructure` | Recommended | Version control, testing, documentation, modular design, CI/CD and code review | One-way; Cloud applies delivery/operations practices; not a required prerequisite. |
| `software-engineering` | `cybersecurity-privacy` | Related | Secure development practices, review, dependency awareness and documentation | Reciprocal context; Security owns threat models and defensive assessment. |
| `software-engineering` | `artificial-intelligence` | Related | Experiment documentation, versioning, reproducible evaluation and responsible limitations | Reciprocal context; AI project can use SE practices. |
| `data-databases` | `artificial-intelligence` | Recommended | Datasets, features, data quality, structured records, privacy and evaluation splits | One-way; AI can use CSV/data files directly if database Track not completed. |
| `data-databases` | `cloud-infrastructure` | Recommended | Distributed storage, backups, replication, durability and data lifecycle trade-offs | One-way; Cloud teaches storage architecture and operations. |
| `data-databases` | `software-engineering` | Related | Schema evolution, migrations, transactions and data-intensive application design | Reciprocal context; SE does not reteach SQL. |
| `cybersecurity-privacy` | `cloud-infrastructure` | Related | Shared responsibility, identity/access, network exposure, logging, backup and incident planning | Reciprocal context; Cloud applies security basics to infrastructure. |
| `cybersecurity-privacy` | `artificial-intelligence` | Related | Privacy, model/data security, misuse, adversarial risks and responsible AI | Reciprocal context; AI Track includes responsible AI; Security Track includes AI-era data protection. |
| `artificial-intelligence` | `cloud-infrastructure` | Related | Model training/inference workloads, storage, serving and cost/scaling considerations | Reciprocal context; Cloud does not assume AI Track. |
| `artificial-intelligence` | `web-development` | Related | Browser/API interfaces for AI features and privacy of user data | Optional application context; neither is a prerequisite for the other. |
| `electronics-embedded-systems` | `computer-networking` | Related | Connected devices need network concepts; embedded teaches device buses and real-time constraints | Reciprocal boundary note; Networking owns IP/TCP depth. |
| `electronics-embedded-systems` | `artificial-intelligence` | Related | Edge inference and sensor data motivate embedded/ML integration; neither requires the other | Optional enrichment; guard against hype and resource limits. |
| `digital-fundamentals` | `software-engineering` | Related | A small program/project motivates why requirements, testing and maintenance matter | Optional bridge; not a prerequisite. |
| `digital-fundamentals` | `cloud-infrastructure` | Related | Internet/Web overview motivates infrastructure; Cloud's required prerequisites are OS + Networking | Optional bridge. |

### 4.3 Prerequisite summary by Track

| Track | Required | Recommended | Optional related | Independent beginner start? |
| --- | --- | --- | --- | --- |
| Digital Fundamentals | None | None | Any curiosity about devices | Yes |
| Programming Foundations | None | Digital Fundamentals | Any prior spreadsheet/calculator use | Yes |
| Algorithms & Data Structures | Programming Foundations | Digital Fundamentals | Basic algebra | No — requires Programming |
| Computer Architecture & Digital Systems | None | Digital Fundamentals | Programming optional for simulation | Yes |
| Operating Systems & Linux | None | Digital Fundamentals; Computer Architecture | Programming helpful for shell scripts | Yes |
| Computer Networking | None | Digital Fundamentals; Operating Systems & Linux | Programming helpful for automation | Yes |
| Cloud & Infrastructure | Operating Systems & Linux; Computer Networking | Programming Foundations; Software Engineering | Data & Databases; Digital Fundamentals | No — two required foundations |
| Web Development | None | Programming Foundations; Computer Networking; Digital Fundamentals | Any visual design interest | Yes, with extra practice if new to code |
| Software Engineering | Programming Foundations | Web Development (project context) | Operating Systems & Linux; Data & Databases | No — requires Programming |
| Data & Databases | None | Programming Foundations; Digital Fundamentals | Software Engineering helpful for migrations | Yes |
| Cybersecurity & Privacy | None | Digital Fundamentals; Operating Systems & Linux; Computer Networking | Web Development; Cloud & Infrastructure | Yes, with recap callouts for OS/networking |
| Artificial Intelligence Foundations | Programming Foundations | Algorithms & Data Structures; Data & Databases | Software Engineering; Cybersecurity & Privacy; Web Development | No — requires Programming |
| Electronics & Embedded Systems | Programming Foundations | Computer Architecture & Digital Systems; Digital Fundamentals | Operating Systems & Linux; Computer Networking | No — requires Programming |

---

## 5. Track specifications

Each specification below contains identity and purpose, explicit prerequisite relationships, the complete lesson sequence, exercise progression, final project/assessment and Library integration. Library IDs are real IDs in `data/library/`; missing resources are listed as recommendations, never invented IDs.

### 5.1 Digital Fundamentals — `digital-fundamentals`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `digital-fundamentals` |
| Official title | Digital Fundamentals |
| Short description | A six-lesson beginner survey of digital systems, computers, operating systems, the Internet, the Web and security/privacy foundations. |
| Family | Foundations |
| Implementation status | **Implemented** — six lessons already render in the public Track. Preserve IDs, filenames and existing content; any future revision should align with the lesson standard without rewriting this mission. |
| Intended audience | Complete beginners, curious non-specialists and learners preparing for any other Track. |
| Difficulty / final level | Beginner → Foundational (broad digital literacy). |
| Estimated study effort | 4–6 hours including the final investigation. |
| Learning purpose | Build a mental map of digital systems: what digital information is, how computers and operating systems work, how the Internet and Web fit together, and why security/privacy matter. |
| Completion outcomes | Explain digital data, hardware/software roles and computer components; describe OS responsibilities and permissions; trace a network request and page load at a high level; distinguish security, privacy and anonymity; use core terminology accurately. |
| In scope | Conceptual survey, everyday examples, vocabulary, relationships between disciplines, safe practical habits. |
| Out of scope | Boolean algebra, CPU design, subnetting, programming, shell administration, cryptography mathematics, offensive security, AI/ML and electronics — these belong to specialist Tracks. |

#### B. Prerequisites

- **Required:** none. A learner can start independently with no technical background.
- **Recommended:** none; curiosity and willingness to use a browser and file explorer are sufficient.
- **Optional related knowledge:** everyday experience with phones, computers or the Web.
- **Taught internally:** every term and concept used by the six lessons, from digital vs analog through authentication and encryption basics.
- **Tracks that should be completed beforehand:** none. This Track is a recommended orientation for many later Tracks, but it is not a required gate.
- **Independent beginner start:** **Yes.**

#### C. Lesson sequence

Future revisions preserve these six lesson IDs, titles and order. Existing lessons are already implemented; the summaries below document their scope and how later implementers keep them aligned with the curriculum.

#### 1.1 Understanding the Digital World
- **ID:** `hardware-and-software` · **Position:** 1 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Explain what makes information digital and distinguish hardware, software and data in a digital system.
- **Core concepts and vocabulary:** digital vs analog, bits and discrete values, hardware, software, data, input → processing → storage → output → communication; examples in phones, cameras, cars and computers. Vocabulary: *digital, hardware, software, data, input, processing, output, storage, communication*.
- **Assumes:** none. **Examples:** taking a photo on a phone; tracing camera → processor → storage → screen/share; comparing a paper note with a digital file.
- **Practice:** existing `choice` on digital information and `matching` of system parts with roles; add a short `ordering` input→processing→storage→output check in a future revision.
- **Outcome → next:** Can identify digital components in familiar devices; next lesson zooms into the computer's internal parts.
- **Library:** `debian`, `linux-from-scratch`, `mozilla-firefox` (concrete system examples for further reading).

#### 1.2 How Computers Work
- **ID:** `how-computers-work` · **Position:** 2 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Identify the CPU, RAM, storage and I/O, and describe how they cooperate to run a program.
- **Core concepts and vocabulary:** processor/CPU, instruction execution cycle in plain language, temporary working memory (RAM) vs persistent storage, input/output, cooperation through buses/communication; opening vs saving a document. Vocabulary: *CPU, instruction, RAM, storage, input/output, persistent, temporary, operating system*.
- **Assumes:** hardware/software/data from 1.1. **Examples:** editing a document before saving; launching a game or browser; comparing RAM workspace to a desk and storage to a filing cabinet (labelled analogy).
- **Practice:** existing `matching`, `choice` (where unsaved changes live) and `fill_blank` on machine roles; add a `steps` trace of opening and saving a file in a future revision.
- **Outcome → next:** Can explain why RAM and storage have different jobs; next lesson explains the operating system that coordinates all components.
- **Library:** `linux-kernel`, `glibc`, `mesa`, `debian`.

#### 1.3 Understanding Operating Systems
- **ID:** `understanding-operating-systems` · **Position:** 3 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Describe how an operating system manages hardware, applications, files, users and resources.
- **Core concepts and vocabulary:** OS as a layer between applications and hardware, program vs process, files/directories/paths, users and permissions, resource sharing; consistent ideas across desktop/phone/server systems. Vocabulary: *operating system, application, process, file, directory, path, user, permission, resource*.
- **Assumes:** CPU/RAM/storage/I/O from 1.2. **Examples:** multiple apps seeming to run simultaneously; saving a file into a folder; a standard user vs administrator prompt.
- **Practice:** existing `choice`, `matching` and `fill_blank`; add a `ordering` open application → process → resource request flow in a future revision.
- **Outcome → next:** Can explain what an OS hides from applications; next lesson moves from one computer to connections between computers.
- **Library:** `debian`, `systemd`, `apt`, `btrfs`, `apparmor`, `linux-kernel`.

#### 1.4 Understanding the Internet
- **ID:** `understanding-the-internet` · **Position:** 4 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Describe networks, clients and servers, IP addresses, DNS, packets and routing at an introductory level.
- **Core concepts and vocabulary:** local network vs Internet, clients/server, IP address, DNS name resolution, packets and routing, protocol; why the Internet and Web are not the same. Vocabulary: *network, Internet, client, server, IP address, DNS, packet, router, protocol*.
- **Assumes:** ordinary computer use and file/OS basics from 1.3. **Examples:** loading a site on a phone or laptop; a message travelling across networks; domain name lookup.
- **Practice:** existing `ordering` DNS resolution steps, `matching` networking terms and `text_input` for DNS; add a `choice` on client/server in a future revision.
- **Outcome → next:** Can outline how data travels between devices; next lesson focuses on the Web service running on top of the Internet.
- **Library:** `dns`, `http`, `tls`, `curl`, `openwrt`, `opnsense`.

#### 1.5 Understanding the Web
- **ID:** `understanding-the-web` · **Position:** 5 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Distinguish Internet and Web, parse a URL, describe HTTP/HTTPS, and trace a browser page load.
- **Core concepts and vocabulary:** websites/pages/browsers, URL parts (scheme, host, path, query, fragment at overview level), HTTP request/response, status basics, HTTPS/TLS as channel protection, browser page-loading sequence; what HTTPS does and does not guarantee. Vocabulary: *Web, website, web page, browser, URL, HTTP, request, response, HTTPS, TLS, encryption*.
- **Assumes:** Internet, DNS and packets from 1.4. **Examples:** breaking down a familiar URL; request/response for a page; address bar lock meaning; loading a page with images and scripts.
- **Practice:** existing `ordering` page load, `choice` on Internet vs Web and `fill_blank` on HTTPS; add a `matching` URL-part check in a future revision.
- **Outcome → next:** Can explain the Web request path in plain language; final lesson asks what can go wrong and how to protect identity, data and privacy.
- **Library:** `http`, `tls`, `mozilla-firefox`, `gecko`, `v8`, `nginx`.

#### 1.6 Digital Security and Privacy Foundations
- **ID:** `digital-security-and-privacy` · **Position:** 6 of 6 · **Status:** Implemented; preserve existing content/ID.
- **Objective:** Distinguish security, privacy and anonymity; explain identity, authentication/authorization, permissions, encryption basics and practical habits.
- **Core concepts and vocabulary:** security vs privacy vs anonymity, digital identity, authentication vs authorization, least privilege, encryption fundamentals, personal data/tracking, practical habits (updates, passwords/managers, MFA, suspicion). Vocabulary: *security, privacy, anonymity, identity, authentication, authorization, permission, least privilege, encryption, personal data, tracking*.
- **Assumes:** OS permissions from 1.3 and HTTPS from 1.5. **Examples:** password sign-in followed by admin-only settings; app permission prompts; public vs private information; why adding a lock icon does not make content truthful.
- **Practice:** existing `choice` (authentication then authorization failure), `matching` security terms and `text_input` on least privilege; add a privacy `choice` in a future revision.
- **Outcome → next:** Completes the survey Track and prepares learners for specialist Tracks; the final investigation below synthesizes all six lessons.
- **Library:** `tls`, `tor-daemon`, `tor-browser`, `tails`, `whonix`, `ublock-origin`, `apparmor`, `bitwarden-browser-extension`.

#### D. Exercise progression

Existing lessons use comprehension (`choice`), classification (`matching`), recall (`fill_blank`) and process ordering (`ordering`) with explanatory feedback. In future maintenance, keep the progression: early lessons use recognition/recall; later lessons add simple applied reasoning (`choice` scenarios for save location, permission failures, page loading) while final lesson scenarios connect security and privacy concepts. All practical habits are presented as short `steps`/checklists; no external account or code execution is required.

#### E. Final project or assessment

**Digital systems investigation** (proposed capstone synthesis; not yet a separate lesson in the implemented course).

- **Objective:** Choose a familiar digital system (a phone photo workflow, a browser login, a school/office network or a smart device) and explain it using all six lessons.
- **Required knowledge:** digital data, hardware/software/data roles, OS processes/files/users, network client/server/IP/DNS, HTTP/HTTPS/Web, security/privacy vocabulary.
- **Expected result:** A one-page system map or diagram plus a short written trace covering: input/processing/storage/output; OS/application roles; network path; Web or service layer; two security controls and two privacy considerations.
- **Skills demonstrated:** system decomposition, accurate vocabulary, tracing relationships across layers, identifying what is simplified and what additional evidence would be needed.
- **Evaluation criteria:** all six layers addressed accurately; terms used correctly; no claim that HTTPS guarantees trustworthy content; at least one distinction between security, privacy and anonymity; clarity for a non-specialist; realistic scope.
- **Optional extensions:** interview a friend about one habit and propose an evidence-based improvement; compare an online vs offline version of the system and identify trust boundaries.
- **Implementation note:** add as an optional synthesis block or final challenge in a future revision of lesson 6 without changing its ID; the platform does not store submissions.

#### F. Library integration

**Existing anchors:** `debian`, `linux-from-scratch`, `linux-kernel`, `glibc`, `mesa`, `systemd`, `apt`, `btrfs`, `apparmor`, `dns`, `http`, `tls`, `curl`, `mozilla-firefox`, `gecko`, `v8`, `nginx`, `openwrt`, `opnsense`, `tor-daemon`, `tor-browser`, `tails`, `whonix`, `ublock-origin`, `bitwarden-browser-extension`. Use these as optional “see it in a real system” links after concepts are taught directly. **Library gaps for future additions:** a beginner-friendly “Python programming” resource is not needed for this Track, but the Library lacks a general “digital literacy” entry; no new entry is required for this mission.

---

### 5.2 Programming Foundations — `programming`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `programming` |
| Official title | Programming Foundations |
| Short description | A beginner Python course from first instructions through functions, collections, files and a small complete program. |
| Family | Foundations |
| Implementation status | **Implemented** — all 12 lessons are public and renderable. The original `what-is-programming` and `variables` seed lessons were expanded in place; their IDs and filenames remain stable. |
| Intended audience | Complete beginners who want to write programs; learners continuing from Digital Fundamentals or starting directly. |
| Difficulty / final level | Beginner → Foundational (Python fluency: can write small structured programs with functions, collections, error handling and files). |
| Estimated study effort | 12–16 hours including the final small program. |
| Learning purpose | Teach one language (Python) as a vehicle for fundamental programming ideas: precise instructions, data, control flow, decomposition, collections, errors, debugging and a complete small program. |
| Completion outcomes | Read and write short Python programs; choose variables and basic types; use conditionals, loops, functions, lists and dictionaries; validate input and handle exceptions; debug with a repeatable method; split code into files/modules; deliver a small command-line program with a README and test checklist. |
| In scope | Python 3 fundamentals, algorithms expressed in code, problem decomposition, debugging, a small text/JSON-file project using standard library only. |
| Out of scope | Advanced algorithms/complexity (Algorithms Track), object-oriented design in depth, concurrency, web frameworks, databases, low-level memory management, C/embedded syntax (Embedded Track) and large-scale software process (Software Engineering Track). |

#### B. Prerequisites

- **Required:** none. A beginner can start independently.
- **Recommended:** Digital Fundamentals (especially hardware/software/data and how computers run instructions) is helpful but not assumed. Basic comfort typing and using a terminal/file editor is helpful.
- **Optional related knowledge:** arithmetic, spreadsheets or simple word problems.
- **Taught internally:** how a program executes, values/variables, types, expressions/operators, input/output, conditions, loops, functions, lists/dicts, exceptions, debugging, files, modules and project structure.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes.** No prior programming language is assumed; Python is the single teaching language.

#### C. Lesson sequence

#### 2.1 What Is Programming?
- **ID:** `what-is-programming` · **Position:** 1 of 12 · **Status:** Implemented — expanded in place; ID/filename preserved.
- **Objective:** Explain what a program is, how an algorithm becomes instructions and why precise, ordered steps matter.
- **Core concepts and vocabulary:** algorithm, program, source code, input/processing/output, syntax, running/executing code, interpreter, comments, bug and iteration. Vocabulary: *algorithm, program, source code, syntax, execute, interpreter, input, output, debug*.
- **Assumes:** none. **Examples:** everyday algorithm (making a sandwich/route) vs unambiguous Python steps; running `print("Hello, VERN")`; predicting output of a 3-line script; observing a syntax error.
- **Practice:** guided `ordering` edit→run→observe→fix; `choice` on algorithm vs program; `fill_blank` for `print("...")`; short `code` examples to read, not execute in the page.
- **Outcome → next:** Can define an algorithm/program and run a tiny script; next stores changing information in variables.
- **Library:** `python`.

#### 2.2 Variables
- **ID:** `variables` · **Position:** 2 of 12 · **Status:** Implemented — expanded in place; ID/filename preserved.
- **Objective:** Use variables to name and update values, and choose meaningful names.
- **Core concepts and vocabulary:** variable, identifier/name, assignment, value, reassignment, expression evaluation order, naming conventions, `print` inspection; why a name represents a value that can change. Vocabulary: *variable, assignment, value, identifier, expression, reassignment*.
- **Assumes:** what a program/instruction is (2.1). **Examples:** storing `name`, `age`, `score`; `score = score + 5` trace; swapping/update mistakes; invalid vs valid names.
- **Practice:** `ordering` assignment evaluation; `choice` predicting output after reassignment; `fill_blank` naming/assigning a variable; guided `text_input` for a meaningful variable name.
- **Outcome → next:** Can trace variable state changes; next classifies the kinds of values variables hold.
- **Library:** `python`.

#### 2.3 Values, Types and Expressions
- **ID:** `values-types-expressions` · **Position:** 3 of 12 · **Status:** Implemented.
- **Objective:** Distinguish core Python value types and use expressions/operators correctly, including conversion and string formatting.
- **Core concepts and vocabulary:** integers, floats, strings, booleans, `None` as a preview; `type()`, literals, operators (`+ - * / // % **`), concatenation vs numeric addition, comparisons, `int()`/`float()`/`str()`, f-string formatting, floating-point approximation awareness. Vocabulary: *integer, float, string, boolean, None, literal, operator, operand, expression, conversion, f-string*.
- **Assumes:** variables and assignment (2.2). **Examples:** price × quantity with float caveat; `"2" + "3"` vs `2 + 3`; `5 / 2` vs `5 // 2`; age calculation from input text; formatting a receipt line.
- **Practice:** `choice` on expression results/types; `fill_blank` for conversion/operator; `text_input` numeric calculation; guided `code` trace of mixed types; short error-prediction check.
- **Outcome → next:** Can choose types and write expressions; next makes programs choose between paths.
- **Library:** `python`.

#### 2.4 Decisions and Logic
- **ID:** `decisions-and-logic` · **Position:** 4 of 12 · **Status:** Implemented.
- **Objective:** Control program flow with boolean expressions, `if`/`elif`/`else` and clear edge-case handling.
- **Core concepts and vocabulary:** truth values, comparison operators, `and`/`or`/`not`, precedence and parentheses, `if`/`elif`/`else`, indentation/blocks, nested decisions vs early clarity, boundary cases, truth tables. Vocabulary: *condition, boolean expression, comparison, logical operator, branch, block, indentation, edge case*.
- **Assumes:** values/types/expressions (2.3). **Examples:** grading bands or ticket price rules; login eligibility check; leap-year/range boundary example; rewriting nested conditions as clearer branches.
- **Practice:** `matching` operators to meanings; `ordering` condition evaluation and branch execution; `choice` on boundary cases; `fill_blank` for `elif`/comparison; guided scenario design.
- **Outcome → next:** Can make programs branch on conditions; next repeats actions over collections and counts.
- **Library:** `python`.

#### 2.5 Loops and Repetition
- **ID:** `loops-and-repetition` · **Position:** 5 of 12 · **Status:** Implemented.
- **Objective:** Use `for` and `while` loops, accumulators and loop control to repeat work reliably.
- **Core concepts and vocabulary:** iteration, `for` over `range`/strings/lists, `while` and termination conditions, accumulator/pattern variables, counters, `break`/`continue` with restraint, infinite-loop diagnosis, tracing loop state. Vocabulary: *loop, iteration, range, accumulator, counter, termination condition, nested loop*.
- **Assumes:** decisions/booleans (2.4) and basic types (2.3). **Examples:** summing 1..n; repeated input until valid sentinel; counting vowels; nested multiplication table with a warning about growth; tracing a `while` that fails to update.
- **Practice:** `ordering` loop execution steps; `choice` on termination/output; `fill_blank` for `for ... in range(...)`; `text_input` numeric trace result; guided `code` conversion from repetition to loop.
- **Outcome → next:** Can automate repetition and trace iterations; next packages reusable logic into functions.
- **Library:** `python`.

#### 2.6 Functions and Reuse
- **ID:** `functions-and-reuse` · **Position:** 6 of 12 · **Status:** Implemented.
- **Objective:** Break a problem into reusable functions with clear parameters, return values and responsibilities.
- **Core concepts and vocabulary:** function definition/call, parameter vs argument, `return` vs `print`, local scope, pure vs side-effecting functions, default parameters and keyword arguments at an introductory level, docstrings, decomposition and naming. Vocabulary: *function, parameter, argument, return value, scope, call, docstring, decomposition*.
- **Assumes:** expressions, decisions and loops (2.3–2.5). **Examples:** `area(width, height)`; `is_valid_score(score)`; refactoring repeated tax calculation; tracing scope with local vs global names; choosing function boundaries.
- **Practice:** `matching` parameter/argument/return; `ordering` call→execute→return; `choice` on `print` vs `return`; `fill_blank` for `def`/return; guided decomposition of a word-count problem.
- **Outcome → next:** Can design small reusable functions; next stores multiple values in lists and sequences.
- **Library:** `python`.

#### 2.7 Lists and Sequences
- **ID:** `lists-and-sequences` · **Position:** 7 of 12 · **Status:** Implemented.
- **Objective:** Store and iterate over ordered collections using list operations, indexing, slicing and mutability awareness.
- **Core concepts and vocabulary:** list, element, index (zero-based), length, append/insert/remove, membership (`in`), iteration, slicing, mutability and aliasing basics, tuples as immutable sequences preview, list vs string, sorting with a clear criterion. Vocabulary: *list, tuple, index, slice, element, append, mutable, immutable, iteration*.
- **Assumes:** loops and functions (2.5–2.6). **Examples:** todo titles or scores list; highest score/min/max/index; updating a list in place vs creating a new one; iterating with `enumerate` preview; slicing a string/list.
- **Practice:** `choice` index/slice result; `ordering` list mutation trace; `fill_blank` for access/append; `text_input` numeric index; guided problem “clean and summarize a list of numbers”.
- **Outcome → next:** Can manage ordered collections; next associates names with values using dictionaries.
- **Library:** `python`.

#### 2.8 Dictionaries and Structured Data
- **ID:** `dictionaries-and-structured-data` · **Position:** 8 of 12 · **Status:** Implemented.
- **Objective:** Model associated data with dictionaries, choose between lists and dictionaries, and read/write nested structures such as simple JSON.
- **Core concepts and vocabulary:** key/value pairs, lookup with `[]` and `.get`, adding/updating/deleting keys, iteration over keys/values/items, nested dictionaries/lists, dictionary vs list trade-offs, JSON as a text interchange format, `json.loads`/`json.dumps` preview. Vocabulary: *dictionary, key, value, mapping, lookup, nested structure, JSON, serialization*.
- **Assumes:** lists and functions (2.6–2.7). **Examples:** student record `{name, scores}`; inventory count dictionary; JSON-like nested note; checking missing keys safely with `.get`; counting word frequencies.
- **Practice:** `matching` data shape to use case; `choice` output of dictionary operations; `fill_blank` for key access/update; `ordering` modify→serialize→read; guided design of a small record.
- **Outcome → next:** Can represent structured records and counts; next handles invalid input and errors gracefully.
- **Library:** `python`.

#### 2.9 Errors and Validation
- **ID:** `errors-and-validation` · **Position:** 9 of 12 · **Status:** Implemented.
- **Objective:** Distinguish syntax/runtime/logic errors and validate input with exceptions and clear messages.
- **Core concepts and vocabulary:** syntax vs runtime vs logic errors, traceback reading, exception, `try`/`except`/`else`/`finally` overview, raising `ValueError`, validating ranges/types/emptiness, fail-fast vs recovery, user-friendly error messages, not hiding every bug with broad `except`. Vocabulary: *error, exception, traceback, validation, raise, catch, fail fast*.
- **Assumes:** functions and structured data (2.6–2.8). **Examples:** converting user text to integer and handling bad input; dividing by zero; validating age/score boundaries; reading an error message to locate the failing line.
- **Practice:** `matching` error categories; `choice` on safest handling; `ordering` stack trace diagnosis; `fill_blank` for `try`/`except ValueError`; guided validation loop with retry limit.
- **Outcome → next:** Can make programs resilient and explain failures; next develops a systematic debugging and testing workflow.
- **Library:** `python`.

#### 2.10 Debugging and Testing
- **ID:** `debugging-and-testing` · **Position:** 10 of 12 · **Status:** Implemented.
- **Objective:** Find and fix defects using a repeatable method, print/inspection, small test cases and edge-case reasoning.
- **Core concepts and vocabulary:** hypothesis-driven debugging, reproduce → isolate → inspect state → fix → retest; print/debugger breakpoints concept, minimal examples, boundary/empty/duplicate cases, assertions, basic test functions (`assert`), test table, regression check; difference between debugging and testing. Vocabulary: *defect, reproduction, breakpoint, assertion, test case, edge case, regression*.
- **Assumes:** errors/validation (2.9) and functions (2.6). **Examples:** buggy average function with empty-list/rounding cases; print tracing of loop counters; writing 4 assertions before fixing; bisecting a long conditional; turning a bug report into a test.
- **Practice:** `ordering` debugging loop; `choice` next diagnostic step; `fill_blank` for assertion/print; `text_input` expected output from a trace; guided test-case table creation.
- **Outcome → next:** Can systematically diagnose and verify small programs; next stores data in files and organises code into modules.
- **Library:** `python`, `git` (optional further reading on versioning a project; software-engineering depth is elsewhere).

#### 2.11 Files and Modules
- **ID:** `files-and-modules` · **Position:** 11 of 12 · **Status:** Implemented.
- **Objective:** Read/write local text/data files safely and split a small program into readable modules.
- **Core concepts and vocabulary:** relative paths and working directory, `open` with `with`, text encoding UTF-8, read/write/append modes, line handling, JSON files with `json`, file-not-found and malformed-data handling, modules/imports, `if __name__ == "__main__":`, project folder layout, simple README. Vocabulary: *path, working directory, file handle, encoding, mode, module, import, entry point*.
- **Assumes:** dictionaries/JSON (2.8), errors (2.9) and functions (2.6). **Examples:** load `notes.json` with fallback copy; save and reload a list of records; split `app.py` into `storage.py` and `main.py`; inspect a path error; verify a round trip.
- **Practice:** `choice` on open modes/path errors; `ordering` load→parse→validate→use→save; `fill_blank` for `with open(...)`; guided file round-trip checklist; short code review checklist.
- **Outcome → next:** Can persist data and organise a multi-file program; the final lesson assembles all skills into a complete small program.
- **Library:** `python`, `git`, `archivebox` (examples of data persistence/archival context).

#### 2.12 Building a Small Python Program
- **ID:** `programming-project` · **Position:** 12 of 12 · **Status:** Implemented.
- **Objective:** Plan, implement, test and explain a small complete command-line program using only standard-library Python.
- **Core concepts and vocabulary:** project brief, input/process/output specification, menu/command loop, data model, functions, file persistence, validation, test checklist, README, iteration and scope control; connecting Python to the next Tracks. Vocabulary: *specification, menu loop, persistence, module, test checklist, acceptance criterion, refactor*.
- **Assumes:** all prior Programming lessons. **Examples:** modelled build of a “Study Session Log” with add/list/summary/remove/clear, JSON file storage and invalid-input handling; sample transcript; incremental milestones; common scope creep.
- **Practice:** guided build milestones with `steps` and code excerpts; `choice` design decisions; `text_input` expected output from a sample transcript; self-check rubric for the final project; no code execution in the page.
- **Outcome → next:** Completes Programming Foundations with a working small program; next can continue to Algorithms, Web Development, Software Engineering, Data, AI or Embedded depending on interest.
- **Library:** `python`, `git` (recommended further reading for version control after completion).

#### D. Exercise progression

- **Basic comprehension:** 2.1–2.3 use `choice`, `matching` and `text_input` to recognise program structure, values and types.
- **Concept application:** 2.3–2.6 use expression/type prediction, `fill_blank` for syntax and `ordering` for evaluation/branch/loop flow.
- **Guided problem solving:** 2.6–2.9 guide decompositions and traces with code stems, worked examples and self-check checklists.
- **Independent problem solving:** 2.9–2.11 provide bug hunts, test-case design and a file round-trip challenge with hints available through `accordion`.
- **Practical construction:** 2.12 uses `steps`, `code`, `table`, `callout` and a project rubric; the engine cannot execute code, so learners run Python locally and self-verify against expected transcripts. Use all five exercise types across the Track, including at least one `fill_blank` and `ordering` in real lessons as required by the roadmap.

#### E. Final project or assessment

**Study Session Log** — a small local command-line Python program.

- **Objective:** Build a menu-driven program that records study sessions (topic, minutes, optional note) in a local JSON file, validates input, lists sessions, computes a total and supports deleting an entry.
- **Required knowledge:** variables/types, expressions, decisions, loops, functions, lists/dicts, validation/exceptions, files/JSON, modules, debugging/testing.
- **Expected result:** A small project folder with `main.py`, a helper module (for example `storage.py` or `validation.py`), `sessions.json` created at runtime, a README with run instructions and a test checklist/transcript showing add/list/summary/delete/invalid input.
- **Skills demonstrated:** requirements-to-code translation, decomposition, data modelling, input validation, file persistence, testing and explanation.
- **Evaluation criteria:** program runs from a clean folder with standard Python (no third-party packages); all five commands work; malformed/corrupt JSON is handled with a clear message; functions are small and named clearly; at least four edge cases tested; README lets another beginner run it; no silent data loss.
- **Optional extensions:** filter sessions by topic/date; export a simple text summary; add unit tests with `unittest`; add a “show last 7 days” report; after completing Software Engineering, migrate it into a Git repository with issues and tests.

#### F. Library integration

**Existing anchors:** `python` (official Python reference added for this Track), `git` (version control and project history), `archivebox` (archival/persistence context), `curl` (optional later API interaction preview). Every Programming lesson teaches its concepts directly and links to the Python reference where helpful; the Library no longer lacks a Python entry. Other future recommendations: a concise **debugging** concept resource only after research; no links should replace direct teaching.

---

### 5.3 Algorithms & Data Structures — `algorithms-data-structures`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `algorithms-data-structures` |
| Official title | Algorithms & Data Structures |
| Short description | A practical introduction to algorithmic reasoning, complexity and core data structures using Python. |
| Family | Foundations |
| Implementation status | **Planned** |
| Intended audience | Learners who can write basic Python programs and want to reason about efficient solutions and choose data structures deliberately. |
| Difficulty / final level | Foundational → Intermediate (requires Programming; exits able to design, analyse and implement small algorithms using standard data structures). |
| Estimated study effort | 14–18 hours including project and analysis practice. |
| Learning purpose | Develop algorithmic thinking, reason about correctness and growth, and implement/trace core data structures and search/sort/graph techniques in Python. |
| Completion outcomes | Decompose problems; estimate time/space complexity informally; implement and compare linear/binary search, elementary sorts, recursion, stacks/queues, hash maps/sets, linked lists, trees and graph traversals; select a data structure with justification; evaluate solutions against inputs and constraints. |
| In scope | Pseudocode/Python implementations, trace tables, Big-O intuition, correctness reasoning, trade-offs, small algorithmic design challenges. |
| Out of scope | Formal proof-heavy algorithms theory, competitive programming tricks, advanced graph algorithms (flow, advanced shortest paths beyond overview), machine-learning optimisation, systems scheduling (OS Track) and low-level memory layout (Architecture Track). |

#### B. Prerequisites

- **Required:** Programming Foundations (`programming`) — variables, types, decisions, loops, functions, lists, dictionaries, errors and testing mindset.
- **Recommended:** Digital Fundamentals (general systems context) and comfort with basic algebra/exponents.
- **Optional related knowledge:** Any prior experience with puzzles, spreadsheet sorting/filtering or mathematical sequences.
- **Taught internally:** algorithmic decomposition, pseudo-code/loop invariants at an intuitive level, Big-O growth, searching/sorting, recursion, stacks/queues, hash maps/sets, linked structures, trees and graph traversal; Python syntax is recapped only as needed, not re-taught from zero.
- **Tracks that should be completed beforehand:** `programming`.
- **Independent beginner start:** **No** — required Programming Foundations.

#### C. Lesson sequence

#### 3.1 Algorithmic Thinking
- **ID:** `algorithmic-thinking` · **Position:** 1 of 11 · **Status:** Planned.
- **Objective:** Turn an ambiguous problem into precise inputs, outputs, steps, constraints and test cases.
- **Core concepts and vocabulary:** problem specification, input/output, assumptions, decomposition, pseudocode, sequencing/selection/iteration, correctness (meets spec on all valid inputs), edge cases, trade-offs between simple and clever solutions. Vocabulary: *algorithm, specification, input/output, pseudocode, decomposition, correctness, edge case, constraint*.
- **Assumes:** Programming constructs. **Examples:** find the largest score; find duplicates; plan a locker-assignment rule; compare two valid recipes; expose an unstated assumption about empty input.
- **Practice:** `ordering` algorithm steps; `choice` on missing constraint; `matching` problem to suitable approach; guided decomposition + test-table task.
- **Outcome → next:** Can specify a problem before coding; next measures why one correct algorithm may be better than another.
- **Library:** `searxng` (example of a practical search/indexing system), `web-platform-tests` (specification/test mindset context).

#### 3.2 Measuring Algorithm Cost
- **ID:** `measuring-algorithm-cost` · **Position:** 2 of 11 · **Status:** Planned.
- **Objective:** Compare algorithms using input size, operation counts, Big-O growth intuition and space trade-offs.
- **Core concepts and vocabulary:** input size `n`, best/worst/average cases, dominant terms, constants, Big-O notation intuition (O(1), O(log n), O(n), O(n log n), O(n²)), space complexity, why benchmarks are noisy, choosing based on constraints. Vocabulary: *time complexity, space complexity, Big-O, worst case, input size, growth rate*.
- **Assumes:** algorithms/specification (3.1) and loops/functions from Programming. **Examples:** counting comparisons in linear search vs constant lookup; nested loop table; hand growth table for n=10/100/1000; identifying dominant term in `3n² + 5n + 2`.
- **Practice:** `matching` patterns to Big-O; `text_input` numeric operation-count trace; `choice` on dominant term/worst case; `ordering` growth rates; guided “estimate before measuring” mini-investigation.
- **Outcome → next:** Can explain why algorithm choice matters at scale; next searches ordered and unordered data.
- **Library:** `searxng`, `unbound` (caching/search performance context).

#### 3.3 Arrays, Lists and Searching
- **ID:** `arrays-and-searching` · **Position:** 3 of 11 · **Status:** Planned.
- **Objective:** Represent sequential data and implement linear search and binary search with correct preconditions.
- **Core concepts and vocabulary:** array/list contiguous ordering, indexing, traversal, linear search, sorted order, binary search midpoint and halving, loop invariant intuition, duplicates/first-occurrence, return conventions. Vocabulary: *linear search, binary search, midpoint, sorted precondition, index, invariant, comparison count*.
- **Assumes:** algorithm cost (3.2) and Python lists from Programming. **Examples:** search a contact list; trace binary search on 10 sorted numbers; show binary search fails on unsorted data; count comparisons; compare with Python `in`/`index`.
- **Practice:** `ordering` binary-search steps; `choice` on midpoint/loop termination; `fill_blank` for `low`/`high`/`mid` update; `text_input` return value after trace; guided implementation checklist.
- **Outcome → next:** Can choose linear vs binary search and justify; next explores arranging data into sorted order.
- **Library:** `searxng`, `git` (ordered history/search concepts later).

#### 3.4 Elementary Sorting
- **ID:** `elementary-sorting` · **Position:** 4 of 11 · **Status:** Planned.
- **Objective:** Trace and compare selection sort, insertion sort and bubble sort, and understand when simpler sorts suffice.
- **Core concepts and vocabulary:** sorted invariant, in-place vs new list, comparisons and swaps, selection sort (choose minimum), insertion sort (insert into sorted prefix), bubble sort (adjacent swaps), stability concept preview, why O(n²) algorithms are taught before efficient sorts. Vocabulary: *sort, comparison, swap, selection sort, insertion sort, bubble sort, stability*.
- **Assumes:** loops, lists, searching (2.7, 3.3) and cost (3.2). **Examples:** trace [5, 2, 4, 1] through each sort; count comparisons/swaps; identify early termination in bubble sort; sort a small table by multiple keys.
- **Practice:** `ordering` pass-by-pass trace; `choice` on state after one pass; `fill_blank` for swap/compare; `text_input` numeric comparison count; guided code-reading comparison.
- **Outcome → next:** Can explain and trace basic sorts and their cost; next introduces recursion as another problem-solving tool.
- **Library:** `git` (versioned ordering/commit history example); there is no direct sorting Library entry; see gap in §6.

#### 3.5 Recursion
- **ID:** `recursion` · **Position:** 5 of 11 · **Status:** Planned.
- **Objective:** Explain base cases and recursive calls, trace call stacks and choose recursion vs iteration appropriately.
- **Core concepts and vocabulary:** recursive definition, base case, recursive step, call stack, unwinding, recursion depth, divide-and-conquer preview, Fibonacci/factorial pitfall (overlapping calls), tail-call caveat, recursion vs loops. Vocabulary: *recursion, base case, recursive case, call stack, stack overflow, divide and conquer*.
- **Assumes:** functions and call/return from Programming (2.6); complexity (3.2). **Examples:** factorial and countdown; recursive sum over a list; binary search as recursion preview; trace call stack for `fact(4)`; naive Fibonacci exponential tree.
- **Practice:** `ordering` recursion call/unwind sequence; `choice` on missing base case; `fill_blank` for base/recursive return; `text_input` numeric result; guided conversion from loop to recursion and back.
- **Outcome → next:** Can trace and design small recursive functions; next studies linear collections with restricted access.
- **Library:** `git` (recursive tree/DAG structure example for history).

#### 3.6 Stacks and Queues
- **ID:** `stacks-and-queues` · **Position:** 6 of 11 · **Status:** Planned.
- **Objective:** Model LIFO/FIFO collections, implement them with lists/deques and apply them to parsing, undo and scheduling examples.
- **Core concepts and vocabulary:** abstract data type, stack (push/pop/peek, LIFO), queue (enqueue/dequeue, FIFO), operations and cost, list vs deque implementation, call stack, balanced-parentheses check, BFS queue preview, undo/redo, breadth vs depth intuition. Vocabulary: *abstract data type, stack, queue, push, pop, enqueue, dequeue, LIFO, FIFO*.
- **Assumes:** lists (2.7), functions (2.6) and recursion stack (3.5). **Examples:** browser back stack; printer queue; check balanced brackets; trace queue operations; compare list pop(0) cost vs deque.
- **Practice:** `matching` operation/behavior; `ordering` push/pop or enqueue/dequeue trace; `choice` output after operations; `fill_blank` for method calls; guided bracket-checker design.
- **Outcome → next:** Can choose stack vs queue and trace their contents; next uses hashing for near-constant lookup.
- **Library:** `git` (commit history/tree traversal context).

#### 3.7 Sets, Maps and Hashing
- **ID:** `sets-maps-and-hashing` · **Position:** 7 of 11 · **Status:** Planned.
- **Objective:** Use sets/dictionaries for membership, counting and lookup, and explain hashing, collisions and average-case cost.
- **Core concepts and vocabulary:** set uniqueness, dictionary key→value, hash function, buckets, collision handling conceptually, average vs worst case, insertion order in modern Python as implementation detail, keys must be immutable/hashable, counting with dictionaries, duplicate detection, frequency tables. Vocabulary: *set, map/dictionary, hash function, bucket, collision, average case, key, value, frequency table*.
- **Assumes:** dictionaries (2.8), lists (2.7), cost (3.2). **Examples:** find duplicates in two lists with sets; count word frequencies; compare list membership vs set membership; show why unhashable list cannot be a dict key; trace a small hash bucket.
- **Practice:** `choice` set/dict behavior; `ordering` insert/lookup trace; `fill_blank` for set/dict literal; `text_input` count result; guided “two-sum” with hash map.
- **Outcome → next:** Can exploit average-case O(1) lookup and recognise hashing trade-offs; next compares linked sequences with arrays.
- **Library:** `searxng` (index/lookup analogy), `unbound` (cache lookup analogy).

#### 3.8 Linked Structures
- **ID:** `linked-structures` · **Position:** 8 of 11 · **Status:** Planned.
- **Objective:** Represent nodes and links, implement singly linked list traversal/insertion conceptually, and compare linked lists with arrays/lists.
- **Core concepts and vocabulary:** node, value, next pointer/reference, head/tail, traversal, insertion/removal at known position vs search, dynamic allocation concept, arrays vs linked lists (access O(1) vs O(n), insertion trade-offs), memory overhead, Python object class/`dataclass` preview or simple dict-node model. Vocabulary: *node, link, pointer/reference, head, tail, traversal, linked list, dynamic structure*.
- **Assumes:** lists (2.7), functions (2.6), complexity (3.2) and recursion/iteration. **Examples:** train cars analogy; traverse a chain of nodes; insert at head; find/remove value; compare list index vs linked traversal; cycle preview.
- **Practice:** `ordering` node rewiring; `choice` pointer update result; `fill_blank` for `next` assignment; `matching` operation to cost; guided trace of a 3-node list.
- **Outcome → next:** Can explain pointer-based sequence trade-offs; next generalises links into trees.
- **Library:** `git` (DAG/commit parent links), `btrfs`/`zfs` (tree-structured storage context).

#### 3.9 Trees
- **ID:** `trees` · **Position:** 9 of 11 · **Status:** Planned.
- **Objective:** Define rooted trees, binary search trees and traversals, and relate height to search cost.
- **Core concepts and vocabulary:** node, root, parent/child, leaf, depth/height, binary tree, binary search tree ordering property, preorder/inorder/postorder traversals, search/insert intuition, balanced vs skewed trees, heaps/B-trees preview, recursive traversal. Vocabulary: *tree, root, leaf, parent, child, binary tree, BST, traversal, height, balanced tree*.
- **Assumes:** recursion (3.5), linked nodes (3.8), search (3.3). **Examples:** file-system directory tree; BST insert/search trace; inorder sorted output; skew vs balanced comparison; real B-tree storage context.
- **Practice:** `ordering` traversal output; `choice` on BST property; `fill_blank` recursive left/right; `matching` traversal to order; guided build of a small BST diagram/table.
- **Outcome → next:** Can traverse and reason about hierarchical data; next generalises to networks of arbitrary links.
- **Library:** `btrfs`, `zfs` (tree structures in filesystems), `git` (commit DAG).

#### 3.10 Graphs and Traversal
- **ID:** `graphs-and-traversal` · **Position:** 10 of 11 · **Status:** Planned.
- **Objective:** Represent graphs and perform breadth-first/depth-first traversal, path reachability and basic shortest unweighted path reasoning.
- **Core concepts and vocabulary:** vertices/edges, directed vs undirected, weighted preview, adjacency list vs matrix, degree, path/reachability, visited set, BFS queue and shortest unweighted distance, DFS stack/recursion, connected components, cycles, real networks. Vocabulary: *graph, vertex, edge, directed/undirected, adjacency list, visited set, BFS, DFS, path, cycle*.
- **Assumes:** stacks/queues (3.6), sets/maps (3.7), trees (3.9). **Examples:** social/friend connections; web links graph; BFS shortest route in a small unweighted map; DFS cycle detection skeleton; trace BFS layers; compare adjacency representations.
- **Practice:** `ordering` BFS/DFS visit sequence; `choice` on next visited vertex; `matching` graph problem to algorithm; `fill_blank` for visited/BFS queue; guided reachability trace.
- **Outcome → next:** Can model and traverse networks; final lesson combines design patterns, data structures and trade-off justification.
- **Library:** `git` (DAG as directed graph), `dns` (dependency/name hierarchy analogy).

#### 3.11 Algorithm Design Studio
- **ID:** `algorithm-design-studio` · **Position:** 11 of 11 · **Status:** Planned.
- **Objective:** Choose and combine data structures and strategies (brute force, divide and conquer, greedy, search) for a small problem and communicate trade-offs.
- **Core concepts and vocabulary:** design strategy selection, brute force baseline, greedy choice and when it fails, divide and conquer with merge sort preview, dynamic programming preview (memoisation without exhaustive theory), validating correctness with tests, time/space trade-off, communicating complexity and limits. Vocabulary: *brute force, divide and conquer, greedy, dynamic programming preview, memoisation, trade-off, baseline*.
- **Assumes:** all prior algorithms lessons. **Examples:** scheduling/change/route mini-cases; compare repeated unsorted search vs sort+binary search; choose dict vs list for lookup; outline a library search or campus-route assistant; review an algorithm solution against edge cases.
- **Practice:** `choice` strategy fit; `ordering` algorithm design workflow (specify→baseline→analyse→choose→test); `matching` problem to data structure; `fill_blank` complexity; capstone planning checklist.
- **Outcome → next:** Completes the Track and hands off to the final project rubric; connects to Software Engineering (design/communication), Data (indexes) and AI (search/graphs).
- **Library:** `git`, `searxng`, `btrfs`, `zfs`.

#### D. Exercise progression

- **Basic:** 3.1–3.2 `choice`/`matching` on specifications, complexity growth and operation counts.
- **Application:** 3.3–3.7 `ordering` traces, `fill_blank` algorithm steps, `text_input` outputs and guided code-reading.
- **Guided problem solving:** 3.5–3.9 recursive/stack/tree traces with worked examples and hints; learners write/run Python locally.
- **Independent:** 3.8–3.10 compare multiple data structures, diagnose wrong invariants and complete a BFS/DFS trace from a graph.
- **Practical construction:** 3.11 design studio and final project use `steps`, `table`, `code` and self-assessment criteria; no embedded code execution.

#### E. Final project or assessment

**Data-structure-backed campus/library assistant** (or equivalent small algorithmic design).

- **Objective:** Design and implement a small Python program that uses at least three structures/techniques from the Track (for example a search function, a frequency/dictionary feature, a stack/queue or tree/graph feature) to solve a clearly specified information problem, then analyse its complexity.
- **Required knowledge:** all lesson concepts, especially complexity, search/sort, dictionaries/sets, recursion, trees/graphs and testing.
- **Expected result:** Problem specification with inputs/constraints; algorithm design and pseudocode; Python implementation using standard library; test table with normal/edge cases; short complexity/alternatives note; demo transcript. Example: a small library catalog that supports add/search/sort by title and displays records in tree-like subject categories or route between rooms.
- **Skills demonstrated:** decomposition, selecting appropriate structures, correctness testing, complexity reasoning and technical explanation.
- **Evaluation criteria:** spec matches implementation; correct operation on normal and edge inputs; at least three data structures/strategies justified; operation counts/complexity reasonably stated; no copying answers without explanation; tests include empty/duplicate/not-found cases; readable functions and comments.
- **Optional extensions:** compare two implementations empirically with `time.perf_counter`; add a graph shortest-path feature; write `unittest` cases; visualise tree traversal output.

#### F. Library integration

**Existing anchors:** `searxng`, `git`, `btrfs`, `zfs`, `unbound`, `web-platform-tests`. Use them as real-world context after teaching concepts (search/cache, version-control DAGs, tree-structured storage, conformance testing), not as definitions. **Library gaps:** no dedicated algorithms or data-structures entries; the shared Python reference is available in the Library. Recommend future sourced concept resources only if they add concise reference value; lessons remain self-contained.

---

### 5.4 Computer Architecture & Digital Systems — `computer-architecture`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `computer-architecture` |
| Official title | Computer Architecture & Digital Systems |
| Short description | A hands-on conceptual journey from bits and logic gates to CPUs, instruction sets, memory, I/O and parallel performance. |
| Family | Systems & Infrastructure |
| Implementation status | **Planned** |
| Intended audience | Beginners who want to understand how digital information and processors work beneath software; no prior programming required. |
| Difficulty / final level | Beginner → Foundational/Intermediate (can trace logic, data representation, instructions and memory hierarchy; can analyse simple architectures). |
| Estimated study effort | 12–16 hours including design/investigation project. |
| Learning purpose | Build a rigorous but accessible model from bits and Boolean logic through circuits, CPU instruction execution, memory/storage/I/O and performance/parallelism. |
| Completion outcomes | Convert between binary/hex/decimal; apply Boolean laws and build combinational/sequential circuits; represent integers/characters/floats conceptually; trace fetch–decode–execute; read simple assembly/machine-code ideas; explain caches, buses, interrupts and pipelining trade-offs; evaluate a simple architecture. |
| In scope | Abstract digital logic, number representation, basic circuits, CPU/datapath, ISA/assembly, memory hierarchy, I/O, performance and parallel hardware concepts; paper or optional simulator investigations. |
| Out of scope | Physical electronics/voltage/soldering (Electronics Track), OS scheduling/virtual-memory implementation (OS Track), full HDL/industrial chip design, advanced microarchitecture research, programming language design. |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Digital Fundamentals (computer components/OS/web overview); basic algebra and patience with symbolic logic.
- **Optional related knowledge:** Programming (especially functions/loops) for optional CPU simulation; Electronics Track for physical circuit continuation.
- **Taught internally:** binary/hex arithmetic, Boolean algebra, gate behavior, data representation, adders/latches, instruction formats, assembly/machine-code reading, datapath/control, cache/memory concepts, I/O and parallelism.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes**; every mathematical tool is introduced in context.

#### C. Lesson sequence

#### 4.1 Digital Systems and Binary
- **ID:** `digital-systems-and-binary` · **Position:** 1 of 12 · **Status:** Planned.
- **Objective:** Explain why digital systems use discrete states and convert values between binary, decimal and hexadecimal.
- **Core concepts and vocabulary:** analog vs digital signals at conceptual level, bit/byte/nibble, positional number systems, binary-to-decimal/hex conversion, powers of two, bit patterns as meaning assigned by context, why computers use binary (reliability/abstraction, not physics detail). Vocabulary: *bit, byte, binary, hexadecimal, positional notation, digital signal, encoding*.
- **Assumes:** none. **Examples:** counting 0–15 in binary/hex; binary representation of small integers; file-size units; bit patterns as letters/colors/pixels.
- **Practice:** `matching` values binary/decimal/hex; `text_input` numeric conversions (2–3); `choice` on bit-pattern meaning; guided table completion; `fill_blank` for place values.
- **Outcome → next:** Can convert and interpret bit patterns; next manipulates bits logically with Boolean algebra.
- **Library:** `linux-kernel`, `glibc` (binary/data context).

#### 4.2 Boolean Logic and Gates
- **ID:** `boolean-logic-and-gates` · **Position:** 2 of 12 · **Status:** Planned.
- **Objective:** Apply Boolean operators, truth tables and identities to build and simplify basic logic functions.
- **Core concepts and vocabulary:** true/false as 1/0, AND/OR/NOT/XOR, truth tables, logic gates, Boolean identities (commutative, associative, distributive, De Morgan, double negation), universal gates preview, gate symbols and schematic conventions, sum-of-products idea. Vocabulary: *Boolean variable, operator, truth table, gate, AND, OR, NOT, XOR, De Morgan's laws*.
- **Assumes:** binary values from 4.1. **Examples:** alarm condition truth table; half-adder sum/carry Boolean formulas; simplifying `A AND (A OR B)`; comparing circuit/gate diagrams and expressions.
- **Practice:** `matching` gate to symbol/behavior; `choice` truth-table output; `fill_blank` Boolean expression; `text_input` number of true rows; guided simplification with explanation.
- **Outcome → next:** Can express logic functions as gates; next maps Boolean outputs to real encodings for numbers and text.
- **Library:** `linux-kernel`, `mesa` (logic/hardware rendering context).

#### 4.3 Data Representation
- **ID:** `data-representation` · **Position:** 3 of 12 · **Status:** Planned.
- **Objective:** Explain fixed-width integers, signed representations, characters and floating-point approximations, including overflow/rounding.
- **Core concepts and vocabulary:** unsigned vs signed, two's complement intuition, range/overflow, ASCII/Unicode code points, UTF-8 conceptual preview, fixed-point vs floating point, sign/exponent/mantissa idea (simplified model labelled as such), rounding error/NaN/Infinity overview, endianness preview. Vocabulary: *unsigned, signed, two's complement, overflow, character encoding, ASCII, Unicode, UTF-8, floating point, precision*.
- **Assumes:** binary/hex (4.1). **Examples:** 8-bit ranges; adding overflow; encoding a short string; `0.1 + 0.2` conceptual approximation; image colour/pixel bytes; limits in JSON/databases (without teaching databases here).
- **Practice:** `choice` on range/overflow; `text_input` numeric two's complement/range; `fill_blank` for encoding terms; `matching` type to representation; guided byte-layout table.
- **Outcome → next:** Can explain why data types have limits and approximations; next builds combinational circuits that operate on bits.
- **Library:** `glibc`, `musl`, `linux-kernel` (C runtime/integer/type context).

#### 4.4 Combinational Circuits
- **ID:** `combinational-circuits` · **Position:** 4 of 12 · **Status:** Planned.
- **Objective:** Compose gates into adders, multiplexers and decoders and trace outputs from inputs.
- **Core concepts and vocabulary:** combinational logic (no memory), half/full adder, carry chain, ripple-carry delay intuition, multiplexer/selector, decoder/encoder overview, tri-state/control signal preview, schematic tracing and truth tables. Vocabulary: *combinational circuit, half adder, full adder, carry, multiplexer, decoder, propagation delay*.
- **Assumes:** gates/Boolean algebra (4.2) and binary addition (4.1). **Examples:** trace an XOR/AND half adder for all inputs; build 4-bit adder block diagram; route 2 inputs through a multiplexer; decode a 2-bit address to one of four lines.
- **Practice:** `ordering` signal propagation through full adder; `choice` multiplexer output; `fill_blank` carry expression; `text_input` truth-table count/output; guided schematic-to-table task.
- **Outcome → next:** Can build circuits that compute and route values; next adds memory and clocked state.
- **Library:** `linux-kernel` (hardware abstraction context), `gcc` (machine-level code context).

#### 4.5 Sequential Logic and Registers
- **ID:** `sequential-logic-and-registers` · **Position:** 5 of 12 · **Status:** Planned.
- **Objective:** Explain how latches, flip-flops, clocks and registers store state, and trace a simple state transition.
- **Core concepts and vocabulary:** feedback and memory, SR latch concept, D flip-flop/register, clock/edge, setup/hold intuition, bit storage, register transfer, counters/shift registers overview, synchronous design idea, finite-state machine preview. Vocabulary: *sequential logic, latch, flip-flop, clock, edge-triggered, register, state, synchronous*.
- **Assumes:** gates/combinational circuits (4.2, 4.4). **Examples:** light switch latch vs clocked register; storing 4 bits; trace a 2-bit counter or traffic-light state table; compare combinational vs sequential outputs.
- **Practice:** `ordering` clock edge → capture → update; `choice` state after pulse; `matching` component to role; `fill_blank` for clocked register concept; guided state-table trace.
- **Outcome → next:** Can explain where a CPU keeps state; next follows an instruction through the processor.
- **Library:** `linux-kernel`, `systemd` (timer/state analogy), `systemd-boot` (boot state context).

#### 4.6 CPU and the Instruction Cycle
- **ID:** `cpu-and-instruction-cycle` · **Position:** 6 of 12 · **Status:** Planned.
- **Objective:** Identify CPU functional units and trace fetch–decode–execute–writeback with registers and program counter.
- **Core concepts and vocabulary:** ALU, control unit, registers, program counter, instruction register, flags/status, memory interface; fetch–decode–execute–writeback as a teaching model; clock and cycles; simplified accumulator or load/add/store model; why timing/control matters. Vocabulary: *CPU, ALU, control unit, register, program counter, instruction register, fetch, decode, execute, cycle*.
- **Assumes:** sequential registers (4.5), combinational circuits (4.4). **Examples:** trace `LOAD`, `ADD`, `STORE` in a tiny model machine; follow PC increment; identify which unit reads/writes; compare simplified cycle with pipelining preview.
- **Practice:** `ordering` cycle phases; `choice` next functional unit/state; `matching` unit to role; `fill_blank` for PC/IR/ALU; `text_input` register value after tiny program step.
- **Outcome → next:** Can trace a simple instruction through hardware; next formalises instruction encoding and assembly.
- **Library:** `linux-kernel`, `gcc`, `glibc` (compiled program/runtime context).

#### 4.7 Instruction Sets and Assembly
- **ID:** `instruction-sets-and-assembly` · **Position:** 7 of 12 · **Status:** Planned.
- **Objective:** Read instruction formats and simple assembly, distinguish RISC/CISC ideas, and map assembly to machine code fields.
- **Core concepts and vocabulary:** opcode, operands, addressing modes overview, instruction format/fields, registers, load/store vs memory-operand styles, RISC vs CISC trade-offs, assembly mnemonic vs machine code, labels/jumps/condition flags, assembler/linker preview, calling convention preview. Vocabulary: *instruction set architecture, ISA, opcode, operand, addressing mode, assembly, mnemonic, assembler, RISC, CISC*.
- **Assumes:** instruction cycle/registers (4.6), binary/hex (4.1). **Examples:** decode a small 16-bit instruction word; trace an assembly add loop; compare RISC-style load/store with x86-like CISC example (labelled illustrative); hand-assemble a simple instruction.
- **Practice:** `matching` mnemonic to action; `choice` decoded operands; `ordering` assembly → machine code → execution; `fill_blank` opcode/register fields; `text_input` numeric result.
- **Outcome → next:** Can read/decode small instruction sequences; next integrates units into a simple CPU design.
- **Library:** `gcc`, `glibc`, `linux-kernel` (toolchain/kernel context).

#### 4.8 Building a Simple CPU
- **ID:** `building-a-simple-cpu` · **Position:** 8 of 12 · **Status:** Planned.
- **Objective:** Integrate datapath, control signals and a small instruction set into a traceable CPU model and evaluate correctness.
- **Core concepts and vocabulary:** datapath vs control, register file, ALU/mux connections, instruction decode/control signals, microcode/hardwired control preview, simple accumulator/4-bit machine design, clock cycle trace, instruction test programs, correctness and cycles per instruction. Vocabulary: *datapath, control signals, register file, decode, microprogramming preview, cycle count, test program*.
- **Assumes:** instruction cycle and ISA (4.6–4.7), registers/combinational circuits. **Examples:** design a 4-instruction machine (`LOAD`, `ADD`, `STORE`, `HALT`) and trace two programs; control table for each cycle; identify a missing control line bug; optional simple Python simulator outline (not executed in page).
- **Practice:** `ordering` control steps; `choice` control signal for a phase; `fill_blank` for datapath connection; `matching` instruction to control action; guided design table and checklist.
- **Outcome → next:** Can explain how software instructions become coordinated hardware actions; next moves to the memory system that feeds this CPU.
- **Library:** `linux-kernel`, `gcc`, `mesa` (hardware/driver/graphics context).

#### 4.9 Memory and Caches
- **ID:** `memory-and-caches` · **Position:** 9 of 12 · **Status:** Planned.
- **Objective:** Explain the memory hierarchy, cache locality, hit/miss behavior and why latency/bandwidth differ across levels.
- **Core concepts and vocabulary:** registers/cache/RAM/storage hierarchy, latency vs capacity vs cost, locality (temporal/spatial), cache lines, direct-mapped vs set-associative preview, hit/miss, write policy preview, virtual memory as boundary pointer (OS owns detail), memory addresses/address space, endianness recap. Vocabulary: *memory hierarchy, cache, cache line, locality, hit, miss, RAM, virtual memory, latency, bandwidth*.
- **Assumes:** registers and CPU (4.5–4.6), data representation (4.3). **Examples:** trace a small cache of 4 lines with an access sequence; compare sequential vs strided array traversal; real hierarchy numbers labelled as illustrative/current; why cache misses stall CPU.
- **Practice:** `choice` hit/miss outcome; `ordering` hierarchy by latency/capacity; `text_input` hit-rate calculation; `fill_blank` for locality terms; guided trace table.
- **Outcome → next:** Can predict cache effects at a high level; next covers persistent storage, buses and I/O devices.
- **Library:** `linux-kernel`, `zfs`, `btrfs` (memory/filesystem caching context), `glibc`.

#### 4.10 Storage, Buses and I/O
- **ID:** `storage-buses-and-io` · **Position:** 10 of 12 · **Status:** Planned.
- **Objective:** Explain persistent storage media, buses, device interfaces, interrupts and DMA from the CPU's perspective.
- **Core concepts and vocabulary:** HDD/SSD/flash basics, block vs byte access, controllers, buses (address/data/control; shared vs point-to-point), ports/interfaces, memory-mapped I/O preview, polling vs interrupts, ISR concept, DMA, device drivers, storage durability distinction. Vocabulary: *storage, block device, bus, interface, port, interrupt, ISR, DMA, driver*.
- **Assumes:** memory hierarchy (4.9), CPU/registers (4.6). **Examples:** pressing a key vs polling; copying a large file via DMA vs CPU loop; SSD vs HDD latency/cost trade-offs; trace a disk read request through controller/bus/RAM.
- **Practice:** `matching` device/interface to role; `ordering` I/O request from app to device; `choice` polling vs interrupt/DMA; `fill_blank` for bus signals; `text_input` numeric throughput/latency calculation.
- **Outcome → next:** Can explain how I/O and storage feed computation; next discusses performance, pipelining and parallelism.
- **Library:** `linux-kernel`, `dracut`, `zfs`, `btrfs`, `systemd-boot` (boot/storage context).

#### 4.11 Performance and Parallelism
- **ID:** `performance-and-parallelism` · **Position:** 11 of 12 · **Status:** Planned.
- **Objective:** Reason about clock frequency, IPC, pipelining, multicore/GPU parallelism and performance bottlenecks.
- **Core concepts and vocabulary:** latency vs throughput, clock speed, CPI/IPC, Amdahl's law intuition, instruction pipelining (stages/hazards preview), branch prediction preview, cache/COU bottleneck, multicore/threads preview, SIMD/GPU throughput trade-offs, power/thermal constraints, benchmarks and misleading comparisons. Vocabulary: *latency, throughput, CPI, IPC, pipelining, hazard, multicore, SIMD, GPU, bottleneck, benchmark*.
- **Assumes:** CPU/cycle (4.6–4.8), caches/memory (4.9), buses (4.10). **Examples:** compare two CPUs with different clock/IPC; fill pipeline space-time diagram; speedup calculation under Amdahl law; choose SSD vs GPU vs more cores for workload; evaluate a headline benchmark claim.
- **Practice:** `choice` bottleneck identification; `text_input` numeric speedup/CPI; `ordering` pipeline stages; `matching` metric to definition; guided performance comparison table.
- **Outcome → next:** Can discuss why “faster CPU” is multi-dimensional; final lesson synthesises architecture choices for real systems.
- **Library:** `linux-kernel`, `mesa`, `x-org`/`wayland` (GPU/graphics stack context), `kvm` (hardware virtualization context).

#### 4.12 Architecture Synthesis
- **ID:** `architecture-synthesis` · **Position:** 12 of 12 · **Status:** Planned.
- **Objective:** Select and justify architecture features for a scenario and communicate a coherent hardware/software boundary model.
- **Core concepts and vocabulary:** workload-driven architecture, embedded vs desktop vs server vs mobile constraints, ISA compatibility, memory/cache/I/O trade-offs, security features preview (privilege levels/execution protection pointer), energy/cost/performance triangle, simplification limits. Vocabulary: *workload, profile, compatibility, privilege level, bottleneck, trade-off, architecture specification*.
- **Assumes:** all prior lessons. **Examples:** choose architecture for a battery sensor device vs gaming desktop vs database server; map a C/OS operation to instructions/memory/interrupts; critique a specification that confuses cache with storage; prepare final investigation.
- **Practice:** `matching` scenario to architectural priorities; `choice` trade-off decision; `ordering` design review workflow; `fill_blank` vocabulary; project checklist using `steps`.
- **Outcome → next:** Completes Track; connects to OS, Cloud, Electronics and Programming; final project integrates the model.
- **Library:** `linux-kernel`, `glibc`, `gcc`, `mesa`, `kvm`, `bhyve`, `zfs`, `systemd`.

#### D. Exercise progression

- **Basic comprehension:** binary/hex conversions, gate/truth-table matching, component vocabulary.
- **Concept application:** Boolean expressions, data representation, circuit traces and instruction decoding with `choice`/`fill_blank`/`text_input`.
- **Guided problem solving:** CPU cycle, simple program trace, cache table and I/O sequence with `ordering` and worked steps.
- **Independent problem solving:** pipeline/performance calculations, design trade-off scenarios and error diagnosis.
- **Practical construction/investigation:** paper/simulator CPU design, cache trace and architecture comparison; use `steps`, `table`, `code` pseudocode and self-check rubrics; no hardware purchase required.

#### E. Final project or assessment

**Architecture investigation and simple-CPU design review**.

- **Objective:** Design a tiny instruction set/datapath for a stated task (for example a temperature-alarm controller or small calculator), trace at least two programs through it, and evaluate a real device/workload's architecture choices.
- **Required knowledge:** binary/logic, representation, combinational/sequential circuits, CPU cycle, ISA, memory hierarchy, I/O, performance/parallelism.
- **Expected result:** Design report containing: task requirements; instruction set table; datapath/control diagram or table; two traced programs with register/memory state; memory/I/O assumptions; performance estimation and two trade-offs; optional truth-table/circuit or Python simulator excerpt.
- **Skills demonstrated:** system modelling, tracing state across layers, quantitative reasoning, explaining trade-offs and documenting design.
- **Evaluation criteria:** design supports required task; traces are internally consistent; binary/hex values correct; cache/memory/I/O claims fit the hierarchy; trade-offs explicitly justified; simplifications labelled; clear diagrams/tables and vocabulary.
- **Optional extensions:** build a working Python simulator of the tiny CPU; extend the ISA with a branch instruction; compare with an open architecture/emulator; connect to the Electronics Track's physical LED circuit.

#### F. Library integration

**Existing anchors:** `linux-kernel`, `glibc`, `musl`, `gcc`, `mesa`, `x-org`, `wayland`, `systemd`, `systemd-boot`, `grub`, `dracut`, `kvm`, `bhyve`, `btrfs`, `zfs`, `linux-from-scratch`, `debian`, `fedora`. These show architecture concepts in real systems and are optional further reading after direct teaching. **Library gaps:** no standalone CPU/ISA or logic-design entry; don't fragment the Library with low-value stubs—existing kernel/toolchain/filesystem components provide adequate context. Future additions only if a sourced, reusable reference is justified.

---

### 5.5 Operating Systems & Linux — `operating-systems-linux`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `operating-systems-linux` |
| Official title | Operating Systems & Linux |
| Short description | An introduction to operating system principles and practical, safe Linux administration. |
| Family | Systems & Infrastructure |
| Implementation status | **Implemented** — all 12 lessons are public and renderable, with the Linux System Workshop project. |
| Intended audience | Beginners and aspiring administrators/developers who want to understand OS principles and use Linux confidently. |
| Difficulty / final level | Beginner → Intermediate (can explain OS mechanisms and safely perform guided Linux administration tasks). |
| Estimated study effort | 14–18 hours including a practical administration project. |
| Learning purpose | Connect OS theory to hands-on Linux: kernel interfaces, processes/threads, memory, filesystems, permissions, shell, packages, services, boot and troubleshooting. |
| Completion outcomes | Explain kernel/user space and system calls; inspect/schedule processes and threads; describe virtual memory and filesystem structure; manage users, groups, permissions and ACLs at a basic level; navigate shell and files; manage packages/services/boot; diagnose common issues with logs and tools; document a safe system change. |
| In scope | OS abstractions, Linux command line and administration fundamentals, common distributions/components, practical local labs (VM/live environment optional), troubleshooting. |
| Out of scope | Kernel driver development, deep scheduler/memory allocator internals, advanced networking protocols (Networking Track), containers/cloud orchestration (Cloud Track), cybersecurity offensive tooling (Cybersecurity Track), distribution-specific certification minutiae. |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Digital Fundamentals (OS/files/hardware overview) and Computer Architecture & Digital Systems (CPU/memory/I/O concepts); comfort using a computer.
- **Optional related knowledge:** Programming Foundations (shell scripts are easier if you know variables/loops/conditionals), Computer Networking for service ports.
- **Taught internally:** OS layers, kernel/system calls, process/thread concepts, virtual memory, filesystems, permissions, shell syntax, package management concepts, service/boot flow, logging and troubleshooting methodology. A Linux environment is recommended for guided practice; commands are explained and can be explored conceptually if a VM is unavailable.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes**, with a local Linux VM, WSL/container, live USB or paper walkthrough; no prior Linux experience assumed.

#### C. Lesson sequence

#### 5.1 Operating Systems Overview
- **ID:** `operating-systems-overview` · **Position:** 1 of 12 · **Status:** Implemented.
- **Objective:** Explain what an operating system does, how it is structured and where Linux fits among OS families.
- **Core concepts and vocabulary:** hardware/software boundary, kernel vs user space, process/file/device abstractions, OS families (Linux, BSD, Windows, macOS, mobile), distributions and components, boot-to-login overview, why there are many distributions. Vocabulary: *kernel, user space, distribution, process, file, device, system call preview, shell*.
- **Assumes:** Digital Fundamentals OS lesson or equivalent. **Examples:** launch an app and trace UI → system calls → kernel; compare Debian/Ubuntu/RHEL/Alpine package ecosystems; identify OS role in a phone/cloud server.
- **Practice:** `matching` OS responsibility to layer; `choice` kernel vs user-space task; `ordering` boot/login/app launch overview; guided distribution comparison table.
- **Outcome → next:** Can describe the OS layer map; next examines how programs request kernel services.
- **Library:** `debian`, `ubuntu`, `fedora`, `alpine-linux`, `freebsd`, `windows`, `macos`.

#### 5.2 Kernel and System Calls
- **ID:** `kernel-and-system-calls` · **Position:** 2 of 12 · **Status:** Implemented.
- **Objective:** Explain privileged mode, system calls, libraries and the boundary between applications and the kernel.
- **Core concepts and vocabulary:** CPU privilege levels (concept), kernel mode vs user mode, system call numbers/interfaces, `open/read/write/fork/exec/wait` conceptual examples, C library wrapper vs kernel, drivers as kernel modules, protection and faults, `/proc`/`/sys` as inspection interfaces (read-only, distro-aware). Vocabulary: *user mode, kernel mode, system call, driver, kernel module, library, fault/protection*.
- **Assumes:** kernel/user split (5.1), CPU/OS notion from Architecture/Digital Fundamentals. **Examples:** `cat file` → open/read/write/close; strace look at a tiny command (optional demonstration); show why a bad pointer crashes a process instead of the kernel; compare glibc wrapper to system call interface.
- **Practice:** `ordering` app → libc → syscall → kernel → device; `choice` user vs kernel responsibility; `matching` syscall/role; `fill_blank` for kernel mode boundary; guided trace table.
- **Outcome → next:** Can explain how requests cross the protection boundary; next tracks running programs as processes.
- **Library:** `linux-kernel`, `glibc`, `musl`, `busybox`, `debian`.

#### 5.3 Processes and Scheduling
- **ID:** `processes-and-scheduling` · **Position:** 3 of 12 · **Status:** Implemented.
- **Objective:** Explain process states, context switching, scheduling goals and process inspection/control commands.
- **Core concepts and vocabulary:** program vs process, PID/PPID, address space, process states (new/ready/running/blocked/terminated as a teaching model), context switch, scheduler and time slice, priorities/nice, foreground/background jobs, signals, `fork`/`exec`/`wait` overview, parent/child and zombies/orphans concept. Vocabulary: *process, PID, context switch, scheduler, time slice, priority, signal, foreground/background, fork/exec*.
- **Assumes:** system calls (5.2). **Examples:** run a command, inspect `ps`, pause/resume/kill a safe test process; trace two CPU-bound processes time-slicing; identify parent/child shell/process; explain why a frozen UI process can be terminated.
- **Practice:** `ordering` create/ready/run/block/terminate; `choice` scheduler outcome; `matching` command to process action; `fill_blank` for PID/signal; guided process inspection checklist (`ps`, `/proc`, exit status).
- **Outcome → next:** Can reason about multiple running programs; next introduces threads sharing a process.
- **Library:** `linux-kernel`, `systemd`, `busybox`, `debian`, `alpine-linux`.

#### 5.4 Threads and Concurrency
- **ID:** `threads-and-concurrency` · **Position:** 4 of 12 · **Status:** Implemented.
- **Objective:** Distinguish processes and threads, explain shared state, race conditions, locks and basic concurrency trade-offs.
- **Core concepts and vocabulary:** thread vs process, shared address space, thread scheduling, concurrency vs parallelism (preview/context), race condition, critical section, mutex/lock, atomicity concept, deadlock preview, context-switch overhead, async/I/O preview. Vocabulary: *thread, concurrency, parallelism, race condition, critical section, mutex, deadlock*.
- **Assumes:** processes/context switch (5.3). **Examples:** two threads incrementing shared counter (conceptual trace); browser tabs/background tasks; lock protecting shared balance; race condition interleaving table; why too many locks hurt.
- **Practice:** `choice` interleaving/race outcome; `ordering` problematic interleaving steps; `matching` mechanism to problem; `fill_blank` mutex/critical section; guided shared-counter trace.
- **Outcome → next:** Can recognise concurrency hazards; next examines how processes get isolated memory.
- **Library:** `linux-kernel`, `systemd`, `podman` (process/container concurrency context), `glibc`.

#### 5.5 Memory Management
- **ID:** `memory-management` · **Position:** 5 of 12 · **Status:** Implemented.
- **Objective:** Explain virtual/physical memory, address translation, paging/swapping and memory-limit diagnosis.
- **Core concepts and vocabulary:** logical/physical addresses, virtual address space, pages/frames, page tables, MMU, protection bits, demand paging, page fault, swap, memory-mapped files preview, stack/heap/static segments overview, RSS/VSZ/memory leak concept, overcommit caveat. Vocabulary: *virtual memory, physical memory, address space, page, frame, page table, MMU, page fault, swap, RSS*.
- **Assumes:** process address space (5.3), architecture memory preview. **Examples:** two processes having same virtual address but different physical data; trace page fault on first access; inspect safe memory usage view (`free`, `top` output excerpt); stack overflow vs out-of-memory.
- **Practice:** `matching` memory term/role; `ordering` virtual address translation/page fault; `choice` process isolation outcome; `text_input` simple page-offset calculation; guided memory inspection checklist.
- **Outcome → next:** Can explain how isolation and memory pressure work; next organises persistent data in filesystems.
- **Library:** `linux-kernel`, `glibc`, `musl`, `zfs`, `btrfs`.

#### 5.6 Filesystems and Storage
- **ID:** `filesystems-and-storage` · **Position:** 6 of 12 · **Status:** Implemented.
- **Objective:** Interpret paths, mounts, inodes, links, filesystem types and safe storage operations.
- **Core concepts and vocabulary:** files/directories/paths, absolute vs relative, inode metadata vs filename, hard vs symbolic links, mount points and filesystem tree, permissions preview, block devices and partitions, common Linux filesystems (ext4, Btrfs, XFS, ZFS overview), journaling/COW concepts at high level, `df`/`du`/`ls -l`, safe mount/unmount basics. Vocabulary: *inode, mount, filesystem, partition, block device, hard link, symlink, journaling, copy-on-write*.
- **Assumes:** process/file abstractions (5.1) and system calls (5.2). **Examples:** compare `ls -l` inode/link fields; trace `/home/user/file` mount and path resolution; compare hard/symlink after delete (conceptual); filesystem comparison table; inspect disk usage safely.
- **Practice:** `ordering` path resolution/mount lookup; `choice` link behavior; `matching` filesystem feature; `fill_blank` inode/symlink; guided directory and mount inspection checklist.
- **Outcome → next:** Can organise persistent data and inspect storage; next controls who can access files and processes.
- **Library:** `btrfs`, `zfs`, `linux-kernel`, `dracut`, `debian`, `alpine-linux`.

#### 5.7 Users, Groups and Permissions
- **ID:** `users-groups-and-permissions` · **Position:** 7 of 12 · **Status:** Implemented.
- **Objective:** Apply Linux ownership, mode bits, groups, sudo/least privilege and basic account security concepts.
- **Core concepts and vocabulary:** user/UID, group/GID, root/superuser, owner/group/other, read/write/execute bits, octal notation, directory execute/traverse meaning, `chmod`/`chown`/`umask` basics, ACL preview, sudo and least privilege, service accounts, password/locked accounts and `/etc/passwd` format overview (no secrets stored in lessons), security modules preview. Vocabulary: *user, UID, group, GID, root, owner, permission bits, octal, umask, sudo, least privilege, service account*.
- **Assumes:** filesystem/inodes (5.6) and processes (5.3). **Examples:** decode `rwxr-x---`; create a shared directory with group access (guided local lab); compare 644/755/600; why a script needs execute bit; sudo denial scenario; least-privilege service account.
- **Practice:** `matching` octal/mode; `text_input` numeric permission conversion; `choice` access outcome for owner/group/other; `fill_blank` chmod/sudo; guided permissions lab checklist.
- **Outcome → next:** Can protect files and understand privilege; next puts these tools together in the shell.
- **Library:** `apparmor`, `selinux`, `debian`, `fedora`, `kicksecure`, `secureblue`, `ubuntu`.

#### 5.8 Shell and Command Line
- **ID:** `shell-and-command-line` · **Position:** 8 of 12 · **Status:** Implemented.
- **Objective:** Navigate and manipulate files with the Linux shell, understand quoting/globbing, pipes/redirection and safe command habits.
- **Core concepts and vocabulary:** shell vs terminal, prompt/working directory, command/options/arguments, paths, `pwd`/`ls`/`cd`/`cp`/`mv`/`rm`/`mkdir`, `cat`/`less`/`head`/`tail`, `grep`/`find`/`wc`/`sort` basics, pipes, stdout/stderr redirection, quoting and variables/`$PATH` overview, permissions on commands, destructive command caution, basic shell script structure preview. Vocabulary: *shell, terminal, working directory, glob, redirection, pipe, standard output/error, environment variable, PATH, script*.
- **Assumes:** files/users/permissions (5.6–5.7). **Examples:** list/filter files with `ls` + `grep`; count lines in logs; create/copy/move files in a safe sandbox; a 3-line shell script; trace a quote/glob mistake; echo/redirect demonstration.
- **Practice:** `text_input` command recall; `ordering` pipeline steps; `choice` output/quoting; `fill_blank` for pipes/redirection; guided sandbox checklist using real commands; compare `>` vs `>>`.
- **Outcome → next:** Can work confidently in a shell; next installs and manages software packages.
- **Library:** `bash`, `busybox`, `curl`, `git`, `openssh`, `debian`, `alpine-linux`.

#### 5.9 Packages and Software Management
- **ID:** `packages-and-software-management` · **Position:** 9 of 12 · **Status:** Implemented.
- **Objective:** Explain package repositories, dependency resolution, package formats and management tools across Linux families.
- **Core concepts and vocabulary:** package, repository, metadata/dependencies, package manager vs low-level installer, `.deb`/dpkg vs APT, `.rpm`/RPM vs DNF/Zypper, pacman, Alpine apk preview, versioning, signatures/trust, `/etc/apt/sources.list` concept, sandboxed app formats Flatpak/Snap/atomic rpm-ostree, update lifecycle and rollback concepts. Vocabulary: *package, repository, dependency, package manager, package format, index, update, Flatpak, Snap, atomic update*.
- **Assumes:** shell/paths (5.8), permissions (5.7). **Examples:** map a package install command to download metadata → resolve deps → unpack → configure; compare Debian/Fedora/Arch/Ubuntu commands; why mixing random repositories is risky; Flatpak runtime isolation vs system package.
- **Practice:** `matching` tool to family/role; `ordering` install/update transaction; `choice` dependency conflict; `fill_blank` upgrade/query command; guided package-audit checklist (read-only queries).
- **Outcome → next:** Can reason about software supply and updates; next manages background services and boot.
- **Library:** `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `flatpak`, `snapd`, `rpm-ostree`, `cockpit`.

#### 5.10 Services and Boot
- **ID:** `services-and-boot` · **Position:** 10 of 12 · **Status:** Implemented.
- **Objective:** Trace Linux boot and service management across init systems and explain how services start, log and fail.
- **Core concepts and vocabulary:** boot sequence (firmware → boot loader → kernel + initramfs → init/userspace), firmware/UEFI vs BIOS overview, GRUB/systemd-boot, initramfs/dracut, PID 1/init systems, systemd units/dependencies/targets overview, sysvinit/OpenRC/runit alternatives, service enable/start/status concept, logs/journal/syslog overview, boot failure recovery preview. Vocabulary: *boot loader, firmware, initramfs, init system, service, unit, target/runlevel, daemon, log/journal*.
- **Assumes:** processes (5.3), filesystem/permissions (5.6), system calls (5.2). **Examples:** trace power-on to login; inspect `systemctl status` sample output (conceptual); compare service definitions in systemd vs OpenRC/runit script; why a failed service can still boot; recovery mode purpose.
- **Practice:** `ordering` boot stages; `matching` component to boot role; `choice` service failure next step; `fill_blank` for systemd unit/status terms; guided read-only service inspection checklist.
- **Outcome → next:** Can explain how a machine reaches a usable state; next builds a troubleshooting method.
- **Library:** `systemd`, `openrc`, `runit`, `sysvinit`, `systemd-boot`, `grub`, `dracut`, `busybox`, `elogind`.

#### 5.11 Administration and Troubleshooting
- **ID:** `administration-and-troubleshooting` · **Position:** 11 of 12 · **Status:** Implemented.
- **Objective:** Apply a structured troubleshooting method using logs, resource inspection, configuration awareness, backups and safe change control.
- **Core concepts and vocabulary:** symptom vs cause, reproducible observation, recent change hypothesis, layered checklist (hardware → boot → kernel → filesystem → service → network → permissions → application), logs (`journalctl`, `/var/log` overview), resource tools (`top`/`free`/`df`/`du`), config files and `/etc`, safe backups/snapshots, change plan and rollback, escalation/documentation, `lsof`/`ss` preview, don't guess destructively. Vocabulary: *symptom, root cause, log, configuration file, snapshot/backup, change control, rollback, escalation, runbook*.
- **Assumes:** shell, filesystems, permissions, packages, services (5.6–5.10). **Examples:** service doesn't start after config edit → inspect logs/permissions → fix; disk full diagnosis; permission denied on web content; slow system due to memory; write a mini-runbook.
- **Practice:** `ordering` troubleshooting workflow; `choice` best next diagnostic; `matching` tool to question; `fill_blank` for log/df commands; guided case-study decision tree; final project planning.
- **Outcome → next:** Can diagnose safely and document actions; final lesson synthesises administration skills into a workspace case study.
- **Library:** `cockpit`, `firewalld`, `wireshark`, `openssh`, `systemd`, `btrfs`, `zfs`, `unbound`, `debian`, `ubuntu`, `fedora`, `arch-linux`.

#### 5.12 Linux System Workshop
- **ID:** `linux-system-workshop` · **Position:** 12 of 12 · **Status:** Implemented.
- **Objective:** Integrate OS concepts in a guided practical workspace review and prepare a safe, reproducible administration project.
- **Core concepts and vocabulary:** system inventory, user/permission review, service review, storage usage, package/update status, logging and backup plan, documentation/runbook, automation opportunity, selecting an appropriate distribution, virtual machine/container/live environment safety. Vocabulary: *inventory, baseline, hardening, runbook, service owner, update policy, backup policy, reproducibility*.
- **Assumes:** all prior OS/Linux lessons. **Examples:** audit a fresh local VM workspace; compare minimal Alpine/BusyBox vs desktop Ubuntu/Fedora; design directory/group policy for a small team; choose package update cadence; capture before/after evidence in a runbook.
- **Practice:** `matching` distro to scenario; `choice` safer change; `ordering` baseline→plan→apply→verify→document; `fill_blank` for commands; guided workshop checklist using `steps`; self-review of project rubric.
- **Outcome → next:** Completes Track and hands off to final project; prepares for Cloud, Cybersecurity, Networking and Software Engineering.
- **Library:** `debian`, `ubuntu`, `fedora`, `arch-linux`, `alpine-linux`, `nixos`, `qubes-os`, `proxmox-ve`, `kvm`, `podman`.

#### D. Exercise progression

- **Basic comprehension:** OS layers, process states, permission bits and filesystem terminology with `matching`/`choice`.
- **Concept application:** trace system calls, context switches, virtual translation, permission checks, package transactions and boot order with `ordering`/`fill_blank`/`text_input`.
- **Guided problem solving:** safe sandbox shell labs, process/service inspection and log-based diagnosis using `steps` and code/terminal excerpts.
- **Independent problem solving:** case-study troubleshooting scenarios, permission/disk/memory diagnosis and trade-off decisions using `choice`/`accordion` hints.
- **Practical construction:** local VM/live-safe workspace or paper-equivalent system audit; project evidence is self-managed and checkable with rubric.

#### E. Final project or assessment

**Linux workspace administration runbook**.

- **Objective:** In a disposable local Linux environment (VM, container, live session, WSL or a provided conceptual workspace), set up and document a small safe workspace with users/groups, a directory tree with explicit permissions, an inspected process/service, package inspection, storage check and a troubleshooting incident.
- **Required knowledge:** OS architecture, processes, memory basics, filesystems, permissions, shell, packages, services/boot, troubleshooting.
- **Expected result:** A markdown/text runbook with: environment/distro and safety note; commands used and why; directory/permission table; user/group rationale; service/package inspection evidence; one simulated or real fault (for example wrong permission or stopped service) with symptom → diagnosis → fix → verification; backup/rollback or snapshot explanation; reflection on least privilege.
- **Skills demonstrated:** safe command-line practice, system reasoning, least-privilege configuration, evidence-based troubleshooting and documentation.
- **Evaluation criteria:** commands and expected outputs accurate for stated distro; least privilege justified; no destructive commands without warning/backup; troubleshooting sequence evidence-based; boot/process/permission concepts correctly applied; runbook reproducible by another learner.
- **Optional extensions:** write a small shell script or systemd user service; compare systemd vs OpenRC service setup; inspect logs after introducing an error; connect to Cloud Track by containerizing the workflow later.

#### F. Library integration

**Existing anchors:** `linux-kernel`, `glibc`, `musl`, `systemd`, `openrc`, `runit`, `sysvinit`, `systemd-boot`, `grub`, `dracut`, `elogind`, `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `flatpak`, `snapd`, `rpm-ostree`, `apparmor`, `selinux`, `firewalld`, `cockpit`, `btrfs`, `zfs`, `bash`, `busybox`, `openssh`, `debian`, `ubuntu`, `fedora`, `arch-linux`, `alpine-linux`, `nixos`, `freebsd`, `kvm`, `podman`. Use resources as “see how this works in a real distribution/component” links after direct explanation. The sourced GNU Bash reference was added for the shell lesson. **Library gaps:** a generic troubleshooting concept entry remains an optional future addition, not a blocker; existing distribution/component pages are enough for this Track.

---

### 5.6 Computer Networking — `computer-networking`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `computer-networking` |
| Official title | Computer Networking |
| Short description | A layered, practical guide to how devices communicate, from Ethernet and IP addressing to routing, TCP/UDP, DNS, TLS and troubleshooting. |
| Family | Systems & Infrastructure |
| Implementation status | **Implemented** — all 12 lessons are public and renderable, with the Small Network Design and Troubleshooting Portfolio final project. |
| Intended audience | Beginners who want to understand how devices communicate and troubleshoot networks; useful before Cloud and Cybersecurity. |
| Difficulty / final level | Beginner → Intermediate (can design a small address plan, trace packet flow and diagnose common faults). |
| Estimated study effort | 14–18 hours including network design/troubleshooting project. |
| Learning purpose | Build a practical, layered model of networks from media and Ethernet through IP addressing/subnets, routing, TCP/UDP, DNS/DHCP, secure connections and troubleshooting. |
| Completion outcomes | Explain topologies/devices and layered models; convert/plan IPv4 subnets and describe IPv6; trace Ethernet frames, routing decisions and TCP/UDP flows/ports; explain DNS/DHCP/NAT; describe TLS/VPN/firewall roles; use structured troubleshooting commands/captures; produce a small network design. |
| In scope | Conceptual and hands-on networking fundamentals, IPv4/IPv6 addressing, routing, transport, DNS/DHCP/NAT, network security encryption placement, packet-flow tracing, troubleshooting and design. |
| Out of scope | Advanced BGP/MPLS traffic engineering, deep wireless RF engineering, vendor certification commands, full cloud networking (Cloud Track), full security attack/defence (Cybersecurity Track), implementing TLS cryptography mathematics (Security Track). |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Digital Fundamentals (Internet/DNS/Web overview) and Operating Systems & Linux (commands/services/files); Computer Architecture helpful for binary/hex arithmetic.
- **Optional related knowledge:** Programming Foundations for simple scripting/automation; Cybersecurity & Privacy can be taken later.
- **Taught internally:** binary/hex and subnet arithmetic, layered models, Ethernet/frame concepts, IPv4/IPv6 addressing, routing, TCP/UDP, DNS/DHCP/NAT, TLS/VPN/firewall context, diagnostic workflow. All required math is introduced in lesson 4.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes**, though local Linux familiarity makes labs smoother.

#### C. Lesson sequence

#### 6.1 Network Fundamentals
- **ID:** `network-fundamentals` · **Position:** 1 of 12 · **Status:** Implemented.
- **Objective:** Define networks and explain layered communication, encapsulation and the TCP/IP model as a practical teaching framework.
- **Core concepts and vocabulary:** host/device, link, LAN/WAN/Internet, client/server and peer-to-peer, protocol, layer, encapsulation/decapsulation, OSI 7-layer model vs TCP/IP model (clearly labelled teaching models), package/segment/frame/packet terminology, latency/bandwidth/throughput. Vocabulary: *network, LAN, WAN, protocol, layer, encapsulation, packet, frame, segment, TCP/IP model, latency, throughput*.
- **Assumes:** Digital Fundamentals network overview or none. **Examples:** send a message from laptop to web server and place each layer; compare postal-letter encapsulation analogy; latency vs bandwidth highway analogy; identify device roles in a home network.
- **Practice:** `ordering` encapsulation/decapsulation; `matching` layer to function; `choice` LAN/WAN or packet/segment terminology; `fill_blank` for protocol/layer; guided packet-journey diagram.
- **Outcome → next:** Can explain layered communication; next surveys physical topologies and devices.
- **Library:** `http`, `tls`, `dns`, `curl`, `tcp-ip`.

#### 6.2 Topologies, Devices and Media
- **ID:** `topologies-devices-and-media` · **Position:** 2 of 12 · **Status:** Implemented.
- **Objective:** Compare network topologies, media and forwarding devices, and select suitable components for small networks.
- **Core concepts and vocabulary:** star/bus/ring/mesh topologies, physical vs logical topology, twisted pair/fiber/coax/wireless overview, connectors/signals overview, hub vs switch vs router vs access point vs modem/firewall, collision/broadcast domains conceptually, client/server/AP roles, power/range/cost trade-offs. Vocabulary: *topology, medium, switch, router, access point, modem, firewall, broadcast domain, collision domain*.
- **Assumes:** network/layers (6.1). **Examples:** home network device map; choose Wi-Fi vs Ethernet for a desktop/backup; trace a switch forwarding within LAN vs router between networks; redundancy in mesh vs cost of star.
- **Practice:** `matching` device to layer/function; `choice` best topology/medium for scenario; `ordering` modem → router → switch → host path; `fill_blank` for hub/switch/router; guided topology sketch checklist.
- **Outcome → next:** Can map physical/logical devices; next examines how Ethernet frames move data on a link.
- **Library:** `openwrt`, `opnsense`, `pfsense`, `vyos`, `pi-hole`, `tcp-ip`.

#### 6.3 Ethernet and the Data Link Layer
- **ID:** `ethernet-and-data-link` · **Position:** 3 of 12 · **Status:** Implemented.
- **Objective:** Explain link-layer framing, MAC addresses, switching tables, ARP and error detection at an introductory level.
- **Core concepts and vocabulary:** frame structure, MAC address format, unicast/broadcast/multicast, switch learning/forwarding table, VLAN preview, ARP mapping IP→MAC within local network, collision handling/CSMA/CD history vs modern switched full-duplex, CRC/error detection concept, MTU overview. Vocabulary: *frame, MAC address, switch table, broadcast, unicast, ARP, VLAN, CRC, MTU*.
- **Assumes:** devices/layers (6.1–6.2). **Examples:** trace switch forwarding table learning; ARP request/reply for local destination; frame path from host to gateway vs local peer; broadcast storm concept; compare MAC vs IP roles.
- **Practice:** `ordering` frame/ARP flow; `choice` switch forwarding/broadcast; `matching` address/term; `fill_blank` MAC/ARP; `text_input` frame overhead calculation.
- **Outcome → next:** Understand local delivery; next scales addressing across networks with IPv4.
- **Library:** `wireshark`, `linux-kernel`, `openwrt`, `tcp-ip`.

#### 6.4 IPv4 Addressing and Subnets
- **ID:** `ipv4-addressing-and-subnets` · **Position:** 4 of 12 · **Status:** Implemented.
- **Objective:** Convert IPv4 addresses and prefixes, identify network/broadcast/host ranges and design a small subnet plan.
- **Core concepts and vocabulary:** IPv4 dotted decimal/32-bit binary, network vs host portion, subnet mask/CIDR prefix, network/broadcast/usable host formulas, private/public ranges, NAT preview, default gateway, subnetting/borrowing bits, VLSM concept, address planning. Vocabulary: *IPv4, octet, subnet mask, CIDR, network address, broadcast address, host address, private address, default gateway, VLSM*.
- **Assumes:** binary/hex arithmetic (introduced in lesson or Architecture); link-layer framing (6.3). **Examples:** convert 192.168.10.37/26; compute usable hosts for /24,/25,/26; split 192.168.10.0/24 into four subnets; decide if two hosts are local or need router; gateway selection.
- **Practice:** `text_input` numeric network/host-count calculations; `choice` same-subnet determination; `fill_blank` for prefix/mask; `matching` address class/range; guided subnet planning table with hints.
- **Outcome → next:** Can plan IPv4 addressing; next examines IPv6 and modern addressing needs.
- **Library:** `dns`, `curl`, `openwrt`, `opnsense`, `tcp-ip`.

#### 6.5 IPv6 and Address Planning
- **ID:** `ipv6-and-address-planning` · **Position:** 5 of 12 · **Status:** Implemented.
- **Objective:** Explain IPv6 structure, notation, address types and coexistence with IPv4 without reteaching all subnetting theory.
- **Core concepts and vocabulary:** 128-bit address, hexadecimal groups, `::` compression rules, prefix length, global unicast/link-local/multicast/unique-local overview, SLAAC/DHCPv6 preview, no broadcast/NDP overview, IPv4-mapped/dual-stack/tunneling, address planning simplicity and privacy addresses preview. Vocabulary: *IPv6, hextet, prefix, link-local, global unicast, multicast, NDP, SLAAC, dual stack*.
- **Assumes:** IPv4 binary/subnet thinking (6.4). **Examples:** compress/expand IPv6 address; identify link-local `fe80::` vs global; lay out a `/64` site; compare host count intuition; dual-stack DNS record example (AAAA).
- **Practice:** `text_input` compressed notation/prefix question; `choice` address type/valid compression; `fill_blank` for `::` rule; `matching` record/type; guided planning checklist.
- **Outcome → next:** Can read IPv6 addresses and plan modern addressing; next routes packets between networks.
- **Library:** `dns`, `cloudflare-1-1-1-1`, `google-public-dns`, `quad9`, `tcp-ip`.

#### 6.6 Routing and Gateways
- **ID:** `routing-and-gateways` · **Position:** 6 of 12 · **Status:** Implemented.
- **Objective:** Explain how routers forward packets using routing tables, longest-prefix decisions, static routes and basic interior routing protocols.
- **Core concepts and vocabulary:** routing table, next hop, default route, directly connected vs remote network, longest prefix match, hop-by-hop forwarding and TTL, static vs dynamic routing, RIP/OSPF/BGP overview (scope and examples, not configuration depth), NAT gateway role, traceroute concept, loop prevention/TTL. Vocabulary: *router, routing table, next hop, default route, longest prefix match, hop, TTL, static route, dynamic routing, OSPF, BGP*.
- **Assumes:** IPv4/IPv6 addressing (6.4–6.5), devices/LAN (6.2–6.3). **Examples:** route table with two matching prefixes choose longest; trace packet through home router to ISP; compare static default route vs OSPF in small org; TTL expiry/loop illustration; identify gateway configuration.
- **Practice:** `ordering` routing decision/forward; `choice` selected next hop; `matching` protocol to scope; `fill_blank` default route/TTL; guided routing table lookup and final design planning.
- **Outcome → next:** Can trace network-to-network forwarding; next examines reliable vs fast transport between hosts.
- **Library:** `vyos`, `openwrt`, `opnsense`, `pfsense`, `cloudflare-1-1-1-1`, `tcp-ip`.

#### 6.7 TCP, UDP and Ports
- **ID:** `tcp-udp-and-ports` · **Position:** 7 of 12 · **Status:** Implemented.
- **Objective:** Compare TCP and UDP, explain ports/sockets, connection setup/teardown and how applications are identified.
- **Core concepts and vocabulary:** process-to-process delivery, port numbers and well-known/registered/ephemeral ranges, socket/address tuple, TCP three-way handshake, sequence/ack/retransmission/flow control/congestion control intuition, TCP teardown, UDP connectionless/use cases, reliability vs latency trade-offs, NAT/port mapping preview, common service ports examples. Vocabulary: *TCP, UDP, port, socket, handshake, segment, reliability, retransmission, congestion control, ephemeral port*.
- **Assumes:** routing/layers (6.1, 6.6). **Examples:** trace TCP handshake before HTTP request; compare streaming/game/DNS UDP vs file download TCP (without absolutist claims); map `curl https://host` to client/server ports; match service ports conceptually (not memorization-heavy); view socket state concept.
- **Practice:** `ordering` TCP handshake/teardown; `choice` TCP vs UDP for scenario with trade-off; `matching` port/service; `text_input` tuple/ephemeral question; `fill_blank` SYN/ACK/port.
- **Outcome → next:** Can explain end-to-end transport; next maps human names to addresses and configures hosts automatically.
- **Library:** `http`, `tls`, `dns`, `curl`, `openssh`, `wireshark`, `tcp-ip`.

#### 6.8 DNS and Naming
- **ID:** `dns-and-naming` · **Position:** 8 of 12 · **Status:** Implemented.
- **Objective:** Explain the DNS hierarchy, resolvers, record types, caching/TTL and basic name resolution troubleshooting.
- **Core concepts and vocabulary:** domain name hierarchy/root/TLD, zones, authoritative vs recursive resolver, stub resolver, record types A/AAAA/CNAME/MX/TXT/NS/SOA overview, caching and TTL, negative caching/errors, recursive lookup flow, hosts file and local resolution, DNS privacy (DoH/DoT preview), DNSSEC concept preview, `dig`/`nslookup` read-only usage. Vocabulary: *domain name, DNS, resolver, authoritative server, zone, record, TTL, cache, DNSSEC, DoH/DoT*.
- **Assumes:** IP addressing/routing/transport (6.4–6.7). **Examples:** trace browser `www.example.org` lookup through root/TLD/authoritative; compare cached vs uncached time; distinguish A/AAAA/CNAME/MX; inspect sample `dig` output; convert hostname to IP and then use IP with curl? concept.
- **Practice:** `ordering` DNS resolution steps; `matching` record type to use; `choice` TTL/caching outcome; `fill_blank` resolver/record; guided read-only diagnostic checklist with `dig`/`nslookup`.
- **Outcome → next:** Can explain naming and resolution; next covers automatic host configuration and address translation.
- **Library:** `dns`, `unbound`, `bind-9`, `pi-hole`, `nextdns`, `cloudflare-1-1-1-1`, `mullvad-dns`, `searxng`, `tcp-ip`.

#### 6.9 DHCP, NAT and Network Services
- **ID:** `dhcp-nat-and-network-services` · **Position:** 9 of 12 · **Status:** Implemented.
- **Objective:** Explain automatic address configuration, NAT, time/proxy services at overview level and how small networks stay manageable.
- **Core concepts and vocabulary:** DHCP discover/offer/request/ack (DORA), lease/scope/reservation/static vs dynamic, DHCPv6/SLAAC preview, NAT/PAT address translation table, private→public boundary, port forwarding trade-offs, DNS/DHCP interaction, NTP time sync importance, proxy/reverse proxy concept, guest/IoT network isolation concept preview. Vocabulary: *DHCP, lease, scope, reservation, NAT, PAT, port forwarding, NTP, proxy, reverse proxy*.
- **Assumes:** IP/ports/DNS (6.4–6.8). **Examples:** trace a new laptop getting IP/mask/gateway/DNS; NAT translation table for two internal hosts browsing; why wrong gateway looks like “no internet”; NTP clock relation to certificates; guest VLAN concept.
- **Practice:** `ordering` DHCP DORA; `choice` NAT/lease behavior; `matching` service to role; `fill_blank` for DHCP/NAT/NTP; guided home-network address configuration checklist.
- **Outcome → next:** Can configure network service concepts; next protects connections with encryption.
- **Library:** `pi-hole`, `technitium-dns-server`, `opendns`, `nextdns`, `openssh`, `nginx`, `tcp-ip`, `dhcp`.

#### 6.10 Encryption and Secure Network Connections
- **ID:** `encryption-and-secure-connections` · **Position:** 10 of 12 · **Status:** Implemented.
- **Objective:** Explain where TLS, certificates, VPNs and firewalls fit in the network model and what they protect—and do not protect.
- **Core concepts and vocabulary:** confidentiality/integrity/authentication goals, symmetric/asymmetric roles in TLS handshake overview, certificates/CA/trust chains, TLS termination/reverse proxy, HTTPS vs other secure protocols (SSH), VPN/tunnel concept and remote-access vs site-to-site, WireGuard/IPsec examples concept, firewall/ACL/segmentation role, metadata exposure, endpoint trust limit. Vocabulary: *encryption, TLS, certificate, certificate authority, VPN, tunnel, firewall, segmentation, metadata, endpoint*.
- **Assumes:** TCP/UDP, DNS, routing (6.6–6.9); Digital Fundamentals HTTPS overview. **Examples:** trace HTTPS handshake at high level and server certificate check; VPN encrypts transport to VPN endpoint but endpoint sees traffic; firewall blocks inbound port vs encryption; public Wi-Fi threat; why HTTPS doesn't hide destination IP from network observer.
- **Practice:** `matching` control to goal; `choice` what TLS/VPN does not protect; `ordering` TLS handshake/trust check; `fill_blank` certificate/VPN; guided security-design checklist for final project.
- **Outcome → next:** Can place security controls in the network; next applies a structured troubleshooting method.
- **Library:** `tls`, `openssh`, `lets-encrypt`, `certbot`, `firewalld`, `tor-daemon`, `tor-browser`, `wireshark`, `tcp-ip`.

#### 6.11 Network Troubleshooting
- **ID:** `network-troubleshooting` · **Position:** 11 of 12 · **Status:** Implemented.
- **Objective:** Diagnose common network faults from physical/link through IP, routing, DNS, transport and application using evidence.
- **Core concepts and vocabulary:** layered troubleshooting workflow, define scope/local vs remote, cables/link lights, interface/IP config, gateway/ping/route test, DNS resolution test, port/service test (`curl`, `ss`, `nc` concept), packet capture with Wireshark (filters, read-only), latency/packet-loss/jitter, MTU/fragmentation preview, logs, common failure patterns, documenting evidence and safe changes. Vocabulary: *symptom, link state, gateway, route, DNS failure, port/service test, packet capture, latency, packet loss, jitter, MTU*.
- **Assumes:** all prior networking lessons (6.1–6.10). **Examples:** “no internet” decision tree; `curl` vs `dig` vs route check; capture DNS/ARP/TCP handshake frames; distinguish local link failure from upstream DNS failure; compare `ping` blocked vs service down.
- **Practice:** `ordering` troubleshooting layers; `choice` best next evidence; `matching` tool to layer; `fill_blank` for read-only commands/filters; text-based capture trace interpretation; guided incident report template.
- **Outcome → next:** Can systematically locate faults; final lesson synthesises into a small network design.
- **Library:** `wireshark`, `curl`, `http`, `dns`, `tls`, `openssh`, `pi-hole`, `unbound`, `tcp-ip`.

#### 6.12 Network Design Case Study
- **ID:** `network-design-case-study` · **Position:** 12 of 12 · **Status:** Implemented.
- **Objective:** Produce an address plan, topology, service/security rationale and troubleshooting runbook for a small network.
- **Core concepts and vocabulary:** requirements gathering (users, devices, services, growth), segmentation, subnet planning, DHCP/DNS/NAT, gateway/routing, firewall policy, remote access/TLS, monitoring/troubleshooting, redundancy/cost trade-offs, documentation. Vocabulary: *requirements, address plan, segmentation, DMZ, firewall policy, redundancy, runbook, service level*.
- **Assumes:** all prior networking lessons. **Examples:** design a home office with guest/IoT/work segments; plan a small office with server/DMZ, DHCP, DNS, backups; choose IPv4+IPv6 approach; justify one redundant link or explain why not; final project checklist.
- **Practice:** `choice` design trade-off; `matching` requirement to control; `ordering` design workflow; `fill_blank` for design terms; `steps` project planning; self-assessment rubric.
- **Outcome → next:** Completes Track and hands off to final project; supports Cloud and Cybersecurity.
- **Library:** `openwrt`, `opnsense`, `pfsense`, `vyos`, `nginx`, `firewalld`, `tls`, `dns`, `openssh`, `wireshark`, `tcp-ip`, `dhcp`.

#### D. Exercise progression

- **Basic:** device/layer/term matching, binary/subnet calculations and protocol recognition.
- **Concept application:** ordering encapsulation, ARP/DNS/DHCP/TCP flows, routing table lookups and `fill_blank`/`choice` diagnostics.
- **Guided problem solving:** worked subnet plans, packet-flow traces and capture/command interpretation with `steps`.
- **Independent:** troubleshooting cases, addressing/security trade-off decisions and design critiques with hints via `accordion`.
- **Practical construction:** final network design and optional packet-capture/local command lab using safe owned environments; no network scanning outside owned lab.

#### E. Final project or assessment

**Small network design and troubleshooting portfolio**.

- **Objective:** Design a small network (for example a home/school lab or small office) and produce a troubleshooting runbook for it.
- **Required knowledge:** layered models, Ethernet, IPv4 subnetting, IPv6 basics, routing, TCP/UDP, DNS, DHCP/NAT, TLS/VPN/firewall roles, troubleshooting method.
- **Expected result:** Design document with topology diagram, device/medium choices, IPv4 subnet table (and IPv6 approach), DHCP/DNS/NAT plan, routing/gateway description, security controls and trade-offs, packet-flow walkthrough for a web request, plus 4–5 troubleshooting scenarios with evidence/commands and expected results.
- **Skills demonstrated:** addressing/design calculation, layered reasoning, secure configuration planning, diagnosis and technical documentation.
- **Evaluation criteria:** subnet math correct; no overlapping networks; gateway/DNS/ports consistent; IPv6 notation accurate; security claims bounded (no “VPN is anonymous” myths); troubleshooting follows layered evidence; diagrams/tables clear and complete.
- **Optional extensions:** capture an owned-lab DNS/TCP handshake in Wireshark and annotate; simulate an OpenWrt/OPNsense topology; add a remote-access scenario with SSH/TLS; present cost/redundancy trade-offs.

#### F. Library integration

**Existing anchors:** `http`, `tls`, `dns`, `curl`, `wireshark`, `openssh`, `firewalld`, `nginx`, `openwrt`, `opnsense`, `pfsense`, `vyos`, `unbound`, `bind-9`, `pi-hole`, `technitium-dns-server`, `nextdns`, `opendns`, `mullvad-dns`, `cloudflare-1-1-1-1`, `google-public-dns`, `quad9`, `adguard-dns`, `control-d`, `lets-encrypt`, `certbot`, `tor-daemon`, `tor-browser`, plus the sourced `tcp-ip` and `dhcp` protocol references added for this Track. Use component/protocol entries as post-concept references and real configuration examples. **Library gaps:** no dedicated Ethernet, IPv6 or router concept entry; existing `dns`, `http`, `tls`, `tcp-ip`, `dhcp` + tools cover most needs. Recommend future additions only if scholarly/technical value justifies them; do not add one-off vendor stubs.

---

### 5.7 Cloud & Infrastructure — `cloud-infrastructure`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `cloud-infrastructure` |
| Official title | Cloud & Infrastructure |
| Short description | A provider-neutral introduction to cloud service models, virtualization, containers, storage, deployment, operations, reliability and architecture trade-offs. |
| Family | Systems & Infrastructure |
| Implementation status | **Implemented** — all 10 lessons are public and renderable, with the provider-neutral Cloud Infrastructure Capstone final project. |
| Intended audience | Learners who understand OS/Linux and networking and want to design, deploy and operate virtualized/cloud infrastructure. |
| Difficulty / final level | Intermediate (requires OS + Networking; exits able to design and justify a small reliable deployment). |
| Estimated study effort | 12–16 hours including design capstone and optional local lab. |
| Learning purpose | Explain cloud service models and virtualization/containers, then apply networking, identity, storage, deployment, automation, observability, reliability and cost trade-offs. |
| Completion outcomes | Compare IaaS/PaaS/SaaS and responsibility boundaries; explain VMs vs containers and their isolation; design virtual networks/access control; plan storage/backups; describe IaC/deployment and automation; design monitoring and reliability/scaling/cost strategy; produce a defensible architecture. |
| In scope | Cloud concepts and provider-neutral architecture, virtualization/containers, cloud networking/IAM basics, distributed storage/backups, deployment/IaC concepts, operations/monitoring, reliability/scaling/cost, optional local container/VM lab. |
| Out of scope | Provider-specific certification memorization, advanced Kubernetes internals, deep distributed-consensus theory, cloud account signup requirements, full cybersecurity depth, application development. |

#### B. Prerequisites

- **Required:** Operating Systems & Linux (`operating-systems-linux`) and Computer Networking (`computer-networking`) — CLI/processes/files/services/permissions and IP/subnets/routing/DNS/TLS/ports.
- **Recommended:** Programming Foundations (scripting/automation), Software Engineering (version control/testing/documentation), Digital Fundamentals (survey context).
- **Optional related knowledge:** Data & Databases (storage/backups), Cybersecurity & Privacy (shared responsibility/threat modelling), Computer Architecture (virtualization context).
- **Taught internally:** cloud service models, virtualization and container isolation, virtual networking/IAM concepts, storage/backup/replication trade-offs, IaC/deployment pipelines, operations/observability, SLO/reliability/scaling/cost. Provider-specific commands are examples, not the subject.
- **Tracks that should be completed beforehand:** `operating-systems-linux` and `computer-networking`.
- **Independent beginner start:** **No** — required OS and Networking foundations; a learner without them should complete those Tracks first.

#### C. Lesson sequence

#### 7.1 Cloud Computing and Service Models
- **ID:** `cloud-computing-and-service-models` · **Position:** 1 of 10 · **Status:** Implemented.
- **Objective:** Explain cloud computing characteristics, service models, deployment models and shared responsibility.
- **Core concepts and vocabulary:** on-demand self-service, broad network access, resource pooling, elasticity, measured service; IaaS/PaaS/SaaS with examples and control boundaries; public/private/hybrid/community deployment; region/AZ/edge concepts; capex/opex and vendor lock-in; shared responsibility model; availability/durability basics. Vocabulary: *cloud computing, IaaS, PaaS, SaaS, region, availability zone, elasticity, shared responsibility, vendor lock-in*.
- **Assumes:** OS + Networking prerequisites. **Examples:** classify email SaaS vs VM IaaS vs managed app PaaS; map who secures what for a VM vs object storage; choose cloud vs on-prem for a small app; read a sample SLA/availability statement critically.
- **Practice:** `matching` model to control boundary; `choice` deployment model/scenario; `ordering` request→provision→use→teardown lifecycle; `fill_blank` for IaaS/PaaS/SaaS; guided service comparison table.
- **Outcome → next:** Can place services and responsibilities; next examines the virtualization technology beneath cloud VMs.
- **Library:** `debian`, `ubuntu`, `fedora`, `nextdns`, `fastmail`, `proton-mail` (service examples), `proxmox-ve`.

#### 7.2 Virtualization and Virtual Machines
- **ID:** `virtualization-and-virtual-machines` · **Position:** 2 of 10 · **Status:** Implemented.
- **Objective:** Explain hypervisors, VM lifecycle, resource allocation, isolation and snapshots/backups.
- **Core concepts and vocabulary:** virtual machine, hypervisor type 1/type 2, host vs guest, virtual CPU/memory/disk/network devices, KVM/bhyve examples, hardware virtualization extensions, isolation boundary, VM image/template, clone/snapshot vs backup difference, migration/HA concept, density/overcommit caveats. Vocabulary: *virtual machine, hypervisor, host, guest, virtual CPU, snapshot, template, clone, live migration, overcommit*.
- **Assumes:** cloud models (7.1), OS processes/files (OS Track), CPU modes/memory (Architecture recommended). **Examples:** run two VMs on one host and map isolation; snapshot before risky patch vs backup to separate storage; allocate vCPU/RAM from requirements; compare VM startup with container; failure of a host and restart/migration concept.
- **Practice:** `ordering` VM provisioning→boot→configure→snapshot/backup→destroy; `choice` snapshot vs backup; `matching` hypervisor term/role; `fill_blank` host/guest; guided local VM/concept planning checklist.
- **Outcome → next:** Can reason about VM infrastructure; next compares lighter container isolation and images.
- **Library:** `kvm`, `bhyve`, `proxmox-ve`, `linux-kernel`, `zfs`, `btrfs`.

#### 7.3 Containers and Container Images
- **ID:** `containers-and-container-images` · **Position:** 3 of 10 · **Status:** Implemented.
- **Objective:** Explain container namespaces/cgroups, images/layers/registries, Dockerfile/compose ideas and container vs VM trade-offs.
- **Core concepts and vocabulary:** container vs VM, kernel namespaces/cgroups/root filesystem, OCI image concept, layers/caching, registry, image tag/digest, container lifecycle, volumes vs bind mounts, network namespaces/ports preview, Podman/rootless model, compose/orchestration overview, image supply-chain/scanning preview, stateless vs stateful. Vocabulary: *container, image, layer, registry, namespace, cgroups, volume, rootless, OCI, orchestration*.
- **Assumes:** VM/virtualization (7.2), OS processes/filesystems/permissions, networking ports. **Examples:** package an app into an image vs VM; trace create/start/stop/remove; stateless web container + external database volume; why rootless containers reduce risk; image layer cache; compute resource limits.
- **Practice:** `matching` VM/container property; `ordering` build→push→pull→run→stop; `choice` stateful data handling; `fill_blank` namespace/volume; guided local Podman/Docker concept command checklist.
- **Outcome → next:** Can choose VMs or containers appropriately; next designs cloud networking and access boundaries.
- **Library:** `podman`, `systemd`, `alpine-linux`, `busybox`, `linux-kernel`, `nginx`, `kubernetes`.

#### 7.4 Cloud Networking and Access Control
- **ID:** `cloud-networking-and-access-control` · **Position:** 4 of 10 · **Status:** Implemented.
- **Objective:** Design a segmented virtual network and least-privilege identity/access model for cloud resources.
- **Core concepts and vocabulary:** virtual network/VPC, subnets/route tables, internet gateway/NAT/load balancer concepts, security groups/network ACLs/firewall rules, public vs private subnets, bastion/jump host and SSH remote access, DNS/load balancing, identity providers, principals/roles/policies, least privilege, service accounts, secrets management, audit logs preview, zero-trust idea. Vocabulary: *virtual network, VPC, subnet, route table, internet gateway, load balancer, security group, IAM, principal, role, least privilege, secret*.
- **Assumes:** cloud models/VMs/containers (7.1–7.3) and Networking Track (subnets/routing/DNS/TLS/ports). **Examples:** place web tier public subnet, app private subnet, database isolated subnet; write a minimal firewall rule rationale; design roles (deployer/reader/admin); avoid long-lived root keys; trace request through load balancer to private app; explain metadata service risk.
- **Practice:** `matching` resource to network/security control; `choice` least-privilege role; `ordering` request path/ACL evaluation; `fill_blank` for VPC/subnet/IAM; guided architecture diagram and rule table.
- **Outcome → next:** Can secure network/identity boundaries; next plans durable data storage and backups.
- **Library:** `firewalld`, `openssh`, `nginx`, `tls`, `dns`, `apparmor`, `selinux`, `opnsense`, `pfsense`.

#### 7.5 Distributed Storage and Backups
- **ID:** `distributed-storage-and-backups` · **Position:** 5 of 10 · **Status:** Implemented.
- **Objective:** Compare block/file/object storage, replication/durability, snapshots and backup/restore strategies.
- **Core concepts and vocabulary:** block vs file vs object storage, bucket/object lifecycle, local vs distributed storage, replication factor/consistency/durability basics, RAID vs replication vs backups, snapshot vs backup, backup 3-2-1 principle, restore testing, encryption at rest, lifecycle/retention/cost, WORM/archival preview. Vocabulary: *block storage, file storage, object storage, replication, durability, availability, snapshot, backup, restore, 3-2-1, lifecycle*.
- **Assumes:** VM/container storage (7.2–7.3), OS filesystems (OS Track), cloud services (7.1). **Examples:** choose object storage for static assets vs block volume for database; SQLite/small DB backup and restore procedure; snapshot on same disk is not a backup; calculate copies/availability; lifecycle deletion policy; cached content example.
- **Practice:** `matching` storage type/use case; `choice` backup strategy weakness; `ordering` backup→copy offsite→verify restore; `fill_blank` for replication/snapshot; guided backup plan table with RPO/RTO concept.
- **Outcome → next:** Can design durable data handling; next turns manual steps into reproducible deployments.
- **Library:** `zfs`, `btrfs`, `truenas`, `openmediavault`, `archivebox`, `common-crawl` (dataset/distribution context).

#### 7.6 Deployment and Infrastructure as Code
- **ID:** `deployment-and-infrastructure-as-code` · **Position:** 6 of 10 · **Status:** Implemented.
- **Objective:** Explain reproducible deployment, declarative configuration, IaC workflow, CI/CD and environment promotion.
- **Core concepts and vocabulary:** imperative vs declarative, infrastructure as code, desired state/plan/apply concept, idempotence, version control for infrastructure, environment/dev/staging/prod, build artifact vs deployment, CI/CD pipeline stages, configuration vs secrets separation, immutable deployment preview, rollback/versioning, drift concept, example provider-neutral YAML/Terraform-like pseudocode (labelled illustrative). Vocabulary: *infrastructure as code, declarative, idempotence, plan/apply, CI/CD, pipeline, environment, artifact, drift, rollback*.
- **Assumes:** OS/Networking/containers (7.3–7.4), Software Engineering recommended (Git/tests/docs). **Examples:** manual server setup vs scripted reproducible setup; review a plan before apply; pipeline test→build image→deploy staging→approval→prod; store secrets outside repository; rollback previous version; detect config drift.
- **Practice:** `ordering` change pipeline/IaC workflow; `choice` imperative vs declarative/best rollback; `matching` CI/CD stage/role; `fill_blank` for idempotence/declarative; guided deployment checklist.
- **Outcome → next:** Can make deployments repeatable; next manages running infrastructure safely and automations.
- **Library:** `git`, `nginx`, `podman`, `systemd`, `debian`, `ubuntu`, `opentofu`.

#### 7.7 Infrastructure Management and Automation
- **ID:** `infrastructure-management-and-automation` · **Position:** 7 of 10 · **Status:** Implemented.
- **Objective:** Manage servers/cloud resources through remote access, configuration automation, inventories and safe change practices.
- **Core concepts and vocabulary:** inventory/asset management, bootstrap vs configuration management, SSH/remote execution and key management, package/patch management, service management, cron/scheduled jobs, runbooks vs automation, configuration drift, secrets rotation, access review, audit logs, blast radius, least automation privilege, change windows. Vocabulary: *inventory, bootstrap, configuration management, idempotence, remote execution, patch management, runbook, drift, audit log, blast radius*.
- **Assumes:** IaC/deployment (7.6), Linux OS administration, cloud networking/access. **Examples:** check package updates across two servers; automate safe log rotation; use a runbook to restart a service; avoid hardcoded SSH keys; review an automation script for dangerous wildcard deletion; rollback a bad change.
- **Practice:** `matching` task to automation approach; `choice` safe action/blast radius; `ordering` inventory→plan→execute→verify→document; `fill_blank` for idempotence/runbook; guided operations checklist.
- **Outcome → next:** Can operate systems repeatably; next observes health and failures.
- **Library:** `openssh`, `systemd`, `cockpit`, `firewalld`, `git`, `debian`, `alpine-linux`, `ansible`.

#### 7.8 Monitoring, Logging and Observability
- **ID:** `monitoring-logging-and-observability` · **Position:** 8 of 10 · **Status:** Implemented.
- **Objective:** Define health signals, structured logs/metrics/traces and alerting that informs action without noise.
- **Core concepts and vocabulary:** observability pillars (logs/metrics/traces), resource vs application vs business metrics, counters/gauges/histograms, logging levels and structured logs, correlation/request ID, health checks, SLI/SLO/error budget, alert fatigue, symptom vs cause, dashboards, retention/privacy. Vocabulary: *observability, metric, log, trace, health check, SLI, SLO, error budget, alert, retention*.
- **Assumes:** deployment/operations (7.6–7.7), containers/network. **Examples:** choose four useful signals for a web service (latency, error rate, traffic, saturation); differentiate CPU high but healthy vs user-facing errors; design alert “checkout failures > threshold for 5 min”; scrub personal data from logs; trace a request ID across services.
- **Practice:** `matching` signal to question; `choice` better alert/metric; `ordering` detect→diagnose→mitigate→postmortem; `fill_blank` for SLI/SLO; guided dashboard/plan checklist.
- **Outcome → next:** Can observe and alert meaningfully; next addresses reliability, scaling and cost.
- **Library:** `nginx`, `systemd`, `wireshark`, `cockpit`, `security-onion` (log/monitoring context), `prometheus`.

#### 7.9 Reliability, Scaling and Cost
- **ID:** `reliability-scaling-and-cost` · **Position:** 9 of 10 · **Status:** Implemented.
- **Objective:** Apply redundancy, failure domains, scaling strategies, capacity and cost trade-offs to a small architecture.
- **Core concepts and vocabulary:** reliability vs availability vs durability, redundancy and single point of failure, failure domains/regions/zones, load balancing/health checks, horizontal vs vertical scaling, stateless vs stateful scaling, autoscaling/cold start, queue/backpressure/batch preview, caching trade-offs, RTO/RPO, capacity planning, cost drivers (compute/storage/egress), right-sizing, reserved vs on-demand budget concept, FinOps basics. Vocabulary: *reliability, availability, durability, single point of failure, failure domain, horizontal scaling, vertical scaling, autoscaling, RTO, RPO, right-sizing, cost driver*.
- **Assumes:** monitoring (7.8), storage/networking/deployment (7.4–7.6). **Examples:** single-server vs multi-AZ web stack; scale static web tier horizontally, scale database thoughtfully; choose cache to cut cost/latency and name invalidation risk; calculate availability chain and cost drivers; define RTO/RPO for small app; avoid overprovisioning.
- **Practice:** `choice` scaling bottleneck/solution; `text_input` numeric availability/cost calculation; `matching` trade-off to risk; `ordering` capacity plan steps; guided reliability/cost worksheet with hints.
- **Outcome → next:** Can justify architecture trade-offs; final lesson synthesises a full deployment design.
- **Library:** `nginx`, `zfs`, `proxmox-ve`, `btrfs`, `podman`, `kvm`, `truenas`, `prometheus`, `opentofu`.

#### 7.10 Cloud Infrastructure Capstone
- **ID:** `cloud-infrastructure-capstone` · **Position:** 10 of 10 · **Status:** Implemented.
- **Objective:** Produce a complete provider-neutral cloud architecture and operations plan with explicit trade-offs, risks and costs.
- **Core concepts and vocabulary:** requirements/NFRs, architecture diagram, network/IAM/storage/deployment/monitoring/backup/scaling/cost decisions, shared responsibility, threat/risk notes, migration/rollback, documentation/runbook, architecture decision records. Vocabulary: *requirements, non-functional requirement, architecture diagram, runbook, decision record, risk, trade-off, cost estimate*.
- **Assumes:** all prior Cloud lessons and required prerequisites. **Examples:** deploy a small stateless web app + database with object storage and backups; choose VM vs container; place tiers in private subnets; define roles; alerting/SLO; budget estimate; disaster recovery scenario; optional local Podman/VM lab.
- **Practice:** `ordering` design workflow; `choice` architecture decision with justification; `matching` requirement to control; `fill_blank` terms; `steps` rubric and peer-review checklist.
- **Outcome → next:** Completes Track; supports Cybersecurity cloud case studies and AI inference deployment.
- **Library:** `proxmox-ve`, `kvm`, `bhyve`, `podman`, `nginx`, `tls`, `firewalld`, `openssh`, `zfs`, `btrfs`, `truenas`, `openmediavault`, `debian`, `ubuntu`, `ansible`, `opentofu`, `kubernetes`, `prometheus`.

#### D. Exercise progression

- **Basic:** service-model matching, storage/network/VM vocab, cloud characteristic checks.
- **Application:** `ordering` provision/deploy/request/backup workflows; `choice` responsibility/trade-off/scaling decisions; `fill_blank` and `text_input` for costs/subnets/availability.
- **Guided solving:** network/IAM diagrams, VM-vs-container comparison, backup plan and deployment pipeline with `steps`.
- **Independent:** reliability/cost trade-off scenario, troubleshooting deployment, security responsibility analysis.
- **Practical construction:** provider-neutral capstone + optional local container/VM exercise; no paid cloud account required.

#### E. Final project or assessment

**Provider-neutral cloud deployment architecture**.

- **Objective:** Design a small reliable deployment for a chosen service (for example a community notes site with API and database) using at least one VM/container component, managed storage, network segmentation, IAM, deployment workflow, monitoring and backup/recovery plan.
- **Required knowledge:** all Cloud lessons plus OS/Networking prerequisites.
- **Expected result:** Architecture report with context/requirements; diagram and component choices (VM vs container/service model); network/subnet/firewall table; IAM roles and secrets approach; storage/backup/RTO/RPO plan; deployment/IaC pipeline sketch; monitoring/SLO/alert plan; scaling and cost worksheet; risk/shared-responsibility note and rollback/restore runbook.
- **Skills demonstrated:** architecture design, system trade-off analysis, security/operations reasoning, cost/availability calculation, clear documentation.
- **Evaluation criteria:** requirements mapped to components; network/IAM least privilege; no single point of failure unexamined; backup includes restore test; monitoring measures user-visible health; cost/scaling assumptions explicit; provider-neutral reasoning with examples labelled; no unsupported guarantees.
- **Optional extensions:** implement a local Podman/VM version; simulate a failed instance and restore; write an infrastructure-as-code skeleton; compare two deployment options with decision record.

#### F. Library integration

**Existing anchors:** `kvm`, `bhyve`, `podman`, `systemd`, `nginx`, `tls`, `firewalld`, `openssh`, `zfs`, `btrfs`, `truenas`, `openmediavault`, `proxmox-ve`, `debian`, `ubuntu`, `alpine-linux`, `busybox`, `cockpit`, `git`, `apparmor`, `selinux`, plus the sourced `opentofu`, `kubernetes`, `ansible` and `prometheus` component references added for this Track. Use as real component/platform examples after provider-neutral concepts. **Library gaps:** the earlier orchestration/IaC gap was addressed by sourced OpenTofu and Kubernetes references; remaining provider-neutral architecture or service-specific cloud concepts should be added only if reusable and well sourced, and cloud lessons must not assume any single paid provider or account.

---

### 5.8 Web Development — `web-development`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `web-development` |
| Official title | Web Development |
| Short description | A project-based introduction to building responsive, accessible, interactive websites with HTML, CSS, JavaScript and Web APIs. |
| Family | Software & Data |
| Implementation status | **Planned** |
| Intended audience | Beginners who want to build web pages and interactive client-side sites; learners who want a practical construction Track. |
| Difficulty / final level | Beginner → Intermediate (can build and validate a small responsive, accessible, interactive website). |
| Estimated study effort | 15–20 hours including complete website project. |
| Learning purpose | Teach the Web platform by building: semantic HTML, CSS layout/responsive/accessibility, JavaScript/DOM/events, forms, HTTP/APIs/JSON, async UI, basic security/privacy and testing/debugging. |
| Completion outcomes | Explain browser/server roles and HTTP; write semantic HTML and responsive accessible CSS; use JavaScript values/control/functions/events/DOM; validate forms; consume JSON APIs with `fetch` and handle states/errors; apply basic web security/privacy; debug/performance-check; construct and document a complete small website. |
| In scope | Client-side web development with standards-based HTML/CSS/JavaScript, browser DevTools, local or public static hosting, APIs, accessibility and secure privacy-minded practice. |
| Out of scope | Backend server implementation, database administration (Data Track), deep browser-engine internals (Architecture/Programming context), advanced frameworks/bundlers, native mobile apps, offensive web hacking (Cybersecurity Track). |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Programming Foundations (values/variables/control/functions/errors — JavaScript lessons adapt them), Computer Networking (HTTP/DNS/TLS/ports context), Digital Fundamentals (Internet/Web overview).
- **Optional related knowledge:** Algorithms & Data Structures (collections/search in client apps), Software Engineering (Git/testing), Cybersecurity & Privacy (later depth).
- **Taught internally:** HTML semantics, CSS box/layout/responsive/accessibility, JavaScript syntax/control/functions/collections, DOM/events, forms, HTTP/API/JSON/fetch, browser security/privacy basics, DevTools/testing, project structure. JavaScript is introduced in context; Programming Foundations is helpful but not required.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes** if willing to practice JavaScript fundamentals carefully; a learner weak in programming should consider Programming Foundations first or alongside early lessons.

#### C. Lesson sequence

#### 8.1 How the Web Works in Practice
- **ID:** `how-the-web-works-in-practice` · **Position:** 1 of 12 · **Status:** Planned.
- **Objective:** Map browser/server roles, URLs, requests/responses and the HTML/CSS/JS pipeline before writing code.
- **Core concepts and vocabulary:** client/server, URL anatomy, DNS/HTTP/HTTPS recap, request methods/status, headers/body overview, browser cache, DOM rendering pipeline overview, HTML/CSS/JavaScript roles, developer tools network/elements/console overview, static vs dynamic sites, where files live. Vocabulary: *client, server, URL, HTTP, request, response, status code, header, DOM, static site, dynamic site, developer tools*.
- **Assumes:** none (Digital Fundamentals Web preview helpful). **Examples:** trace loading a small page and inspect DevTools Network; identify elements/styles/scripts; view source vs inspect DOM difference; open a local `index.html` in browser; break URL into parts.
- **Practice:** `ordering` page request/render sequence; `matching` URL/HTTP part to role; `choice` status code/static vs dynamic; `fill_blank` for HTML/CSS/JS roles; guided DevTools inspection checklist.
- **Outcome → next:** Can see the web as a request-response + rendering system; next builds the document structure.
- **Library:** `http`, `tls`, `dns`, `mozilla-firefox`, `gecko`, `v8`, `nginx`.

#### 8.2 HTML Structure and Semantics
- **ID:** `html-structure-and-semantics` · **Position:** 2 of 12 · **Status:** Planned.
- **Objective:** Write valid semantic HTML with proper document structure, headings, lists, links, media and accessible text.
- **Core concepts and vocabulary:** document skeleton (`<!DOCTYPE html>`, `html`, `head`, `meta`, `title`, `body`), elements/attributes, headings hierarchy, paragraphs/emphasis, lists, links and relative/absolute paths, images with alt text, semantic landmarks (`header/main/nav/section/article/aside/footer`), button vs link, tables for tabular data, forms preview, validity and browser debugging. Vocabulary: *tag, element, attribute, doctype, semantic HTML, landmark, alt text, relative path, valid document*.
- **Assumes:** web request/response map (8.1). **Examples:** build a personal profile page skeleton; choose correct heading/landmark; fix an image link path; add alt text; detect malformed nesting; compare div soup with semantic markup.
- **Practice:** `matching` element to purpose; `ordering` document outline/nesting; `choice` semantic element/alt text; `fill_blank` tags/attributes; guided page build checklist and local browser view.
- **Outcome → next:** Can structure content accessibly; next styles it with CSS.
- **Library:** `web-platform-tests`, `mozilla-firefox`, `memento-web`.

#### 8.3 CSS Styling and the Box Model
- **ID:** `css-styling-and-box-model` · **Position:** 3 of 12 · **Status:** Planned.
- **Objective:** Apply CSS selectors, cascade, inheritance, colours/typography and the box model to a clean page.
- **Core concepts and vocabulary:** CSS syntax/rules, selectors (type/class/id/attribute/pseudo-classes/descendant), specificity and cascade order, inheritance, custom properties (variables), colours/contrast, typography/line height, box model (content/padding/border/margin), `box-sizing`, display block/inline/inline-block/flex/grid overview, positioning overview, normal flow, units (`px`, `rem`, `%`, `vw/vh`), border/background, DevTools style inspection. Vocabulary: *CSS, selector, property, value, specificity, cascade, inheritance, custom property, box model, margin, padding, border, display, normal flow*.
- **Assumes:** semantic HTML (8.2). **Examples:** style the profile page; fix a spacing bug via box model; identify why a selector loses; use CSS variables for theme colours; centre a card with flex; compare `px` vs `rem`.
- **Practice:** `choice` specificity/cascade outcome; `ordering` selector matching/computed style; `matching` property to box part; `fill_blank` for class/display/box-sizing; guided style page checklist.
- **Outcome → next:** Can control presentation; next makes layouts responsive and accessible across devices.
- **Library:** `web-platform-tests`, `mozilla-firefox`, `chromium-browser`.

#### 8.4 Layout, Responsive Design and Accessibility
- **ID:** `layout-responsive-and-accessible-design` · **Position:** 4 of 12 · **Status:** Planned.
- **Objective:** Build responsive layouts with Flexbox/Grid and apply inclusive accessibility practices across input methods.
- **Core concepts and vocabulary:** Flexbox axes/alignment/wrapping, CSS Grid rows/columns/fr/repeat, responsive design and viewport meta, media queries, mobile-first approach, fluid images, relative units, semantic/ARIA caveats (prefer native semantics), keyboard focus/visible focus, colour contrast, reduced motion, screen-reader labels/form association, accessible name, alt/empty alt, landmark skip link, testing with browser zoom/keyboard. Vocabulary: *Flexbox, CSS Grid, breakpoint, media query, mobile-first, viewport, accessible name, focus order, contrast, screen reader, responsive design*.
- **Assumes:** CSS box model/selectors (8.3) and semantic HTML (8.2). **Examples:** responsive card grid; navigation that wraps at narrow width; keyboard-only tab test; missing label bug; contrast check; `prefers-reduced-motion`; compare Grid vs Flexbox choice.
- **Practice:** `choice` layout/a11y fix; `matching` issue to standard; `ordering` mobile-first CSS adjustment; `fill_blank` for `grid-template-columns`/media query; guided responsive + accessibility audit checklist.
- **Outcome → next:** Can build accessible responsive pages; next adds behaviour with JavaScript.
- **Library:** `mozilla-firefox`, `playwright`, `web-platform-tests`, `orion-browser`, `safari-browser`.

#### 8.5 JavaScript for the Web
- **ID:** `javascript-for-the-web` · **Position:** 5 of 12 · **Status:** Planned.
- **Objective:** Use JavaScript values/types, variables, expressions, control flow, functions and arrays/objects to compute and log results in the browser.
- **Core concepts and vocabulary:** script loading (`defer`), `let`/`const` and block scope, types (`string/number/boolean/null/undefined`), coercion pitfalls (`===` vs `==`), template literals, operators/conditions/loops, functions/arrow functions/parameters/return, arrays/objects overview, `JSON` preview, console/debugging, strict mode/error basics; comparison to Python concepts where appropriate. Vocabulary: *let/const, primitive, coercion, strict equality, function, arrow function, array, object, template literal, console*.
- **Assumes:** prior Programming helpful; no JavaScript assumed. **Examples:** calculate totals/format message; convert a Python loop/condition into JS carefully; predict `"2"*"3"` vs `"2"+"3"`? (concise coercion example); function `formatPrice`; array filter preview; use console to inspect variables.
- **Practice:** `choice` coercion/`===` result; `ordering` declaration→call→return; `fill_blank` for let/const/function/arrow; `text_input` expected output; guided browser console lab.
- **Outcome → next:** Can compute and organise logic in JS; next connects code to page elements and user events.
- **Library:** `v8`, `spidermonkey`, `javascriptcore`, `mozilla-firefox`, `gecko`.

#### 8.6 DOM and Events
- **ID:** `dom-and-events` · **Position:** 6 of 12 · **Status:** Planned.
- **Objective:** Select/manipulate DOM nodes and handle user events safely without innerHTML injection.
- **Core concepts and vocabulary:** DOM tree, `querySelector`/`querySelectorAll`, node properties/textContent, createElement/appendChild/remove, class/style/attribute changes, event object, event listener, event bubbling/stopping, delegation preview, `DOMContentLoaded`/`defer`, event-driven state, avoiding `innerHTML` with untrusted data, progressive enhancement, small interactive component pattern. Vocabulary: *DOM, selector, node, element, event, listener, bubbling, delegation, progressive enhancement, textContent*.
- **Assumes:** HTML/CSS (8.2–8.4), JavaScript basics (8.5). **Examples:** click button toggles a note panel; filter list items from input; add a list item safely with createElement/textContent; event delegation on parent list; inspect DOM changes in DevTools; missing ID returns null handling.
- **Practice:** `ordering` page load→listener→event→DOM update; `choice` selector/event behavior; `fill_blank` for `addEventListener`/textContent; `matching` property/method to action; guided interactive component checklist.
- **Outcome → next:** Can create interactive UI; next designs forms that validate and communicate clearly.
- **Library:** `mozilla-firefox`, `playwright`, `web-platform-tests`, `javascriptcore`, `v8`.

#### 8.7 Forms and User Input
- **ID:** `forms-and-user-input` · **Position:** 7 of 12 · **Status:** Planned.
- **Objective:** Build accessible forms, validate input on the client, give useful feedback and handle submission safely.
- **Core concepts and vocabulary:** `form`, `label`/`for`, input types/attributes (`required`, `type`, `min/max`, `pattern`), select/textarea/radio/checkbox, `name`/`value`, constraint validation vs JavaScript validation, preventDefault, custom messages, error summary/focus, input sanitization/escaping, do not trust client-side validation, GET vs POST concept, accessible errors. Vocabulary: *form control, label association, constraint validation, custom validation, submit event, preventDefault, sanitization, accessible error*.
- **Assumes:** DOM/events (8.6), HTTP basics (8.1). **Examples:** contact/registration form with required email + password confirmation; validate on submit and show linked error; preserve entered values; distinguish `preventDefault` demo from real server submission; escape user text when rendering.
- **Practice:** `matching` input type to use case; `choice` correct validation/feedback; `ordering` submit→validate→feedback→success; `fill_blank` for label/required/preventDefault; guided accessible form build checklist.
- **Outcome → next:** Can collect and validate input; next connects pages to remote data with HTTP APIs and JSON.
- **Library:** `http`, `mozilla-firefox`, `playwright`, `web-platform-tests`.

#### 8.8 HTTP, APIs and JSON
- **ID:** `http-apis-and-json` · **Position:** 8 of 12 · **Status:** Planned.
- **Objective:** Explain REST/HTTP API concepts, request/response formats, status codes, JSON shapes and API error handling.
- **Core concepts and vocabulary:** endpoint/method/path/query/headers/body, status code families, content types, JSON syntax/types/nesting, JSON vs JavaScript object, API authentication/rate limits overview (never hardcode secrets client-side), CORS preview, pagination/error response, `curl` inspection, public API usage and privacy/terms caution, safe data validation. Vocabulary: *API, endpoint, REST, method, status code, header, payload, JSON, CORS, rate limit, pagination*.
- **Assumes:** HTTP/URLs (8.1), JS objects (8.5), forms basics (8.7). **Examples:** read a weather/catalog JSON response; use `curl` or DevTools Network to inspect request/response; map 200/201/400/401/403/404/500 meanings; parse nested JSON; identify secret leakage risk; validate missing fields.
- **Practice:** `matching` status/method use; `choice` JSON/API behavior; `ordering` request→validate→use data; `fill_blank` for JSON/status/method; guided read-only `curl`/DevTools API inspection checklist.
- **Outcome → next:** Can understand data exchange; next fetches and displays data asynchronously in the UI.
- **Library:** `http`, `tls`, `curl`, `nginx`, `mozilla-firefox`.

#### 8.9 Fetch and Asynchronous UI
- **ID:** `fetch-and-asynchronous-ui` · **Position:** 9 of 12 · **Status:** Planned.
- **Objective:** Use `fetch`, promises/async-await and UI states to load data without blocking, with robust error/loading/empty handling and abort awareness.
- **Core concepts and vocabulary:** synchronous vs asynchronous, event loop/task queue intuition, promise states, `async`/`await`, `try/catch/finally`, `fetch` response.ok/status, `response.json()`, loading/error/empty/success UI states, race conditions/stale responses, abort controller preview, rendering API data safely (textContent), caching/rate limits, offline/failure fallback. Vocabulary: *asynchronous, event loop, promise, async/await, fetch, response, UI state, race condition, abort*.
- **Assumes:** DOM/events (8.6), APIs/JSON (8.8), errors from Programming useful. **Examples:** load a small public JSON list and render cards; show loading/error empty states; handle 404/non-JSON/network failure; prevent double-submit/disabled button; avoid clustering errors in HTML; race condition with two requests; optional AbortController timeout.
- **Practice:** `ordering` call→await→check→render/error; `choice` UI state/error handling; `fill_blank` for async/await/response.ok; `matching` promise state; guided async app checklist with local mock fallback.
- **Outcome → next:** Can build dynamic client apps; next learns safe and privacy-aware web practices.
- **Library:** `http`, `tls`, `playwright`, `curl`, `nginx`.

#### 8.10 Web Security and Privacy Basics
- **ID:** `web-security-and-privacy-basics` · **Position:** 10 of 12 · **Status:** Planned.
- **Objective:** Apply foundational browser/client security and privacy practices without duplicating the Cybersecurity Track in depth.
- **Core concepts and vocabulary:** same-origin policy, CORS, XSS and escaping/untrusted data, DOM-based injection, CSRF concept, HTTPS/TLS and secure transport, cookies/session privacy, third-party scripts/trackers/fingerprinting overview, local/session storage privacy warning (note VΞRN itself avoids persistence), CSP/security headers preview, dependency/CDN risks, secrets never in client code, least data collection, privacy-friendly analytics alternative (none by default). Vocabulary: *same-origin, CORS, XSS, CSRF, HTTPS, CSP, cookie, tracker, fingerprinting, least data collection*.
- **Assumes:** HTTP/forms/DOM/JS/API (8.1, 8.6–8.9) and Digital Fundamentals security intro. **Examples:** identify XSS-prone `innerHTML` vs safe textContent; check same-origin API restriction; explain why client-side validation isn't security; inspect cookies/third-party requests in DevTools; hardcoded API key mistake; write a minimal privacy notice for project.
- **Practice:** `matching` threat to control; `choice` safe rendering/header/privacy choice; `ordering` untrusted input→escape/validate→render; `fill_blank` for XSS/HTTPS/same-origin; guided security/privacy audit checklist for project.
- **Outcome → next:** Can build safer, more private pages; next tests, debugs and improves them.
- **Library:** `tls`, `http`, `mozilla-observatory`, `securityheaders`, `ssl-labs-server-test`, `privacytests`, `ublock-origin`, `eff-cover-your-tracks`.

#### 8.11 Testing, Debugging and Performance
- **ID:** `testing-debugging-and-performance` · **Position:** 11 of 12 · **Status:** Planned.
- **Objective:** Debug browser issues, validate pages/accessibility and measure basic performance before shipping.
- **Core concepts and vocabulary:** browser DevTools elements/console/network/sources, breakpoints/inspection, source vs runtime DOM, reusable test checklist, manual/automated browser testing (`playwright` introduction), HTML/CSS validation, accessibility checks (keyboard, zoom, labels, contrast, landmarks), responsive testing, performance basics (page weight, image dimensions/formats, lazy loading, render-blocking scripts, caching, layout shift intuition), measuring with Lighthouse-like audit concept, bug report quality. Vocabulary: *DevTools, breakpoint, validator, regression check, accessibility audit, page weight, render-blocking, cache, layout shift, performance budget*.
- **Assumes:** all prior Web lessons. **Examples:** debug a JS null selector error; validate a broken nested HTML; keyboard tab through form; test at 360px width; compare an oversized image vs compressed/resized; write 5-point test checklist; read a simple performance trace.
- **Practice:** `ordering` reproduce→inspect→isolate→fix→retest; `choice` likely performance/a11y fix; `matching` tool to test type; `fill_blank` for DevTools/playwright terms; guided project QA audit checklist.
- **Outcome → next:** Can debug and verify a web project; final lesson plans and builds the complete site.
- **Library:** `playwright`, `web-platform-tests`, `mozilla-observatory`, `securityheaders`, `http-toolkit`, `wireshark`.

#### 8.12 Building a Complete Website
- **ID:** `building-a-complete-website` · **Position:** 12 of 12 · **Status:** Planned.
- **Objective:** Plan and assemble a complete responsive accessible interactive website using all Track skills, then document and publish locally/static hosting.
- **Core concepts and vocabulary:** project brief/content inventory, site map and wireframe, semantic structure, design tokens, component breakdown, JS interaction, API integration with fallback, forms/validation, accessibility/privacy/security checklist, testing matrix, performance budget, README and credits/licences, local server/static hosting and deployment steps, ENV secrets note, project rubric. Vocabulary: *requirements, site map, wireframe, component, design token, acceptance criterion, hosting, deployment, licence, credits*.
- **Assumes:** all prior Web lessons. **Examples:** build a “local community knowledge board” or personal portfolio/reference site with responsive navigation, searchable/filterable list, validated contact-like form (static demo), optional public JSON data with local fallback; sample repository structure; accessibility checklist; test at multiple widths.
- **Practice:** `ordering` plan→build→test→audit→publish; `choice` architecture/feature decision; `matching` requirement to acceptance test; `fill_blank` project terms; `steps` milestones and rubric; no join/backend required.
- **Outcome → next:** Completes Track and final project; connects to Software Engineering delivery, Data persistence/backend later, Cybersecurity secure web depth.
- **Library:** `nginx`, `http`, `tls`, `mozilla-firefox`, `playwright`, `web-platform-tests`, `mozilla-observatory`, `securityheaders`.

#### D. Exercise progression

- **Basic:** HTML/CSS/JS role matching, DOM/network vocabulary, accessibility classification and simple console expression checks.
- **Application:** CSS selector/box model/JavaScript output checks, `ordering` render/DOM/fetch flows, `fill_blank` syntax, `text_input` expected outputs.
- **Guided solving:** step-by-step page builds, form validation and async UI with code excerpts, DevTools inspection checklists and hints.
- **Independent:** debugging broken pages, designing responsive layouts and improving accessibility/security/privacy from audit results.
- **Practical construction:** complete website project in a local folder/repository; use browser, keyboard and automated/manual checklists; no backend or account required.

#### E. Final project or assessment

**Complete static-plus-interactive website**: “Community Knowledge Board” or equivalent original project.

- **Objective:** Design, build, test and document a multi-section responsive website with semantic HTML, external CSS, JavaScript interaction, a validated form, and a data-driven list fetched from a local JSON file or public API with an offline fallback.
- **Required knowledge:** HTML semantics, CSS layout/responsive, accessibility, JavaScript/DOM/events, forms, HTTP/API/JSON, fetch/async UI, web security/privacy basics, testing/performance.
- **Expected result:** Project folder with `index.html`, CSS and JS files/assets, README (purpose, setup/run, features, controls, credits), local JSON fallback or list data, a search/filter or add-item interaction using safe DOM APIs, form validation, test/audit checklist (responsive widths, keyboard, contrast, HTML validation, privacy/security notes), and screenshots or transcript evidence if desired (not required by platform).
- **Skills demonstrated:** end-to-end client-side web construction, semantic/accessible design, DOM state management, async data handling, debugging, documentation.
- **Evaluation criteria:** functional requirements work in a modern browser; valid semantic HTML and responsive layout at mobile/desktop; keyboard-accessible controls and labels; no unsafe `innerHTML` with user data; loading/error/empty states for data; API importer handles failure; privacy/security notes accurate; README clear; performance-conscious assets.
- **Optional extensions:** deploy to static hosting with a written privacy note; add themes with CSS variables; add sorting/filtering with a simple data structure; write Playwright or manual test checklist; connect to a public read-only API with explicit caching/rate-limit respect.

#### F. Library integration

**Existing anchors:** `http`, `tls`, `dns`, `mozilla-firefox`, `chromium-browser`, `gecko`, `v8`, `spidermonkey`, `javascriptcore`, `nginx`, `curl`, `playwright`, `web-platform-tests`, `mozilla-observatory`, `securityheaders`, `ssl-labs-server-test`, `privacytests`, `http-toolkit`, `ublock-origin`, `eff-cover-your-tracks`, `memento-web`, `safari-browser`, `orion-browser`. Use browser/engine/tool entries as context after direct teaching. **Library gaps:** no HTML, CSS, JavaScript language, or web-accessibility entries; these are high-value future Library additions if researched, but lessons must remain self-contained. Avoid links to third-party frameworks; no CDN dependency.

---

### 5.9 Software Engineering — `software-engineering`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `software-engineering` |
| Official title | Software Engineering |
| Short description | A practical introduction to building maintainable software through requirements, design, version control, testing, debugging, documentation and collaboration. |
| Family | Software & Data |
| Implementation status | **Planned** |
| Intended audience | Learners who can write small programs and want to build reliable, maintainable, collaborative software. |
| Difficulty / final level | Foundational → Intermediate (requires Programming; exits able to plan, test, document and maintain a small project). |
| Estimated study effort | 12–16 hours including delivery package/project. |
| Learning purpose | Teach software as an engineering discipline: requirements, design, modularity, version control, testing, debugging, refactoring, documentation, collaboration and maintainable delivery. |
| Completion outcomes | Turn a problem into requirements and acceptance criteria; design modules/architecture with trade-offs; use Git workflow; write meaningful tests; debug systematically; refactor safely; document and review code; plan and deliver a maintainable small project. |
| In scope | Small-team/solo software lifecycle, Python/implementation-agnostic practices demonstrated with small code examples, Git/GitHub-style workflows, testing/QA, refactoring, documentation, licensing basics, code review, project delivery. |
| Out of scope | Advanced agile/scaling frameworks, enterprise process compliance, formal verification, deep algorithms, programming language tutorial, cloud operations, penetration testing. |

#### B. Prerequisites

- **Required:** Programming Foundations (`programming`) — can read/write Python functions, collections, errors, files/modules and a small program.
- **Recommended:** Web Development or another project experience; Data & Databases for data-intensive apps; Operating Systems & Linux for command-line tools.
- **Optional related knowledge:** Algorithms & Data Structures, Cybersecurity & Privacy, Cloud & Infrastructure, Digital Fundamentals.
- **Taught internally:** requirements/acceptance criteria, design/modularity, Git workflow, test design, debugging process, refactoring, documentation, review/collaboration and release/maintenance planning.
- **Tracks that should be completed beforehand:** `programming`.
- **Independent beginner start:** **No** — Programming Foundations required.

#### C. Lesson sequence

#### 9.1 Software Engineering and the Lifecycle
- **ID:** `software-engineering-and-lifecycle` · **Position:** 1 of 11 · **Status:** Planned.
- **Objective:** Define software engineering and compare process models, quality attributes and lifecycle costs.
- **Core concepts and vocabulary:** software vs program/product, stakeholders, lifecycle phases (requirements→design→implementation→verification→deployment→maintenance), iterative/incremental vs waterfall, agile principles overview, technical debt, quality attributes (correctness, maintainability, reliability, security, usability, performance, compatibility), why most cost is maintenance, ethics/professional responsibility. Vocabulary: *software engineering, lifecycle, requirement, iteration, technical debt, maintainability, stakeholder, quality attribute*.
- **Assumes:** Programming fluency. **Examples:** compare a one-off script vs a shared tool; map a bug fix to lifecycle stages; identify technical debt in a quick hack; choose process for a solo project; classify quality requirements for a contact book.
- **Practice:** `matching` lifecycle phase to activity; `choice` process/quality trade-off; `ordering` iterative lifecycle; `fill_blank` for lifecycle/technical debt; guided project scenario analysis.
- **Outcome → next:** Understands engineering as balancing constraints; next turns vague needs into testable requirements.
- **Library:** `git`, `gcc`, `linux-from-scratch`, `web-platform-tests`.

#### 9.2 Requirements and Problem Analysis
- **ID:** `requirements-and-problem-analysis` · **Position:** 2 of 11 · **Status:** Planned.
- **Objective:** Elicit and specify user needs as functional/non-functional requirements and testable acceptance criteria.
- **Core concepts and vocabulary:** problem statement, stakeholder/user, functional vs non-functional requirement, constraint, assumption, ambiguity, user story/use case, acceptance criteria, prioritization (MoSCoW/essential), scope creep, traceability, validation vs verification, privacy/security requirements early. Vocabulary: *functional requirement, non-functional requirement, stakeholder, acceptance criterion, use case, constraint, scope, traceability*.
- **Assumes:** lifecycle/quality (9.1). **Examples:** rewrite “make it user friendly” into measurable criteria; specify a study-log feature with normal/error paths; distinguish must/should/could; identify conflicting requirements; turn a vague request into a test checklist.
- **Practice:** `matching` requirement type; `choice` testable vs vague criterion; `ordering` elicitation→specify→validate→prioritize; `fill_blank` for functional/non-functional; guided requirements brief for project.
- **Outcome → next:** Can specify what to build and how to verify; next designs a structure that satisfies requirements.
- **Library:** `git`, `web-platform-tests`.

#### 9.3 Software Design and Architecture
- **ID:** `software-design-and-architecture` · **Position:** 3 of 11 · **Status:** Planned.
- **Objective:** Decompose a system into components, choose boundaries and compare architectural styles with trade-offs.
- **Core concepts and vocabulary:** architecture vs detailed design, component/module responsibility, interface/contract, coupling/cohesion, layering and separation of concerns, presentation/domain/data layers overview, client-server/API/CLI/event-driven styles, architectural decision record, design patterns preview (not a pattern catalogue), trade-offs (simplicity, performance, extensibility), modelling/structuring with diagrams. Vocabulary: *architecture, component, interface, coupling, cohesion, separation of concerns, layer, design pattern, trade-off, decision record*.
- **Assumes:** requirements (9.2), modular programming from Programming. **Examples:** design a CLI note app as input/validation/storage/format modules; compare monolith vs split service for a small project; identify high coupling; choose JSON storage vs database with assumptions; draw a component diagram; record a decision.
- **Practice:** `matching` principle to benefit; `choice` coupling/design critique; `ordering` requirements→components→interfaces→review; `fill_blank` for coupling/cohesion; guided architecture sketch for final project.
- **Outcome → next:** Can sketch robust structure; next applies modularity at code level.
- **Library:** `git`, `nginx`, `systemd`, `podman`, `glibc`, `musl`.

#### 9.4 Modularity and Code Organisation
- **ID:** `modularity-and-code-organisation` · **Position:** 4 of 11 · **Status:** Planned.
- **Objective:** Organise code into cohesive modules with clear APIs, naming, error boundaries and readable structure.
- **Core concepts and vocabulary:** single responsibility at function/module level, information hiding/encapsulation, naming conventions, pure functions and side effects, dependency direction, package/project layout, configuration separation, constants vs magic values, docstrings/type hints preview, error handling boundaries, avoiding premature abstraction, code readability, import cycles. Vocabulary: *module, encapsulation, responsibility, API, dependency, side effect, naming, configuration, abstraction, import*.
- **Assumes:** design (9.3) and Programming modules/functions (2.6, 2.11). **Examples:** split a monolithic script into `model`, `storage`, `validation`, `cli`; identify a function doing three jobs; replace magic number with constant; clear naming rewrite; import graph check.
- **Practice:** `choice` best module boundary; `matching` principle to example; `ordering` refactor plan extract→test→rename; `fill_blank` for responsibilities; guided module-layout checklist.
- **Outcome → next:** Can produce readable code units; next safely tracks changes with Git.
- **Library:** `glibc`, `musl`, `gcc`, `git`.

#### 9.5 Version Control with Git
- **ID:** `version-control-with-git` · **Position:** 5 of 11 · **Status:** Planned.
- **Objective:** Use Git repository/commit/branch/merge/remote workflows and write clear history for a small project.
- **Core concepts and vocabulary:** why version control, repository/working tree/staging/commit, commit graph and hashes, `.gitignore`, diff/log, branches and HEAD, merge vs rebase (concept and safe workflow), merge conflicts resolution, remotes/upstream/push/pull/fetch, tags/releases, pull requests/review preview, signing/SSH auth preview, undoing safely with `restore`/`revert` (never destructive commands without understanding), commit message conventions. Vocabulary: *repository, commit, staging area, branch, merge, conflict, remote, push/pull, tag, diff, revert*.
- **Assumes:** files/modules (2.11, 9.4); no Git experience assumed. **Examples:** initialize repo and commit project; create feature branch and merge; resolve a small conflict; fix a commit via new commit/revert; write conventional commit messages; connect remote over SSH concept.
- **Practice:** `ordering` clone/edit/stage/commit/push workflow; `choice` safe undo/commit granularity; `fill_blank` for git commands/concepts; `matching` command to purpose; guided local repository lab with safe rollback checklist.
- **Outcome → next:** Can track and explain changes; next verifies behavior with tests.
- **Library:** `git`, `openssh`.

#### 9.6 Testing and Quality Assurance
- **ID:** `testing-and-quality-assurance` · **Position:** 6 of 11 · **Status:** Planned.
- **Objective:** Design and implement tests at multiple levels, choose test cases, and interpret test results without overclaiming correctness.
- **Core concepts and vocabulary:** verification vs validation, unit/integration/system/acceptance tests, test pyramid idea, arrange-act-assert, assertions, test independence/determinism, equivalence partitions and boundary values, edge/error cases, regression tests, mocking/stubbing preview, coverage limits, manual exploratory testing, automated test execution with `pytest`/`unittest` concept (standard library focus), quality gates. Vocabulary: *unit test, integration test, regression test, assertion, deterministic, boundary value, coverage, mock/stub, quality gate*.
- **Assumes:** functions/modules (9.4), debugging basics from Programming; requirements (9.2). **Examples:** test table for validation function; boundary tests for date/range; pure unit test vs file integration test; fix a flaky test; coverage misses a branch; code review test checklist.
- **Practice:** `matching` test level to scope; `choice` best test case/coverage claim; `ordering` arrange→act→assert; `fill_blank` for assertion/test naming; guided test-plan creation with edge cases.
- **Outcome → next:** Can verify changes; next removes defects systematically when tests fail.
- **Library:** `playwright`, `web-platform-tests`, `gcc`, `git`, `mozilla-observatory`.

#### 9.7 Debugging and Defect Management
- **ID:** `debugging-and-defect-management` · **Position:** 7 of 11 · **Status:** Planned.
- **Objective:** Reproduce, triage, isolate and fix defects with evidence, then prevent recurrence.
- **Core concepts and vocabulary:** bug report anatomy (steps/expected/actual/environment), reproducibility, severity vs priority, triage, minimal reproduction, binary search/bisect, logging levels, debugger breakpoints/watch/stack, root-cause vs symptom, fix verification/regression test, issue tracker fields, post-incident learning. Vocabulary: *defect, reproduction, triage, severity, priority, bisect, breakpoint, root cause, regression, issue tracker*.
- **Assumes:** testing (9.6) and Programming debugging intro. **Examples:** turn vague “it crashes” into reproducible report; bisect by checking halves of input; trace stack error; fix and add regression test; classify severity/priority for two bugs; document environment versions.
- **Practice:** `ordering` reproduce→triage→isolate→fix→test→close; `choice` next diagnostic/triage priority; `fill_blank` for severity/bisect; `matching` log/debug tool to purpose; guided bug report template.
- **Outcome → next:** Can manage defects; next improves existing code without changing behavior.
- **Library:** `git`, `wireshark`, `curl`, `http-toolkit`, `mitmproxy`, `fiddler`, `playwright`.

#### 9.8 Refactoring and Maintenance
- **ID:** `refactoring-and-maintenance` · **Position:** 8 of 11 · **Status:** Planned.
- **Objective:** Improve internal design safely while preserving behavior, and plan maintenance/compatibility work.
- **Core concepts and vocabulary:** refactoring definition vs rewriting/bug fixing, code smell examples (duplicate code, long function, poor names, magic numbers, deep nesting), small safe steps with tests, extract function/module, rename, simplify conditionals, dependency upgrading, deprecation/backward compatibility, migration notes, legacy code strategy, documentation of decisions, measuring maintainability. Vocabulary: *refactoring, code smell, behavior preservation, extract function, deprecation, backward compatibility, migration, legacy code*.
- **Assumes:** tests (9.6), modularity (9.4), Git (9.5). **Examples:** refactor duplicated validation with tests before/after; break long function; rename variable; plan deprecated config key migration; decide rewrite vs incremental refactor.
- **Practice:** `ordering` baseline tests→small refactor→rerun tests→commit; `choice` safe refactor vs behavior change; `matching` smell to refactor; `fill_blank` for deprecation/compatibility; guided before/after code review.
- **Outcome → next:** Can keep code healthy over time; next communicates design and operation clearly.
- **Library:** `git`, `web-platform-tests`, `playwright`, `glibc`, `linux-kernel`.

#### 9.9 Documentation and Technical Communication
- **ID:** `documentation-and-technical-communication` · **Position:** 9 of 11 · **Status:** Planned.
- **Objective:** Write READMEs, API/usage docs, design decisions and clear technical explanations for different audiences.
- **Core concepts and vocabulary:** documentation types (README, tutorial, how-to, reference, explanation), audience and purpose, run/setup instructions, examples, assumptions, diagrams/decision records, docstrings/comments vs code noise, changelog, licence/attribution, issue/PR templates, plain language, accessibility of docs. Vocabulary: *README, reference, tutorial, design decision, changelog, docstring, licence, audience, attribution*.
- **Assumes:** project artifacts from prior lessons. **Examples:** rewrite a vague README into install/run/use/test sections; document a function contract; write architecture decision record; explain a bug to a non-author; add licence/credits and third-party notice.
- **Practice:** `matching` doc type to audience; `choice` useful vs noisy comment/README section; `ordering` README sections; `fill_blank` for changelog/decision record; guided final README checklist.
- **Outcome → next:** Can communicate project knowledge; next collaborates and reviews changes.
- **Library:** `git`, `web-platform-tests` (reading specifications and reports).

#### 9.10 Collaboration and Code Review
- **ID:** `collaboration-and-code-review` · **Position:** 10 of 11 · **Status:** Planned.
- **Objective:** Work with issues, branches, pull requests and constructive reviews, including licensing and contribution hygiene.
- **Core concepts and vocabulary:** issue vs PR, small focused changes, branch naming, commit hygiene, code review goals (correctness, clarity, security, tests, maintainability), constructive feedback language, author response, reviewer checklists, automated checks/CI preview, licensing basics (MIT/Apache/GPL/MPL implications at high level), attribution/third-party dependencies, security reporting, conflict resolution. Vocabulary: *issue, pull request, code review, reviewer, author, CI, licence, attribution, contribution guideline*.
- **Assumes:** Git/testing/docs/refactoring. **Examples:** review a small diff with 3 comments; rewrite harsh review comment; split a giant PR; add test requested by review; resolve merge conflict; choose a licence question to research with source. 
- **Practice:** `matching` review comment to concern; `choice` helpful review/PR scope; `ordering` issue→branch→commit→PR→review→merge; `fill_blank` for PR/CI/licence; guided peer-review/self-review checklist.
- **Outcome → next:** Can collaborate safely; final lesson brings process and deliverable together.
- **Library:** `git`, `openssh`, `mozilla-observatory`, `playwright`, `web-platform-tests`.

#### 9.11 Maintainable Project Studio
- **ID:** `maintainable-project-studio` · **Position:** 11 of 11 · **Status:** Planned.
- **Objective:** Plan and deliver a small maintainable software package/iteration using the full engineering workflow.
- **Core concepts and vocabulary:** project charter/scope, backlog/milestones, definition of done, branching/commit plan, architecture and interfaces, test plan, documentation plan, review checklist, release checklist, maintenance plan, retrospective, risk register, licence/attribution. Vocabulary: *scope, milestone, definition of done, release, retrospective, risk, roadmap, acceptance test*.
- **Assumes:** all prior Software Engineering lessons. **Examples:** plan a 2-iteration delivery of a study-log CLI; create issue list with acceptance criteria; model architecture; decide release contents; simulate code review; write maintenance/backlog plan for v2.
- **Practice:** `ordering` plan→implement→test→review→release→retrospect; `choice` scope/risk decision; `matching` artifact to lifecycle phase; `fill_blank` for definition of done; `steps` project checklist and rubric.
- **Outcome → next:** Completes Track and hands off to final project; connects to Cloud delivery and professional collaboration.
- **Library:** `git`, `playwright`, `nginx`, `podman`, `debian`, `curl`.

#### D. Exercise progression

- **Basic:** lifecycle, requirement type, testing level, Git command and design-principle matching.
- **Application:** `ordering` Git/testing/debugging/refactor/review workflows; `choice` safe undo, design and risk decisions; `fill_blank` for concepts; `text_input` expected test outcomes.
- **Guided solving:** requirements brief, component diagram, bug report, refactor plan and README with worked examples and checklists.
- **Independent:** critique code/design, resolve a simulated defect/merge and evaluate trade-offs with rubric.
- **Practical construction:** repository with commit history, tests, documentation and delivery plan; learner runs Python/Git locally; engine presents steps and self-checks, not execution/grading.

#### E. Final project or assessment

**Software delivery package** for a small Python CLI application (can extend the Programming project).

- **Objective:** Deliver a small program with traceable engineering artifacts: requirements, design, Git history, tests, documentation, review/issue simulation and maintenance plan.
- **Required knowledge:** all Software Engineering lessons plus Programming Foundations.
- **Expected result:** A local Git repository or structured folder containing: `README.md` with setup/usage/examples/licence; requirements/acceptance criteria; module structure; working Python source; automated tests or test runner + at least 8 meaningful cases covering normal/boundary/error; a simulated issue/PR review record (checklist and responses); a short design/decision record; a maintenance backlog with 3 future changes/deprecations; optional changelog/tag.
- **Skills demonstrated:** requirements-to-code traceability, design, version control, testing, defect management, documentation, review/release planning.
- **Evaluation criteria:** all acceptance criteria verified; commit/change history coherent and not one giant opaque dump; tests meaningful and pass locally; module boundaries clear; README lets another learner run/test; review covers correctness/clarity/security; no copied licence/attribution errors; limitations and maintenance risks explicit.
- **Optional extensions:** publish repo to a self-hosted/remote Git host with a pull request; add CI workflow concept; refactor a legacy branch using tests; measure coverage and identify missing branch; package with standard library only.

#### F. Library integration

**Existing anchors:** `git`, `openssh`, `gcc`, `glibc`, `musl`, `linux-kernel`, `nginx`, `systemd`, `podman`, `debian`, `playwright`, `web-platform-tests`, `mozilla-observatory`, `securityheaders`, `http-toolkit`, `mitmproxy`, `fiddler`, `wireshark`, `curl`. Use `git` and testing/tool pages as references after concepts. **Library gaps:** the shared Python reference is available in the Library; no testing or code-review concept entry exists yet. Recommend future sourced concept resources only if they add concise value; do not turn the Track into a list of tool links.

---

### 5.10 Data & Databases — `data-databases`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `data-databases` |
| Official title | Data & Databases |
| Short description | A beginner-to-intermediate guide to data modelling, relational databases, SQL, integrity, transactions, indexes and database security. |
| Family | Software & Data |
| Implementation status | **Planned** |
| Intended audience | Beginners who want to understand data and design/query relational databases; useful before AI, Web/API backends and Cloud. |
| Difficulty / final level | Beginner → Intermediate (can design, query, protect and justify a small relational database). |
| Estimated study effort | 12–16 hours including database project. |
| Learning purpose | Teach data fundamentals, data models, relational design, SQL, joins/aggregation, integrity/transactions, indexes/performance, security/operations and a practical database design. |
| Completion outcomes | Distinguish data/information and models; design normalized tables/keys/relationships; write SQL queries including joins/grouping; explain transactions/constraints/indexes; plan backup/access; use SQLite locally for a small schema and queries; produce a data-model report. |
| In scope | Data concepts, ER modelling, relational fundamentals, SQL querying, joins, aggregation, normalization, constraints/transactions, indexing basics, database security/operations, practical SQLite/standard concepts, brief non-relational comparison. |
| Out of scope | DBA deep internals/tuning, distributed consensus/database engine implementation, big-data cluster operations, advanced NoSQL ecosystems, full SQL dialect edge cases, backend application architecture. |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Digital Fundamentals (data/binary concepts), Programming Foundations (logic, variables, expressions, file/JSON context), Software Engineering (migrations/documentation helpful).
- **Optional related knowledge:** Algorithms & Data Structures (searching/indexing), Web Development (APIs/JSON), Artificial Intelligence (datasets), Cybersecurity & Privacy (data protection).
- **Taught internally:** data quality, data models, ER design, relational schema/keys, SQL from SELECT to joins/aggregation, normalization, constraints, transactions, indexes, permissions/backup and a local database case study. No prior SQL or programming required; vocabulary built progressively.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes**; local SQLite practice recommended, with paper/table alternatives if no tool is installed.

#### C. Lesson sequence

#### 10.1 Data and Information Foundations
- **ID:** `data-and-information-foundations` · **Position:** 1 of 11 · **Status:** Planned.
- **Objective:** Distinguish data/information/knowledge, classify data and evaluate quality/privacy concerns before modelling.
- **Core concepts and vocabulary:** data vs information vs knowledge, structured/semi-structured/unstructured, quantitative vs qualitative, data types/units, metadata, data quality dimensions (accuracy/completeness/consistency/timeliness/uniqueness/validity), source/provenance, privacy/personal data, data lifecycle, analytics/statistics vocabulary distinction (descriptive vs inferential preview), real-world messy data. Vocabulary: *data, information, metadata, structured/unstructured, data quality, accuracy, completeness, consistency, provenance, personal data, privacy*.
- **Assumes:** none (Digital Fundamentals data concepts helpful). **Examples:** compare a raw spreadsheet vs summary report; identify quality issues in sample rows; classify a photo/CSV log/document; distinguish data collection from purpose limitation; metadata for a phone photo.
- **Practice:** `matching` data type/quality term; `choice` quality issue/privacy concern; `ordering` collect→clean→validate→store→use→retire; `fill_blank` for metadata/structured; guided dataset critique checklist.
- **Outcome → next:** Can ask good questions about data before storing it; next models entities/relationships conceptually.
- **Library:** `common-crawl`, `internet-archive`, `archivebox`, `wayback-machine`.

#### 10.2 Data Models and Entity Relationships
- **ID:** `data-models-and-entity-relationships` · **Position:** 2 of 11 · **Status:** Planned.
- **Objective:** Create conceptual/logical models using entities, attributes, relationships and cardinality before choosing tables.
- **Core concepts and vocabulary:** conceptual/logical/physical models, entity, attribute, identifier, relationship, cardinality (1:1, 1:N, M:N), optional vs mandatory participation, resolving many-to-many, ER diagram notation overview (crow's foot/boxes), generalization preview, natural vs surrogate keys, model vs implementation. Vocabulary: *model, entity, attribute, relationship, cardinality, one-to-many, many-to-many, primary key, foreign key preview, ER diagram*.
- **Assumes:** data foundations (10.1). **Examples:** model a library (books, authors, loans, members); resolve author–book M:N with junction; decide entity vs attribute (address); draw ER diagram for a course enrollment domain; identify invalid relationship.
- **Practice:** `matching` cardinality symbol/meaning; `choice` correct model/cardinality; `ordering` requirements→entities→relationships→attributes→review; `fill_blank` for 1:N/M:N; guided ER diagram review checklist.
- **Outcome → next:** Can structure a domain conceptually; next translates to relational tables.
- **Library:** `git` (versioning model/migrations context), `common-crawl` (large structured data context).

#### 10.3 Relational Databases and Tables
- **ID:** `relational-databases-and-tables` · **Position:** 3 of 11 · **Status:** Planned.
- **Objective:** Explain relations, rows, columns, domains, keys and schema, and create simple tables in SQL.
- **Core concepts and vocabulary:** relational model, relation/table, tuple/row, attribute/column, domain/data type, schema, null, primary key, candidate key, foreign key, composite key, entity integrity/referential integrity preview, table design vs spreadsheet pitfalls, DDL/DML/DCL overview, SQLite as a learning database. Vocabulary: *relation, table, row, column, domain, schema, null, primary key, candidate key, foreign key, composite key, DDL, DML*.
- **Assumes:** data models/ER (10.2) and data foundations (10.1). **Examples:** translate library ER model to `books`, `authors`, `loans` tables; choose primary keys; identify repeated group problem; create table DDL for a small entity; inspect sample SQLite schema; null meaning case.
- **Practice:** `matching` relational term to spreadsheet analogue; `choice` suitable key/null; `ordering` model→DDL→insert→query; `fill_blank` for `CREATE TABLE`/PRIMARY KEY; guided schema draft.
- **Outcome → next:** Can define tables and keys; next queries them with SQL.
- **Library:** `git`, `archivebox` (structured metadata/storage context), `common-crawl`.

#### 10.4 SQL Querying Basics
- **ID:** `sql-querying-basics` · **Position:** 4 of 11 · **Status:** Planned.
- **Objective:** Retrieve and filter rows, select/alias columns, sort and limit results with predictable SQL semantics.
- **Core concepts and vocabulary:** SQL statement structure `SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT`, projection/alias, `DISTINCT`, comparison/`AND`/`OR`/`NOT`/`IN`/`BETWEEN`/`LIKE`, `IS NULL`, sorting ASC/DESC, limiting, comments, SQL injection preview (parameters, not concatenation), case sensitivity/collation caveat, writing queries readably. Vocabulary: *query, projection, filter, predicate, alias, DISTINCT, ORDER BY, LIMIT, NULL, SQL injection*.
- **Assumes:** tables/keys (10.3). **Examples:** list overdue loans; filter books by year/category; sort members by join date limit 5; handle NULL return date; translate plain English requirement to SQL clause; spot injection risk in a query string.
- **Practice:** `choice` query result; `ordering` SQL clause execution/logical order; `fill_blank` for WHERE/ORDER/LIMIT; `text_input` expected rows/count; guided query writing against a sample table.
- **Outcome → next:** Can ask simple questions of one table; next combines related tables.
- **Library:** `common-crawl`, `archivebox`, `internet-archive` (queryable catalogs/data context).

#### 10.5 Joins and Relationships
- **ID:** `joins-and-relationships` · **Position:** 5 of 11 · **Status:** Planned.
- **Objective:** Combine related tables using joins, understand foreign keys and avoid duplicate/missing rows.
- **Core concepts and vocabulary:** why normalization splits tables, join condition, INNER JOIN vs LEFT JOIN, aliases/table qualification, foreign key relationship, one-to-many join result, many-to-many via junction, self-join preview, anti-join pattern preview, unmatched rows/NULLs, join multiplication pitfalls. Vocabulary: *join, INNER JOIN, LEFT JOIN, join condition, foreign key, junction table, one-to-many, many-to-many, alias*.
- **Assumes:** SQL basics (10.4), relationships (10.2–10.3). **Examples:** list books with author names; list members with their loans including members with no loans via LEFT JOIN; join books–authors M:N; compare INNER vs LEFT counts; detect accidental duplicate join.
- **Practice:** `matching` join type to result; `choice` expected rows/NULL; `ordering` FROM→JOIN→WHERE; `fill_blank` for `ON`/LEFT JOIN; guided query breakdown with join diagram.
- **Outcome → next:** Can connect data across tables; next summarizes groups.
- **Library:** `archivebox`, `common-crawl`, `git`.

#### 10.6 Aggregation and Grouping
- **ID:** `aggregation-and-grouping` · **Position:** 6 of 11 · **Status:** Planned.
- **Objective:** Summarize data with aggregate functions, `GROUP BY`, `HAVING` and conditional aggregation basics.
- **Core concepts and vocabulary:** `COUNT/SUM/AVG/MIN/MAX`, COUNT(*) vs COUNT(column) and NULL behavior, `GROUP BY` grouping keys, `HAVING` vs `WHERE` logical order, aggregate of expression, `ROUND`, date grouping preview, subqueries/CTE preview for top-N per group? (keep basic), null/empty set behavior, avoiding misleading averages. Vocabulary: *aggregate, GROUP BY, HAVING, COUNT, SUM, AVG, MIN, MAX, subquery, common table expression preview*.
- **Assumes:** SQL basics/joins (10.4–10.5). **Examples:** count loans per member; total fines per category; books published per decade; find members with more than 3 active loans using GROUP BY/HAVING; compare COUNT(*) vs COUNT(return_date); monthly totals preview.
- **Practice:** `choice` aggregate/NULL result; `ordering` WHERE→GROUP BY→HAVING→ORDER; `fill_blank` for GROUP BY/HAVING/COUNT; `text_input` numeric aggregate; guided report query design.
- **Outcome → next:** Can produce useful summaries; next designs normalized schemas intentionally.
- **Library:** `common-crawl`, `nextdns` (aggregated DNS analytics context), `archivebox`.

#### 10.7 Database Design and Normalization
- **ID:** `database-design-and-normalisation` · **Position:** 7 of 11 · **Status:** Planned.
- **Objective:** Normalize schemas through 1NF/2NF/3NF to reduce anomalies while recognizing deliberate denormalization trade-offs.
- **Core concepts and vocabulary:** update/insert/delete anomalies, functional dependency, 1NF atomic values/no repeating groups, 2NF no partial dependency on composite key, 3NF no transitive dependency, boyce-codd preview, splitting vs joining, surrogate keys, denormalization for read performance, naming/documenting schema, ER-to-relational mapping. Vocabulary: *normalization, 1NF, 2NF, 3NF, functional dependency, update anomaly, transitive dependency, denormalization*.
- **Assumes:** tables/keys/joins (10.3–10.5). **Examples:** normalize a flat book-loan table step by step; identify anomaly before/after; M:N junction; spot transitive dependency (`book_id → author_name`); decide whether to store calculated total (trade-off); review a student-record schema.
- **Practice:** `choice` normal form/anomaly; `ordering` unnormalized→1NF→2NF→3NF; `matching` dependency/anomaly type; `fill_blank` for 1NF/2NF/3NF; guided normalization exercise.
- **Outcome → next:** Can design clean schemas; next enforces rules and safe operations.
- **Library:** `git` (schema evolution/versioning), `archivebox`.

#### 10.8 Constraints, Integrity and Transactions
- **ID:** `constraints-integrity-and-transactions` · **Position:** 8 of 11 · **Status:** Planned.
- **Objective:** Enforce data rules with constraints and protect multi-step operations with transactions and isolation awareness.
- **Core concepts and vocabulary:** NULL semantics, `NOT NULL`, `UNIQUE`, `CHECK`, primary/foreign keys, `ON DELETE`/`ON UPDATE` actions (restrict/cascade/set null trade-offs), default values, domain integrity vs business rule, transaction boundaries, `BEGIN`/`COMMIT`/`ROLLBACK`, ACID properties, atomicity, isolation/lost update/phantom preview, locking/concurrency caution, idempotent operations, migration safety preview. Vocabulary: *constraint, NOT NULL, UNIQUE, CHECK, referential integrity, cascade, transaction, commit, rollback, ACID, isolation, atomicity*.
- **Assumes:** normalization/schema (10.7), DML basics. **Examples:** prevent duplicate email via UNIQUE/CHECK; cascade vs restrict on member delete; transfer seat/booking with commit/rollback; simulate two concurrent updates/lost update; failed insert leaving partial state; parameterized query preview.
- **Practice:** `choice` correct constraint/isolation outcome; `ordering` begin→update→validate→commit/rollback; `fill_blank` for ACID/constraint clauses; `matching` property to transaction guarantee; guided integrity checklist.
- **Outcome → next:** Can keep data trustworthy; next makes queries fast without breaking integrity.
- **Library:** `git` (atomic-like change/versioning context), `archivebox`, `zfs` (data integrity/checksums context).

#### 10.9 Indexes and Query Performance
- **ID:** `indexes-and-query-performance` · **Position:** 9 of 11 · **Status:** Planned.
- **Objective:** Explain indexes and query plans, choose useful indexes and recognize write/storage trade-offs.
- **Core concepts and vocabulary:** full table scan vs index lookup, B-tree/B+ tree intuition, composite index column order, covering index preview, uniqueness index, selectivity/cardinality, query planner/cost, `EXPLAIN QUERY PLAN` concept, index overhead on writes/storage, over-indexing, LIKE/function/NULL effects on index use, transaction/log impact, measuring with realistic data. Vocabulary: *index, B-tree, table scan, selectivity, cardinality, composite index, query plan, EXPLAIN, write overhead, covering index*.
- **Assumes:** SQL joins/filtering/grouping (10.4–10.6), transactions (10.8), Algorithms search/B-tree context helpful. **Examples:** lookup by `member_id` with/without index; composite `(member_id, due_date)` for overdue filter; inspect simple query plan text; identify index that hurts frequent writes; explain why leading column matters; read a hypothetical timing table.
- **Practice:** `matching` query pattern to index; `choice` best index/query plan; `ordering` identify query→measure→add index→verify→monitor writes; `fill_blank` for index/scan; guided index rationale table.
- **Outcome → next:** Can discuss performance with evidence; next secures and operates the database.
- **Library:** `unbound` (cache/index speed analogy), `zfs`/`btrfs` (tree/index structures context), `searxng`.

#### 10.10 Database Security and Operations
- **ID:** `database-security-and-operations` · **Position:** 10 of 11 · **Status:** Planned.
- **Objective:** Protect data with accounts/privileges, backups/restores, migrations and basic operational practices; compare relational with other models.
- **Core concepts and vocabulary:** least-privilege database users, roles/GRANT/REVOKE conceptual SQL, authentication/secrets, connection encryption/TLS, SQL injection/parameterization, row/column-level security preview, personal data minimization/retention, backup types (full/incremental/logical/physical), restore testing, point-in-time recovery concept, migrations/versioned schema, audit/logging, replication/read replica preview, when document/key-value/column/graph stores fit vs relational, vendor lock-in. Vocabulary: *privilege, role, GRANT/REVOKE, least privilege, parameterized query, backup, restore, migration, replication, NoSQL, document store, key-value store*.
- **Assumes:** transactions/indexes/queries (10.4–10.9) and Digital Fundamentals security intro. **Examples:** create app role with only needed CRUD; spot SQL injection-prone code; plan back up/restore of SQLite file; migration adding a column with default; choose relational vs document for a simple content app; audit log privacy.
- **Practice:** `matching` control to risk; `choice` safe privilege/backup/NoSQL fit; `ordering` backup→test restore/migrate→verify; `fill_blank` for GRANT/parameterized/migration; guided database operations checklist.
- **Outcome → next:** Can protect and operate data; final case study combines design and queries.
- **Library:** `tls`, `apparmor`, `selinux`, `archivebox`, `zfs`, `btrfs`, `git`, `nextdns` (privacy-conscious query logs context).

#### 10.11 Data Modelling Case Study
- **ID:** `data-modelling-case-study` · **Position:** 11 of 11 · **Status:** Planned.
- **Objective:** Deliver a complete small database design, query set and operational plan for a realistic domain.
- **Core concepts and vocabulary:** requirements/data dictionary, ER model, normalization decisions, DDL/DML/queries, integrity/transactions, indexes with rationale, security/privacy/backup plan, sample evidence, documenting assumptions and scope, evaluating alternative schemas. Vocabulary: *data dictionary, schema, migration, query plan, integrity constraint, retention, acceptance query, data model*.
- **Assumes:** all prior Data lessons. **Examples:** design a small library/community tool/course-enrollment database; write 6 queries incl. join/group/HAVING/NULL; define constraints and transaction scenario; justify one index and one denormalization/non-relational choice; review a peer data model.
- **Practice:** `ordering` requirements→model→schema→queries→test→document; `choice` design decision; `matching` requirement to table/constraint; `fill_blank` for SQL/schema terms; `steps` rubric and SQLite checklist.
- **Outcome → next:** Completes Track and hands off to final project; supports AI data work, Web backend APIs and Cloud storage.
- **Library:** `archivebox`, `common-crawl`, `git`, `zfs`, `tls`, `nextdns`.

#### D. Exercise progression

- **Basic:** data quality/model/relational vocabulary, cardinality and constraint matching.
- **Application:** `ordering` design/SQL/transaction steps; `choice` expected query results/design anomaly; `fill_blank` for SQL clauses and key terms; `text_input` numeric counts/calculations.
- **Guided solving:** sample tables and query templates, ER sketches, normalization step-by-step with hints.
- **Independent:** design/query critique, normalization anomalies, index/security trade-off and bug-finding in SQL with `accordion` hints.
- **Practical construction:** SQLite/local file or paper database project with DDL/data/queries/evidence; platform displays steps/checklists, doesn't run SQL.

#### E. Final project or assessment

**Small library or community database design and query portfolio**.

- **Objective:** Design and query a small relational database for a chosen domain using SQLite (or equivalent local SQL engine) with schema, sample data, queries and an operations rationale.
- **Required knowledge:** data fundamentals, ER modelling, relational tables/keys, SQL basics, joins, aggregation, normalization, constraints/transactions, indexes, security/backups.
- **Expected result:** Requirements/data dictionary; ER diagram; normalized schema DDL; sample data inserts; at least 6 queries demonstrating filter/sort, multi-table join, LEFT JOIN or anti-join, aggregation/HAVING and NULL handling; constraint/transaction demonstration script/transcript; one index rationale linked to a query plan; backup/restore and least-privilege/privacy note; optional SQLite `.sql` file and output transcript.
- **Skills demonstrated:** data modelling, normalization reasoning, SQL query composition, integrity/transaction design, performance/security awareness and documentation.
- **Evaluation criteria:** schema satisfies requirements; keys/relationships/cardinality correct; normalization justified and no obvious anomalies; queries return expected result and handle NULL/empty cases; constraints/transaction prevent bad states; index choice justified; privacy/backup/privilege reasoning sound; work reproducible from script/README.
- **Optional extensions:** add a simple report query/CTE; compare a document-store model and explain trade-off; add a migration modifying schema with backup; use a local SQLite CLI/DB Browser; connect to Web API later.

#### F. Library integration

**Existing anchors:** `common-crawl`, `internet-archive`, `archivebox`, `wayback-machine`, `git`, `zfs`, `btrfs`, `tls`, `apparmor`, `selinux`, `unbound`, `nextdns`, `nextdns` (log/data context), `searxng`. These provide data/archival/storage/security examples, not SQL tutorials. **Library gaps:** no SQL, SQLite, PostgreSQL, or relational-database entries. Recommend a future sourced SQL reference and/or a concrete SQLite entry as useful additions, but do not create them now; lessons teach SQL directly with tables/transcripts.

---

### 5.11 Cybersecurity & Privacy — `cybersecurity-privacy`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `cybersecurity-privacy` |
| Official title | Cybersecurity & Privacy |
| Short description | A defensive, ethics-first foundation in risk, identity, access control, cryptography, network/web/OS security, privacy and incident resilience. |
| Family | Specialized Domains |
| Implementation status | **Planned** |
| Intended audience | Learners who want a defensive, ethics-first understanding of security and privacy beyond the Digital Fundamentals introduction. |
| Difficulty / final level | Beginner-friendly entry → Intermediate (can threat-model and assess a small owned system). |
| Estimated study effort | 14–18 hours including threat-model/assessment project. |
| Learning purpose | Teach defensive security and privacy as risk reasoning: threats, identity, access control, cryptography, network/OS/web security, privacy/tracking/data protection, monitoring/incident response, vulnerability assessment and recovery. |
| Completion outcomes | Build a threat model; distinguish security/privacy/anonymity; apply authentication/authorization/least privilege; explain cryptography and TLS conceptually; recognize network/web/OS attacks and controls; assess privacy/tracking and data protection; plan monitoring/incident response/backups; write a scoped defensive assessment report. |
| In scope | Defensive concepts and safe owned-lab/passive assessment, privacy literacy, risk/ethics/legal boundaries, secure configuration, incident/backup planning, awareness of social engineering. |
| Out of scope | Offensive exploitation instructions, malware creation, unauthorized access, penetration testing of third-party systems, advanced cryptanalysis, vendor certification memorization, deep cloud security architecture (Cloud Track) and AI model research. All labs must be on learner-owned/local targets or paper scenarios. |

#### B. Prerequisites

- **Required:** none.
- **Recommended:** Digital Fundamentals (security/privacy vocabulary), Operating Systems & Linux (permissions/processes/services), Computer Networking (protocols/ports/TLS/firewalls), Web Development (same-origin/forms/DOM helpful).
- **Optional related knowledge:** Cloud & Infrastructure, Software Engineering, Data & Databases, Algorithms (hashing context), Artificial Intelligence (responsible AI privacy).
- **Taught internally:** threat/risk/security/privacy/anonymity definitions, identity/authn/authz, access control/hardening, cryptography/TLS concepts, network/web security, privacy/tracking/data protection, monitoring/IR, safe assessment and recovery. Networking/OS concepts are recapped in callouts where needed so no required gate is imposed.
- **Tracks that should be completed beforehand:** none.
- **Independent beginner start:** **Yes**; learners without OS/Networking get concise reminders and may move slower in applied labs.

#### C. Lesson sequence

#### 11.1 Security, Privacy and Anonymity
- **ID:** `security-privacy-and-anonymity` · **Position:** 1 of 12 · **Status:** Planned.
- **Objective:** Distinguish security, privacy and anonymity, explain the CIA triad/risk/ethics and construct a basic asset-threat-control model.
- **Core concepts and vocabulary:** security vs privacy vs anonymity, confidentiality/integrity/availability, risk = likelihood × impact, asset, threat, vulnerability, control/mitigation, threat actor/motive, attack surface, defence in depth, least privilege/need-to-know, ethics/legality/authorization, privacy as contextual control over personal information. Vocabulary: *security, privacy, anonymity, confidentiality, integrity, availability, risk, asset, threat, vulnerability, control, attack surface, defence in depth*.
- **Assumes:** Digital Fundamentals security lesson helpful or none. **Examples:** lock-and-key vs curtain vs unlinkable identity analogy; map assets/controls for a student laptop; assess a leaked public email vs password; compare risk of physical theft vs phishing; write a simple risk table.
- **Practice:** `matching` concept to definition; `choice` security vs privacy vs anonymity scenario; `ordering` asset→threat→vulnerability→control→residual risk; `fill_blank` for CIA/risk; guided mini threat-model checklist.
- **Outcome → next:** Has the risk vocabulary for the Track; next surveys threats and attack surfaces.
- **Library:** `tor-daemon`, `tor-browser`, `tails`, `whonix`, `eff-cover-your-tracks`.

#### 11.2 Threats, Vulnerabilities and Attack Surfaces
- **ID:** `threats-vulnerabilities-and-attack-surfaces` · **Position:** 2 of 12 · **Status:** Planned.
- **Objective:** Classify common threats/social engineering and identify reduced attack surface without sensationalism.
- **Core concepts and vocabulary:** malware types, phishing/spear phishing/password reset/social engineering, credential stuffing/brute force, supply-chain/dependency risk, misconfiguration, unpatched software, insider/exfiltration, physical access, DoS availability risk, zero-day concept, threat intelligence caution, vulnerability vs exploit, vulnerability disclosure/coordinated response, attack surface mapping. Vocabulary: *malware, phishing, social engineering, credential stuffing, supply chain, misconfiguration, patch, exploit, zero-day, attack surface*.
- **Assumes:** risk concepts (11.1). **Examples:** annotate a phishing email red flags; map laptop attack surface (USB/network/browser/extensions); vulnerability lifecycle; dependency update risk; why “antivirus” isn't enough; examples of overblown headline vs evidence.
- **Practice:** `matching` threat to control; `choice` most likely/safest response; `ordering` vulnerability discovery→disclosure→patch→verify; `fill_blank` for exploit/patch/social engineering; guided attack-surface inventory.
- **Outcome → next:** Can name likely threats; next controls identity and access.
- **Library:** `mozilla-observatory`, `securityheaders`, `ublock-origin`, `wireshark`, `http-toolkit`.

#### 11.3 Identity, Authentication and Authorization
- **ID:** `identity-authentication-and-authorization` · **Position:** 3 of 12 · **Status:** Planned.
- **Objective:** Design robust authentication and authorization using MFA, password managers, key-based auth and least-privilege roles.
- **Core concepts and vocabulary:** identification vs authentication vs authorization vs accounting, subject/principal, factors (knowledge/possession/inherence), password strength vs reuse, password managers/passkeys, MFA/2FA/phishing-resistant factors, session tokens, single sign-on/OAuth/OIDC overview (delegated authorization), API keys, SSH public-key auth, RBAC/ABAC/least privilege/separation of duties, account recovery risk, re-authentication for sensitive actions. Vocabulary: *identification, authentication, authorization, MFA, password manager, session, SSO, OAuth/OIDC preview, role, RBAC, least privilege, key pair*.
- **Assumes:** security concepts (11.1–11.2). **Examples:** password-only vs MFA vs passkey flow; sign-in then admin page authorization distinction; OAuth “sign in with…” consent scopes conceptually; RBAC for project roles; SSH key vs password; account-lockout/recovery abuse.
- **Practice:** `matching` factor/control to risk; `choice` authorization scope/MFA scenario; `ordering` identify→authenticate→authorize→audit; `fill_blank` for authn/authz/MFA; guided account hardening checklist.
- **Outcome → next:** Can protect accounts and rights; next applies access controls and hardening to systems.
- **Library:** `bitwarden-browser-extension`, `keepassxc-browser`, `openssh`, `certbot`, `lets-encrypt`.

#### 11.4 Access Control and System Hardening
- **ID:** `access-control-and-system-hardening` · **Position:** 4 of 12 · **Status:** Planned.
- **Objective:** Apply OS access control, least privilege, sandboxing, patching and hardening baselines.
- **Core concepts and vocabulary:** DAC/MAC/RBAC/ABAC overview, file permissions/ownership, root/admin/least privilege, service accounts, sudo/admin boundaries, sandboxing/containers, mandatory access control via AppArmor/SELinux concept, application confinement/flatpak/snap, full-disk encryption preview, patch management, secure boot/verified boot concept, minimize services/ports, default-deny firewall, configuration baseline, CIS-style control categories (not vendor checklist memorization). Vocabulary: *DAC, MAC, RBAC, ABAC, privilege, sandbox, AppArmor, SELinux, confinement, attack surface reduction, patch baseline, default deny, full-disk encryption*.
- **Assumes:** OS permissions/processes helpful; identity/authz (11.3), threats (11.2). **Examples:** why root for every command is risky; sandboxed app vs system package; AppArmor profile denial concept; firewall default-deny with explicit service allow; patch cadence; compare encrypted laptop loss vs stolen disk.
- **Practice:** `matching` control to layer; `choice` least-privilege/hardening decision; `ordering` baseline→reduce→patch→verify→monitor; `fill_blank` for DAC/MAC/sandbox; guided hardening checklist for owned system.
- **Outcome → next:** Can reduce system exposure; next protects data in transit/at rest with cryptography.
- **Library:** `apparmor`, `selinux`, `firewalld`, `secureblue`, `kicksecure`, `qubes-os`, `tails`, `linux-kernel`.

#### 11.5 Cryptography Fundamentals
- **ID:** `cryptography-fundamentals` · **Position:** 5 of 12 · **Status:** Planned.
- **Objective:** Explain goals and appropriate uses of symmetric/asymmetric encryption, hashing, MACs/signatures and key management.
- **Core concepts and vocabulary:** plaintext/ciphertext, symmetric encryption (confidentiality), block/stream preview, public/private keys, RSA/ECC concept, key exchange/forward secrecy (Diffie-Hellman concept), hash functions (integrity/password storage with salt/KDF), MAC/HMAC concept, digital signature (authentication/integrity/non-repudiation nuance), security levels vs marketing “bit” claims, random number/password hashing preview, key storage/rotation/revocation, don't roll your own crypto. Vocabulary: *plaintext, ciphertext, symmetric encryption, asymmetric encryption, public key, private key, hash, salt, KDF, HMAC/MAC, digital signature, key management*.
- **Assumes:** identity/authn (11.3) and risk (11.1); basic math comfort. **Examples:** which primitive solves confidentiality vs integrity vs password storage vs signature; why hashing password unsalted/baseline not enough; public key encrypt vs private key sign; TLS combines multiple primitives; key rotation scenario; “encrypted” unknown algorithm warning.
- **Practice:** `matching` primitive to goal; `choice` appropriate cryptographic tool; `ordering` encrypt/sign/verify concept; `fill_blank` for symmetric/asymmetric/hash/salt; guided key-lifecycle checklist.
- **Outcome → next:** Can reason about cryptographic guarantees; next applies them to network protocols.
- **Library:** `tls`, `openssh`, `certbot`, `lets-encrypt`, `ssl-labs-server-test`.

#### 11.6 Network Security and Secure Protocols
- **ID:** `network-security-and-secure-protocols` · **Position:** 6 of 12 · **Status:** Planned.
- **Objective:** Explain secure protocol deployment, segmentation, firewalls, VPNs, DNS privacy and network monitoring at a defensive level.
- **Core concepts and vocabulary:** TLS handshake/certificate validation recap, PKI/certificate lifecycle/ACME, HTTPS/HSTS concept, SSH host keys/auth, VPN vs proxy vs Tor distinction, IPsec/WireGuard concept, firewall stateful rules/default deny, network segmentation/VLAN/DMZ/zero-trust, network address translation exposure, DNS cache/poisoning/DNSSEC, DoH/DoT privacy trade-off, NIDS/IPS/log monitoring, TLS inspection limits, metadata/traffic analysis, secure Wi-Fi concepts (WPA3). Vocabulary: *PKI, certificate, HSTS, VPN, proxy, Tor, firewall rule, segmentation, DMZ, DNSSEC, DoH/DoT, IDS/IPS*.
- **Assumes:** Networking Track helpful/recommended; TLS/cert (11.5), threats (11.2). **Examples:** validate certificate chain/hostname concept; choose firewall rules for web server; VPN protects path to endpoint but endpoint sees traffic; Tor differs from VPN; why public Wi-Fi needs TLS not “trust the network”; segmentation limits lateral movement.
- **Practice:** `matching` protocol/control to guarantee; `choice` secure network design/claim critique; `ordering` TLS/certificate verification; `fill_blank` for firewall/VPN/TLS; guided network-control plan.
- **Outcome → next:** Can secure network paths; next focuses on web application risks.
- **Library:** `tls`, `http`, `dns`, `firewalld`, `openssh`, `tor-daemon`, `tor-browser`, `wireshark`, `lets-encrypt`, `certbot`, `mullvad-dns`, `nextdns`.

#### 11.7 Web Application Security
- **ID:** `web-application-security` · **Position:** 7 of 12 · **Status:** Planned.
- **Objective:** Recognize and mitigate common web vulnerabilities and understand browser origin/security headers.
- **Core concepts and vocabulary:** threat model for web app, OWASP Top Ten categories overview (broken access control, injection, XSS, CSRF, security misconfiguration, vulnerable components, auth failures, insecure design, logging failure, SSRF concept), same-origin policy/CORS, input validation vs output encoding, parameterized queries, CSP/security headers, cookies/SameSite/HttpOnly/Secure, HTTPS, authentication/session pitfalls, file upload/SSRF caution, dependency management, security testing tools (OWASP ZAP passive/owned local), responsible disclosure. Vocabulary: *XSS, CSRF, SQL injection, SSRF, broken access control, CSP, CORS, security header, HttpOnly, SameSite, output encoding, parameterized query*.
- **Assumes:** Web fundamentals helpful; identity/crypto/network (11.3–11.6), HTTP/HTML/DOM if taken. **Examples:** identify injection in string-concatenated SQL vs parameterized; stored/reflected/DOM XSS explanation; CSRF token/SameSite mitigation; IDOR authorization bug scenario; inspect security headers with browser tools; interpret a cookie flag; safe local ZAP passive scan of own page.
- **Practice:** `matching` vulnerability to control; `choice` most appropriate mitigation; `ordering` untrusted input→validate/encode→safe storage/render; `fill_blank` for XSS/CSRF/CSP; guided web-security review checklist for owned app.
- **Outcome → next:** Can reason about application security; next focuses on privacy, tracking and data protection.
- **Library:** `owasp-zap`, `securityheaders`, `mozilla-observatory`, `http-toolkit`, `mitmproxy`, `fiddler`, `nginx`, `http`, `tls`, `curl`.

#### 11.8 Privacy, Tracking and Data Protection
- **ID:** `privacy-tracking-and-data-protection` · **Position:** 8 of 12 · **Status:** Planned.
- **Objective:** Explain tracking mechanisms, privacy harms, data minimization, consent/rights and practical privacy protections.
- **Core concepts and vocabulary:** personal data/pseudonymous/anonymous data, data protection principles (lawfulness/purpose limitation/minimization/accuracy/storage limitation/security/accountability), consent vs legitimate interest overview, privacy policies/cookie notices, first/third-party cookies, fingerprints, pixels/beacons, referral URLs, IP/device identifiers, location, tracking across sites, ad-tech ecosystem overview, GDPR/CCPA concepts high-level (not legal advice), data subject rights/access/deletion/portability, anonymization vs pseudonymization re-identification risk, threat modeling privacy (what metadata reveals), privacy-enhancing tools (Tor, private search, tracker blockers, containers, minimal accounts). Vocabulary: *personal data, data minimization, purpose limitation, consent, cookie, fingerprinting, tracking pixel, pseudonymization, anonymization, metadata, data subject right*.
- **Assumes:** security/risk (11.1–11.2), network/web basics helpful. **Examples:** inspect a site's third-party requests concept; compare cookie vs fingerprint; write a minimal privacy notice and data inventory; identify over-collection in a signup form; test how browser privacy settings/extensions change tracking (owned observation); metadata from photo/message; risk of re-identification of “anonymous” data.
- **Practice:** `matching` tracker/control to privacy impact; `choice` privacy-respecting data practice; `ordering` collect→minimize→purpose→secure→retain→delete; `fill_blank` for minimization/pseudonymization; guided privacy impact checklist.
- **Outcome → next:** Can evaluate tracking and design privacy-respecting data practices; next detects and responds to security incidents.
- **Library:** `eff-cover-your-tracks`, `ublock-origin`, `privacy-badger`, `clearurls`, `decentraleyes`, `consent-o-matic`, `tor-browser`, `mullvad-browser`, `firefox-multi-account-containers`, `nextdns`, `mullvad-dns`, `privacytests`, `dark-reader`.

#### 11.9 Monitoring, Detection and Incident Response
- **ID:** `monitoring-detection-and-incident-response` · **Position:** 9 of 12 · **Status:** Planned.
- **Objective:** Explain logging/monitoring, detection, triage, containment, eradication, recovery and post-incident lessons.
- **Core concepts and vocabulary:** security logging/audit trails, time sync/NTP, SIEM/IDS concepts, indicators of compromise, alert triage/false positives, incident response lifecycle (prepare→detect→respond→recover→learn), containment isolation, evidence preservation/chain of custody basics, communication/roles, breach notification concept, tabletop exercise, privacy of logs (don't log secrets/PII), forensics preview (volatile data/disk image order without destructive handling), runbooks. Vocabulary: *log, audit trail, SIEM, IDS, IoC, alert triage, incident, containment, eradication, recovery, post-incident review, chain of custody*.
- **Assumes:** threats/network/os/web (11.2–11.7), risk (11.1). **Examples:** read a small suspicious-login scenario and decide containment; order IR phases; redact credit card/password from log; alert fatigue example; tabletop ransomware/account-takeover scenario with backup; why synchronized time matters.
- **Practice:** `ordering` IR lifecycle/forensic preservation; `choice` best containment/evidence action; `matching` log source to question; `fill_blank` for containment/triage; guided incident tabletop/scenario report.
- **Outcome → next:** Can respond systematically to incidents; next evaluates defenses and manages vulnerabilities.
- **Library:** `security-onion`, `network-security-toolkit`, `wireshark`, `pi-hole`, `unbound`, `bind-9`, `archivebox`, `zfs`.

#### 11.10 Vulnerability Management and Defensive Assessment
- **ID:** `vulnerability-management-and-defensive-assessment` · **Position:** 10 of 12 · **Status:** Planned.
- **Objective:** Plan authorized, scoped defensive assessments, understand scanning/patching and write evidence-based remediation.
- **Core concepts and vocabulary:** authorization/scope/rules of engagement, vulnerability management lifecycle (asset inventory→scan→prioritize→remediate→verify), CVSS/CVE concepts and limits, risk-based prioritization, false positives/negatives, authenticated vs unauthenticated scanning concept, configuration baseline, secure headers/TLS checks, dependency/software bill of materials preview, patch/virtual patching, compensating controls, evidence notes, reporting to asset owner, safe use of tools (OWASP ZAP, Wireshark, `curl`, `openssl`, `nmap` concept), no exploitation of third-party systems. Vocabulary: *authorization, scope, rules of engagement, vulnerability scan, CVE, CVSS, false positive, remediation, compensating control, verification, SBOM*.
- **Assumes:** prior security lessons, web/network/OS basics. **Examples:** define scope for assessing your own local site; interpret `securityheaders`/SSL Labs-like result categories; prioritize a critical auth bug vs low info leak; write finding with evidence/impact/remediation/verification; choose passive/active-safe tools; schedule patch window and retest.
- **Practice:** `ordering` authorize→inventory→assess→analyze→remediate→verify→report; `choice` safe scope/priority/next action; `matching` finding to remediation; `fill_blank` for CVE/CVSS/false positive; guided assessment report template and safety checklist.
- **Outcome → next:** Can assess defensively and report responsibly; next ensures recovery and resilience.
- **Library:** `kali-linux`, `parrot-os`, `blackarch`, `owasp-zap`, `wireshark`, `ssl-labs-server-test`, `securityheaders`, `mozilla-observatory`, `http-toolkit`, `curl`, `tls`.

#### 11.11 Backup, Recovery and Operational Resilience
- **ID:** `backup-recovery-and-operational-resilience` · **Position:** 11 of 12 · **Status:** Planned.
- **Objective:** Plan backups, recovery exercises, patching and continuity measures for personal/small-system resilience.
- **Core concepts and vocabulary:** backup vs snapshot vs redundancy, 3-2-1/3-2-1-1-0 principles, full/incremental/differential, RTO/RPO, restore testing, immutable/offline backups/ransomware protection, encryption/key backup, disaster recovery vs business continuity, secure deletion vs overwrite/encryption caveats, incident recovery order, update/patch strategy, least-privilege operational access, documentation/runbook, test restoration schedule. Vocabulary: *backup, restore, redundancy, RTO, RPO, immutable backup, recovery test, continuity, secure deletion, key backup*.
- **Assumes:** risk/IR (11.9), OS/cloud/storage helpful. **Examples:** design backup plan for laptop + project repo + password manager; why RAID/cloud sync is not backup; test restore a JSON/SQLite database; ransomware scenario with offline copy; key loss makes backup useless; tabletop continuity plan.
- **Practice:** `matching` risk to safeguard; `choice` backup/restore design; `ordering` identify data→backup→offsite/offline→verify restore→document; `fill_blank` for RTO/RPO/3-2-1; guided resilience checklist for project.
- **Outcome → next:** Can recover from failures; final lesson synthesises threat model and assessment.
- **Library:** `archivebox`, `zfs`, `btrfs`, `truenas`, `openmediavault`, `tails`, `qubes-os`.

#### 11.12 Threat Model and Security Case Study
- **ID:** `threat-model-and-security-case-study` · **Position:** 12 of 12 · **Status:** Planned.
- **Objective:** Produce a complete threat model, defensive assessment and privacy/resilience plan for a chosen owned or hypothetical system.
- **Core concepts and vocabulary:** system description/data flow/trust boundaries, assets/actors/entry points, STRIDE-style categories as optional checklist (spoofing/tampering/repudiation/info disclosure/DoS/elevation), risk rating, controls mapping, residual risk, privacy impact, incident/backup plan, responsible reporting, scope/assumptions/limitations, remediation roadmap. Vocabulary: *threat model, trust boundary, data flow, STRIDE, residual risk, control mapping, privacy impact, remediation roadmap, scope*.
- **Assumes:** all prior Cybersecurity lessons. **Examples:** model a student laptop + cloud notes account; model a small local web app with login; compare privacy of two messaging workflows; evaluate controls and produce prioritized fixes; write an executive summary for a non-specialist.
- **Practice:** `ordering` scope→asset/dataflow→threats→controls→residual risk→plan; `choice` appropriate control/prioritization; `matching` threat to mitigations; `fill_blank` for trust boundary/STRIDE; `steps` project rubric and peer-review checklist.
- **Outcome → next:** Completes Track and hands off to final project; links OS, Networking, Web, Cloud, Data and AI privacy/security.
- **Library:** `grapheneos`, `calyxos`, `iodeos`, `lineageos`, `whonix`, `qubes-os`, `tails`, `kicksecure`, `ipfire`, `opnsense`, `pfsense`, `openwrt`, `tls`, `http`, `dns`, `tor-daemon`, `tor-browser`.

#### D. Exercise progression

- **Basic:** terminology/security-privacy-anonymity matching, threat classification, controls and guarantees.
- **Application:** `choice` risk/scenario decisions, `matching` cryptography/network/web concept to control, `ordering` IR/assessment/backup workflows, `fill_blank` for terms and safe configs.
- **Guided solving:** threat-model tables, log triage, privacy audits and hardening checklists using `steps` with worked examples.
- **Independent:** case-study analysis, finding prioritization, second-order effects (privacy vs security/anonymity) and report writing with rubric.
- **Practical construction:** threat model/defensive assessment on an owned local system, hypothetical case or paper lab; never on third-party systems; no offensive exploit development.

#### E. Final project or assessment

**Threat model and defensive assessment dossier** for an owned or clearly hypothetical small system.

- **Objective:** Choose a system (personal laptop + cloud accounts, small home server, or local practice web app) and produce a threat model, privacy impact assessment, defensive evaluation plan/findings and recovery plan.
- **Required knowledge:** all Cybersecurity & Privacy lessons.
- **Expected result:** Dossier containing: scope/authorization/safety statement; data-flow/trust-boundary diagram; asset and actor inventory; prioritized threat table with likelihood/impact/risk; controls mapped to threats (identity, access, cryptography, network, OS/web, privacy); privacy/data-protection analysis; incident-response outline and backup/restore test plan; remediation roadmap with verification steps; limitations and assumptions. Optional evidence from owned local checks (headers/TLS reports, log excerpts, safe local ZAP passive scan) clearly labelled.
- **Skills demonstrated:** risk modelling, control selection, privacy reasoning, defensive verification, incident/resilience planning and clear written communication.
- **Evaluation criteria:** scope/safety explicit; threats specific to chosen system not generic list; risk prioritization justified; controls address causes; claims about anonymity/encryption accurate; privacy minimization and data lifecycle addressed; recovery plan includes restore verification; no unauthorized offensive activity; recommendations actionable and proportionate.
- **Optional extensions:** run a tabletop incident exercise; test restore of a small backup; compare security/privacy trade-offs of two tools; create a one-page user awareness guide; revisit after Cloud/AI Track for expanded scope.

#### F. Library integration

**Existing anchors:** `tor-daemon`, `tor-browser`, `tails`, `whonix`, `qubes-os`, `kicksecure`, `secureblue`, `grapheneos`, `calyxos`, `iodeos`, `lineageos`, `grapheneos` (repeat okay), `apparmor`, `selinux`, `firewalld`, `openssh`, `tls`, `http`, `dns`, `lets-encrypt`, `certbot`, `owasp-zap`, `wireshark`, `mitmproxy`, `fiddler`, `http-toolkit`, `securityheaders`, `mozilla-observatory`, `ssl-labs-server-test`, `privacytests`, `eff-cover-your-tracks`, `ublock-origin`, `ublock-origin-lite`, `privacy-badger`, `clearurls`, `decentraleyes`, `noscript`, `consent-o-matic`, `firefox-multi-account-containers`, `nextdns`, `mullvad-dns`, `pi-hole`, `unbound`, `bind-9`, `security-onion`, `network-security-toolkit`, `kali-linux`, `parrot-os`, `blackarch`, `remnux`, `caine`, `tsurugi-linux`, `tails`, `ipfire`, `opnsense`, `pfsense`, `openwrt`, `archivebox`, `zfs`, `btrfs`, `truenas`, `openmediavault`, `bitwarden-browser-extension`, `keepassxc-browser`. Note: Library tool entries describe tools, not a security curriculum; lessons teach concepts directly and use owned-lab safety. **Library gaps:** no threat-modelling, cryptography, WireGuard, or privacy concept entries; recommend future sourced additions only after review; do not add vendor-specific security stubs.

---

### 5.12 Artificial Intelligence Foundations — `artificial-intelligence`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `artificial-intelligence` |
| Official title | Artificial Intelligence Foundations |
| Short description | A critical and practical introduction to machine learning, neural networks, language models, evaluation, responsible AI and a small AI experiment. |
| Family | Specialized Domains |
| Implementation status | **Planned** |
| Intended audience | Learners who can program in Python and want an accurate, critical foundation in AI/ML without hype. |
| Difficulty / final level | Foundational → Intermediate (requires Programming; exits able to build/evaluate a small ML experiment and reason about AI limits). |
| Estimated study effort | 12–16 hours including small AI project. |
| Learning purpose | Demystify AI/ML: problem framing, data/features, applied math intuition, supervised/unsupervised learning, neural networks/deep learning, language models/generative AI, evaluation/limitations, responsible AI and a small inference/classification project. |
| Completion outcomes | Distinguish AI/ML/symbolic/deep learning; prepare features/splits and identify bias/leakage; explain regression/classification/clustering/neural-network basics and training vs inference; describe transformers/LLMs and failure modes; choose metrics and evaluate errors; reason about privacy/security/ethics/cost; complete and document a small AI experiment using honest evaluation. |
| In scope | Conceptual + applied foundations, lightweight math intuition, small Python/tabular experiment (standard library or optional local library), model evaluation, responsible AI, LLM literacy. |
| Out of scope | Training large models, advanced calculus/optimization proofs, GPU infrastructure engineering, cutting-edge research claims, production MLOps, generative media tool tutorials, pressing “API key into website”; no provider account required. |

#### B. Prerequisites

- **Required:** Programming Foundations (`programming`) — Python, functions, collections, files, errors/debugging.
- **Recommended:** Algorithms & Data Structures (search/complexity/collections), Data & Databases (data quality/models/splits), Digital Fundamentals (data/binary concepts), basic algebra/probability willingness. The Track teaches applied math concepts it needs.
- **Optional related knowledge:** Cybersecurity & Privacy (data protection/model risks), Software Engineering (experiment documentation/versioning), Cloud & Infrastructure (serving/cost), Web Development (interface to a model).
- **Taught internally:** AI problem framing, dataset/feature basics, vectors/matrices/probability/derivative intuition, supervised/unsupervised learning, neural networks/deep learning overview, transformers/LLMs, evaluation/bias/limitations, responsible AI, inference/project workflow.
- **Tracks that should be completed beforehand:** `programming`.
- **Independent beginner start:** **No** — Programming Foundations required; no external math Track is assumed.

#### C. Lesson sequence

#### 12.1 Artificial Intelligence Overview
- **ID:** `artificial-intelligence-overview` · **Position:** 1 of 11 · **Status:** Planned.
- **Objective:** Define AI/ML and distinguish problem types, paradigms and hype from evidence.
- **Core concepts and vocabulary:** AI vs machine learning vs deep learning vs generative AI, narrow vs general AI (and AGI as speculative term), symbolic/rules-based systems vs learned models, supervised/unsupervised/reinforcement learning overview, dataset/model/training/inference, features/labels, capability vs autonomy vs intelligence caveat, AI product lifecycle, examples with failure limits. Vocabulary: *artificial intelligence, machine learning, deep learning, generative AI, narrow AI, symbolic AI, supervised/unsupervised/reinforcement learning, training, inference, feature, label*.
- **Assumes:** Programming Foundations; no AI knowledge. **Examples:** classify spam filter/chess engine/recommendation/chatbot; rules vs learned classifier; “training” vs “using” a model; identify overclaim in a headline; map a simple AI system lifecycle.
- **Practice:** `matching` term/paradigm; `choice` AI type/lifecycle stage; `ordering` problem→data→train→evaluate→deploy→monitor; `fill_blank` for training/inference; guided AI claim evaluation.
- **Outcome → next:** Can frame AI accurately; next examines data/features that make learning possible.
- **Library:** `common-crawl`, `internet-archive` (data sources/context), `git` (reproducibility context).

#### 12.2 Data, Features and Datasets
- **ID:** `data-features-and-datasets` · **Position:** 2 of 11 · **Status:** Planned.
- **Objective:** Prepare a small dataset responsibly: inspect quality, choose features/labels, split data and avoid leakage.
- **Core concepts and vocabulary:** collection/provenance/consent, structured tabular data vs images/text, rows/columns, missing values/outliers/duplicates, feature engineering/encoding/scaling, target/label definition, train/validation/test split, stratification/random split, data leakage (target leakage/duplicate/leak via preprocessing), class imbalance, privacy/personal data minimization and licence/attribution, documentation/data card preview. Vocabulary: *dataset, feature, label/target, missing value, outlier, encoding, scaling, training/validation/test split, data leakage, class imbalance, data card*.
- **Assumes:** Python collections/files; AI overview (12.1). **Examples:** inspect a tiny CSV of study hours/scores; convert category to number; notice scaling effect; split before computing mean? (concept); catch duplicate rows across train/test; define “spam” label ambiguities; document data source/licence/personal-data risk.
- **Practice:** `matching` data issue to fix; `choice` leakage/split/privacy decision; `ordering` inspect→clean→split→transform→document; `fill_blank` for train/test/leakage; guided dataset audit table.
- **Outcome → next:** Can prepare trustworthy data; next builds the mathematical intuition used by models.
- **Library:** `common-crawl`, `internet-archive`, `archivebox`, `wayback-machine`, `git`.

#### 12.3 Mathematical Foundations for Learning
- **ID:** `mathematical-foundations-for-learning` · **Position:** 3 of 11 · **Status:** Planned.
- **Objective:** Build just-enough intuition for vectors/matrices, functions/change, probability and error without turning into a full math course.
- **Core concepts and vocabulary:** scalar/vector/matrix/tensor shape intuition, dot product as weighted sum/similarity, linear function/linear regression line intuition, nonlinear activation idea, derivative/slope and gradient descent intuition (learning reduces error), probability/conditional probability/expectation, random variables/distributions overview, mean/variance, training loss/objective, notation reading; distinguish simplified teaching model from full formal definitions. Vocabulary: *scalar, vector, matrix, dot product, parameter/weight, bias, derivative, gradient, gradient descent, probability, expectation, loss function*.
- **Assumes:** Programming arithmetic/collections; high-school algebra comfort helpful. **Examples:** represent a row as feature vector; compute weighted sum for a simple prediction; compare small vs large loss; gradient descent toy update on one weight; probability of spam given word (concept, not Bayes proof); matrix shape compatibility.
- **Practice:** `text_input` numeric dot product/weighted sum/mean/probability; `choice` gradient/parameter interpretation; `ordering` compute prediction→loss→gradient→update; `matching` notation to meaning; `fill_blank` for vector/weight/loss; guided calculation worksheet.
- **Outcome → next:** Has enough math vocabulary to interpret models; next formalizes supervised learning.
- **Library:** — (no math/AI Library entries; see §6 gap recommendation).

#### 12.4 Supervised Learning
- **ID:** `supervised-learning` · **Position:** 4 of 11 · **Status:** Planned.
- **Objective:** Explain regression and classification, model fitting, loss/metrics and overfitting/underfitting.
- **Core concepts and vocabulary:** supervised setup (features + labels), regression vs classification, linear regression and classification boundary intuition, decision tree/k-nearest/naive Bayes/logistic regression overview (when to use simple models), training objective/loss (MSE error, cross-entropy intuition), parameters/model hypothesis, train/validation/test error, overfitting/underfitting, regularization preview, baseline model, class imbalance metrics preview, model selection and reproducibility. Vocabulary: *supervised learning, regression, classification, linear regression, logistic regression, decision tree, k-nearest neighbours, loss, overfitting, underfitting, regularization, baseline*.
- **Assumes:** data/features (12.2), math intuition (12.3). **Examples:** predict house price/sales (regression) vs pass/fail (classification); fit a line to small points; draw underfit/overfit curves; baseline majority-class classifier; compare training vs validation errors; explain why high training accuracy isn't enough.
- **Practice:** `matching` task to model/metric; `choice` overfitting/baseline/model choice; `ordering` split→fit→predict→evaluate→iterate; `fill_blank` for regression/classification/loss; `text_input` error calculation; guided model-card comparison.
- **Outcome → next:** Can frame and evaluate supervised tasks; next explores learning without labels.
- **Library:** — (no direct AI Library entry; `git` for experiment reproducibility context).

#### 12.5 Unsupervised Learning
- **ID:** `unsupervised-learning` · **Position:** 5 of 11 · **Status:** Planned.
- **Objective:** Explain clustering, dimensionality reduction and anomaly detection, including validation difficulty.
- **Core concepts and vocabulary:** unlabeled data, clustering objective/similarity distance, k-means steps and choosing k, hierarchical clustering overview, centroid/cluster interpretation, dimensionality reduction/PCA intuition, curse of dimensionality preview, outlier/anomaly detection, embedding/visualization caveat, evaluating without labels (silhouette/intra-cluster vs domain judgment), cluster privacy/re-identification risk. Vocabulary: *unsupervised learning, clustering, k-means, centroid, distance/similarity, hierarchical clustering, dimensionality reduction, PCA, anomaly detection, embedding*.
- **Assumes:** data/features (12.2), math vectors/distance (12.3), supervised comparison (12.4). **Examples:** group similar notes/customers conceptually; trace k-means assignment/update on points; choose k trade-off; anomaly = unusual sensor reading; reduce dimensions of a table; why clusters need human interpretation and can encode bias.
- **Practice:** `choice` cluster assignment/k; `ordering` initialize→assign→update→repeat; `matching` method to goal; `fill_blank` for unsupervised/clustering/PCA; `text_input` centroid calculation; guided clustering interpretation with caveats.
- **Outcome → next:** Can compare labeled vs unlabeled approaches; next introduces neural networks.
- **Library:** `common-crawl`, `archivebox` (data grouping/preservation context).

#### 12.6 Neural Networks
- **ID:** `neural-networks` · **Position:** 6 of 11 · **Status:** Planned.
- **Objective:** Explain neurons/layers/weights/activations, forward pass and learning via gradient descent at an intuitive level.
- **Core concepts and vocabulary:** artificial neuron weighted sum + bias, activation functions (step/sigmoid/ReLU) and nonlinearity, input/hidden/output layers, dense/fully connected network, forward propagation, loss, backpropagation chain-rule intuition (not full derivation), gradient descent/mini-batch/stochastic, epochs/batches/learning rate, weights as learned parameters, universal approximation caution/non-magic, why neural nets differ from decision trees. Vocabulary: *neuron, weight, bias, activation function, hidden layer, forward propagation, loss, backpropagation, gradient descent, epoch, batch, learning rate*.
- **Assumes:** vectors/matrices, dot product, gradient intuition (12.3), supervised learning (12.4). **Examples:** compute one neuron's output; stack two layers and explain why nonlinearity matters; trace forward pass for XOR-style problem (concept); learning-rate too high/low curves; how weights change from error intuitively.
- **Practice:** `text_input` neuron weighted sum/output with simple activation table; `choice` activation/learning-rate issue; `ordering` forward→loss→backward→update; `fill_blank` for hidden layer/epoch; guided network diagram/table.
- **Outcome → next:** Can explain basic networks; next scales to deep learning representations.
- **Library:** — (no direct AI/ML Library entry).

#### 12.7 Deep Learning and Representations
- **ID:** `deep-learning-and-representations` · **Position:** 7 of 11 · **Status:** Planned.
- **Objective:** Explain why depth and representation learning matter, and compare CNNs, sequence models and transformers at an overview level.
- **Core concepts and vocabulary:** deep network/many layers, hierarchical feature learning, representation/embedding, CNN convolution/pooling intuition for images, RNN/sequence modeling caveats (vanishing gradients/long-range), attention/transformer architecture overview (tokens, self-attention, positional encoding intuition, parallel sequence processing), encoder/decoder idea, transfer learning/fine-tuning preview, parameter/data/compute scale, overfitting/large models, benchmark limitations. Vocabulary: *deep learning, representation, embedding, convolutional neural network, pooling, recurrence, attention, transformer, transfer learning, fine-tuning*.
- **Assumes:** neural networks (12.6), vectors/matrices (12.3). **Examples:** image features edge→shape→object conceptual hierarchy; 1D convolution filter on sequence; attention selecting relevant words; transfer learning analogy; why more parameters need more data/evaluation; compute trade-off table.
- **Practice:** `matching` architecture family to data type; `choice` convolution/attention/representation concept; `ordering` raw input→representation→task output; `fill_blank` for CNN/RNN/transformer; guided model-family selection table.
- **Outcome → next:** Understands modern architecture families; next focuses on language models and generative AI.
- **Library:** — (no direct AI/deep-learning Library entry; `git` for reproducibility context).

#### 12.8 Language Models and Generative AI
- **ID:** `language-models-and-generative-ai` · **Position:** 8 of 11 · **Status:** Planned.
- **Objective:** Explain how token prediction/LLMs work, how generative systems are used, and their limitations and societal/security risks.
- **Core concepts and vocabulary:** tokenization, embedding/context window, next-token prediction/pretraining, instruction tuning/RLHF overview, transformer decoder LLM, sampling/temperature/top-p, prompt/context, in-context learning, retrieval-augmented generation preview, fine-tuning vs prompting, multimodal models preview, hallucination/confidence miscalibration, data cutoff/knowledge limits, memorization/privacy, copyright/attribution, prompt injection/jailbreaks, model-as-service/privacy (don't paste sensitive data), evaluation difficulty, AI-generated content disclosure. Vocabulary: *token, tokenization, language model, LLM, context window, pretraining, next-token prediction, instruction tuning, RLHF preview, temperature/sampling, hallucination, RAG preview, prompt injection*.
- **Assumes:** neural networks/deep learning overview (12.6–12.7), probability intuition (12.3). **Examples:** tokenize a short phrase (conceptually); predict likely next tokens for a prompt; compare temperature effect on selection; hallucinated citation/why verification needed; RAG versus memorized answer; prompt injection in a document; privacy decision: should you paste personal data?; energy/compute cost context.
- **Practice:** `choice` hallucination/prompt injection/privacy scenario; `ordering` prompt→context→token generation→output verification; `matching` term to mechanism; `fill_blank` for token/context/RAG; guided LLM-use checklist with verification requirement.
- **Outcome → next:** Can interpret LLM behavior critically; next evaluates models systematically.
- **Library:** `git` (versioning prompt experiments and evaluation notes); no direct AI/ML Library entry (see §6).

#### 12.9 Evaluation, Bias and Limitations
- **ID:** `evaluation-bias-and-limitations` · **Position:** 9 of 11 · **Status:** Planned.
- **Objective:** Evaluate models with appropriate metrics and analyze bias, robustness, uncertainty and distribution shift.
- **Core concepts and vocabulary:** classification confusion matrix/TP/TN/FP/FN, precision/recall/F1, accuracy paradox/imbalanced classes, regression MAE/RMSE, threshold trade-offs, cross-validation/holdout, baseline comparison, overfitting/data leakage recap, distribution shift/domain change, uncertainty/confidence calibration, fairness/group bias/historical bias/proxy variables, evaluation benchmark contamination/gaming, error analysis slices, statistical significance caution, model cards/reporting. Vocabulary: *confusion matrix, precision, recall, F1, accuracy, MAE, RMSE, threshold, cross-validation, distribution shift, calibration, bias, fairness, benchmark contamination, model card*.
- **Assumes:** supervised learning (12.4), data (12.2), deep learning/LLM (12.7–12.8). **Examples:** compute precision/recall from confusion table for spam/fraud; show 95% accuracy on 95% negative data is useless; choose metric for medical screening trade-off; slice errors by group; spot leaked feature; compare benchmark claim; threshold shift.
- **Practice:** `text_input` numeric precision/recall/accuracy/MAE; `choice` metric/threshold/bias critique; `ordering` split→baseline→evaluate→slice→report; `matching` metric to task; guided evaluation table and error analysis.
- **Outcome → next:** Can judge claims with evidence; next applies responsible AI/security/privacy.
- **Library:** — (no direct AI/ML Library entry; see §6 gap recommendation).

#### 12.10 Responsible AI, Safety, Security and Privacy
- **ID:** `responsible-ai-safety-and-privacy` · **Position:** 10 of 11 · **Status:** Planned.
- **Objective:** Apply privacy, security, transparency and human-oversight principles to AI systems and data.
- **Core concepts and vocabulary:** data privacy/minimization/consent/retention, model memorization/inversion/membership inference overview, prompt/data leakage, adversarial inputs/prompt injection, model supply-chain/third-party weights, misuse/dual use, human oversight/automation bias, transparency/explainability vs interpretability, documentation/model cards/datasheets, accessibility and equitable access, environmental/compute/cost considerations, copyright/licensing of training data/outputs (overview, not legal advice), accountability and reporting, local/open vs hosted model trade-offs, safety constraints/refusal limitations, red teaming concept. Vocabulary: *data minimization, model card, datasheet, explainability, human oversight, automation bias, prompt injection, adversarial example, model supply chain, dual use, accountability*.
- **Assumes:** AI/data/LLM/evaluation (12.1–12.9) and security/privacy basics helpful. **Examples:** privacy review of a dataset; threat model for a school chatbot; decide what not to paste into hosted model; add human verification to an automated decision; document a model card for project; compare local vs hosted privacy/cost; identify overconfident UI.
- **Practice:** `matching` risk to mitigation; `choice` responsible deployment/privacy decision; `ordering` data collection→purpose→minimize→assess bias/security→deploy→monitor; `fill_blank` for model card/minimization; guided responsible-AI checklist.
- **Outcome → next:** Can apply privacy/security/human-oversight controls to AI projects; next builds and documents a small inference experiment.
- **Library:** `tor-browser`, `mullvad-browser`, `tor-daemon`, `ublock-origin`, `eff-cover-your-tracks` (privacy context), `tls`, `http` (secure transport context).

#### 12.11 Inference and AI Project Studio
- **ID:** `inference-and-ai-project` · **Position:** 11 of 11 · **Status:** Planned.
- **Objective:** Build, document and evaluate a small AI experiment locally, distinguish training/inference and communicate limitations honestly.
- **Core concepts and vocabulary:** problem framing→baseline→data→model→evaluation→error analysis→documentation; training vs inference/serving; local vs hosted/API inference trade-offs; latency/throughput/cost/energy preview; model versioning/reproducibility; simple tabular classifier/regression or tiny neural network with clear dataset; no need for large model training; prompt/LLM evaluation workflow with fixed test questions if chosen; acceptance criteria/model card. Vocabulary: *experiment, baseline, training, inference, serving, reproducibility, latency, throughput, model card, error analysis, limitations*.
- **Assumes:** all prior AI lessons. **Examples:** build a small study-success classifier or iris/synthetic tabular experiment in Python; compare baseline vs model; inspect errors; run inference on 3 inputs; write model card; optionally evaluate an LLM on a small fixed quiz with fact-checking (no account requirement if local/text-based alternative).
- **Practice:** `ordering` experiment workflow; `choice` baseline/metric/inference decision; `matching` component to stage; `fill_blank` project terms; `steps` project milestones and rubric; `text_input` expected metric from sample table.
- **Outcome → next:** Completes Track and hands off to final project; connects to Web/UI, Cloud serving, Data pipelines and Cybersecurity privacy.
- **Library:** `git`, `common-crawl`, `internet-archive`, `archivebox` (dataset/reproducibility context).

#### D. Exercise progression

- **Basic:** AI/ML/paradigm matching, data issue classification, vector/probability computations and neural-network terms.
- **Application:** `choice` model/metric/leakage decision; `fill_blank` concepts; `text_input` weighted sums/precision/recall/MAE; `ordering` data/learning/evaluation workflows.
- **Guided solving:** worked dataset split, neuron calculation, confusion matrix, LLM prompt critique and model card with examples.
- **Independent:** evaluate misleading metrics/claims, analyze bias/security/privacy, design experiment with rubric.
- **Practical construction:** small local Python/tabular experiment or documented LLM evaluation; no external paid API/account required; platform doesn't execute code or score submissions.

#### E. Final project or assessment

**Small AI experiment and model card** (classification/regression preferred; an LLM evaluation is an allowed alternative with human verification and no sensitive data).

- **Objective:** Define a small, ethically sourced/documented tabular or text problem, prepare data, implement or configure a simple model, evaluate against a baseline and communicate limitations in a model card.
- **Required knowledge:** all AI lessons, especially data/features, supervised/unsupervised, math intuition, neural networks overview, evaluation, responsible AI.
- **Expected result:** Project folder/report with: problem statement and intended use/non-use; data source/licence/privacy and small dataset or synthetic data; feature/label description; train/validation/test split and leakage check; baseline and model description (simple classifier/regression/tiny neural net or fixed LLM evaluation); metrics with confusion matrix/errors; error analysis by slice/edge case; limitations/bias/uncertainty; responsible-AI/model-card summary; reproducible script/instructions or evaluation transcript.
- **Skills demonstrated:** ML framing, data preparation, model/evaluation reasoning, critical error analysis, privacy/ethics and clear documentation.
- **Evaluation criteria:** problem/data valid and documented; split/evaluation avoids leakage; baseline present; metrics correctly chosen/computed; discussion distinguishes correlation from cause and training from inference; limitations and privacy/security considered; claims modest and reproducible; no fabricated results.
- **Optional extensions:** compare two model families; tune threshold with precision/recall rationale; add a small local inference CLI/UI; create a retrieval-augmented evaluation with source verification; expand ethics/model-card section for a deployed context.

#### F. Library integration

**Existing anchors:** `git`, `common-crawl`, `internet-archive`, `archivebox`, `wayback-machine`, `tor-browser`, `mullvad-browser`, `tor-daemon`, `ublock-origin`, `eff-cover-your-tracks`, `tls`, `http`, `gcc`, `linux-kernel` (execution/runtime context only). **Library gaps:** the Library currently has **no AI/ML entries** (no machine-learning, neural-network, LLM or dataset concept resource); the shared Python reference exists from Programming Foundations. Lessons must teach concepts directly and not pretend unrelated Library entries are AI references. Recommend future sourced additions for machine learning, neural networks and large language models only after careful research, with last-verified dates; do not create placeholders now.

---

### 5.13 Electronics & Embedded Systems — `electronics-embedded-systems`

#### A. Identity and purpose

| Field | Specification |
| --- | --- |
| Stable Track ID | `electronics-embedded-systems` |
| Official title | Electronics & Embedded Systems |
| Short description | A low-voltage, project-oriented introduction to electronic circuits, microcontrollers, sensors, actuators, embedded programming and connected device protocols. |
| Family | Specialized Domains |
| Implementation status | **Planned** |
| Intended audience | Learners who can program and want to understand physical electronics and program microcontrollers for sensing/control. |
| Difficulty / final level | Beginner-friendly applied → Intermediate (requires Programming; exits able to design, wire and debug a small sensor-to-output embedded device). |
| Estimated study effort | 14–18 hours including practical/simulated project. |
| Learning purpose | Teach electrical fundamentals, components and circuits, analog/digital signals, digital logic in circuits, microcontrollers, embedded programming, sensors/actuators, communication protocols, interrupts/power, debugging/measurement and system design. |
| Completion outcomes | Apply Ohm's law/power safety; read schematics and build basic series/parallel LED/resistor circuits; explain analog/digital conversion and logic levels; use a microcontroller with GPIO and state logic; interface sensors/actuators safely; explain UART/I2C/SPI and connected-device protocols; use timing/interrupts/low-power concepts; debug with multimeter/serial/simulator; design and document a small embedded system. |
| In scope | Safe low-voltage DC electronics, conceptual + optional hands-on circuits (microcontroller kit or simulator), embedded C-like/Arduino-style programming concepts building on Programming, sensors/actuators, protocols, measurement/debugging, project. |
| Out of scope | Mains electrical work, high-voltage/power electronics, RF/PCB manufacturing, industrial certification, advanced control theory/RTOS internals, deep networking protocols (Networking Track), chip fabrication, offensive hardware attacks. |

#### B. Prerequisites

- **Required:** Programming Foundations (`programming`) — variables, types, conditionals, loops, functions, program structure. Embedded syntax (Arduino/C-like) is introduced, but concepts are assumed.
- **Recommended:** Computer Architecture & Digital Systems (logic/CPU/memory context) and Digital Fundamentals (hardware/software/data overview); basic algebra for Ohm's law.
- **Optional related knowledge:** Algorithms & Data Structures (state/data handling), Operating Systems & Linux (toolchain/serial tools), Computer Networking (connected devices), Cybersecurity & Privacy (device security basics).
- **Taught internally:** electrical safety/units/Ohm's law, components/circuits, analog vs digital/ADC, logic levels/gates in physical circuits, microcontroller architecture/GPIO, embedded programming constructs, sensor/actuator interfacing, UART/I2C/SPI and network overview, interrupts/timers/power, measurement/debugging, design/project. No prior electronics needed; hardware is recommended but simulator/paper alternatives are specified.
- **Tracks that should be completed beforehand:** `programming`.
- **Independent beginner start:** **No** — Programming Foundations required; hardware can be low-cost or simulated.

#### C. Lesson sequence

#### 13.1 Electricity and Electrical Safety
- **ID:** `electricity-and-electrical-safety` · **Position:** 1 of 12 · **Status:** Planned.
- **Objective:** Explain voltage, current, resistance, power, DC vs AC and safe low-voltage practice.
- **Core concepts and vocabulary:** charge/current (A), voltage/potential difference (V), resistance (Ω), Ohm's law `V = I × R`, power `P = V × I`, series/parallel intro, DC vs AC, conductors/insulators, short circuit, polarity, grounding/safety, safe low-voltage limits, never work on mains; using multimeter/breadboard safely; energy/battery basics preview. Vocabulary: *voltage, current, resistance, Ohm's law, power, DC, AC, polarity, short circuit, ground, multimeter, breadboard, safety*.
- **Assumes:** Programming Foundations; basic arithmetic. **Examples:** calculate current through a 220Ω resistor at 5V; choose resistor for LED (with preview); why a short circuit overheats; battery polarity; measure voltage safely; compare phone charger low voltage vs mains safety.
- **Practice:** `text_input` numeric Ohm's law/power calculations; `choice` safe/unsafe measurement; `matching` quantity/unit/symbol; `fill_blank` for V=IR; guided safety checklist and simple circuit prediction.
- **Outcome → next:** Can calculate/measure basic quantities safely; next explores components and buildable circuits.
- **Library:** `linux-kernel`, `raspberry-pi-os` (hardware platform context); Library gap for electronics entries.

#### 13.2 Electronic Components and Circuits
- **ID:** `electronic-components-and-circuits` · **Position:** 2 of 12 · **Status:** Planned.
- **Objective:** Identify common components, read simple schematics and analyze series/parallel circuits and protective elements.
- **Core concepts and vocabulary:** resistor color code/power rating, LED/diode polarity/forward drop, capacitor charging/discharging and decoupling overview, switch/button, transistor as switch/amplifier overview, relay/transistor driver, fuse/polarity protection, breadboard continuity, series/parallel resistance and voltage divider, current limiting, schematic symbols/wires/junctions/ground, RC timing preview concept. Vocabulary: *resistor, capacitor, diode, LED, transistor, switch, relay, fuse, series, parallel, voltage divider, current limiting, schematic*.
- **Assumes:** electricity/Ohm's law (13.1). **Examples:** LED + current-limiting resistor calculation; series vs parallel brightness/current; button with pull-up/pull-down preview; transistor/relay driving a motor (concept); read a simple schematic and trace nodes; capacitor smoothing intuitive example.
- **Practice:** `matching` component/symbol to function; `text_input` series/parallel/current-limit calculation; `choice` circuit safety/arrangement; `ordering` battery→switch→resistor→LED→ground path; guided schematic/board layout checklist.
- **Outcome → next:** Can read/build safe low-voltage circuits; next distinguishes continuous analog signals from discrete digital states.
- **Library:** — (Library gap for electronic components; see §6).

#### 13.3 Analog and Digital Signals and Conversion
- **ID:** `analog-digital-signals-and-conversion` · **Position:** 3 of 12 · **Status:** Planned.
- **Objective:** Compare analog and digital signals, explain sampling/resolution and basic ADC/DAC, logic thresholds and noise/debounce.
- **Core concepts and vocabulary:** continuous vs discrete signals, waveform amplitude/frequency (overview), analog voltage vs logic 0/1, logic voltage levels (3.3V vs 5V caution), sampling rate/Nyquist intuition, quantization/resolution bits, ADC/DAC roles, sensor analog output vs digital output, noise, averaging/filtering preview, switch bounce/debounce, PWM preview. Vocabulary: *analog signal, digital signal, waveform, logic level, sampling rate, quantization, resolution, ADC, DAC, noise, debounce, PWM*.
- **Assumes:** voltage/current/components (13.1–13.2), binary from Digital Fundamentals/Architecture. **Examples:** map 0–5V to 0–255 at 8-bit; why reading a button bounces; sample aliasing concept with slow sine illustration; compare 10-bit vs 12-bit ADC resolution; logic-level compatibility warning; PWM LED brightness concept.
- **Practice:** `text_input` ADC resolution/code calculation; `choice` sampling/logic-level/noise issue; `matching` analog/digital term; `ordering` physical sensor→conditioning→ADC→MCU→DAC/PWM→actuator; `fill_blank` for ADC/DAC; guided measurement/plot interpretation.
- **Outcome → next:** Can bridge physical signals and digital systems; next implements digital logic in actual circuits.
- **Library:** `linux-kernel`, `mesa` (signals/hardware context), `raspberry-pi-os`.

#### 13.4 Digital Logic Circuits
- **ID:** `digital-logic-circuits` · **Position:** 4 of 12 · **Status:** Planned.
- **Objective:** Implement basic gates and combinational logic in low-voltage circuits and connect them to microcontroller inputs/outputs.
- **Core concepts and vocabulary:** logic gate ICs/truth tables recap, pull-up/pull-down resistors and floating inputs, active-high/active-low, switch debounce, LED indicators, simple combinational examples (AND alarm, OR indicator, XOR status), logic family/voltage compatibility, propagation delay/bounce, integrated circuit pins/power/ground/decoupling, reading datasheet pinout (concept), circuit vs software logic trade-off (relay/switch vs MCU program). Vocabulary: *logic gate, truth table, pull-up, pull-down, floating input, active-high, active-low, integrated circuit, pinout, decoupling, propagation delay*.
- **Assumes:** components/signals (13.2–13.3); Boolean logic from Architecture helpful (recommended) or taught via truth tables. **Examples:** button + pull-down + MCU input; two switches AND an LED; explain floating input symptom; compare two buttons via separate pins vs logic chip; find power pin on a logic IC datasheet diagram (conceptual); debounce in hardware vs software.
- **Practice:** `matching` gate behavior/pull-up; `choice` correct wiring/logic level; `ordering` input→gate/MCU→output; `fill_blank` for pull-down/active-low; guided circuit truth-table and wiring checklist.
- **Outcome → next:** Can interface simple digital logic; next introduces the microcontroller that can replace/coordinate many circuits.
- **Library:** `linux-kernel`, `raspberry-pi-os`, `openwrt`.

#### 13.5 Microcontrollers and Hardware Platforms
- **ID:** `microcontrollers-and-hardware-platforms` · **Position:** 5 of 12 · **Status:** Planned.
- **Objective:** Explain microcontroller architecture, GPIO, board ecosystems, toolchain and embedded vs general-purpose computing.
- **Core concepts and vocabulary:** MCU vs CPU/SoC/SBC, integrated peripherals (GPIO, timers, ADC, UART/I2C/SPI, memory), flash/RAM/EEPROM, clock/reset/boot, Arduino-class vs Raspberry Pi Pico vs Linux SBC (e.g., Raspberry Pi) vs desktop, digital/analog pins/PWM, 3.3V/5V logic and current limits, IDE/toolchain compile→upload→run, bootloader concept, selecting a board. Vocabulary: *microcontroller, MCU, SoC, single-board computer, GPIO, peripheral, flash, RAM, clock, bootloader, toolchain, IDE*.
- **Assumes:** digital logic/signals (13.3–13.4) and programming (required). **Examples:** compare a microcontroller reading a sensor with a Linux SBC running an OS; identify GPIO limits; trace code compile→flash→reset→setup/loop; choose board for LED blink vs camera edge app; map pins vs schematic; safe power-off/unplug practice.
- **Practice:** `matching` MCU component/peripheral to role; `choice` appropriate board/voltage; `ordering` write→compile→upload→reset→run; `fill_blank` for GPIO/ADC/UART; guided board-selection and pin-planning table.
- **Outcome → next:** Can choose and connect a board; next writes structured embedded programs.
- **Library:** `raspberry-pi-os`, `openwrt`, `busybox`, `linux-kernel`.

#### 13.6 Embedded Programming Basics
- **ID:** `embedded-programming-basics` · **Position:** 6 of 12 · **Status:** Planned.
- **Objective:** Write structured embedded code using setup/loop, GPIO reads/writes, conditionals, timing and state, while respecting resource constraints.
- **Core concepts and vocabulary:** sketch/program structure (`setup`, `loop`), pin mode input/output/pull-up, digital read/write, constants/pin mapping, variables/state, conditionals/loops/functions (from Programming applied), `delay` vs non-blocking timing preview, serial debug output, boolean edge/debounce logic, memory/CPU limits, integer overflow/pin limits, libraries/dependency caution, code comments/pin table. Vocabulary: *setup, loop, pin mode, digitalWrite/digitalRead concept, state variable, blocking/non-blocking delay, serial monitor, debounce, library*.
- **Assumes:** Programming Foundations (variables/control/functions) and MCU/GPIO (13.5). **Examples:** blink LED with timing; button toggles LED using state; debounce with timestamp/millis concept; read sensor threshold and output; serial message; convert Python logic to C-like syntax carefully; pin table documentation.
- **Practice:** `ordering` setup→loop iterations; `choice` state/blink/button bug; `fill_blank` for pinMode/digitalWrite/state; `text_input` predicted loop output; guided local/simulator build checklist with self-check.
- **Outcome → next:** Can write small embedded programs; next interfaces real inputs/outputs.
- **Library:** `raspberry-pi-os`, `openwrt`, `gcc`, `linux-kernel`.

#### 13.7 Sensors, Actuators and Power
- **ID:** `sensors-actuators-and-power` · **Position:** 7 of 12 · **Status:** Planned.
- **Objective:** Interface sensors and actuators safely, interpret calibration and drive/current/PWM limits.
- **Core concepts and vocabulary:** sensor types (digital switch, analog light/temperature, distance, IMU overview), input/output impedance/voltage ranges, calibration/offset/scaling/mapping, averaging/noise, actuator types (LED, buzzer, servo, DC motor), transistor/MOSFET/relay driver, flyback diode for inductive loads, separate motor power and common ground, current limit per pin, PWM speed/brightness, power budget/battery voltage/regulator, brownout, safety interlocks. Vocabulary: *sensor, transducer, calibration, offset, scaling, actuator, servo, PWM, driver, flyback diode, common ground, current limit, regulator, brownout*.
- **Assumes:** circuits/signals/programming (13.1–13.6). **Examples:** calibrate light sensor raw→percent; choose resistor/transistor for buzzer/motor; why motor resets MCU from brownout; connect servo with separate power/common ground; average noisy readings; calculate battery runtime from current; emergency stop/interlock concept.
- **Practice:** `matching` sensor/actuator to interface; `text_input` scaling/power-budget calculation; `choice` safe driver/common-ground/supply; `fill_blank` for PWM/calibration/flyback; guided wiring and power-plan checklist.
- **Outcome → next:** Can safely sense/control physical outputs; next connects components using serial/device protocols.
- **Library:** `raspberry-pi-os`, `openwrt`, `linux-kernel`.

#### 13.8 Embedded Communication Protocols
- **ID:** `embedded-communication-protocols` · **Position:** 8 of 12 · **Status:** Planned.
- **Objective:** Compare UART, I2C, SPI and higher-level/network protocols, choose a bus and debug basic communication.
- **Core concepts and vocabulary:** serial vs parallel, UART TX/RX baud/parity/framing concept, I2C SDA/SCL address/pull-ups/clock stretching concept, SPI SCLK/MOSI/MISO/CS full-duplex, protocol trade-offs (pins/speed/addressability/distance), logic levels/level shifting, USB/HDMI overview, wireless modules (Wi-Fi/BLE/LoRa overview) and common network protocol stack (IP/TCP/MQTT) at high level, framing/checksums/ack, logic analyzer/serial monitor, shared ground/common reference, bus contention/address conflicts. Vocabulary: *UART, baud rate, I2C, address, pull-up, SPI, chip select, full-duplex, logic level, MQTT preview, protocol, framing, checksum*.
- **Assumes:** signals/GPIO/peripherals (13.3–13.7); Networking Track helpful for IP context. **Examples:** connect serial sensor TX/RX and match baud; compare I2C sensor vs SPI display pin/speed trade-off; identify two I2C devices sharing address; decode a simple UART frame concept; when to use Wi-Fi/MQTT vs local sensor bus; common-ground mistake.
- **Practice:** `matching` protocol to wiring/pin pattern; `choice` bus choice/error; `ordering` configure→connect→send→ack/read→verify; `fill_blank` for SDA/SCL/MOSI/baud; guided logic-analyzer/serial log interpretation.
- **Outcome → next:** Can communicate with devices/modules; next controls timing and power via interrupts/timers.
- **Library:** `openwrt`, `raspberry-pi-os`, `wireshark`, `linux-kernel`.

#### 13.9 Interrupts, Timers and Power Management
- **ID:** `interrupts-timers-and-power-management` · **Position:** 9 of 12 · **Status:** Planned.
- **Objective:** Explain interrupt-driven responsiveness, timers/scheduling and low-power embedded design.
- **Core concepts and vocabulary:** polling vs interrupt, ISR/volatile/shared-data caution, interrupt latency/priority, button/sensor interrupts, hardware/software timers, tick/millis rollover, watchdog timer, task scheduling/state-machine loop, blocking delay vs cooperative scheduling, sleep modes/idle current, wake sources, duty cycling/sensor sampling trade-off, battery/thermal constraints, debounce via timer, real-time constraints/RTOS preview. Vocabulary: *polling, interrupt, ISR, interrupt priority, timer, tick, watchdog, state machine, sleep mode, duty cycle, RTOS preview*.
- **Assumes:** embedded programming/sensors/protocols (13.5–13.8). **Examples:** button press changes state immediately via ISR vs loop polling; non-blocking LED blink using millis; watchdog resets frozen device; battery sensor sleeps 10s between reads; estimate battery life from average current; state machine for beep-on-press.
- **Practice:** `ordering` event→ISR sets flag→main loop handles→sleep; `choice` polling/interrupt/watchdog/low-power design; `matching` mechanism to problem; `fill_blank` for ISR/volatile/watchdog; `text_input` duty-cycle/battery life calculation; guided state-machine table.
- **Outcome → next:** Can make responsive power-aware firmware; next learns measurement and debugging.
- **Library:** `linux-kernel`, `systemd`, `openwrt`, `raspberry-pi-os`.

#### 13.10 Embedded Debugging and Measurement
- **ID:** `embedded-debugging-and-measurement` · **Position:** 10 of 12 · **Status:** Planned.
- **Objective:** Measure and troubleshoot hardware/firmware with multimeter, serial logs, logic analyzer/oscilloscope concepts and safe isolation.
- **Core concepts and vocabulary:** divide-and-conquer hardware/software boundary, power/ground verification, continuity/voltage measurement with multimeter, serial debug messages/baud mismatch, LED heartbeat, pin conflicts/wiring, logic analyzer decoding UART/I2C/SPI, oscilloscope timing/noise/rise time overview, glitch/debounce observation, brownout/power-rail sag, brownout reset, watchdog, reading datasheets/registers, fault isolation, safety with probes. Vocabulary: *continuity, voltage rail, baud mismatch, heartbeat LED, logic analyzer, oscilloscope, glitch, brownout, datasheet, probe, fault isolation*.
- **Assumes:** circuits, MCU programming, sensors, protocols, interrupts (13.1–13.9). **Examples:** LED not lighting → check polarity/current/pin; sensor random values → check ground/voltage/noise/baud; motor causes reset → measure supply sag; no serial output → TX/RX/baud/common ground; compare expected vs measured timing; document change/test.
- **Practice:** `ordering` verify power→verify wiring→isolate software→measure signal→fix→retest; `choice` best next measurement/diagnosis; `matching` tool to question; `fill_blank` for continuity/baud/brownout; guided fault-isolation checklist; simulated/recorded measurement interpretation.
- **Outcome → next:** Can diagnose embedded issues safely; next considers overall system architecture/reliability.
- **Library:** `wireshark`, `raspberry-pi-os`, `openwrt`, `gcc`, `linux-kernel`.

#### 13.11 Embedded System Design
- **ID:** `embedded-system-design` · **Position:** 11 of 12 · **Status:** Planned.
- **Objective:** Design a small embedded system from requirements through block diagram, power budget, state machine, safety/reliability and maintainability.
- **Core concepts and vocabulary:** requirements/constraints (power, cost, size, latency, environment), block diagram, MCU selection/peripherals, I/O budget/voltage compatibility, power tree/budget, state machine/non-blocking architecture, firmware layers (drivers/app/state), fault handling/watchdog/safe default, calibration/persistence config preview, security/privacy basics for connected devices (updates/keys/default passwords), testability/observability, documentation/BOM/pin map/enclosure preview. Vocabulary: *requirements, block diagram, power budget, state machine, firmware layer, safe state, watchdog, BOM, testability, observability, update strategy*.
- **Assumes:** all prior Electronics lessons. **Examples:** design a greenhouse monitor/alarm (sensor+display/LED+buzzer+serial); draw block/power/state diagrams; choose sample rate vs power; define safe state on sensor failure; list tests and acceptance criteria; map pin allocation avoiding conflicts.
- **Practice:** `matching` requirement to design artifact; `choice` architecture/power/safety decision; `ordering` requirements→block/power→state→firmware→test→document; `fill_blank` for BOM/safe state; `steps` project planning checklist and peer review.
- **Outcome → next:** Final lesson applies design to a guided project build.
- **Library:** `raspberry-pi-os`, `openwrt`, `linux-kernel`, `systemd`, `tls` (connected-device transport context).

#### 13.12 Embedded Project Studio
- **ID:** `embedded-project-studio` · **Position:** 12 of 12 · **Status:** Planned.
- **Objective:** Assemble, test, document and present a small sensor-to-output embedded device (or simulator-based equivalent) against a clear rubric.
- **Core concepts and vocabulary:** integration plan, breadboard/prototype wiring, firmware modules/drivers, calibration, acceptance test table, power measurement/budget, serial/status diagnostics, failure-mode checks, versioned code and pin/wiring documentation, README/project report, demo script, safety and limitations. Vocabulary: *prototype, integration, acceptance test, calibration, diagnostics, pin map, BOM, demo, limitations, iteration*.
- **Assumes:** all prior Electronics lessons. **Examples:** build “environment monitor”: read light/temperature sensor, show status LED, sound buzzer above threshold, log readings over serial, sleep between samples; if no hardware, use documented virtual/simulated circuit/wiring table + code/waveform reasoning; verify safety/power budget; prepare demo checklist.
- **Practice:** `steps` milestone checklist; `matching` component to milestone; `choice` integration bug/decision; `fill_blank` project terms; `text_input` threshold/calculation; self-assessment rubric and test table.
- **Outcome → next:** Completes Track and hands off to final project; connects to Architecture, Programming, Networking and AI edge applications.
- **Library:** `raspberry-pi-os`, `openwrt`, `linux-kernel`, `gcc`, `wireshark`, `tls`.

#### D. Exercise progression

- **Basic:** units/quantity matching, safety checks, component identification, logic levels and protocol pin matching.
- **Application:** Ohm's law/power/ADC/PWM `text_input` calculations; `choice` safe circuit/driver choices; `fill_blank` for formulas/pin modes; `ordering` code/circuit/communication sequences.
- **Guided solving:** circuit calculations, state-machine traces, sensor calibration, protocol logs and safe measurement checklists with hints.
- **Independent:** fault diagnosis, power/interface trade-offs, design review and project planning with `accordion` guidance.
- **Practical construction:** low-voltage hardware kit or free/offline simulator/paper-equivalent circuit; learner never works on mains; engine presents checklists/rubrics, not live circuit execution.

#### E. Final project or assessment

**Sensor-to-output embedded device** (hardware kit or simulator/paper-equivalent).

- **Objective:** Design, build/simulate, program, test and document a small low-voltage embedded system that reads at least one sensor, makes a state decision, controls at least one output actuator/display and reports status (for example an environment monitor/alarm, plant-watering indicator, motion/light alarm or button-controlled timer).
- **Required knowledge:** electrical safety/Ohm's law, components/circuits, analog/digital signals, digital logic, MCU/GPIO, embedded programming, sensors/actuators/power, communication protocol, timing/interrupt/power, debugging/measurement, system design.
- **Expected result:** Project report/folder containing requirements and block diagram; BOM/pin map and schematic/wiring table; power budget and voltage/current checks; firmware source with explained modules/state machine; sensor calibration/threshold; output/serial evidence (photo/transcript or simulator log); at least 4 acceptance/fault tests (sensor failure/safety/power/startup); limitations, safety notes and improvement list; demo script.
- **Skills demonstrated:** safe circuit design/build, embedded programming, sensor/actuator integration, power/interface budgeting, debugging with evidence, documentation.
- **Evaluation criteria:** low-voltage safety and pin limits respected; wiring/schematic and pin map consistent; code compiles/runs or simulator trace is internally consistent; sensor threshold/calibration explained; output works and has safe/default behavior; power budget realistic; serial/status observability present; tests include failure cases; documentation lets another learner reproduce; limitations stated.
- **Optional extensions:** add I2C/SPI display or UART sensor; implement non-blocking millis state machine; add watchdog/low-power sleep and measure/estimate battery life; connect via serial/Wi-Fi gateway to a simple local display (respect Networking/AI privacy); design a simple enclosure or PCB sketch.

#### F. Library integration

**Existing anchors:** `raspberry-pi-os`, `openwrt`, `linux-kernel`, `gcc`, `glibc`, `musl`, `busybox`, `systemd`, `wireshark`, `tls`, `http`, `dns`, `tor-browser` (connected-device security/privacy context only). Use these for platform/tool context (Raspberry Pi OS, embedded Linux routers, compiler/kernel, protocol inspection) after concepts are taught; they are not electronics tutorials. **Library gaps:** no electronics, microcontroller, sensor, UART/I2C/SPI or Arduino/Pico entries. Recommend future sourced entries: a general microcontrollers resource and perhaps digital-electronics/embedded-systems concepts, plus hardware-platform docs only if reusable; do not create placeholders now. Lessons must be self-contained and include simulator/paper alternatives.

---

## 6. Library integration summary and recommendations

### 6.1 Integration principles

1. **Teach concepts directly; Library links are further reading, not a substitute for explanation.**
2. **Use only real existing IDs** in lessons and docs; verify against `data/library/<id>.json` before publishing. This document's existing anchors were checked against the current 269-entry catalog.
3. **Prefer the dedicated component pages** for reusable technical building blocks (`systemd`, `apt`, `linux-kernel`, `kvm`, `btrfs`, `tls` component resources, engine pages and so on) and ordinary resource pages for systems/applications/tools.
4. **No lesson becomes a link list**; typically 1–4 optional “see it in practice” links per relevant lesson, with a short context sentence.
5. **Future Library additions are proposals only** in this mission; no new Library JSON is created and no existing entries are modified.

### 6.2 Track-to-Library anchor summary

| Track | Most relevant existing Library anchors (examples; see Track section for full mapping) | Genuine future Library gaps (recommended, not created) |
| --- | --- | --- |
| Digital Fundamentals | `debian`, `linux-kernel`, `glibc`, `systemd`, `dns`, `http`, `tls`, `mozilla-firefox`, `gecko`, `nginx`, `tor-browser`, `tails` | Optional digital-literacy concepts; not blocking |
| Programming Foundations | `python`, `git`, `archivebox`, `curl` | Debugging concept (optional, after research) |
| Algorithms & Data Structures | `searxng`, `git`, `btrfs`, `zfs`, `unbound`, `web-platform-tests` | Algorithms/data-structures concept resource; Python |
| Computer Architecture & Digital Systems | `linux-kernel`, `glibc`, `gcc`, `mesa`, `x-org`, `wayland`, `kvm`, `bhyve`, `zfs`, `btrfs`, `linux-from-scratch` | CPU/ISA or logic reference only if reusable/sourced |
| Operating Systems & Linux | `linux-kernel`, `systemd`, `openrc`, `runit`, `sysvinit`, `apt`, `dnf`, `pacman`, `btrfs`, `zfs`, `apparmor`, `selinux`, `cockpit`, `debian`, `fedora`, `alpine-linux`, `nixos`, `bash` | Troubleshooting concept entry (optional) |
| Computer Networking | `dns`, `http`, `tls`, `curl`, `wireshark`, `openssh`, `firewalld`, `nginx`, `openwrt`, `opnsense`, `pfsense`, `vyos`, `unbound`, `bind-9`, `pi-hole`, `lets-encrypt`, `tcp-ip`, `dhcp` | Ethernet/IPv6/router concepts only if reusable; mostly sufficient |
| Cloud & Infrastructure | `kvm`, `bhyve`, `podman`, `systemd`, `nginx`, `firewalld`, `openssh`, `zfs`, `btrfs`, `truenas`, `openmediavault`, `proxmox-ve`, `debian`, `alpine-linux`, `cockpit`, `opentofu`, `kubernetes`, `ansible`, `prometheus` | Provider-neutral orchestration/IaC/configuration/observability references delivered; add only reusable sourced gaps; no vendor stubs |
| Web Development | `http`, `tls`, `mozilla-firefox`, `chromium-browser`, `gecko`, `v8`, `spidermonkey`, `javascriptcore`, `playwright`, `web-platform-tests`, `mozilla-observatory`, `securityheaders`, `nginx`, `curl` | **HTML, CSS, JavaScript language and web accessibility references** |
| Software Engineering | `git`, `openssh`, `gcc`, `glibc`, `nginx`, `playwright`, `web-platform-tests`, `curl`, `wireshark`, `http-toolkit` | Python (shared), testing/code-review concepts (optional) |
| Data & Databases | `common-crawl`, `internet-archive`, `archivebox`, `wayback-machine`, `git`, `zfs`, `btrfs`, `tls`, `unbound`, `searxng`, `nextdns` | **SQL / relational database / SQLite or PostgreSQL resource** |
| Cybersecurity & Privacy | `tor-daemon`, `tor-browser`, `tails`, `whonix`, `qubes-os`, `apparmor`, `selinux`, `firewalld`, `openssh`, `tls`, `owasp-zap`, `wireshark`, `securityheaders`, `mozilla-observatory`, `ssl-labs-server-test`, `ublock-origin`, `eff-cover-your-tracks`, `bitwarden-browser-extension` | Threat-modelling, cryptography and privacy concept references (optional) |
| Artificial Intelligence Foundations | `git`, `common-crawl`, `internet-archive`, `archivebox`, `mullvad-browser`, `tor-browser` (privacy context), `tls` | **Python, machine learning, neural networks, LLM concept references** |
| Electronics & Embedded Systems | `raspberry-pi-os`, `openwrt`, `linux-kernel`, `gcc`, `glibc`, `busybox`, `systemd`, `wireshark`, `tls` (platform/connected-device context) | **Microcontrollers, digital electronics, embedded-systems references** |

### 6.3 Criteria for future Library additions

Only add a Library entry when it is a reusable, documentable subject with authoritative sources, not a one-off lesson link. Prioritize shared gaps: SQL/data (Data, Web/API, Cloud), Web platform basics HTML/CSS/JavaScript/accessibility (Web), microcontrollers/electronics (Embedded), AI/ML concepts (AI). The shared Python reference was delivered on 2026-12-15 for Programming Foundations and remains useful to Software Engineering and AI; GNU Bash was added on 2026-12-16 for Operating Systems & Linux, and sourced `tcp-ip` and `dhcp` protocol references were added on 2026-12-16 for Computer Networking; sourced `opentofu`, `kubernetes`, `ansible` and `prometheus` component references were added on 2026-12-16 for Cloud & Infrastructure. Do not create duplicate entries for concepts already covered by existing component pages (for example `systemd`, `apt`, `tls`, `http`, `dns`, `kvm`, `podman`).

---

## 7. Implementation phases and priorities (summary)

Full phase scopes, deliverables, dependencies and definitions of done are in [ROADMAP.md](ROADMAP.md). The recommended primary sequence retains the proposed order after evaluation: it satisfies all required prerequisites, puts foundational programming early, delivers high-reuse systems/networking/web/data/security Tracks before Cloud/AI synthesis Tracks, and places Electronics after Computer Architecture and Programming. Digital Fundamentals remains maintained as the entry-level implemented Track.

| Phase | Primary Track(s) | Key reuse / dependency rationale |
| --- | --- | --- |
| 0 | Maintain Digital Fundamentals; freeze IDs/rubrics; prepare curriculum validation checklist | Preserve the only complete public Track and established lesson style. |
| 1 | Complete **Programming Foundations** ✅ done (2026-12-15; 12 lessons incl. existing `what-is-programming`, `variables`) | Unlocks Algorithms, Software Engineering, AI and Embedded; high learner value; existing seed IDs preserved. |
| 2 | **Operating Systems & Linux** ✅ done (2026-12-16; 12 lessons) | Builds directly on Programming and supports Cloud/Cybersecurity; can be authored in parallel with Computer Architecture or Networking if editors coordinate terminology. |
| 3 | **Computer Networking** ✅ done (2026-12-16; 12 lessons) | Required prerequisite for Cloud; strongly supports Cybersecurity and Web; can overlap authoring with OS. |
| 4 | **Web Development** | High practical value; consumes HTTP/DNS/TLS concepts and JavaScript pedagogy; can also be developed in parallel with Algorithms after Programming if shared terminology review is scheduled. |
| 5 | **Algorithms & Data Structures** | Required Programming only; supports Data/AI and Software Engineering; can run in parallel with Web after Phase 1. |
| 6 | **Software Engineering** | Required Programming; applies to all project Tracks; can run in parallel with Web/Data/Architecture. |
| 7 | **Data & Databases** | Independent entry; supports AI and Cloud; can run in parallel with Architecture/Web once Programming is done. |
| 8 | **Computer Architecture & Digital Systems** | Independent entry; ideally delivered before Electronics (recommended); can run in parallel with OS/Networking. |
| 9 | **Cybersecurity & Privacy** | Recommended OS/Networking/Web; deliver after their canonical concepts exist so recaps are accurate. |
| 10 | **Electronics & Embedded Systems** | Required Programming, recommended Architecture; practical/hardware risk; needs simulator fallback guidance before authoring labs. |
| 11 | **Cloud & Infrastructure** ✅ done (2026-12-16; 10 lessons) | Requires OS + Networking; benefits from Software Engineering/Data/Security; delivered after Phase 3 as the M9 mission without requiring a paid provider or account. |
| 12 | **Artificial Intelligence Foundations** | Requires Programming; benefits from Algorithms/Data/Security; place last to maximize cross-track reuse and source review. |

**Parallel opportunities without pedagogical inconsistency:** after Phase 1, pair (Operating Systems & Linux ↔ Computer Architecture) and (Web Development ↔ Algorithms) with shared terminology/ID review; after OS+Networking, Cloud can be authored alongside Cybersecurity once canonical recaps are frozen; Documentation/QA and Library gap research can run alongside content phases. Do **not** publish placeholder Tracks or public manifest entries before full lesson content and validation pass.

---

## 8. Curriculum maintenance and validation

### 8.1 Adding or changing a Track/lesson in future implementation missions

1. Confirm lesson/track IDs against this document and existing manifest; never rename stable IDs.
2. Use the lesson design standard (§2.3) and keep exercises within the frozen widget capabilities (§2.4).
3. Check concept ownership against §3; if a concept needs depth in a second Track, add a short recap/application instead of duplicating the canonical lesson.
4. Cite authoritative sources and label teaching simplifications; keep lesson JSON free of invented facts and avoid unverified statistics.
5. Verify every Library anchor against `data/library/<id>.json`; do not link to non-existent IDs.
6. Run the existing validation pipeline: JS/Python syntax, `scripts/build-pages.py`, `scripts/validate-library.py`, `node scripts/check-language.js --titles`, JSON parse/renderer harness for Tracks, `git diff --check`.
7. For curriculum documentation changes, verify all 13 Tracks, lesson counts, IDs, prerequisites, canonical concept ownership, project sections and Library IDs; update [TEST_PLAN.md](TEST_PLAN.md) with manual checks where needed.
8. Do not add progress persistence, accounts, analytics, code execution or new exercise types implicitly. Document limitations in recommendations only.

### 8.2 Documentation validation performed for this curriculum architecture

- Exactly 13 Tracks covered across four families; all track IDs and lesson IDs match the router grammar and are unique.
- Every Track has identity/purpose, explicit required/recommended/optional prerequisites, ordered lesson sequence, exercise progression, final project/assessment and Library integration.
- Required prerequisite graph is acyclic; no Track has an artificial required chain. Digital Fundamentals remains optional/recommended rather than a hidden gate.
- Shared concepts have one canonical owner; duplication watch-list and knowledge gaps documented.
- Existing implemented Track/lesson IDs are preserved; no public manifest or lesson files were modified in this mission.
- All Library IDs listed as anchors/lesson references exist in the current 269-entry Library; missing Library subjects are explicitly recommendations, not invented IDs.
- Cross-document links resolve to root repository files; root-level convention is documented (there is no `docs/` directory).

---

## 9. Open questions, risks and manual reviews

1. **Mathematics foundations:** no standalone math Track; AI carries applied math and Algorithms carries discrete/complexity reasoning. Decide later whether to create “Mathematics for Computing” before or alongside AI, without imposing an unannounced prerequisite.
2. **Hardware access for Electronics:** kits cost money and may raise safety questions; keep simulator/paper alternatives as first-class paths and have a future reviewer check wiring/power examples.
3. **Cloud/AI provider neutrality:** no paid accounts, API keys or hidden external services. Future lab examples should use local tools (Podman/KVM) or provider-neutral diagrams; review any screenshot/command for vendor bias.
4. **AI source volatility:** model terminology changes quickly; add `last_verified`/review dates to AI lesson metadata when implemented and re-check sources before publication.
5. **Security labs/ethics:** all assessment labs must be owned/local/hypothetical; future content reviewers should confirm no offensive instructions or unauthorized scanning guidance leak into examples.
6. **Assessment progress:** current engine has no persistent assessment or file submission; final projects rely on self-check rubrics. Any future progress/export feature needs a separate privacy-first decision; do not add localStorage/cookies implicitly.
7. **Manifest metadata gap:** prerequisites/difficulty/effort/outcomes are documentation metadata today; UI rendering requires a future deliberate engine change and must remain backward compatible.
8. **Library gap prioritization:** SQL/database references are the highest-value future addition; HTML/CSS/JavaScript/Web accessibility, AI/ML and microcontroller/electronics references follow. Python, GNU Bash, TCP/IP, DHCP, OpenTofu, Kubernetes, Ansible and Prometheus references have already been delivered for their Tracks. Do not create low-value stubs.
9. **Existing seed quality (resolved for Programming Foundations):** `what-is-programming` and `variables` were expanded in place with stable IDs, titles and routes. Future content review should check pacing, exercise clarity and source freshness as with every Track.
10. **Future progress/track discovery:** curated collections, cross-links from Library to Tracks and progress indicators remain separate roadmap work; this curriculum does not implement them.
11. **Manual browser pass:** once Tracks are authored, perform the manual checks in [TEST_PLAN.md](TEST_PLAN.md), including keyboard/theme/mobile/exercise feedback and project checklist readability.
