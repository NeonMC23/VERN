# VΞRN

VΞRN is a static, self-hosted knowledge site about technology. **P15 — Advanced Software Development & Infrastructure is complete**, expanding the Library with durable compiler/toolchain, build-system, distributed-systems, storage/filesystem, operating-system-internals, formal-methods and advanced engineering resources while keeping VERN fully static (HTML, CSS, vanilla JavaScript, JSON, static hosting, local scripts and Git). P15 was the last currently planned Library expansion; no P16 is planned, and a **separate final Library-wide audit** is recommended next (not started). See `AUDIT.md` and `ROADMAP.md`.

The project follows one idea:

```
Learn → Explore → Build
```

Three pillars carry it:

| Pillar | Purpose | Status (2026-12-18) |
| --- | --- | --- |
| **TRACKS** | Guided learning paths through a subject. | Engine implemented (hash router, data layer, 17 widget types, 5 exercise types). Digital Fundamentals is a complete six-lesson course, Programming Foundations is a complete twelve-lesson Python course ending in the Study Session Log project, Operating Systems & Linux is a complete twelve-lesson practical administration course ending in a workspace runbook, Computer Networking is a complete twelve-lesson layered networking course ending in a network design and troubleshooting portfolio, and Cloud & Infrastructure is a complete ten-lesson provider-neutral infrastructure course ending in a cloud deployment architecture capstone. The definitive 13-Track, 144-lesson curriculum is documented in `TRACKS-CURRICULUM.md`; eight Tracks remain planned and are not yet public. |
| **LIBRARY** | Reference documentation, one entry per technology. | Implemented and JSON-driven: 2,744 catalogued entries in `data/library/` (2,464 resources and 280 technical components), including P1 Development & Programming (383), P2 Web Development, Browsers & Accessibility (205), P3 Data, Databases & AI/ML (290), P4 Creative & Media Production (175), P5 CAD, Engineering, Electronics, Simulation & GIS (194), P6 Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences (155), P7 Artificial Intelligence & Intelligent Systems (178), P8 Life Sciences, Healthcare & Laboratory Informatics (177), P9 Cybersecurity & Information Security (113), P10 Telecommunications & Network Infrastructure (84), P11 Robotics & Autonomous Systems (79), P12 Sciences & Instrumentation (104), P13 Static Web Platform Engineering & Quality (75), P14 Research & Technical Documentation (136) and P15 Advanced Software Development & Infrastructure (127) entries across 121 component types/subcategories. |
| **TOOLS** | Practical utilities and resources. | Honest planned-tools page. No tool implemented yet. |

The site is therefore **Library-complete, with five complete public learning Tracks and a capable Tracks engine**. Tools remains planned.

### Documentation map

| Document | Purpose |
| --- | --- |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | What is implemented, partial, missing and broken right now. |
| [ARCHITECTURE.md](ARCHITECTURE.md) | How the static site, Library and Tracks are built. |
| [RESOURCE_INVENTORY.md](RESOURCE_INVENTORY.md) | Content, assets, components and tools already available. |
| [AUDIT.md](AUDIT.md) | Full UX/technical audit history plus the completed P15 Advanced Software Development & Infrastructure audit, prior P14/P13 records and withdrawn historical strategic audit context. |
| [ROADMAP.md](ROADMAP.md) | Prioritised milestones: P1–P15 complete; P15 was the final planned expansion and a separate final Library-wide audit is recommended next. |
| [TEST_PLAN.md](TEST_PLAN.md) | Commands run for every change and the browser checks still to perform. |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Contributor workflow and editorial conventions. |
| [TRACKS-WIDGET-DESIGN.md](TRACKS-WIDGET-DESIGN.md) | Frozen lesson-widget specification. |
| [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md) | Definitive 13-Track curriculum, lesson outlines, prerequisites, projects and Library mapping. |

---

## 2. Project architecture

```
/
├── index.html              # Home (generated)
├── tracks/index.html       # Tracks shell + mount point (generated)
├── library/index.html      # Library catalog — the ONLY file in library/ (generated)
├── tools/index.html        # Planned-tools page (generated)
├── about/index.html        # About VΞRN (generated)
├── assets/
│   ├── css/vern.css        # Entire design system, single stylesheet
│   ├── icon/icon.png       # Favicon
│   └── js/
│       ├── vern-ui.js          # Nav toggle, theme toggle, header scroll state
│       ├── library-catalog.js  # Renders /library/ from LIBRARY_RESOURCES
│       ├── library-builder.js  # Generic renderer for /library/{id}/
│       └── tracks/
│           ├── tracks-router.js    # URL hash -> view state
│           ├── tracks-data.js      # Fetches and caches track/lesson JSON
│           ├── tracks-renderer.js  # Generic lesson/widget renderer
│           └── tracks-app.js       # Wires router, data and renderer
├── data/
│   ├── library/*.json      # Library source of truth, one file per resource/component
│   └── library/_relations.json  # Generated reverse index for component backlinks
│   └── tracks/
│       ├── index.json      # Track/lesson manifest
│       ├── programming/    # Lesson JSON
│       ├── digital-fundamentals/
│       ├── operating-systems-linux/
│       ├── computer-networking/
│       ├── cloud-infrastructure/
│       └── lab/            # Widget laboratory fixture (development only)
├── scripts/
│   ├── dev-server.py       # Official local dev server (dynamic routing)
│   ├── start-dev.sh        # Convenience wrapper
│   ├── build-pages.py      # Generates the 6 static HTML pages
│   ├── check-language.js   # Language guard for public text (read-only, Node)
│   ├── build-library-relations.py  # Generates data/library/_relations.json
│   ├── validate-library.py # Read-only Library schema/relationship/route validation
│   ├── validate-tracks.py  # Read-only Tracks manifest/lesson/widget validation
│   └── diagnose.py         # Environment/route diagnostics
├── 404.html                # Real 404 + fallback shell for /library/{id}/
├── _redirects              # Cloudflare Pages routing rule
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
├── README.md
├── DEVELOPMENT.md
├── PROJECT_STATUS.md
├── ARCHITECTURE.md
├── RESOURCE_INVENTORY.md
├── AUDIT.md
├── ROADMAP.md
├── TEST_PLAN.md
├── TRACKS-WIDGET-DESIGN.md
└── TRACKS-CURRICULUM.md
```

Important: **the six HTML pages are generated.** Edit `scripts/build-pages.py` and re-run it; do not hand-edit `index.html`, `tracks/index.html`, `library/index.html`, `tools/index.html`, `about/index.html` or `404.html`.

```bash
python3 scripts/build-pages.py
```

The site is:

- **static** — plain files, no server-side execution
- **vanilla** — HTML, CSS and ES5-compatible JavaScript, no framework, no runtime npm dependency, no mandatory build step
- **JSON-driven** — Library content lives in JSON, never in markup
- **no backend, no database, no accounts, no authentication**
- **no telemetry, no analytics**
- **no localStorage, no sessionStorage** — nothing is persisted client-side
- **no icon library and no CDN-hosted JavaScript** — icons are inline SVG
- typography is limited to **Inter and JetBrains Mono**, loaded from Google Fonts (the only external service the site depends on at runtime); the CSS declares system fallbacks, so the layout holds if it is blocked

---

## 3. Library architecture

This is the core design of the project.

```
data/library/{id}.json        JSON = source of truth
        ↓
assets/js/library-builder.js  generic JavaScript builder
        ↓
dynamic DOM                   built with createElement / textContent
        ↓
/library/{id}/                dynamic route
```

A Library resource has **no HTML file of its own**. This file:

```
data/library/fedora.json
```

produces this route:

```
/library/fedora/
```

entirely through the generic builder.

### Never create per-resource HTML

```
library/fedora/index.html     ← MUST NEVER BE CREATED
library/{anything}/index.html ← MUST NEVER BE CREATED
```

`library/` contains exactly one file, `index.html`, which is the catalog page. Creating a per-resource HTML file would fork the source of truth and break the model.

### How the route resolves

`/library/{id}/` is not a directory. It is resolved at request time:

| Environment | Mechanism |
| --- | --- |
| Local | `scripts/dev-server.py` matches the route and serves `404.html` as the shell |
| GitHub Pages | Unknown paths fall back to root `404.html` (URL preserved, HTTP status 404) |
| Cloudflare Pages | `_redirects`: `/library/:id/ → /404.html 200` |

In all three cases the same shell loads `library-builder.js`, which reads the resource ID from `location.pathname`, fetches the matching JSON and builds the page.

### The builder is generic

`library-builder.js` contains **zero resource-specific logic**. There is no `if (id === "fedora")`, no `renderFedora()`, no per-resource branch. It renders by *shape*: strings become paragraphs, short string arrays become pills, longer ones become bullet lists, objects become nested sub-sections, arrays of objects become repeated blocks. Any schema-conformant document therefore renders without touching the code.

The one mapping the builder does hold is `SECTION_TITLES`: a table from a `content` section
key to the heading displayed for it. It is keyed by section name — never by a resource id — so
one entry serves every resource carrying that key, and it stays shape-based rather than
per-resource.

Data is inserted with `createElement` and `textContent` only — never `innerHTML` — so JSON content cannot inject markup.

---

## 3b. Catalog search, filters and sorting

`/library/` loads the JSON of every ID declared in `LIBRARY_RESOURCES` **once**, keeps the parsed documents in an in-memory array for the page session, and runs search, filtering and sorting entirely against that array. No network request is made while typing, and **no index file is generated** — `data/library/*.json` remains the only source of truth.

- **Search** matches `name`, `summary`, `tags`, `category`, `type`, `component_type`, `status`, `license`, `platforms` and the `content` body. Matching is case- and diacritic-insensitive, and each token must match the **start of a word**, so `secur` finds "security" while `test` does not match "lightest". Multiple words are combined with AND.
- **Filters** (Category, Type, Status, Tags, Platforms, License) are generated from the loaded dataset, so an option only appears when some resource actually uses it. Category is drawn from the fixed official list; the other groups reflect loaded data. Logic is **OR within a filter group, AND between groups**.
- **Active filters** appear as removable chips below the panel, with a clear-all action and per-group
  counts. Clearing filters keeps the current search and sort; the empty state clears both search and
  filters and offers one recovery action.
- **Sorting** is available directly in the catalog toolbar: default (`LIBRARY_RESOURCES` order), name A→Z / Z→A, and recently / oldest verified using the real `last_verified` field.
- The filter panel is **collapsed by default**, toggled by a `Filters` button that carries `aria-expanded` and `aria-controls`. State is in-memory only: no localStorage, sessionStorage or cookies.

### Compact index and reading layout

The catalog is a compact, full-width row index rather than a card grid. Each row shows the category
with its semantic colour, the technical type (or `Component · <component type>` for components), the
entry name, a two-line summary, status, verification date and an explicit arrow. This keeps large
result sets scannable while preserving search, filters and sorting.

Resource pages use a different layout: a bounded reading column with a generated “On this page”
navigation on wide screens, plain document-style sections instead of stacked cards, consistent
metadata in the header, and a clear link back to the Library.

### Semantic colour system

Colour has three separate jobs:

| Axis | Treatment |
| --- | --- |
| **Category** | Stable colour per broad resource family, used on catalog rows, category filter chips and resource headers. |
| **Status** | Semantic colour and a dot for `active` / `maintained` / `stable`, `experimental` / `beta`, and `discontinued` / `deprecated`. Text always carries the meaning too. |
| **Tags, platforms, licences** | Neutral metadata. They do not receive decorative colours. |
| **Interaction** | VΞRN pink for links, focus, active filter chips and the primary action. |

The mapping is CSS-driven through fixed `data-category` and `data-status` values and fixed tokens.
Unknown categories or statuses fall back to neutral. No colour is derived from a hash or a generated
class name.

| Category | Colour token |
| --- | --- |
| Operating System | blue |
| Application | orange |
| Browser | violet |
| Extension | amber |
| Website | teal |
| Web Service | slate |
| Web Tool | cyan |
| Web Technology | green |
| Standard | indigo |
| Component | neutral text colour |

This is a **presentation mapping only** — it never affects how content is rendered, and VΞRN pink
remains the sole brand/interaction colour.

## 3c. Tracks architecture

Tracks is a second data-driven renderer, independent of the Library builder.

```
data/tracks/index.json        track + lesson manifest (titles, order, file)
        ↓
tracks-data.js                fetch once, cache in memory for the page session
        ↓
tracks-router.js              #track-id/lesson-id -> view state
        ↓
tracks-renderer.js            build DOM from lesson.content[] blocks
        ↓
/tracks/#{track-id}/{lesson-id}
```

- Routes live in the **hash**, not in files: `/tracks/#programming/variables`. The `tracks/` page is the only HTML file; Back/Forward work natively.
- `data/tracks/index.json` controls track and lesson order. A lesson's `file` is relative to `data/tracks/`.
- Lessons are arrays of typed blocks. Supported blocks: `heading`, `text`, `code`, `list`, `definition`, `table`, `quote`, `image`, `callout`, `accordion`, `tabs`, `steps`, `choice`, `text_input`, `fill_blank`, `matching`, `ordering`.
- Inline content supports `inline_code`, `strong`, `emphasis` and `link`; URLs are scheme-checked and reject anything except HTTPS (HTTP only on localhost).
- Exercises are graded **in the browser only**. State is transient DOM state: no score, no completion flag, no storage.
- The renderer dispatches on `block.type` only. Unknown blocks are skipped, so data authored for a newer renderer does not break an older one.
- Lessons may carry `schema_version: 1` (absent means 1; future integer versions are refused whole-lesson instead of partially rendering). Optional lesson-level `sources` and block `source_ref` entries render a Sources section and deterministic `src-N` markers (D5/D6 in `TRACKS-WIDGET-DESIGN.md`).
- Every interactive widget is keyboard-operable; matching and ordering deliberately avoid drag-and-drop and show their prompts.
- The track index, lesson overview, reading surface and all five exercise types use the same design
  system as the rest of the site.
- Lesson pages show “Lesson X of Y” and previous/next navigation. This is presentation-only: it is
  derived from loaded metadata and does not record completion or persist progress.

Digital Fundamentals is a complete six-lesson course: digital information, computer components, operating systems, the Internet, the Web, and security/privacy foundations. Every lesson ends with a recap and a transition.

Programming Foundations is a complete twelve-lesson Python course, from algorithms and variables through decisions, loops, functions, lists, dictionaries, errors, debugging, files and modules to the Study Session Log project. It uses only standard-library Python and exercises all five supported exercise types.

Operating Systems & Linux is a complete twelve-lesson course covering OS architecture, kernel and system calls, processes and threads, memory, filesystems, permissions, shell and command line, packages, services and boot, troubleshooting and a practical workspace administration runbook.

Computer Networking is a complete twelve-lesson layered course covering network fundamentals, topologies/devices/media, Ethernet/data link, IPv4 subnetting, IPv6 planning, routing/gateways, TCP/UDP/ports, DNS, DHCP/NAT/network services, TLS/certificates/VPN/firewall boundaries, troubleshooting and a small network design and troubleshooting portfolio. Commands distinguish read-only inspection from configuration changes, and practical network changes/captures are confined to owned or authorised labs or conceptual alternatives.

Cloud & Infrastructure is a complete ten-lesson provider-neutral course covering cloud service and deployment models, virtualization and virtual machines, containers and OCI images, cloud networking and least-privilege access control, distributed storage and backups, Infrastructure as Code and CI/CD, infrastructure management and automation, monitoring/logging/observability, reliability/scaling/cost, and a provider-neutral cloud deployment architecture capstone. Examples use no required commercial cloud account or paid resources; read-only inspection and local-lab/conceptual alternatives are clearly separated, and VΞRN never provisions infrastructure or executes infrastructure code.

The definitive 13-Track, 144-lesson curriculum — including prerequisites, shared-concept ownership, final projects and Library mapping — is documented in [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md); the remaining eight Tracks are planned and not yet public. The 28 KB `data/tracks/lab/widget-laboratory.json` is a development fixture and must not be read as a lesson. It is marked `"development": true` in the manifest and is filtered out of the public track list. On a local server only, it can be opened explicitly at `/tracks/?dev=1#widget-lab`.

## 4. Adding a Library resource

### Step 1 — create the JSON

```
data/library/firefox.json
```

The filename must equal the `id` field inside the file.

### Step 2 — add the ID to the catalog list

In `assets/js/library-catalog.js`:

```js
var LIBRARY_RESOURCES = [
  "fedora",
  "firefox"
];
```

### Step 3 — test locally

```bash
./scripts/start-dev.sh
```

Then open `http://127.0.0.1:5500/library/firefox/` and `http://127.0.0.1:5500/library/`.

### Step 4 — commit and push

That is the whole workflow.

- the JSON is the source of truth
- `LIBRARY_RESOURCES` contains **IDs only** — never titles, summaries or content
- **no HTML file** is needed
- **no resource-specific JavaScript** is needed
- **no build step** is required (`build-pages.py` only matters if you changed the page shell)
- **no GitHub Action** is required

### The catalog list does not control routing

`LIBRARY_RESOURCES` decides only what appears on `/library/`. The direct route resolves from the JSON alone: if `data/library/firefox.json` exists, `/library/firefox/` works even when the ID is absent from the list. The builder never consults the catalog.

---

## 5. Library JSON schema

### Required fields

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Must match the filename and `^[a-z0-9]+(?:-[a-z0-9]+)*$` |
| `name` | string | Display name |
| `type` | string | Technical type, one of the allowed values in section 7 |
| `category` | string | Broad catalog classification, one of ten official values: `Operating System`, `Application`, `Browser`, `Extension`, `Website`, `Web Service`, `Web Tool`, `Web Technology`, `Standard`, `Component`. Not rejected by the builder when absent, but every current entry carries it and the catalog warns when it is missing. |
| `summary` | string | One or two sentences |
| `tags` | string[] | Short keywords |
| `status` | string | e.g. `active`, `maintained`, `experimental`, `discontinued` |
| `content` | object | The documentation body; keys become sections |
| `sources` | array | Where the information comes from |
| `last_verified` | string | `YYYY-MM-DD` |

A document missing any required field is rejected by the builder with a visible error instead of rendering half a page.

### Optional fields

| Field | Type | Rendered as |
| --- | --- | --- |
| `component_type` | string | Required when `type` is `component`; technical kind such as `init_system`, `package_manager`, `web_engine` or `display_protocol`. Shown in the catalog row and resource metadata. |
| `platforms` | string[] | Metadata badge in the header |
| `license` | string | Metadata badge in the header |
| `components` | array | "Components" section — reference cards |
| `relations` | array | "Related / Alternatives" section — reference cards |
| `variants` | array | "Variants" section — one block per variant |
| `links` | object or array | "Links" section |
| `articles` | array | "Articles" section |

Keys inside `content` are free-form: any key becomes a section. A key is a **structural
identifier**, the heading is **display text**: a key listed in `SECTION_TITLES` renders with its
approved English heading, any other key falls back to having its name humanised
(`who_is_it_for` → "Who is it for?"). A heading can therefore be changed without renaming a key,
and a key is never renamed to change a heading — reports and the conformity measure classify
sections by key name.

To add or change a heading, edit one line of `SECTION_TITLES` and check the rendered page;
the procedure is in `DEVELOPMENT.md`. Common ones are `introduction`, `what_is_it`, `how_does_it_work`, `advantages`, `disadvantages`, `who_is_it_for`, `who_is_it_not_for`, `verdict`.

Unknown *top-level* fields are also rendered generically as an extra section, so the schema degrades gracefully rather than dropping data.

---

## 6. Complete JSON example

```json
{
  "id": "example-resource",
  "name": "Example Resource",
  "type": "technology",
  "summary": "A short, neutral description of what this technology is and what it is used for.",
  "tags": ["example", "documentation"],
  "status": "active",
  "platforms": ["Linux", "Windows", "macOS"],
  "license": "Apache-2.0",
  "content": {
    "introduction": "An opening paragraph.\n\nA blank line starts a new paragraph.",
    "what_is_it": "A plain-language explanation aimed at a reader who has never met this technology.",
    "how_does_it_work": {
      "overview": "Nested objects become sub-sections.",
      "steps": ["First step", "Second step", "Third step"]
    },
    "advantages": ["Well documented", "Widely supported"],
    "disadvantages": ["Steep learning curve"],
    "who_is_it_for": ["Developers evaluating the schema"],
    "who_is_it_not_for": ["Readers wanting a tutorial"],
    "verdict": "A short, contextual conclusion rather than a recommendation."
  },
  "components": [
    { "id": "other-resource", "name": "Other Resource", "role": "library" }
  ],
  "relations": [
    { "id": "some-alternative", "name": "Some Alternative", "relation": "alternative" }
  ],
  "links": {
    "homepage": "https://example.org/",
    "documentation": "https://example.org/docs"
  },
  "sources": [
    {
      "title": "Official documentation",
      "url": "https://example.org/docs",
      "type": "documentation"
    }
  ],
  "last_verified": "2026-09-04"
}
```

---

## 7. Allowed resource types

`type` describes the technical kind of an entry. It is deliberately separate from `category`,
which is the broad domain shown with the category colour and catalog filter.

```
operating_system
application
browser
browser_extension
service
website
framework
project
technology
protocol
standard
component
```

An entry with `type: "component"` must use `category: "Component"` and provide a non-empty
`component_type` using lowercase snake_case (for example `init_system`, `package_manager`,
`desktop_environment`, `web_engine`, `javascript_engine`, `filesystem`, `kernel`). Components use
the same JSON schema, builder and `/library/{id}/` route as every other entry, so no separate
template or content format is required.

---

## 8. Editorial rules

Library content must be:

- **beginner-readable** — assume no prior knowledge of the subject
- **accurate** — verifiable against the cited sources
- **neutral** — document, do not advertise; no marketing tone
- free of **unnecessary repetition**
- free of **unexplained jargon** — define a term the first time it appears
- **balanced** — real advantages *and* real disadvantages
- **contextual** — conclusions explain *for whom* and *when*, instead of declaring a winner

Conceptual precision matters:

- **privacy and security are different concepts** and must not be conflated
- **open source does not automatically mean private or secure**
- **anonymity is a separate concept** from both privacy and security

### Source hierarchy

Prefer sources in this order:

1. official documentation
2. official repositories and specifications
3. academic sources
4. audits and security research
5. reputable technical organisations
6. reputable journalism
7. community sources, where appropriate and identified as such

---

## 9. Components and relations

Both fields reference **other Library resources by ID**:

```json
"components": [
  { "id": "test-desktop", "name": "Test Desktop", "role": "desktop_environment" }
],
"relations": [
  { "id": "test-tool", "name": "Test Tool", "relation": "alternative" }
]
```

`role`, `type`, `relation` and `note` are optional qualifiers shown on the card. Relation types are rendered **generically** — the humanised value is displayed as-is, so `based_on` shows "Based on". Adding a new relation type requires no code change. Use the canonical `relation` key for new references; legacy `type` values remain readable.

### Component pages and backlinks

Technical components are ordinary Library entries with `category: "Component"`, `type: "component"`
and `component_type`, listed in `LIBRARY_RESOURCES` so they are searchable and filterable in the
existing catalog. Component pages render related components through `relations` with the same
reference cards as other entries. In addition, a component page shows a **Referenced by** section
listing resources that mention it. That reverse view is read from the generated
`data/library/_relations.json` index; the authoritative relationships stay in each resource's
`components` and `relations` arrays.

After editing relationships, regenerate and validate the index:

```bash
python3 scripts/build-library-relations.py
python3 scripts/validate-library.py
```

The curated component scope focuses on reusable technical building blocks referenced across the
Library (init systems, package managers, display/audio layers, kernels, desktop environments,
installers, container/hypervisor tools and browser engines). Vendor-specific one-off helper names
and upstream-base aliases remain either normalised to an existing resource ID or left as inert
"Not documented yet" references rather than expanded into low-value stub pages.

Those three key names are not interchangeable, even though one mechanism displays them: a new
reference uses `relation`, the canonical key, while `type` is a historical spelling still accepted in
older entries. Normalising a key changes neither the value nor its meaning. The full rule, and what it
does not settle, is in `DEVELOPMENT.md` under *Relation fields*.

**Never duplicate the referenced resource's documentation.** A reference is a pointer, not a copy.

### When a referenced ID does not exist

The builder verifies each reference by fetching its JSON. If the file is absent:

- the builder **does not invent a resource**
- the card is **downgraded to inert, non-clickable text** (marked "Not documented yet")
- **rendering continues normally** — a dangling reference is never an error

This is deliberate: a resource may legitimately name components that have not been documented yet.

---

## 10. Local development

Start the project's own server:

```bash
./scripts/start-dev.sh          # defaults to port 5500
python3 scripts/dev-server.py 5500 --host 0.0.0.0   # equivalent, LAN-accessible
```

Then open:

```
http://127.0.0.1:5500/
```

The development widget laboratory is hidden from the normal Tracks list. To open it locally:

```
http://127.0.0.1:5500/tracks/?dev=1#widget-lab
```

Diagnostics and checks:

```bash
python3 scripts/diagnose.py 5500
python3 scripts/validate-tracks.py          # Tracks manifest, lesson, exercise and media validation
node scripts/check-language.js --titles     # language guard: 0 = CONFORME, 1 = DETECTION, 2 = NON-CONCLUANT
node --check assets/js/library-builder.js   # JS syntax (repeat for every .js file)
python3 -m py_compile scripts/*.py          # Python syntax
```

As of 2026-12-18 the language guard reports `CONFORME` over **2,744 catalogued entries** (2,464 resources and 280 components), including the completed advanced software/infrastructure, research/technical documentation, static-web-platform quality, sciences/instrumentation, robotics, telecommunications, cybersecurity, life-science, artificial-intelligence, industrial, semiconductor, energy, earth-science and GNSS/surveying expansions. `scripts/validate-library.py` validates all Library JSON files, catalog coverage, references, reverse links, source URLs and generated internal routes; `scripts/validate-tracks.py` validates the Tracks manifest, lesson JSON, supported blocks/containers, exercise schemas, provenance and local media. Six `test-*` fixtures remain outside the Library catalog and validation. There is still no full browser test framework or CI workflow. See `TEST_PLAN.md` and `PROJECT_STATUS.md` for current checks and limits.

### Do not use VS Code Live Server / Live Preview for Library routes

```
/library/fedora/
```

is a **dynamic route with no physical directory**. Live Server and Live Preview only serve files that exist on disk, so they return "Not found" for every resource route. `scripts/dev-server.py` reproduces the production fallback and is the authoritative local environment. Live Server is fine for the static pages, but it is not a project dependency and must never be required.

If `./scripts/start-dev.sh` reports "Permission denied", restore the executable bit:

```bash
chmod +x scripts/start-dev.sh scripts/dev-server.py scripts/diagnose.py
```

---

## 11. GitHub Pages deployment

The site is deployed as a **project page**:

```
https://neonmc23.github.io/VERN/
```

### Base path handling

Because the site lives under `/VERN/` rather than a domain root, root-relative URLs such as `/assets/css/vern.css` would break. The project therefore contains **no hardcoded `/VERN/`**.

Instead, a small inline bootstrap in every `<head>`, before any `<link>` or `<script>`, inspects `location.pathname`, determines the site root, and injects a matching `<base href>`. All other URLs in the project are relative. Both JavaScript modules derive their data paths from that same `<base>`.

The result works unchanged at a domain root, under `/VERN/`, and on localhost.

### Dynamic route fallback

GitHub Pages supports neither redirects nor custom headers. The only available mechanism is the root `404.html`, which it serves for any unmatched path. VΞRN uses it as the shell for `/library/{id}/`: the browser keeps the requested URL, so the builder can read the ID and render the resource.

Note the trade-off: the response carries **HTTP status 404**, so resource routes are not indexed by search engines. This is a platform limitation, not a bug. Cloudflare Pages does not have it — `_redirects` maps the same route with status 200.

---

## 12. Development principles

- vanilla static site — HTML, CSS, JavaScript
- no framework (no React, Vue, Svelte, Next, Astro, Tailwind, Bootstrap)
- no backend, no database, no account system, no authentication
- no telemetry, no analytics
- no localStorage, no sessionStorage, no cookies, no client-side progress persistence
- no runtime Node/npm dependency, no mandatory build step, no GitHub Actions
  (Node is used only by the optional `scripts/check-language.js` development check)
- JSON-first Library and Tracks: content never lives in markup
- one generic renderer per section, never per-resource or per-lesson code
- minimal dependencies and minimal files — reuse before adding
- no icon library, no CDN-hosted script; Google Fonts is the only external service the site depends on at runtime
- progress, if ever persisted, must be an explicit user-controlled export/import file — never silent browser storage
- preserve accessibility: semantic HTML, keyboard navigation, visible focus, `prefers-reduced-motion`
- preserve responsive design across desktop, tablet and mobile

---

## Development test fixtures

`data/library/` contains six files prefixed `test-`:

| ID | Exercises |
| --- | --- |
| `test-tool` | Minimal valid resource — required fields only |
| `test-linux` | Multiple `components` pointing at existing resources |
| `test-framework` | Multiple `relations` with varied relation types |
| `test-project` | Rich nested content, arrays, pros/cons, audience, verdict, articles |
| `test-desktop` | Optional fields: `platforms`, `license`, `variants`, `links`, `articles` |
| `test-network` | Missing references that must remain inert |

These are **development fixtures, not real technologies**, and are tagged `test-fixture`. They exist to verify the renderer against varied document shapes. They are **not** listed in `LIBRARY_RESOURCES`, and `library-catalog.js` additionally filters any ID starting with `test-`. They remain directly routable at `/library/test-*` because routing does not consult the catalog. Removing them means deleting the files; no catalog edit is required.
