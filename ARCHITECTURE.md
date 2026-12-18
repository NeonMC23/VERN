# VΞRN — Architecture

**Scope:** current repository after Library Expansion P15 — Advanced Software Development & Infrastructure (2026-12-18), originally audited at `e7b6a4e` (2026-11-27).
**Status:** describes implemented code only. Planned work is in `ROADMAP.md`.

---

## 1. System overview

VΞRN is a static site with no server-side application, no database, no account system and no
runtime framework. Everything is HTML, CSS, vanilla JavaScript and JSON. A small Python script
generates the HTML shells; a small Python server reproduces production routing during local
development.

```
┌─────────────────────────────────────────────────────────────────┐
│ Browser                                                         │
│                                                                 │
│  HTML shell (index / library / tracks / tools / about / 404)    │
│      │                                                          │
│      ├── assets/css/vern.css        design system               │
│      ├── assets/js/vern-ui.js       nav, theme, header          │
│      │                                                          │
│      ├── Library page ──► library-catalog.js ──► 2,744 JSON entries │
│      ├── Library route ─► library-builder.js ──► one JSON file  │
│      └── Tracks page ───► tracks-*.js ─────────► tracks JSON    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
             │
             ├── GitHub Pages: static files + 404.html fallback
             ├── Cloudflare Pages: _redirects rewrite (status 200)
             └── Local: scripts/dev-server.py rewrite
```

### Invariants

- **No backend.** Every page is served as a file.
- **No runtime package manager.** No npm, bundler, transpiler or framework.
- **No client-side persistence.** No `localStorage`, `sessionStorage`, IndexedDB or cookies.
- **No analytics or telemetry.** No tracking script, pixel or beacon.
- **Content lives in JSON**, never in per-resource or per-lesson HTML.
- **One generic renderer per section**, dispatching on data shape or `block.type`.
- **Data is text, never markup.** DOM is built with `createElement` and `textContent`.
- **Relative URLs + runtime `<base>`**, so the same tree works at `/` and `/VERN/`.

---

## 2. Repository layout

```
.
├── index.html                  Home shell
├── library/index.html          Catalog shell
├── tracks/index.html           Tracks shell + mount point
├── tools/index.html            Placeholder
├── about/index.html            Placeholder
├── 404.html                    Real 404 + Library resource shell
│
├── assets/
│   ├── css/vern.css            Design system (single stylesheet)
│   ├── icon/icon.png           Favicon
│   └── js/
│       ├── vern-ui.js          Global chrome
│       ├── library-catalog.js  Catalog view + search/filter/sort
│       ├── library-builder.js  Resource view + schema renderer
│       └── tracks/
│           ├── tracks-router.js
│           ├── tracks-data.js
│           ├── tracks-renderer.js
│           └── tracks-app.js
│
├── data/
│   ├── library/*.json          Library source of truth (2,744 entries + 6 fixtures + generated index)
│   └── tracks/
│       ├── index.json          Track/lesson manifest
│       ├── digital-fundamentals/*.json
│       ├── programming/*.json
│       ├── operating-systems-linux/*.json
│       ├── computer-networking/*.json
│       ├── cloud-infrastructure/*.json
│       └── lab/widget-laboratory.json
│
├── scripts/
│   ├── build-pages.py          Generates the six HTML shells
│   ├── dev-server.py           Local static server + Library rewrite
│   ├── start-dev.sh            Convenience launcher
│   ├── diagnose.py             Routing/environment diagnostic
│   └── check-language.js       Read-only language guard
│
├── _redirects                  Cloudflare Pages routing
├── .nojekyll                   Disable Jekyll on GitHub Pages
├── _library-preview.html       Standalone legacy preview (unused)
└── *.md                        Documentation
```

The six generated shells are `index.html`, `tracks/index.html`, `library/index.html`,
`tools/index.html`, `about/index.html` and `404.html`. Do not hand-edit them for structural changes;
edit `scripts/build-pages.py` and regenerate. Content is not stored in them.

---

## 3. URL and base-path model

### 3.1 Runtime `<base>`

Every shell starts with an inline script that scans `location.pathname` for a known section
(`library`, `tracks`, `tools`, `about`) and injects `<base href="...">` before any relative URL is
resolved.

| Served at | Injected base |
| --- | --- |
| `https://host/` | `/` |
| `https://host/VERN/` | `/VERN/` |
| `https://host/VERN/library/fedora/` | `/VERN/` |
| `http://127.0.0.1:5500/tracks/` | `/` |

The favicon is created by the same script because the browser's preload scanner resolves
`<link rel="icon">` against the document URL, not an injected `<base>`.

All JavaScript derives its data root from the `<base>` element. No `/VERN/` string is hardcoded.

### 3.2 Routes

| Route | Mechanism |
| --- | --- |
| `/` | `index.html` |
| `/library/` | `library/index.html` |
| `/library/{id}/` | No physical directory. Generic shell + `library-builder.js`. |
| `/tracks/` | `tracks/index.html`; views selected by hash. |
| `/tracks/#{track}/{lesson}` | Hash router inside the Tracks app. |
| `/tools/` | `tools/index.html` (placeholder). |
| `/about/` | `about/index.html` (placeholder). |
| Anything else | `404.html` (Library builder tries to interpret the path). |

### 3.3 Library route resolution

```
/library/fedora/
      │
      ├─ GitHub Pages: no file → root 404.html (HTTP 404, URL preserved)
      ├─ Cloudflare:   _redirects → /404.html (HTTP 200, URL preserved)
      └─ Local:        dev-server.py → 404.html (HTTP 200)
                          │
                          ▼
                 library-builder.js
                 reads "fedora" from location.pathname
                          │
                          ▼
                 data/library/fedora.json
                          │
                          ▼
                 DOM built client-side
```

The response status difference matters: on GitHub Pages Library pages are functional but not
indexable. On Cloudflare they are true 200 responses.

### 3.4 Tracks routing

Tracks avoids file routes entirely:

```
/tracks/#programming/variables
        │
        ▼
tracks-router.js   parse hash → { view:"lesson", trackId, lessonId }
        │
        ▼
tracks-app.js      load index once, then lazy-load the lesson
        │
        ▼
tracks-renderer.js render blocks into #tracks-app
```

`hashchange` is the only navigation event. Back/Forward work without history manipulation. Invalid
hashes produce an in-app error view rather than a 404.

---

## 4. Library architecture

### 4.1 Source of truth

`data/library/{id}.json`, one document per resource. The filename must equal the `id` field.

Required fields:

```
id, name, type, summary, tags, status, content, sources, last_verified
```

`category` is the broad catalog classification (one of ten fixed values: `Operating System`,
`Application`, `Browser`, `Extension`, `Website`, `Web Service`, `Web Tool`, `Web Technology`,
`Standard`, `Component`) and is present in all 2,744 catalogued entries, although the builder does
not reject a document without it. `type` is the technical kind (`operating_system`, `application`,
`browser`, `browser_extension`, `service`, `website`, `framework`, `project`, `technology`,
`protocol`, `standard`, `component`). Entries with `type: "component"` use `category: "Component"`
and carry a lowercase snake_case `component_type` (280 entries across 121 component types).

Optional fields: `platforms`, `license`, `components`, `relations`, `variants`, `links`, `articles`.
Unknown top-level fields are still rendered generically.

`data/library/_relations.json` is a generated reverse index, never a source of truth. It maps each
referenced target ID to the source entries that point at it via `components` or `relations`.
`scripts/build-library-relations.py` derives it; `scripts/validate-library.py` checks that it is
fresh and matches the canonical JSON.

### 4.2 Catalog

`library/index.html` loads `library-catalog.js`. That file contains `LIBRARY_RESOURCES`, a list of
IDs only. On load it fetches every listed JSON once, builds an in-memory entry array, then renders:

- search over name, summary, type, category, status, license, tags, platforms and content prose;
- filter groups Category, Type, Status, Tags, Platforms and License, each with an option count;
- category/type separation: category is the broad coloured family and type is the technical kind,
  shown as separate labels in each row (components append their `component_type`);
- removable active-filter chips plus a clear-all action;
- sort by default order, name, or verification date from a toolbar outside the filter panel;
- live result count and a recovery-oriented empty state.

The interface is a compact, full-width resource index rather than a card grid. Each row carries a
category colour and label, technical type, title, two-line summary, semantic status, verification date
and an explicit affordance. Components are listed in the same catalog with the `Component` category
and are searchable/filterable by `component_type` through their row text. Clearing filters preserves
the current search and sort; the empty state clears both.

Colour is driven by data attributes rather than generated classes: `data-category` for the broad
resource family and `data-status` for lifecycle state. Category and status are separate axes; tags
stay neutral. Unknown values fall back to neutral tokens.

The list controls **catalog membership only**. A route works whenever the JSON exists, even if the
ID is absent from `LIBRARY_RESOURCES`.

### 4.3 Builder

`library-builder.js` is generic:

- Reads the resource ID from `?id=` or from the path segment after `library`.
- Validates the ID grammar and the required fields.
- Fetches the JSON and checks that its `id` matches the URL.
- Renders header metadata, `content`, `components`, `relations`, `variants`, `links`, `articles`,
  `sources`, then any unknown top-level field.
- Adds `data-category` to the resource header and `data-status` to the status value, reusing the same
  semantic colour tokens as the catalog. Tags remain neutral.
- Shows category, technical type and (for components) component type in the header metadata.
- For component entries, fetches `_relations.json` and renders a **Referenced by** section listing
  the resources that mention the component, completing bidirectional navigation alongside the
  related-component reference cards.
- Builds a reading layout: a bounded main column plus a desktop-only “On this page” table of contents
  generated from the rendered sections. TOC links use the current pathname + fragment so they keep
  working under `/VERN/`.
- Resolves `content` recursively by shape: strings → paragraphs, short string arrays → pills,
  sentence arrays → bullets, objects → nested sections.
- Uses `SECTION_TITLES` to map structural French-derived keys to approved English headings; unknown
  keys are humanised.
- For every component/relation target, fetches the target JSON. Missing targets are replaced with an
  inert card labelled “Not documented yet”; rendering never fails because of a dangling reference.
- Components use the same generic schema/renderer and `/library/{id}/` route; they are not a special
  page template.
- Distinguishes a real missing page from an invalid or missing Library resource. The visitor gets a
  plain “Page not found” or “Resource not found” message with navigation; internal paths and HTTP
  details go to the developer console only.
- Marks Library as the current navigation section only when the URL is actually a Library route. The
  generated 404 shell carries no `aria-current` of its own because it serves both cases.

### 4.4 Security properties

- No `innerHTML`, `outerHTML`, `insertAdjacentHTML` or `eval`.
- Links are restricted to `https:`, `http:`/`mailto:` as appropriate, and root-relative paths.
- The builder's `safeHref` accepts `http`, `https`, `mailto` and root-relative URLs only.
- Tracks has a stricter URL policy: HTTPS, plus HTTP on localhost only; protocol-relative, `data:`,
  `blob:` and `javascript:` URLs are rejected.
- JSON content can never become executable markup.

### 4.5 Development & Programming expansion (Library Expansion P1)

The schema, nine categories, technical type vocabulary and renderer are unchanged. The 383 new
Development & Programming entries use existing categories/types and encode their subcategory through
consistent tags (`development` plus one of 15 canonical subcategory tags such as `programming-languages`,
`code-editors`, `source-code-hosting`, `testing-and-software-quality` or `cicd-automation`). The
development relationship graph uses the existing `relations` array with explicit `relation` values such
as `alternative`, `related`, `complementary_technology`, `part_of`, `successor`, `fork_of` and
ecosystem-role qualifiers (`implementation`, `runtime`, `linter`, `hosting_platform`). The reverse index is generated from those
arrays exactly as before; no new top-level schema fields or categories were introduced.

### 4.6 Web Development, Browsers & Accessibility expansion (Library Expansion P2)

The schema and renderer are again unchanged. Library Expansion P2 added 205 entries across 15
canonical web tags (`web-frontend-frameworks`, `web-fullstack-frameworks`, `web-backend-frameworks`,
`web-cms-platforms`, `web-browsers`, `web-engines-runtimes`, `web-devtools`, `web-accessibility`,
`web-design-tools`, `web-standards-reference`, `web-build-tooling`, `web-testing-automation`,
`web-hosting-deployment`, `web-extensions`, `web-performance-monitoring`). Nine products legitimately
carry more than one Web subcategory tag (for example Webflow/Framer and Chromatic); the rest carry one.
Existing browsers, extensions, testing tools, HTTP proxies, documentation resources, engines/runtimes,
nginx and web-platform fundamentals were enriched with tags and relationships rather than duplicated.
Browser entries record engine relationships (Chromium-family browsers share Blink/V8, Firefox-family
share Gecko/SpiderMonkey, Safari/Orion use WebKit/JavaScriptCore) and do not present Chromium forks as
independent engines. No new top-level fields or controlled categories/types were introduced; the
reverse index still derives solely from `components` and `relations`.

### 4.7 Data, Databases & AI/ML expansion (Library Expansion P3)

Library Expansion P3 added 290 entries across 15 canonical data/AI tags (`database-systems`,
`database-clients`, `database-development-tooling`, `data-engineering-etl`, `data-processing-query`,
`data-notebooks`, `business-intelligence-visualization`, `machine-learning-frameworks`,
`ai-development-frameworks`, `local-ai-runtimes`, `model-serving-inference`,
`vector-databases-retrieval`, `model-hubs-datasets`, `mlops-evaluation-observability`,
`data-quality-governance-streaming`) without schema, category, type or renderer changes. Fourteen new
products genuinely span two subcategories (for example DuckDB, Redis, Kaggle, Transformers, MLX,
Candle, ONNX Runtime, OpenVINO, Core ML, TensorRT, Accelerate, LiteLLM and LocalAI) and carry both
tags. Twenty-four existing entries were enriched with P3 tags/relationships instead of duplication;
local AI products are explicitly separated into inference engines, model managers, desktop apps and
chat interfaces, with hardware/format/API caveats recorded. Source-available/custom licenses are
labelled separately from OSI open source. The reverse index remains generated solely from `components`
and `relations`.

### 4.8 Creative & Media Production expansion (Library Expansion P4)

Library Expansion P4 added 175 entries across 9 canonical creative tags (`creative-image-editing`,
`creative-vector-publishing`, `creative-video-production`, `creative-audio-production`,
`creative-3d-rendering`, `creative-animation-pixel-art`, `creative-streaming-capture`,
`creative-assets-resources`, `creative-asset-management`) without schema, category, type, status or
renderer changes. The taxonomy audit rejected a new `Creative`/`Media` category, an `asset_repository`
type and `archived`/`beta` statuses; hosted asset repositories use `website`/`service` + tags with
per-asset licence documentation, while creative desktop tools, hosted services, standards and shared
libraries/components keep the existing functional categories/types. Thirteen entries carry two
justified P4 discipline tags; the umbrella tag is `creative` (P4 additions replace the earlier
`development` umbrella used by P1–P3). Nine pre-P4 anchors and eleven earlier P4 entries were enriched
with creative cross-tags/relationships instead of duplication. Eight new components were added across
seven new `component_type` values. The reverse index remains generated solely from `components` and
`relations`.

### 4.9 CAD, Engineering, Electronics, Simulation & GIS expansion (Library Expansion P5)

Library Expansion P5 added 194 entries across 18 canonical discipline tags (`cad-mechanical-design`,
`cad-architecture-bim`, `fabrication-additive-manufacturing`, `electronics-eda`,
`electronics-circuit-simulation`, `embedded-systems`, `fpga-hdl`, `simulation-fea`, `simulation-cfd`,
`simulation-mesh-visualization`, `simulation-multiphysics`, `scientific-numerical-computing`,
`robotics-control-automation`, `gis-geospatial`, `web-mapping`, `remote-sensing-photogrammetry`,
`cartography-surveying`, `engineering-standards-formats`) with umbrella tags `engineering` and
`geospatial`. Unlike earlier expansions, P5 made one compatible taxonomy addition: a new functional
`Standard` category for technical specifications/formats (validator enum, fixed catalog category list,
CSS colour token and docs updated together), and explicitly reclassified the seven existing
`type: standard` entries from `Web Technology` into `Standard`. No top-level schema fields, technical
types, statuses, renderer contracts or Tracks code changed. Subject-domain categories, new types and
new statuses were rejected as documented in `DEVELOPMENT.md`; discipline granularity lives in tags
and in 13 new `component_type` values for CAD/BIM/geospatial/scientific/visualisation libraries,
physics engines, embedded runtimes and printer firmware. Four P5 entries carry two discipline tags.
Thirteen pre-P5 entries were enriched with engineering/geospatial tags, context and cross-links,
and P5 entries were cross-linked with tools and standards. The reverse index remains generated solely
from `components` and `relations`.

### 4.10 Industrial, semiconductor, energy and earth-science expansion (Library Expansion P6)

Library Expansion P6 added 155 entries across 13 canonical discipline tags (`enterprise-databases`,
`industrial-automation-control`, `industrial-communications`, `industrial-cybersecurity`,
`semiconductor-eda`, `semiconductor-pdk-manufacturing`, `energy-power-systems`,
`renewable-energy-storage`, `building-energy-simulation`, `earth-geology-mining`,
`hydrology-water-resources`, `gnss-surveying`, `engineering-data-resources`) with domain umbrella tags
(`enterprise`, `industrial`, `semiconductor`, `energy`, `earth-science`, existing `geospatial` and
existing `engineering`). P6 made **no** schema, category, type, status, validator, catalog UI/CSS,
renderer or Tracks changes; it reused P5's `Standard` category plus existing `protocol`,
`component`, `application`, `service`, `website` and `framework` types, adding 15 `component_type`
values for protocol stacks, PDKs, power/energy/hydrology libraries, scientific data formats and
database driver libraries. Forty pre-P6 entries were enriched with P6 tags, context and cross-links;
P6 entries were cross-linked to each other and existing workflows. The reverse index remains generated
solely from `components` and `relations`.

### 4.11 Artificial Intelligence & Intelligent Systems expansion (Library Expansion P7)

Library Expansion P7 added 178 entries across 14 canonical AI tags (`ai-foundations-models`,
`ai-agents-orchestration`, `ai-training-fine-tuning`, `ai-model-formats`, `ai-inference-serving`,
`ai-rag-retrieval`, `ai-computer-vision`, `ai-audio-speech`, `ai-video-multimodal`,
`ai-edge-acceleration`, `ai-evaluation-observability`, `ai-security-governance`,
`ai-datasets-research`, `ai-app-infrastructure`) under the `ai` umbrella tag. P7 made **no** schema,
category, type, status, validator, catalog UI/CSS, renderer or Tracks changes. It reused existing
functional categories/types—including P5's `Standard` category for model formats/protocols/standards
and governance/reference frameworks—and added 15 `component_type` values for model families,
hardware/accelerator toolkits, edge runtimes/kernels, media/model-conversion libraries and related
components. One hundred forty-three pre-P7 entries were enriched with P7 tags and cross-links (338 tag
assignments and 757 related links); P7 entries were cross-linked to each other and to existing
workflows. The reverse index remains generated solely from `components` and `relations` and now
indexes 2,088 targets. Open-weight versus open-source licences, local versus hosted inference,
proprietary/free hardware toolchains and dataset provenance/restrictions are recorded in content and
sources rather than encoded as new schema fields.

### 4.12 Life Sciences, Healthcare & Laboratory Informatics expansion (Library Expansion P8)

Library Expansion P8 added 177 entries across 12 canonical tags (`bioinformatics-genomics`,
`biological-databases`, `lab-informatics`, `medical-imaging`, `clinical-interoperability`,
`healthcare-information-systems`, `public-health-epidemiology`, `biomedical-engineering`,
`life-science-datasets`, `clinical-research-evidence`, `laboratory-automation`, `scientific-formats`)
with umbrella tags `life-science` and `healthcare`. P8 made **no** schema, category, type, status,
validator, catalog UI/CSS, renderer or Tracks changes. It reused existing functional categories/types,
including `Standard` for DICOM, HL7 FHIR/v2/CDA, terminologies/data models and biological/healthcare
formats, and added 13 `component_type` values for bioinformatics/cheminformatics/signal/epidemiology/
instrument/lab-automation/mass-spectrometry/medical-imaging/neuroimaging/single-cell libraries,
models and platforms. Forty-two pre-P8 anchors were enriched with P8 tags and 103 related links (plus
35 deferred forward links on new entries). The reverse index remains generated solely from
`components` and `relations` and now indexes 2,257 targets. Research-vs-clinical-use caveats, dataset
provenance/access controls, terminology/standards licensing and open-source versus proprietary tools
are recorded in content and sources rather than new schema fields.

---

## 5. Tracks architecture

### 5.1 Data layer

`tracks-data.js`:

- Fetches `data/tracks/index.json` once per page session.
- Normalises tracks, lessons and `order`, filtering malformed entries.
- Filters tracks marked `"development": true` out of the public list. They are re-enabled only on
  `localhost` / `127.0.0.1` / `[::1]` with the explicit `?dev=1` query, which keeps the widget
  laboratory usable without presenting it as a lesson.
- Caches resolved lessons in memory.
- Deletes a failed lesson promise so “Try again” can retry.
- Has no DOM and no routing knowledge.

### 5.2 Router

`tracks-router.js` accepts exactly:

```
""                        → tracks view
"track-id"                → track view
"track-id/lesson-id"      → lesson view
anything else             → invalid view
```

IDs use the same lowercase, hyphen-separated grammar as Library IDs.

### 5.3 Renderer

`tracks-renderer.js` is the largest module. It owns:

- **Inline content:** `string`, `inline_code`, `strong`, `emphasis`, `link`.
- **Leaf blocks:** `heading`, `text`, `code`, `list`, `definition`, `table`, `quote`, `image`.
- **Containers:** `callout`, `accordion`, `tabs`, `steps`. Containers accept leaf blocks only.
- **Exercises:** `choice`, `text_input`, `fill_blank`, `matching`, `ordering`. Exercises are
  top-level only and may carry a leaf-only `stem`.
- **Answer engine:** normalisation (`trim`, collapse whitespace) then comparison
  (`exact`, `ci`, `numeric`, `contains`), with optional tolerance and OR-lists.
- **Lesson provenance (D5):** optional lesson-level `sources` plus block `source_ref` entries render a
  deterministic `src-N` Sources list and accessible superscript markers; invalid entries, unknown
  references and unsafe URLs degrade without breaking the lesson.
- **Schema version (D6):** absent or `1` renders normally; future integer versions are refused
  whole-lesson with the existing error view; malformed values are rejected as invalid content.
- **DOM safety:** all authored values become text nodes or attributes, never HTML.

Widgets validate their own data and return `null` instead of rendering a broken control. Examples:
duplicate option IDs, an answer that references an unknown option, fewer than two tabs, a malformed
table row.

Exercise state is transient. Nothing is recorded, scored persistently or transmitted.

The lesson view also adds two presentation-only elements: a “Lesson X of Y” position and a
previous/next pager. Both are derived from the already-loaded track metadata. They do not alter the
router, data loading, exercise evaluation or the renderer's block contract.

### 5.4 App orchestration

`tracks-app.js` wires router → data → renderer. It:

- starts the router;
- shows a loading state;
- guards against stale async renders with a token;
- moves focus to the new `h1` after navigation (not on first paint);
- renders explicit error views with retry and “Back to Tracks”.

### 5.5 Curriculum architecture and relationships

The definitive curriculum lives in [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md). It defines four
families and thirteen Tracks (144 lesson specifications; Digital Fundamentals, Programming Foundations,
Operating Systems & Linux, Computer Networking and Cloud & Infrastructure are implemented with 6, 12,
12, 12 and 10 lessons, and eight Tracks remain planned). The document captures canonical
concept ownership, required/recommended/related prerequisite edges, shared-concept boundaries,
exercise progressions, final projects and real Library anchors.

Only implemented Tracks appear in `data/tracks/index.json`; no planned Track is published as a
placeholder. The current manifest schema still carries only track `id/name/description/order/
development` and lesson `id/title/description/order/file`; fields such as prerequisites, difficulty,
estimated effort and outcomes described in the curriculum are future metadata recommendations. Adding or rendering them
requires a separate backward-compatible engine change, not part of this mission. Required
prerequisite edges in the curriculum are Programming → Algorithms/Software Engineering/AI/Embedded
and Operating Systems + Networking → Cloud; Digital Fundamentals remains recommended rather than a
required gate. Lesson authoring must stay within the frozen block/exercise inventory in §5.3.
`scripts/validate-tracks.py` checks those constraints before publication.

---

## 6. Styling system

`assets/css/vern.css` is the single stylesheet (about 2,450 lines).

The file is organised as one system:

1. design tokens and reset;
2. shared layout utilities;
3. shared shell (header, navigation, footer);
4. actions, static-page headings and home;
5. compact Library catalog, active filters and semantic colour mappings;
6. reading-oriented resource detail pages;
7. About, Tools and error panels;
8. the integrated Tracks track, lesson, block and exercise styles.

Key properties:

- CSS custom properties define colour, spacing, radius, typography, widths and the focus ring.
- Dark theme is the default; light theme via `[data-theme="light"]` is a complete token set, not an
  afterthought.
- VΞRN pink is the only brand/interaction accent; category/status colours are secondary and semantic.
- Category colours are fixed for the eight catalog categories; status colours are semantic; tags and
  other metadata stay neutral.
- No gradients, glassmorphism, large shadows or decorative animation.
- Fluid spacing and typography with `clamp()`.
- Responsive breakpoints at 1000 px, 860 px, 800 px, 760 px, 720 px, 640 px, 430 px and 40 rem.
- Reduced-motion support removes animation and transitions.
- Visible focus styles throughout; skip link; visually-hidden utility.
- No CSS framework, icon font or external UI library; Google Fonts remains the only third-party
  runtime service.

### 6.1 Tracks integration

Tracks content styles now use the same tokens and reading rhythm as the rest of the site. The renderer
DOM contract is unchanged, and the added position/pager markup is presentation-only. Track index
cards, lesson rows, prose, callouts, definitions, tables, code, figures, accordions, steps, tabs,
quotes, matching, ordering, fill-in-the-blank, text input and choice exercises are all covered by the
integrated style layer.

### 6.2 Colour responsibilities

| Axis | Attribute | Treatment |
| --- | --- | --- |
| Category | `data-category` | Fixed colour per broad resource family across catalog, filters and resource headers. |
| Status | `data-status` | Green for active/maintained/stable, amber for experimental/preview, red for discontinued/deprecated. |
| Tags / platforms / licences | none | Neutral metadata, never decorative colour. |
| Interaction | none | Pink for links, focus, active filters and the primary action. |

Unknown categories and statuses fall back to neutral. No colour is derived from hash values or
dynamically generated class names.

---

## 7. Deployment

### GitHub Pages (current primary)

- Repository root is published as a project page under `/VERN/`.
- `.nojekyll` disables Jekyll.
- The runtime `<base>` handles the subpath.
- `404.html` is the only fallback mechanism. Library routes return HTTP 404 while rendering.

### Cloudflare Pages (supported alternative)

- `_redirects` rewrites `/library/:id/` and `/library/:id` to `/404.html` with status 200.
- This fixes the soft-404 and makes Library routes indexable.

### Local

`scripts/dev-server.py` serves the repository and applies the Library rewrite. `start-dev.sh` wraps
it. `diagnose.py` identifies whether the server on a port can serve the dynamic route.

---

## 8. Validation and tooling

| Tool | Purpose | Runtime |
| --- | --- | --- |
| `scripts/check-language.js` | Renders every Library resource in a minimal DOM and scans visible text for French markers; also scans Tracks data, page text and interface strings. Read-only and hash-verified. | Node standard library |
| `scripts/validate-library.py` | Read-only checks for JSON, required fields, IDs, category/type enums, component metadata, duplicates, references, missing targets, reverse index freshness, source URL format and generated internal routes. `--strict-refs` fails on any undocumented target. | Python 3 standard library |
| `scripts/validate-tracks.py` | Read-only checks for the Tracks manifest, track/lesson IDs and order, lesson files, supported blocks/containers, exercise schemas, lesson provenance, internal Library links and local media. | Python 3 standard library |
| `scripts/build-library-relations.py` | Regenerates `data/library/_relations.json` from canonical `components` and `relations`. | Python 3 standard library |
| `scripts/build-pages.py` | Regenerates the six HTML shells. | Python 3 |
| `scripts/dev-server.py` | Local server + Library rewrite. | Python 3 |
| `scripts/diagnose.py` | Port/server/route diagnosis. | Python 3 |
| `node --check` | JavaScript syntax. | Node |
| `python3 -m py_compile` | Python syntax. | Python 3 |

There is no unit-test framework, no JSON Schema file, no HTML validator and no CI workflow.

---

## 9. Architectural constraints for future work

1. **Never create `library/{id}/index.html`.** It forks the source of truth and breaks the model.
2. **Never add per-resource or per-lesson branches** to the renderers.
3. **Never introduce silent persistence.** Progress must be explicit and user-controlled.
4. **Never require a backend for learning content.**
5. **Prefer data and existing widgets over new code.** The Tracks renderer already covers most
   pedagogical shapes.
6. **Keep URLs relative** and derive paths from `<base>`.
7. **Keep the site usable with JavaScript disabled where possible** — currently the shells render,
   but Library/Tracks content does not exist without JS. This is a known trade-off.
8. **Treat `data/tracks/lab/` as development-only.** It must not be presented as a lesson.

---

## 10. Known architectural trade-offs

| Trade-off | Consequence |
| --- | --- |
| Dynamic Library route via 404 fallback | Works without a build step; GitHub Pages returns HTTP 404 and crawlers skip it. |
| Catalog fetches all JSON | Zero index duplication and instant local search; 2,744 requests and ~19.6 MB on first load. |
| No build step | Simple contribution model; no place to generate a compact index, sitemap or hashed assets. |
| Google Fonts | Consistent typography with no font files in the repo; external request and CDN dependency. |
| No persistence | Strong privacy default; no resume/progress experience yet. |
| JSON prose with free-form `content` keys | Flexible and schema-tolerant; `validate-library.py` checks structure and references, but section vocabulary remains editorial. |

### 4.13 Cybersecurity & Information Security expansion (Library Expansion P9)

Library Expansion P9 added 113 entries across 15 canonical security tags under the `cybersecurity` umbrella (security foundations, network, application, authorized offensive/research, cloud/container, identity/access, cryptography/PKI, security operations, threat intelligence, vulnerability management, digital forensics, privacy engineering, hardware/firmware, governance/risk/compliance and security education). P9 made **no** schema, category, type, status, component_type, validator, catalog UI/CSS, renderer or Tracks changes. It reused existing Standard/application/website types; 55 anchors/deferred relationships were enriched with P9 tags/related links; reverse index now indexes 2,368 targets. Dual-use tools and security standards are catalogued with authorization/licence responsible-use boundaries; no runtime security functionality was added to the site.

### 4.14 Telecommunications & Network Infrastructure expansion (Library Expansion P10)

P10 added 84 entries across 14 canonical telecommunications/network tags (standards/governance, Internet protocols, routing/switching, SDN/NFV, mobile networks, radio/wireless, optical transport, satellite/NTN, real-time communications, network monitoring, simulation, OSS/BSS and network automation). No schema/category/type/status/component-type or renderer/Tracks changes; 22 anchors enriched; reverse index 2,386 targets.

### 4.15 Robotics & Autonomous Systems expansion (Library Expansion P11) and post-P11 audit

P11 added 79 entries across 15 robotics tags (foundations, middleware/ROS 2, simulation, motion planning/control, SLAM/navigation, perception, manipulation, industrial, autonomous vehicles, drones, legged/humanoid, embedded/real-time, robot learning, multi-robot fleets and safety standards). No schema/category/type/status/component-type or renderer/Tracks changes; 28 anchors enriched; reverse index 2,449 targets. The post-P11 global audit (see PROJECT_STATUS.md/RESOURCE_INVENTORY.md) prioritized Sciences & Instrumentation, Mathematics & Scientific Computing, Research & Technical Documentation and Advanced Software/Infrastructure expansions; the transversal technical refactor remains deferred and was not started.

### 4.16 Sciences & Instrumentation expansion (Library Expansion P12)

Library Expansion P12 added 104 entries (78 resources and 26 components) across 11 canonical tags under the `science` umbrella: physics-experimental (9), chemistry-analytical (10), materials-characterization (10), scientific-instrumentation (9), metrology-calibration (10), research-facilities (9), instrumentation-software (10), scientific-sensors (8), scientific-imaging-spectroscopy (9), scientific-data-formats (9) and environmental-geophysical-instrumentation (11). No schema, category, type, status, component_type, validator, renderer or Tracks changes were made. The 26 new components reuse existing component types (`scientific_library`, `instrument_control_library`, `scientific_data_format_library`), leaving the component_type vocabulary at 117 values. Thirty-four existing anchors were enriched with `science`/P12 tags and related links; P12 adds 386 outgoing relations to new entries plus 73 anchor relations (navigable relations 12,511→12,970; 11 descriptive-only), and the reverse index now indexes 2,545 targets. Unresolved legacy references remain 403 pairs/385 IDs with zero new P12 unresolved targets. Sources add 255 official source entries (7,414 total; every new entry has 2–3 distinct official sources, licence and platform metadata). The residual 403/connection-error official URLs and source repairs are documented in AUDIT.md/PROJECT_STATUS.md/TEST_PLAN.md. **Roadmap update (post-P12):** the earlier post-P12 sequencing was superseded by the approved P13 Static Web Platform Engineering & Quality expansion (completed; see §4.17) and P14 Research & Technical Documentation / P15 Advanced Software Development & Infrastructure as the next roadmap sequence (P14 subsequently completed; P15 remains proposed); technical refactor remains deferred/not started.


### 4.17 Static Web Platform Engineering & Quality expansion (Library Expansion P13)

P13 added 75 entries (68 resources, 7 components) across web-platform standards/fundamentals (15),
accessibility engineering (8), static web security (17), automated QA/browser testing/validation
(12), static hosting/caching/workflows (8), performance/browser optimization (9) and JSON/content
validation (6). The Library now has 2,481 entries (2,218 resources, 263 components), 2,488 JSON
files, 3,229 unique tags, 13,755 navigable relations, 2,624 reverse-index targets and 121
component_type values. No schema, category, type or status changes were made; the renderer, Tracks
engine, validators, backend-free architecture and generated-shell contract were unchanged. The
only taxonomy additions were the reusable umbrella tag `static-web-platform` and four precise
component types for genuine JS libraries (`sanitization_library`, `web_performance_library`,
`image_optimization_library`, `schema_validation_library`; existing `testing_library` and
`font_library` were reused). P13 enriched 82 existing anchors and added 785 navigable relations
(473 from new entries +312 enrichment), with zero new unresolved targets; unresolved legacy refs
remain 403 pairs/385 IDs. The earlier backend-oriented strategic proposal was withdrawn/not
approved; VERN remains fully static and no backend/database/account/API/runtime dependency was
introduced. P14 Research & Technical Documentation and P15 Advanced Software Development &
Infrastructure were subsequently completed (see §4.18–§4.19); no further expansion is currently
planned and technical refactor remains deferred and not started.


### 4.18 Research & Technical Documentation expansion (Library Expansion P14)

P14 added **136 durable resources** (136 entries, 0 new components) across standards organizations
and open-source foundations (26), official technical documentation ecosystems (25), research
institutions and laboratories (15), research/scholarly knowledge infrastructures (18),
documentation and knowledge-management tools (23), educational platforms (15) and technical
editorial platforms (14). The Library now has **2,617 entries** (2,354 resources, 263 components),
2,624 JSON files, 3,239 unique tags (18,110 tag instances), 7,848 source entries (7,691 unique
URLs), 14,765 navigable relations (+11 descriptive-only), 2,765 reverse-index targets and 121
component_type values. No schema, category, type, status or component_type changes were made; the
renderer, Tracks engine, validators, static architecture and generated-shell contract are unchanged.
Taxonomy additions were one umbrella tag `research-documentation` and nine reusable domain tags
(`technical-blog`, `research-institution`, `open-educational-resources`, `scholarly-communication`,
`open-access`, `documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`);
other tags reuse the existing controlled vocabulary. P14 enriched 157 existing anchors and added
1,010 navigable relations (748 from new entries +262 enrichment), with zero new unresolved targets;
legacy unresolved refs remain 403 pairs/385 IDs, warnings remain 44 and pre-existing missing
licence/platform counts remain 71/87. New entries have 272 official source entries (271 unique URLs
plus one shared source) and 2 distinct sources each. The source sweep returned 253 HTTP 200, 3 HTTP
202 challenge responses (IEC and IEEE), 14 HTTP 403 bot-protected endpoints (ISO, ANSI, MITRE, Alan
Turing Institute, OpenLearn, ACM/Queue/CACM and Netflix Tech Blog) and 1 HTTP 429 rate-limited ROR
homepage, with no 404s or connection errors; alternate official ROR documentation URLs were verified
200. Automated status checks and UA fallbacks are not manual browser validation, which remains
**NOT TESTED**. VERN remains fully static; no backend, database, accounts/auth, remote API,
analytics/tracking or runtime dependency was introduced. **P15 — Advanced Software Development &
Infrastructure** (compilers, toolchains, build systems, distributed systems, storage systems,
filesystems, OS internals, formal methods and advanced software engineering) is the next proposed
expansion; technical refactor remains deferred and not started.


### 4.19 Advanced Software Development & Infrastructure expansion (Library Expansion P15)

P15 added **127 durable resources** (110 resources and 17 components): compiler engineering and
language toolchains (17), build systems and reproducible builds (13), distributed systems (18),
storage systems and filesystem engineering (22), operating-system internals (13), formal methods
and software verification (20) and advanced software engineering (24). The Library now has **2,744
entries** (2,464 resources, 280 components), 2,751 JSON files, 3,241 unique tags (19,132 tag
instances), 8,102 source entries (7,945 unique URLs), 15,697 navigable relations (+11
descriptive-only), 2,897 reverse-index targets and 121 component_type values. No schema, category,
type, status or component_type changes were made. P15 added two reusable tags (`software-infrastructure`
umbrella and `binary-format`) and normalized other descriptive tags onto the existing vocabulary.
Its 17 components reuse existing type values: `filesystem` (5), `library` (3), `compiler_framework`
(2), `hypervisor` (2), `container_engine` (2), `toolchain` (1), `kernel` (1) and `testing_library`
(1). P15 enriched 121 existing anchors with the umbrella and 256 added relations, and filled verified
licence/platform metadata on 10 P15-relevant legacy entries (btrfs, busybox, gcc, glibc, grub, kvm,
linux-kernel, podman, systemd-boot, zfs), reducing missing licences/platforms to 61/77. Legacy
unresolved references remain 403 pairs/385 IDs, warnings remain 44 and errors are 0. New-source sweep
(254 unique HTTPS URLs): 252 HTTP 200 (244 direct Firefox-UA + 8 curl-UA fallback), 2 HTTP 403
bot-protected OSDev Wiki URLs and no 404/connection errors. The renderer, validators, Tracks engine,
backend-free architecture and generated-shell contract were unchanged. P15 was the final planned
Library expansion; no P16 or technical refactor has begun. A separate final Library-wide audit is
recommended next (not started). Manual browser validation remains **NOT TESTED**.
