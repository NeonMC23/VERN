# VΞRN — Project Status

**Snapshot:** 2026-12-18 (after Library Expansion P15 — Advanced Software Development & Infrastructure)
**Branch / HEAD:** `main` — P15 Library content/docs commits on top of P14 and prior history
**Upstream:** `origin/main` at `https://github.com/NeonMC23/VERN.git`
**Working tree:** clean after the final P15 documentation/validation commit
**Primary deployment target:** GitHub Pages project page (`https://neonmc23.github.io/VERN/`)

This document describes what exists in the repository, not what is planned. It is intentionally
blunt: the purpose is to make the next decision obvious.

---

## 1. One-paragraph summary

VΞRN is a vanilla, static, JSON-driven technology knowledge base. Its **Library is mature**:
2,744 catalogued entries (2,464 resources and 280 technical components), including P1 Development &
Programming (383), P2 Web Development, Browsers & Accessibility (205), P3 Data, Databases & AI/ML
(290), P4 Creative & Media Production (175), P5 CAD, Engineering, Electronics, Simulation & GIS
(194), P6 Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences (155), P7
Artificial Intelligence & Intelligent Systems (178), P8 Life Sciences, Healthcare & Laboratory
Informatics (177), P9 Cybersecurity & Information Security (113), P10 Telecommunications & Network
Infrastructure (84), P11 Robotics & Autonomous Systems (79), P12 Sciences & Instrumentation (104),
P13 Static Web Platform Engineering & Quality (75), P14 Research & Technical Documentation (136)
and P15 Advanced Software Development & Infrastructure (127) entries, with a generic renderer, a searchable/filterable catalog with separate category/type axes, component
pages with backlinks, reusable validation tooling and a passing language guard. **Digital Fundamentals** (six lessons),
**Programming Foundations** (twelve lessons ending in the Study Session Log project),
**Operating Systems & Linux** (twelve lessons ending in a workspace administration runbook),
**Computer Networking** (twelve lessons ending in a small network design and troubleshooting
portfolio) and **Cloud & Infrastructure** (ten lessons ending in a provider-neutral cloud deployment
architecture capstone) are complete public courses with learning objectives, explanations, examples,
multiple exercise types, recaps and transitions. The Tracks engine remains general-purpose and
dependency-free. The definitive curriculum (four families, thirteen Tracks, 144 lesson
specifications) is documented in `TRACKS-CURRICULUM.md`: 52 lessons across five Tracks are
implemented and eight Tracks are planned; no planned Track is published in the manifest yet.

**Current direction (2026-12-18):** **P15 — Advanced Software Development & Infrastructure is complete**
(127 new durable entries; 121 existing anchors enriched). It strengthens VERN's knowledge base for
compiler engineering and toolchains, build systems and reproducible builds, distributed systems,
storage and filesystems, operating-system internals, formal methods/verification and advanced
software engineering while keeping VERN fully static (HTML/CSS/vanilla JS/JSON/static hosting/local
scripts/Git). P15 was the last currently planned Library expansion: no P16 is planned or started,
and a separate final Library-wide audit is recommended next. The earlier backend-oriented strategic
proposal remains **withdrawn/not approved**; no Supabase/PostgREST/PostgreSQL/account/backend
resources or architecture are in the roadmap. Broad Mathematics & Scientific Computing is not
reintroduced; the technical refactor remains deferred and not started.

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

- 2,744 catalogued entries in `data/library/`: 2,464 resources and 280 technical components.
- 2,744 IDs listed in `LIBRARY_RESOURCES`; no duplicate, missing or unlisted non-test file.
- 2,751 JSON files in `data/library/` (2,744 catalogued + 6 `test-*` development fixtures + generated
  `_relations.json`).
- Categories (`Operating System`, `Application`, `Browser`, `Extension`, `Website`, `Web Service`,
  `Web Tool`, `Web Technology`, `Standard`, `Component`) and technical types are separate controlled
  vocabularies; components also carry `component_type`.
- Dedicated component pages use the same generic schema and `/library/{id}/` route. Component pages
  show related components and a generated “Referenced by” backlink list.
- `data/library/_relations.json` is regenerated from canonical relationships by
  `scripts/build-library-relations.py`; it currently indexes 2,897 targets for component backlinks.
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

### Library Expansion P1 — Development & Programming (2026-12-17)

- Added **383 new entries** across all 15 scoped Development & Programming subcategories:
  programming languages (52), code editors (20), IDEs (27), source hosting/forges (13), version
  control (11), Git clients (13), compilers/interpreters/runtimes/toolchains (24), build and package
  managers (37), debugging/profiling/code quality (34), testing and software quality (33), API and
  database clients (20), developer documentation/reference (27), collaboration and project
  management (23), CI/CD and workflow automation (24), and learning/playgrounds/hosted environments
  (25). The catalog grew from 269 to **652 entries** (570 resources and 82 components).
- Enriched 10 existing development anchors (`python`, `bash`, `git`, `gcc`, `curl`, `playwright`,
  `v8`, `spidermonkey`, `javascriptcore`, `http-toolkit`) with `development`/subcategory tags and
  cross-link relationships instead of duplicating them.
- No schema change: existing categories, types, `component_type`, `relations` (canonical `relation`
  key), `sources`, `links` and `last_verified` are used. Because there is no dedicated subcategory
  field, each new entry carries `development` plus one canonical subcategory tag; structured
  relationships use labels such as `alternative`, `related`, `complementary_technology`, `part_of`,
  `fork_of` and `successor` (with ecosystem-role labels on cross-linked anchors).
- New entries add 1,792 structured outgoing relations (all targeting existing catalogued IDs) and
  934 official sources (all new entries carry at least two sources, licence and platform metadata).
- Discontinued/historical products are clearly marked with `status_note` and migration context:
  `phabricator`, `jetbrains-fleet`, `jetbrains-space` and `gitpod` (Gitpod Classic retired in 2025
  as the company became Ona). `phorge` is linked as Phabricator's maintained fork/successor.
- Swept 924 unique new source URLs, repaired or replaced broken 404 documentation/home links with
  verified official alternatives and added missing repository sources for `dev-cpp`, `positron` and
  `undefined-behavior-sanitizer`.
- Regenerated `data/library/_relations.json`, `assets/js/library-catalog.js` and the generated HTML
  shells. Tracks curriculum, Tracks engine, website architecture, backend and runtime dependencies
  were not changed.

### Library Expansion P2 — Web Development, Browsers & Accessibility (2026-12-17)

- Added **205 new entries** across all 15 scoped web subcategories: frontend frameworks/UI libraries
  (29 tag occurrences), full-stack frameworks/meta-frameworks (15), backend frameworks/API platforms
  (18), CMS/publishing/site platforms (19), browsers (3), engines/runtimes (5), devtools/debugging
  (15), accessibility tools/assistive technology (15), design/prototyping/visual development (16),
  standards/reference resources (10), bundling/compilation/CSS tooling (20), web testing/automation
  (8), hosting/deployment/edge platforms (20), extensions/extension tooling (6), and web
  performance/monitoring/analytics (16). Nine products carry multiple justified subcategory tags, so
  the tag counts sum to 215 while unique new entries total 205. The catalog grew from 652 to **857
  entries** (765 resources and 92 components).
- Enriched **65 existing entries** with P2 tags and relationships instead of duplicating them: 21
  browsers, 15 browser extensions, 6 existing testing tools (`playwright`, `cypress`, `selenium`,
  `puppeteer`, `vitest`, `jest`), 3 HTTP proxies (`mitmproxy`, `fiddler`, `http-toolkit`), 6
  documentation/standards entries (`mdn-web-docs`, `web-platform-tests`, `docusaurus`, `vitepress`,
  `vuepress`, `astro-starlight`), 13 engine/runtime entries and `nginx`. JavaScript, TypeScript, HTML,
  CSS, WebAssembly and HTTP also gained `web-platform` tags and cross-links.
- No schema change: existing nine categories, technical types, `component_type`, `relations` with
  canonical `relation` key, `sources`, `links` and `last_verified` are used. Browser entries now record
  engine relationships and avoid presenting Chromium-based browsers as independent engines.
- New entries add **1,224** structured outgoing relations (all target catalogued IDs); enrichment and
  cross-linking add another 265 navigable relations. Total navigable relations are 3,931. New entries
  add **545** official sources (all new entries have at least two sources, licence and platform
  metadata; 3,667 sources total).
- Licences and statuses were recorded carefully: Directus is source-available `MSCL-1.0-GPL`; Sentry
  is source-available `FSL-1.1-Apache-2.0`; WebPageTest server code is PolyForm Shield 1.0.0; Strapi
  Community Edition and PostHog core are MIT outside `ee/` directories; Requestly is AGPL-3.0 outside
  `ee/`; GoatCounter uses a modified EUPL-1.2. Adobe XD and tota11y are marked `maintained` with
  explicit notes, Ladybird/Servo/LibWeb are `experimental`, and Highlight.io is `discontinued`
  (standalone hosted service ended 28 February 2026 after LaunchDarkly acquisition).
- An HTTP sweep of 537 unique new URLs found broken 404 documentation links in 19 entries; these were
  replaced with verified official URLs or removed. A few official endpoints returned temporary
  connection errors that cleared on retry, plus bot-protection 403/406/429 responses on otherwise live
  official pages. The archived `webextension-polyfill` repository was not added.
- Regenerated `data/library/_relations.json`, `assets/js/library-catalog.js` and generated HTML shells.
  Tracks curriculum, Tracks engine, website architecture, backend and runtime dependencies were not
  changed; the existing catalogue search/filter/relations UI supports the new tags and entries without
  a redesign, though the larger catalogue amplifies existing discovery/performance concerns.

### Library Expansion P3 — Data, Databases & AI/ML (2026-12-17)

- Added **290 new entries** across all 15 scoped data/AI subcategories: database systems (26),
  database clients/administration (15), ORM/query-builder/migration tooling (20), data engineering/ETL
  and orchestration (19), data processing/query engines (17), notebooks/analysis (14), BI/visualization
  (22), ML frameworks/acceleration (24), AI development/agents (22), local AI runtimes/interfaces (23),
  model serving/inference infrastructure (22), vector databases/retrieval (20), model hubs/datasets
  (13), MLOps/evaluation/observability (22), and data quality/governance/streaming (25). Fourteen new
  entries carry two justified P3 tags, so tag counts sum to 304 across 290 unique entries. The catalog
  grew from 857 to **1,147 entries** (1,054 resources and 93 components).
- Enriched **24 existing entries** instead of duplicating: 15 received P3 tags and relationships
  (DBeaver, Beekeeper Studio, TablePlus, DataGrip, pgAdmin, Adminer, DB Browser for SQLite, HeidiSQL,
  Django, DVC, RStudio, Positron, Spyder, Visual Studio Code and OpenTelemetry); SQL, Conda,
  Prometheus, Python, R, Julia, .NET SDK, Java and Ray received cross-links. No schema change: existing
  categories, types, `component_type`, `relations`, `sources`, `links` and `last_verified` are used.
- New entries add **1,538** structured outgoing relations (652 `alternative`, 876 `related`, 6
  `partial_alternative`, 4 `complementary_technology`), all targeting catalogued IDs; enrichment added
  98 more, bringing navigable relations to **5,567**. New entries add **778** official sources (all
  have at least two sources plus licence/platform metadata; 4,445 sources total).
- Local AI and inference coverage distinguishes low-level engines (llama.cpp, ExLlamaV2, mistral.rs,
  MLC LLM), model managers/servers (Ollama, LocalAI, llama-box, TabbyAPI, Aphrodite), desktop apps
  (LM Studio, Jan, GPT4All, KoboldCpp) and self-hosted chat UIs (Open WebUI, AnythingLLM, LibreChat,
  LobeChat). Serving and platform stacks distinguish vLLM/SGLang/TGI/TensorRT-LLM/Triton, Kubernetes
  orchestration (KServe, Ray Serve, llm-d, Dynamo), BentoML/OpenLLM/MLServer and managed GPU clouds.
  Entries record verified model formats, backend/hardware caveats, quantization, API compatibility and
  deployment limits without claiming universal CUDA/ROCm/Metal/GGUF support.
- Licensing/status accuracy: source-available/custom terms are recorded separately from OSI licenses
  (CockroachDB Software License, MongoDB SSPL, Dragonfly DSAL, ArangoDB/SurrealDB/Materialize BSL,
  Open WebUI custom license, Dify/LobeHub modified Apache terms, Arize Phoenix/Soda Core/Airbyte ELv2,
  Redpanda Community Edition, Redis 8 tri-licensing, TimescaleDB dual license). Flowise, Neptune.ai,
  Amundsen, Papers with Code and TorchServe are marked `discontinued`; PowerInfer is `experimental`;
  Luigi and Apache Hadoop are `maintained`.
- An HTTP sweep of 762 unique new URLs repaired/replaced broken links in 17 entries, and second
  official README sources were verified for 15 single-source entries; transient
  connection failures cleared on retry and a few bot-protected official endpoints returned 403/406/429.
  Tracks curriculum, Tracks engine, website architecture/backend and runtime dependencies are unchanged.
  The existing search/filter/relationship UI supports the new tags and entries without redesign, but
  the larger catalogue (1,147 full JSON fetches, ~9.0 MB, 1,697 tags) increases performance/discovery
  pressure documented as future work.

### Library Expansion P4 — Creative & Media Production (2026-12-17)

- Added **175 new entries** across 9 creative/media disciplines: image editing and photography (24),
  vector, publishing, typography and colour (20 entries carrying the tag), video production and
  post-production (23 new entries tagged; 24 total with PipeWire), audio production and sound design
  (25 new entries tagged; 26 total with PipeWire), 3D creation, rendering and animation (20 new
  entries tagged; 21 total with RenderDoc), 2D animation, motion graphics and pixel art (20),
  streaming, recording and media capture (15), creative assets, fonts and media resources (22), and
  creative asset management/workflow interchange (19). Thirteen P4 entries carry two justified P4
  discipline tags, so tag counts sum to 188 across 175 unique entries; the umbrella tag `creative`
  is on 177 entries (175 new plus PipeWire and RenderDoc). The catalog grew from 1,147 to **1,322
  entries** (1,221 resources and 101 technical components).
- Enriched **20 existing entries** instead of duplicating coverage: 9 pre-P4 anchors (PipeWire and
  RenderDoc with P4 tags/workflow links; Figma, Penpot, Adobe XD, Sketch, Lunacy, Zeroheight and
  Storybook with design/creative cross-links) and 11 earlier P4 entries given a second discipline
  tag or cross-links (digiKam, PhotoPrism, Immich, ExifTool, MediaInfo, DisplayCAL, Argyll CMS,
  Little CMS, FontBase, Fontconfig and Adobe Photoshop). No schema change: existing nine categories,
  technical types, five status values, `component_type`, `relations`, `sources`, `links` and
  `last_verified` are used. Eight new components were added across seven new `component_type`
  values (`animation_runtime`, `audio_server`, `color_management_library`, `font_library`,
  `icon_library`, `media_framework`, `media_interchange_library`).
- Taxonomy audit retained the nine categories, technical types and five statuses; a new
  `Creative`/`Media` category, an `asset_repository` type and `archived`/`beta` statuses were
  rejected. P4 entries use `creative` plus canonical discipline tags; hosted asset repositories use
  `website`/`service` + tags and keep per-asset licences separate from software open-source terms.
- New entries add **799** structured outgoing relations (356 `alternative`, 443 `related`), all
  targeting catalogued IDs; enrichment added 24 more, bringing navigable relations to **6,390**.
  New entries add **435** official sources (2.49 per new entry; 4,880 total); all 175 new entries
  have at least two distinct official sources plus licence and platform metadata. They introduced
  no unresolved targets; unresolved legacy references fell from 405 pairs/387 IDs to **404 pairs/386
  IDs**.
- Licensing/status accuracy: Affinity is documented as one free proprietary Canva-account app with
  paid Canva AI; Aseprite is source-available under its EULA (not OSI open source); Pimcore 2025.1+
  uses the source-available Pimcore Open Core License (not GPLv3); Streamlabs Desktop has a GPL
  core with proprietary cloud/Ultra services; ResourceSpace uses a BSD-style license with a
  trademark clause; Rive is proprietary SaaS with open runtimes; NDI Tools is proprietary freeware;
  Fontshare uses the ITF Free Font License with redistribution limits; asset repositories carry
  per-asset licences (OpenGameArt mixed, Freesound CC0/CC-BY/CC-BY-NC, BBC Sound Effects RemArc
  non-commercial, Unsplash/Pexels/Pixabay licenses not CC0, Free Music Archive mixed CC, Incompetech
  CC BY, Font Awesome mixed CC BY/OFL/MIT + Pro, Adobe Fonts subscription/no redistribution,
  Sketchfab/BlenderKit/Textures.com proprietary terms). Olive is marked `experimental`; Peek is
  marked `maintained`.
- An HTTP sweep of 433 unique new URLs (plus candidate replacements) repaired/replaced dead or
  bot-blocked documentation/home links across 22 entries, and second official sources were added
  for `material-maker` and `sox`; transient failures cleared on retry. Tracks, Tracks engine,
  website architecture/backend and runtime dependencies are unchanged. The existing search/filter/
  relationship UI supports the new entries without redesign; the larger catalogue (1,322 full JSON
  fetches, ~10.2 MB, 1,946 tag values) increases the existing performance/discovery pressure.

### Library Expansion P5 — CAD, Engineering, Electronics, Simulation & GIS (2026-12-17)

- Added **194 new entries** (161 resources and 33 components) across the engineering/geospatial
  disciplines using 18 canonical P5 tags: mechanical/parametric CAD (16), BIM/architecture (6),
  additive manufacturing/fabrication (9), EDA/PCB (12), circuit simulation (6), embedded systems
  (15), FPGA/HDL (14), mesh/visualization (5), FEA (11), CFD (6), multiphysics/EM/acoustic (6),
  scientific/numerical computing (10), robotics/control/automation (12), GIS/geospatial (20),
  web mapping (14), remote sensing/photogrammetry (11), cartography/surveying (2) and engineering/
  geospatial standards/formats (23). Four entries carry two P5 discipline tags (Elmer FEM, COMSOL
  Multiphysics, GeoJSON and Cloud Optimized GeoTIFF), so tag counts sum to 198 across 194 unique
  entries. Umbrella tags are `engineering` (139 entries) and `geospatial` (55 entries). New P5
  categories: Application (121), Component (33), Web Service (7), Operating System (4 — RTOSes),
  Standard (27) and Website (2); the catalog grew from 1,322 to **1,516 entries** (1,382 resources
  and 134 technical components).
- Enriched **13 pre-P5 entries** without duplication: Python, Julia, MATLAB, PostgreSQL, SQLite, R,
  Blender, MeshLab, Arduino IDE, Fortran, Plotly and Spack received engineering/geospatial tags,
  context text and relationships, while pandas received cross-links; existing anchors gained 66
  relations. P5 entries were also cross-linked among themselves and standards/tools (217 further
  relations), for **1,261** total P5 outgoing relations.
- Taxonomy audit: added one functional category `Standard` (validator, fixed catalog filter, CSS
  indigo token, README/DEVELOPMENT docs) and explicitly reclassified the seven existing
  `type: standard` entries (CSS, CSS Modules, HTML, WebAssembly, SQL, TCP/IP, Memento Web) from
  `Web Technology` to `Standard`. Existing technical types and five statuses were retained; no new
  types or statuses were introduced. Subject-domain categories (`Engineering`, `CAD`, `Electronics`,
  `Simulation`, `Geospatial`, `GIS`, `scientific-computing`) and `archived`/`beta` statuses were
  rejected to avoid mixing subject domain with the functional axis; hardware/SDK/firmware entries
  use existing Application/Component/Operating System/Standard types and `component_type` values.
  The 33 new components add 13 `component_type` values (cad_kernel, bim_library, geospatial_library,
  geospatial_database_extension, mapping_library, remote_sensing_library, point_cloud_library,
  embedded_runtime, printer_firmware, numerical_library, scientific_library, visualization_library,
  physics_engine).
- New entries add **1,261** structured outgoing relations (928 `related`, 333 `alternative`), all
  targeting catalogued IDs; with the 66 anchor relations, navigable relations rise from 6,390 to
  **7,717** (plus 11 descriptive-only relations). The reverse index now indexes 1,756 targets. P5
  introduced no unresolved targets; unresolved legacy references remain 404 pairs/386 IDs.
- Sources: 194 new entries add **479** official sources (2.47 per new entry; 5,359 total); every new
  entry has at least two distinct official sources plus licence and platform metadata. An HTTP
  sweep of 471 unique new URLs found 24 broken/404 URLs, which were replaced along with other
  unreachable or bot-blocked documentation/home links across 34 entries; the final sweep found no
  404/503 responses, with 37 bot-protected 403, 4 202 and 2 429 responses plus four official vendor
  pages (STMicroelectronics STM32CubeIDE, Analog Devices LTspice) that returned connection resets
  from this environment and remain flagged for manual verification.
- Lifecycle/licence accuracy: Autodesk EAGLE is marked `discontinued` (standalone sales/support
  ended 7 June 2026; Fusion Electronics successor), Mbed OS `discontinued` (Arm end-of-life July
  2026), gEDA `discontinued` (legacy project; Lepton EDA and other forks continue), while Qucs,
  Orocos, gvSIG Desktop and SAGA GIS are marked `maintained` with notes. OpenSees is documented
  under the UC Regents/OpenSees licence with a non-commercial distribution restriction (not a
  standard permissive OSI licence); Mapbox GL JS v2+ is distinguished from BSD-3-Clause MapLibre;
  SpatiaLite tri-licence, Orfeo ToolBox Apache-2.0, OT licensing differences, CoppeliaSim EDU
  non-commercial terms, Onshape free public documents, NVIDIA Isaac Sim Apache/NVIDIA asset split,
  LAS/LAZ and IPC/ISO/OGC standards licensing are recorded explicitly.
- Tracks, Tracks engine, backend, runtime dependencies and renderer contracts are unchanged; the
  category addition is handled by the existing fixed filter/CSS/validator with no schema redesign.
  The larger catalogue (1,516 full JSON fetches, ~11.5 MB, 2,184 tag values, 70 component types)
  increases existing performance/discovery pressure documented as future work.

### Library Expansion P6 — Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences (2026-12-17)

- Added **155 new entries** (130 resources and 25 components) across 13 canonical P6 discipline tags:
  enterprise databases/data platforms (22), industrial automation/SCADA/PLC/DCS (18), industrial
  communications/OPC UA/fieldbus and stacks (11), OT cybersecurity (5), semiconductor EDA/verification
  (20), open PDKs and open-silicon enablement (5), power systems/grid (14), renewable energy/storage
  (7), building energy (6), geology/mining/earth data (20), hydrology/water resources (9), GNSS/
  geodesy/surveying (10) and cross-domain engineering data/reference resources (8). Primary domain umbrella tags are
  `enterprise` (22), `industrial` (34), `semiconductor` (25), `energy` (29), `earth-science` (32),
  existing `geospatial` (10) and existing `engineering` (6), with a few cross-domain entries also
  carrying a secondary domain tag. P6 categories are Application (93),
  Component (25), Standard (17), Web Service (16) and Website (4); top-level types are application
  (92), component (25), service (16), standard (9), protocol (8), website (4) and framework (1); 154
  entries are active and 1 (`grassmarlin`) is maintained. The catalog grew from 1,516 to **1,671 entries**
  (1,512 resources and 159 technical components).
- Enriched **40 pre-P6 entries** without duplication across database platforms/clients/migration
  (PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, DBeaver, DataGrip, Flyway, Liquibase), industrial
  automation (OpenPLC, CODESYS, TwinCAT), semiconductor flows (OpenLane, OpenROAD, Yosys, Verilator,
  Icarus Verilog, GHDL, SymbiYosys, SystemVerilog), energy/simulation (Simulink, MATLAB, Scilab,
  OpenModelica, ngspice, LTspice, OpenFOAM, Python) and geospatial/earth workflows (QGIS, GDAL, PROJ,
  EPSG Registry, GRASS GIS, CloudCompare, PDAL, OpenDroneMap, WebODM, Global Mapper, OpenStreetMap,
  GeoPandas). They gained P6 tags, context text and 186 cross-domain relations.
- Taxonomy audit: **no new categories, types or statuses were added**. P5's functional `Standard`
  category plus existing `application`, `component`, `framework`, `service`, `website` and `protocol`
  types cover P6; domain granularity is carried by 13 new canonical tags and 15 new `component_type`
  values (`battery_modelling_library`, `compiler_framework`, `database_driver_library`,
  `energy_system_library`, `hdl_framework`, `hydrology_library`, `pdk`, `pdk_toolkit`,
  `power_system_library`, `protocol_stack`, `renewable_energy_library`, `science_library`,
  `scientific_data_format_library`, `simulation_library`, `thermophysical_library`). Validator,
  renderer, catalog UI/CSS and Tracks remain unchanged; development conventions were documented.
- New entries add **936** structured outgoing relations (752 `related`, 184 `alternative`), all
  targeting catalogued IDs; with 186 anchor relations, navigable relations rise from 7,717 to
  **8,839** (plus 11 descriptive-only relations). The reverse index now indexes 1,909 targets. P6
  introduced no unresolved targets; unresolved legacy references remain 404 pairs/386 IDs.
- Sources: P6 entries add **347** official sources (2.24 per new entry; 5,706 total); every new
  entry has at least two distinct official sources plus licence and platform metadata. A 337-URL
  HTTP sweep found 33 404s and 21 connection failures; broken/unreachable documentation and product
  links were replaced with verified official alternatives (or removed where an alternative official
  repository page existed). The final sweep found **no 404/503 responses**, with 18 bot-protected 403,
  3 HTTP 202, 2 redirects and 20 connection resets; most resets were transient GitHub rate limiting
  (known live URLs), while official NREL/PVWatts, CWLS LAS, RTKLIB and COD pages intermittently
  reset from this environment and are flagged for manual verification.
- Licensing/lifecycle distinctions recorded: proprietary/commercial/free editions for SQL Server,
  Azure SQL, Oracle, Db2, EDA/SCADA/DCS/energy/geology/surveying suites; free/proprietary online GNSS
  services; open-source/freeware specifications and drivers; dual SOEM (GPL-3.0/commercial) and
  OpenEMS (AGPL-3.0/EPL-2.0); GemPy EUPL-1.2; USGS public-domain MODFLOW/FloPy; UCAR WRF-Hydro
  licence; MIT/BSD/GPL/MIT scientific libraries; PDK Apache-2.0/component licences; per-dataset
  Battery Archive/PANGAEA/HydroShare/EarthScope/COD terms and attribution; OPC UA/fieldbus/ISO/IEC
  standards terms; GRASSMARLIN LGPL-3.0 legacy/maintained status. No P6 entry required a new
  taxonomy category or status.
- Tracks, Tracks engine, backend and runtime dependencies remain unchanged; no new runtime or CDN
  dependencies were added. The larger catalogue (1,671 full JSON fetches, ~12.7 MB, 2,396 tag values,
  85 component types, 159 components) increases existing performance/discovery pressure documented as
  future work.

### Library Expansion P15 — Advanced Software Development & Infrastructure (2026-12-18)

- Added **127 new durable resources** (110 resources, 17 components) across the nine requested subject areas: compiler engineering and language toolchains (17: MLIR, Cranelift, ANTLR 4, Tree-sitter, GNU Flex/Bison/Binutils, Mold, Binaryen, wasm-tools, Capstone, libffi, wasm-bindgen, Itanium C++ ABI, ELF, DWARF, WASI); build systems and reproducible builds (13: SCons, Waf, just, sccache, ccache, BuildKit, Reproducible Builds, in-toto, diffoscope, BitBake, Buildroot, Dune, GN); distributed systems (18: Raft educational site, etcd, Apache ZooKeeper, HashiCorp Consul/Nomad, Dapr, Envoy, Istio, Linkerd, TiKV, OpenRaft, HashiCorp Raft, Jepsen, Microservices.io, CloudEvents, Apache BookKeeper, Akka, Microsoft Orleans); storage and filesystem engineering (22: Ceph, GlusterFS, Lustre, MinIO, SeaweedFS, Samba, NFSv4, NVM Express, nvme-cli, fio, smartmontools, mdadm, LVM2, FUSE, ext4, XFS, F2FS, NTFS3, APFS, exFAT, Restic, BorgBackup); operating-system internals (13: eBPF, BCC, OSDev Wiki, xv6, Xen, Firecracker, runc, containerd, OCI, coreboot, U-Boot, drgn, SystemTap); formal methods and verification (20: TLA+, Alloy, Rocq Prover, Lean, Isabelle, Dafny, SPIN, CBMC, Frama-C, Z3, CVC5, Why3, Boogie, seL4, angr, KLEE, Apalache, F*, Verus, Kani); and advanced software engineering (24: OpenAPI, AsyncAPI, GraphQL, gRPC, Protocol Buffers, SemVer, Conventional Commits, Twelve-Factor App, C4 model, arc42, ADRs, Google Engineering Practices, Google SRE, Infer, Stryker, Chaos Mesh, Toxiproxy, Loom, herdtools7, OpenSSF Best Practices Badge, CycloneDX, REUSE, NIST SSDF, SEI CERT Coding Standards). All entries are active. Catalog grew from 2,617 to **2,744 entries** (2,464 resources, 280 components), 2,751 JSON files, ~19.6 MB, 3,241 unique tags (19,132 instances), 8,102 source entries (7,945 unique URLs), 15,697 navigable relations, 2,897 reverse-index targets, 10 categories, 12 types, 5 statuses (4 used) and 121 component_type values.
- **Enriched 121 existing anchors** with the `software-infrastructure` umbrella and 256 added forward links. New entries add 676 outgoing relations; enrichment adds 256; navigable relations rose 14,765→**15,697** (+11 descriptive-only), reverse index 2,765→**2,897** targets, unresolved legacy refs remain **403 pairs/385 IDs** (zero new P15 unresolved targets). Verified licence/platform metadata was filled on 10 P15-relevant legacy anchors (btrfs, busybox, gcc, glibc, grub, kvm, linux-kernel, podman, systemd-boot, zfs), reducing legacy missing metadata from 71→61 licences and 87→77 platforms.
- **Taxonomy:** no new categories, types, statuses or component types. P15 new-entry categories: Application (77), Component (17), Standard (16: 14 standard + 2 framework), Website (16), Operating System (1); types: application (77), component (17), website (16), standard (14), framework (2), operating_system (1). Added only two reusable tags: umbrella `software-infrastructure` and `binary-format`; other descriptive tags were normalized onto the existing vocabulary. The 17 new components reuse existing component types (`filesystem` 5, `library` 3, `compiler_framework` 2, `hypervisor` 2, `container_engine` 2, `toolchain` 1, `kernel` 1, `testing_library` 1), leaving 121 component types. No schema, validator, renderer or Tracks changes were required.
- **Sources/URLs:** P15 adds **254 source entries** (total 8,102; 7,945 unique URLs); all 127 entries have exactly two distinct official HTTPS sources plus licence/platform metadata. Final new-source sweep (254 unique URLs): 252 HTTP 200 (244 direct Firefox-UA + 8 curl-UA fallback for sourceware/dwarfstd bot filtering), 2 HTTP 403 bot-protected OSDev Wiki URLs (`wiki.osdev.org/` and `/Getting_Started`), no 404/429/202/connection errors. `xfs.org` gave intermittent 000/301/200 results and was replaced by the stable official `git.kernel.org` XFS documentation repository. HTTP status/UA fallback are not full content verification; manual browser checks remain NOT TESTED.
- **Content boundaries and static constraints:** resources span authoritative specifications, official documentation, open-source tools, foundations/communities and durable engineering guidance; no individual articles/papers/posts/books are standalone entries. No backend, database, account/auth, remote API, tracking, storage or runtime dependency was introduced; VERN remains static HTML/CSS/vanilla JS/JSON with local scripts and Git. **P15 was the final currently planned Library expansion; no P16 is planned or started.** A separate final Library-wide audit is recommended next (cover coverage gaps, duplicates, unresolved references, missing metadata, legacy HTTP/inaccessible sources, taxonomy, relationship integrity, catalog loading/performance and compact-index justification, documentation consistency and validation limitations); broad Mathematics & Scientific Computing remains withdrawn; technical refactor remains deferred/not started. Manual browser validation remains **NOT TESTED**.

### Library Expansion P14 — Research & Technical Documentation (2026-12-18)

- Added **136 new durable resources** (136 entries, 0 new components) across approved P14 groups:
  standards organizations and open-source foundations (26: ISO, IEC, IEEE Standards Association, ANSI, Ecma International, OASIS Open, Unicode Consortium, OGC, Khronos Group, PCI-SIG, USB-IF, JEDEC, SAE International, FIDO Alliance, OpenID Foundation, Open Source Initiative, Linux Foundation, Apache Software Foundation, Eclipse Foundation, OpenJS Foundation, CNCF, Free Software Foundation, Python Software Foundation, Rust Foundation, CVE Program, SPDX); official technical documentation ecosystems (25: TypeScript, Node.js, PHP, Ruby, PostgreSQL, SQLite, Redis, nginx, Git, Linux Kernel, GNU Manuals, Debian, freedesktop.org, Swift, Kotlin, Julia, R, Docker, Kubernetes, GitHub, Firefox Source Docs, Chromium, Cloudflare, GitLab, Deno); research institutions and laboratories (15: MIT CSAIL, Berkeley AI Research, Microsoft Research, Google Research, Google DeepMind, OpenAI Research, Allen Institute for AI, MITRE, CMU Software Engineering Institute, Inria, Max Planck Institute for Informatics, IBM Research, Nokia Bell Labs, Alan Turing Institute, Mila); research and scholarly knowledge infrastructures (18: OpenAlex, Crossref, DataCite, ORCID, ROR, DOAJ, CORE, BASE, OpenAIRE, FAIRsharing, re3data, PubMed, bioRxiv, Software Heritage, Wikidata, NASA NTRS, OSTI, CORDIS); documentation and knowledge-management tools (23: Mermaid, PlantUML, Graphviz, Vale, Antora, Asciidoctor, Docutils, MyST Markdown, JSDoc, Redoc, DITA-OT, Diátaxis, Write the Docs, The Good Docs Project, MediaWiki, BookStack, Wiki.js, Zotero, JabRef, Zettlr, Logseq, TiddlyWiki, Binder); educational platforms (15: MIT OpenCourseWare, CS50, edX, Khan Academy, OpenLearn, OpenStax, LibreTexts, The Carpentries, Real Python, Cisco Networking Academy, TryHackMe, CyLab Security Academy, OverTheWire, Nand2Tetris, OSSU); and technical editorial platforms (14: Cloudflare Blog, Netflix Technology Blog, Uber Engineering Blog, GitHub Engineering Blog, Stripe Engineering Blog, Meta Engineering Blog, Mozilla Hacks, WebKit Blog, Trail of Bits Blog, PortSwigger Research, LWN.net, ACM Queue, Communications of the ACM, IEEE Spectrum). Catalog grew from 2,481 to **2,617 entries** (2,354 resources, 263 components), 2,624 JSON files, ~18.8 MB, 3,239 unique tags (18,110 instances), 7,848 source entries (7,691 unique URLs), 10 categories, 12 types, 5 statuses (4 used) and 121 component_type values.
- **Enriched 157 existing anchors**: all gained the `research-documentation` umbrella tag and 156 gained new forward links connecting standards bodies to governed standards, documentation portals to technologies, research institutions to outputs, scholarly infrastructures to repositories/identifiers, educational platforms to subjects, editorial platforms to domains and documentation tools to formats/workflows. New P14 entries add 748 outgoing relations; enrichment adds 262; navigable relations rose 13,755→**14,765** (+11 descriptive-only), reverse index 2,624→**2,765** targets, unresolved legacy refs remain **403 pairs/385 IDs** (zero new P14 unresolved targets).
- **Taxonomy:** no new categories, types, statuses or component types. Reused existing tags plus one umbrella tag `research-documentation` and nine reusable domain tags (`technical-blog`, `research-institution`, `open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`); other descriptive needs were normalized onto the existing vocabulary. P14 new-entry categories: Website (105), Application (19), Web Service (10), Standard (2); types: website (105), application (19), service (10), standard (1), framework (1).
- **Sources/URLs:** P14 adds **272 source entries** (total 7,848; 7,691 unique URLs); all 136 entries have exactly two distinct official HTTPS sources plus licence/platform metadata. New-source sweep (271 unique URLs; `acm.org` shared across two entries): 253 HTTP 200, 3 HTTP 202 challenge responses (IEC ×2, IEEE), 14 HTTP 403 bot-protected endpoints (ISO, ANSI, MITRE, Alan Turing Institute, OpenLearn, ACM/Queue/CACM, Netflix Technology Blog), 1 HTTP 429 rate-limited `ror.org`; some blocked endpoints resolved via a curl UA fallback, and alternate official ROR documentation URLs returned 200; no 404 or connection errors were observed. HTTP status and UA fallback are not full content verification; bot-protected/paywalled sources require manual browser checks; no runtime dependency was added.
- **Content boundaries and static constraints:** all 136 entries are durable resources—organizations, portals, institutions, infrastructures, tools, platforms or editorial publications treated as wholes—not individual articles, papers, posts, books, tutorials, videos or talks. CyLab Security Academy is catalogued as Carnegie Mellon CyLab's successor to picoCTF after checking the official picoCTF/CyLab announcement and academy site. No backend, database, accounts/auth, remote API, analytics/tracking or runtime dependency was introduced; VERN remains static HTML/CSS/vanilla JS/JSON with local scripts and Git. **P15 Advanced Software Development & Infrastructure** was subsequently completed (see above); no P16 is planned and a separate final audit is recommended; broad Mathematics & Scientific Computing remains withdrawn; technical refactor remains deferred. Manual browser validation remains **NOT TESTED**.

### Library Expansion P13 — Static Web Platform Engineering & Quality (2026-12-18)

- Added **75 new entries** (68 resources and 7 components) across approved static-web scopes: web-platform standards/fundamentals (15: ECMAScript, DOM, Fetch, URL, MIME Sniffing, Encoding, CSS Grid/Flexbox/Container Queries/Cascade Layers/Custom Properties/Media Queries/Nesting, Baseline, Browserslist); accessibility engineering (8: WCAG 2.2, WAI-ARIA 1.2, ARIA Authoring Practices, WCAG-EM, ARIA in HTML, WAI, WebAIM, WebAIM Contrast Checker); static-web security (17: OWASP Cheat Sheet Series, CSP, CSP Evaluator, SRI, Referrer-Policy, Permissions Policy, HSTS, Same-Origin Policy, CORS, Cross-Origin Isolation, Trusted Types, DOMPurify, CSRF/XSS/clickjacking prevention, OpenSSF Scorecard, SLSA); automated QA/browser testing/validation (12: html-validate, HTMLHint, W3C Markup/CSS validators, Stylelint, markdownlint-cli2, lychee, Linkinator, Lighthouse CI, sitespeed.io, BackstopJS, @axe-core/playwright); static hosting/caching/workflows (8: HTTP caching/redirects, Codeberg Pages, actionlint, zizmor, EditorConfig, commitlint, Lefthook); performance/browser optimization (9: Core Web Vitals, web-vitals, Resource Hints, CSS Containment, native lazy loading, CSS Fonts/font-display, Fontsource, Sharp, webpack-bundle-analyzer); and JSON/content validation (6: JSON, JSON Schema, Ajv, Zod, SchemaStore, check-jsonschema). Catalog grew from 2,406 to **2,481 entries** (2,218 resources, 263 components), 2,488 JSON files, ~18.0 MB, 3,229 unique tags (16,974 instances), 7,576 source entries (7,442 unique URLs), 10 categories, 12 types, 5 statuses (4 used) and 121 component_type values.
- **Enriched 82 existing anchors**: 82 existing entries gained the `static-web-platform` umbrella and/or meaningful relationships, including HTML/CSS/JavaScript/TypeScript/HTTP/TLS/DNS/MDN/WHATWG/W3C/Web Platform Tests, accessibility/audit tools (axe, Lighthouse, Pa11y, WAVE, WebPageTest, Webhint, screen readers), OWASP/security-header tools, Playwright/Cypress/testing/hosting/CI/release/dependency/security tools. Isolated `mozilla-observatory` and `securityheaders` now connect to CSP/header/security standards; core web entries connect to relevant specifications/accessibility/validation; Playwright/axe/Lighthouse connect to CI/audits. New P13 entries add 473 outgoing relations; enrichment adds 312; navigable relations rose 12,970→**13,755** (+11 descriptive-only), reverse index 2,545→**2,624** targets, unresolved legacy refs remain **403 pairs/385 IDs** (zero new P13 unresolved targets).
- **Taxonomy:** no new categories, types or statuses; reused existing canonical tags (`web-standards-reference`, `web-accessibility`, `web-security`, `web-testing-automation`, `web-hosting-deployment`, `web-performance-monitoring`, `schema-validation`, `cicd-automation`, `developer-documentation`, `debugging-and-code-quality`, etc.). Added one reusable umbrella tag `static-web-platform` and four precise component types for genuine JS libraries (`sanitization_library` for DOMPurify, `web_performance_library` for web-vitals, `image_optimization_library` for Sharp, `schema_validation_library` for Ajv/Zod); reused `testing_library` and `font_library`. Component types rose 117→121; no validator/renderer/Tracks changes were required.
- **Sources/URLs:** P13 adds **162 source entries** (total 7,576; 7,442 unique URLs); all 75 entries have 2–3 distinct official sources plus licence/platform metadata; 0 single-source exceptions. New-source sweep (159 unique URLs): all **159/159 returned HTTP 200** in the final sweep (155 with a standard Firefox UA/Accept header; 4 W3C/Codeberg endpoints answered 403 to that UA and 200 with a curl UA, reflecting UA-based bot filtering); 2 documentation links were replaced earlier with raw official docs verified 200; no 404s or connection errors remained. Automated UA fallback does not replace manual browser verification; no external runtime dependency was added.
- **Static constraints preserved:** no Supabase, PostgREST, PostgreSQL/backend, auth/accounts, remote API, backend service, analytics/tracking or runtime dependency was added; VERN remains static HTML/CSS/vanilla JS/JSON with local scripts and Git. At P13 completion a prior backend-oriented strategic proposal was withdrawn/not approved and **P14 Research & Technical Documentation** and **P15 Advanced Software Development & Infrastructure** were recorded as the next proposed Library expansions; P14 and P15 are now complete (see above), no further expansion is planned and a separate final audit is recommended; broad Mathematics & Scientific Computing is not reintroduced; technical refactor remains deferred. Manual browser validation remains NOT TESTED.

### Library Expansion P12 — Sciences & Instrumentation (2026-12-18)

- Added **104 new entries** (78 resources and 26 components) across 11 canonical tags under the `science` umbrella: physics-experimental (9), chemistry-analytical (10), materials-characterization (10), scientific-instrumentation (9), metrology-calibration (10), research-facilities (9), instrumentation-software (10), scientific-sensors (8), scientific-imaging-spectroscopy (9), scientific-data-formats (9) and environmental-geophysical-instrumentation (11). Catalog grew from 2,302 to **2,406 entries** (2,150 resources and 256 components); 26 components reuse existing component types (`scientific_library` 15, `instrument_control_library` 9, `scientific_data_format_library` 2), so the component_type vocabulary remains 117. All P12 entries are active.
- Coverage includes experimental/computational physics and astronomy (Geant4, ROOT, Pythia 8, Astropy, SunPy, GWpy, QuTiP, Uproot, WarpX); chemistry/analytical science (PySCF, Psi4, cclib, CDK, MZmine, matchms, pyteomics, nmrglue, OpenMM, GROMACS); materials/characterization (pymatgen, ASE, LAMMPS, Quantum ESPRESSO, CP2K, OVITO, PyFAI, spglib, atomate2, AiiDA); instruments and lab platforms (Opentrons, Red Pitaya, sigrok, OpenHantek, SiLA 2, SCPI, LXI, LabVIEW, NI-DAQmx Python API); metrology/calibration (BIPM, NIST, NPL, PTB, OIML, ILAC, EURAMET, GUM/JCGM, uncertainties, Pint); research facilities (CERN, ITER, ESRF, ILL, DESY, Fermilab, SLAC, ESO, ALMA); instrument control (EPICS, TANGO Controls, Sardana, Ophyd, Databroker, PyEpics, PyTango, PyMeasure, CS-Studio, zhinst-toolkit); sensors (SDI-12, openDAQ, Lab Streaming Layer, libiio, Aravis, Phidgets, Bleak, Linux IIO); scientific imaging/spectroscopy (napari, HyperSpy, tifffile, Bio-Formats, pybaselines, TomoPy, PyXem, silx, scikit-image); scientific formats (FITS, CIF, NeXus, openPMD, ASDF, OME-Zarr, BIDS, EDF+, StationXML); and environmental/geophysical instrumentation/data (Copernicus CDS, NOAA NCEI, NOAA Tides & Currents, OpenAQ, Sensor.Community, SeisComP, MetPy, wradlib, GSW-Python, ARM, NEON).
- Enriched 34 existing anchors (Cantera, CoolProp, OpenMC, Materials Project, Crystallography Open Database, PubChem, ChEMBL, Open Babel, RDKit, OpenMS, OpenChrom, ProteoWizard, PyVISA, QCoDeS, Bluesky, PyLabRobot, Autoprotocol, Micro-Manager, OpenFlexure, ImageJ/Fiji, CellProfiler, QuPath, OMERO, HDF5, NetCDF, Zarr, OME-TIFF, AnIML, NIST Chemistry WebBook, ObsPy, EarthScope, PANGAEA, USGS Water Data, GMT) with `science`/P12 tags and related links. P12 adds 386 outgoing relations from new entries plus 73 anchor relations; navigable relations rose 12,511→**12,970** (+11 descriptive-only), reverse index **2,545** targets, unresolved legacy refs remain **403 pairs/385 IDs** (zero new unresolved P12 targets).
- Taxonomy: no new categories/types/statuses/component types; 11 canonical tags + `science` umbrella; reused Application/Component/Website/Standard/Web Service and existing component_type values. Categories: Application 35, Website 27, Component 26, Standard 14, Web Service 2; types: application 35, website 27, component 26, standard 14, service 2.
- Sources: 255 new official sources (total 7,414; 57 entries have 2 sources and 47 have 3; all 104 entries have ≥2 distinct official sources, licence and platform metadata). Initial 262-URL sweep found 7 404s (mostly obsolete docs/repository paths) and 3 connection errors; broken/duplicate sources were removed where two authoritative sources remained, and the final 255-URL sweep returned 246 HTTP 2xx, 7 bot-protected 403s (OpenHantek, ESRF ×2, Fermilab ×2, IUCr CIF ×2) and 2 connection errors (ILAC publications page, openPMD site), with no 404s; those residual URLs are flagged for manual verification. Licence/standards distinctions were repaired/documented (CS-Studio EPL-1.0, TomoPy UChicago Argonne licence, Lab Streaming Layer subproject licences, wradlib mixed licence, openPMD standard CC BY 4.0, SDI-12/SCPI/LXI/SiLA/GUM standards). No physical instruments, accelerators, beamlines, telescopes, laboratories or hazardous experiments were operated.
### Historical note — withdrawn Nullsec-oriented strategic proposal (2026-12-18)

A documentation-only strategic audit previously compared the Library with the external Nullsec
platform and proposed a backend/identity-oriented P13–P16 sequence. That proposal was **not
approved and is withdrawn**; it is retained only as historical context in `AUDIT.md` with a
withdrawal notice. VERN remains a fully static application, and no backend/database/account/auth
architecture or resource expansion is part of the roadmap. The completed P13 Static Web Platform
Engineering & Quality and P14 Research & Technical Documentation missions and the P15 next step are
recorded above and in `ROADMAP.md`.

### Library Expansion P11 — Robotics & Autonomous Systems (2026-12-18)

- Added **79 new entries** across 15 canonical robotics tags under the `robotics` umbrella: foundations/description formats (3), ROS 2/middleware (9), simulation/digital twins (15 including existing anchors), planning/control (9), SLAM/navigation (9), perception (7), manipulation/grasping (4), industrial/collaborative (6), autonomous vehicles/mobile robots (7), drones/UAV (8), legged/humanoid (4), embedded/real-time (8), robot learning/embodied AI (10), multi-robot fleets (3) and safety standards (6). Catalog grew from 2,223 to **2,302 entries** (2,072 resources and 230 components); all 79 were resources; no components or component_type values added; all P11 entries active except archived AirSim marked discontinued (overall discontinued 20).
- Coverage includes URDF/SDFormat/FCL, ROS 2, DDS/Cyclone DDS/Fast DDS, Zenoh, micro-ROS, YARP, BehaviorTree.CPP/Groot, Isaac Lab, PyBullet, Drake, Bullet, Project Chrono, archived AirSim, Unity Robotics Hub, OMPL, Pinocchio, Ruckig, Crocoddyl, acados, CasADi, OSQP, OCS2, Nav2, ORB-SLAM3, RTAB-Map, GTSAM, Ceres Solver, OctoMap, Grid Map, LIO-SAM, FAST-LIO, Open3D, PCL, AprilTag, COLMAP, Kornia, ROS 2 Image Pipeline, MoveIt Task Constructor, Tacto, robosuite, ROS-Industrial, RoboDK, Visual Components, Autoware, Apollo, openpilot, F1TENTH, PX4, ArduPilot, MAVLink, MAVSDK, QGroundControl, MAVROS, Unitree, ANYbotics, PAL Robotics, ROBOTIS, NuttX, PREEMPT_RT, Xenomai, ros2_control, LeRobot, robomimic, ManiSkill, Open X-Embodiment, Open-RMF, openTCS, CrazySwarm2 and ISO 10218/TS 15066/13482/12100/13849/26262 safety references.
- Enriched 28 existing robotics/AI/embedded anchors (MoveIt, Gazebo, MuJoCo, CoppeliaSim, Webots, CARLA, NVIDIA Isaac Sim, DART, Orocos, Zephyr, FreeRTOS, OpenCV, PyTorch, Hugging Face Datasets) with P11 tags and relations; navigable relations rose 12,210→**12,511** (+11 descriptive); reverse index **2,449** targets; unresolved legacy refs remain **403 pairs/385 IDs** (zero new unresolved P11 targets).
- Taxonomy: no new categories/types/statuses/component types; 15 canonical tags + `robotics` umbrella.
- Sources: 189 new official sources (total 7,170); all 79 entries have ≥2 sources, licence and platform metadata. URL sweep of 183 URLs found 153 2xx, 13 bot-protected 403, 8 connection errors and 22 4xx (including 404 docs pages); broken/duplicate sources were removed/replaced where alternate sources remained, with residual unreachable/403 official URLs (e.g., ROS/robotics docs/project pages) flagged for manual verification. No physical robots, drones, vehicles or simulations were operated.
### Library Expansion P10 — Telecommunications & Network Infrastructure (2026-12-18)

- Added **84 new entries** (79 resources and 5 components) across 14 canonical telecom/network tags under the `telecommunications` umbrella: standards/governance bodies (21), Internet protocols/implementations and foundations (15), routing/SDN/NFV (10), mobile networks (5), radio/wireless/SDR (4), optical transport (4), satellite/NTN (4), real-time communications (5), network monitoring (4), simulation (4), telecom OSS/BSS (4) and network automation (4); plus foundations standards. The catalog grew from 2,139 to **2,223 entries** (1,993 resources, 230 components).
- Coverage includes IETF/IANA/ICANN/RIRs/ITU/3GPP/ETSI/IEEE 802/GSMA/O-RAN/Wi-Fi/Bluetooth/LoRa/MEF/Broadband Forum/TM Forum/CCSDS; OSI/DiffServ, IPv6, QUIC, HTTP/3, DNSSEC, IEEE 1588 PTP, BGP, MPLS/Segment Routing, YANG, NETCONF, gNMI, OpenConfig, PowerDNS, Kea DHCP; Open vSwitch, SONiC, FRRouting, BIRD, OpenFlow, ONOS, P4/P4Runtime, DPDK, VPP; OpenAirInterface, srsRAN, free5GC, Open5GS, UERANSIM; GNU Radio, SDRangel, UHD, OpenThread; OpenROADM, TIP, GNPy, ITU-T optical; DTN/Bundle Protocol, SatNOGS, gr-satellites, OpenC3 COSMOS; Asterisk, FreeSWITCH, Kamailio, Janus, coturn; LibreNMS, Zabbix, RIPE Atlas, SmokePing; ns-3, OMNeT++, Mininet, Containerlab; ONAP, OSM, Nephio, OpenStack; NetBox, Nornir, Batfish, NAPALM.
- Enriched 22 existing networking/security anchors (Wireshark, Zeek, CoreDNS, Unbound, DNS/DNSSEC, WireGuard/Tailscale/Headscale/NetBird, TCP/IP/TLS/OpenSSH, Nginx/Caddy, Kubernetes/Ansible, Prometheus/Grafana, OpenWrt, ntopng, Nmap etc.) with P10 tags and relationships; existing/new relations add 43 navigable links (P10 new entries 11 outgoing + existing enrichment 32). Navigable relations rose 12,167→**12,210** (+11 descriptive-only); reverse index **2,386** targets; unresolved legacy references fell to **403 pairs/385 IDs** (no new unresolved P10 targets).
- Taxonomy: **no new categories, types or statuses**; 14 canonical tags + `telecommunications` umbrella; 5 new components (SONiC, Asterisk, FreeSWITCH, Kamailio, coturn) adding 4 component_type values (`network_operating_system`, `telephony_platform`, `sip_proxy`, `nat_traversal_server`); validator/renderer/Tracks unchanged.
- Sources: 200 new official sources (2.38 per new entry; 6,981 total); all 84 new entries have ≥2 sources, licence and platform metadata after repairs. URL sweep of 228 URLs found 404/connection/SSL issues; broken sources removed/replaced where alternate sources remained, but several official pages (e.g., ONOS wiki/repo/site, Nephio site, OpenROADM site/repo, PTP/IEEE page, LACNIC/LoRa Alliance subpages, GNPy docs, gNMI docs, OpenConfig/Nephio/etc.) remained unreachable/bot-protected and are flagged for manual verification. No live network tests/scans/deployments were performed; standards/commercial/open-source/licence/protocol-version caveats documented.
### Library Expansion P9 — Cybersecurity & Information Security (2026-12-18)

- Added **113 new entries** across 15 canonical tags: security foundations/frameworks (18), network security (13), application security (16), authorized offensive security/research (10), cloud/container security (13), identity & access management (11), cryptography/PKI (11), security operations (7), threat intelligence (9), vulnerability management (8), digital forensics (6), privacy engineering (4), hardware/firmware security (4), governance/risk/compliance (8) and security education/labs (5). Entries may carry multiple domain tags (tag sum 148 across 113 entries). P9 categories: Application (74), Standard (32) and Website (7) — 74 applications, 16 framework/standard splits, 7 websites; all 113 active. The catalog grew from 2,026 to **2,139 entries** (1,914 resources and 225 components).
- Coverage includes NIST CSF/RMF/SP 800-53/800-171, CIS Controls, MITRE ATT&CK/D3FEND, SABSA/OSA, Common Criteria, OWASP SAMM/Top 10/ASVS/API Top 10/MASVS, BSIMM, ISO/IEC 27001/27002/27005, ISO 22301, SOC 2, PCI DSS, ISA/IEC 62443, CSA CCM, FIPS 140-3, NIS2, DORA, Cyber Resilience Act, ENISA, ANSSI; Zeek, Suricata, Snort, Arkime, ntopng, Nmap, Masscan, WireGuard, Tailscale, Headscale, NetBird, CoreDNS, OpenVAS; Burp Suite, CodeQL, Gitleaks, TruffleHog, Trivy, Checkov, Dependency-Track, OSV-Scanner, Snyk; Metasploit, sqlmap, Nuclei, Hashcat, BloodHound, CALDERA, Atomic Red Team, Juice Shop, WebGoat, DVWA, PortSwigger Academy; Prowler, ScoutSuite, Cloud Custodian, OPA, Falco, Kyverno, Vault, OpenBao, SOPS; Keycloak, Authentik, Zitadel, Authelia, oauth2-proxy, OAuth 2.0/OIDC/SAML/WebAuthn/SPIFFE; OpenSSL, libsodium, age, GnuPG, step-ca, cert-manager, Sigstore; Wazuh, Elastic Security, TheHive, Velociraptor; MISP, OpenCTI, YARA, Sigma, NVD, CISA KEV, EPSS, DefectDojo; Volatility 3, Sleuth Kit, Autopsy, Ghidra; OpenDP, SEAL, GDPR, NIST Privacy Framework; CHIPSEC, OpenTitan, Trusted Firmware-A, tpm2-tools.
- Enriched **55 existing and new security anchors/relationships** (including Wireshark, ZAP, Semgrep, SonarQube, Security Onion, pfSense/OPNsense/VyOS, Unbound, OpenSSH, TLS, Let's Encrypt, Certbot, mitmproxy, Kali/Parrot, REMnux, Tails, Qubes, GrapheneOS, Privacy Badger, uBlock Origin, AppArmor, SELinux, OpenBSD, Renovate, Dependabot and deferred forward links): tags/umbrella added to 55 entries and **71 additional related links** to existing entries plus deferred P9 forward links. P9 entries contribute **424** structured outgoing relations, all targeting catalogued IDs; navigable relations rose from 11,672 to **12,167** (plus 11 descriptive-only); reverse index now indexes 2,368 targets. P9 introduced no unresolved targets; legacy unresolved references remain 404 pairs/386 IDs.
- Taxonomy audit: **no new categories, types or statuses were added**; P9 reused existing Standard/application/website types plus 15 canonical tags, the `cybersecurity` umbrella and no new component_type values (225 components across 113 component types unchanged). Renderer, validator, catalog UI/CSS and Tracks remain unchanged.
- Sources: P9 entries add **273** official sources (total 6,781; all 113 entries have at least two distinct official sources, licence and platform metadata). An initial 271-URL sweep found 4 404 URLs and 1 transient GitHub 429; broken links were repaired (NIST control URL, sqlmap repository move to `sqlmapproject/sqlmap`, SABSA certification page, FIRST EPSS FAQ) and final sweep retains 9 bot-protected 403 pages; no 404/connection errors remain. Open-source/commercial/hosted and licence distinctions, dual-use authorization boundaries, bot-protected official pages and standards/regulatory distinctions are documented. No attack playbooks, malware/exploit instructions, scanning/probing functionality or claims of certification/security guarantees were added.
- Tracks, backend and runtime dependencies remain unchanged; the larger catalogue (2,139 full JSON fetches, ~15.7 MB, 2,927 tag values) increases existing performance/discovery pressure.

### Library Expansion P8 — Life Sciences, Healthcare & Laboratory Informatics (2026-12-18)

- Added **177 new entries** (144 resources and 33 components) across 12 canonical P8 tags:
  bioinformatics/genomics/workflows (42), biological reference databases (19), laboratory informatics
  /LIMS/ELN (10), medical imaging/DICOM/PACS/pathology (15), clinical interoperability and terminology
  (15 across standards/implementations), healthcare information systems (4), public health/epidemiology
  (15), biomedical engineering/signals/biomechanics (11), life-science datasets/chemical-drug
  resources/repositories (11), clinical research and evidence synthesis (10), laboratory automation
  and instrumentation (13) and biological/healthcare scientific formats (25, including the shared
  DICOM/NIfTI and interoperability standards). Thirteen entries carry two canonical tags.
  Umbrella tags `life-science` (125 entries) and `healthcare` (92 entries) distinguish biological/
  research and clinical domains. P8 categories are Application (76), Website (42), Component (33) and
  Standard (26); types are application (76), website (42), component (33) and standard (26); 176
  entries are active and 1 is discontinued (`biosppy`, archived). The catalog grew from 1,849 to
  **2,026 entries** (1,801 resources and 225 technical components).
- Coverage includes bioinformatics libraries/workflows/aligners/variant callers/assemblers/
  phylogenetics/structural biology/metagenomics (Biopython, Bioconductor, Galaxy, Nextflow, Snakemake,
  nf-core, CWL, BLAST, HMMER, BWA, Bowtie 2, minimap2, STAR, HISAT2, SAMtools, BCFtools, GATK,
  FreeBayes, SPAdes, MEGAHIT, Flye, Trinity, StringTie, DESeq2, edgeR, Scanpy, Seurat, AlphaFold,
  OpenFold, Rosetta, PyMOL, RDKit, Open Babel, IQ-TREE, MAFFT, RAxML-NG, Kraken 2, QIIME 2, Prokka);
  authoritative databases (NCBI, GenBank, SRA, GEO, ENA, Ensembl, UniProt, EMBL-EBI, UCSC Genome
  Browser, RCSB PDB, InterPro, Gene Ontology, Expression Atlas, ArrayExpress, GTEx, Human Cell Atlas,
  ClinVar, gnomAD, dbSNP); LIMS/ELN (openBIS, LabKey Server, eLabFTW, SciNote, Benchling, RSpace,
  LabArchives, OpenSpecimen, SENAITE, OMERO); medical imaging (DICOM, Orthanc, dcm4che, DCMTK, OHIF
  Viewer, Weasis, 3D Slicer, MITK, ITK, SimpleITK, MONAI, TotalSegmentator, QuPath, OpenSlide) and
  interoperability/EHR (HL7 FHIR/v2/CDA, SNOMED CT, LOINC, ICD, RxNorm, openEHR, OMOP CDM, IHE
  profiles, HAPI FHIR, Firely, Aidbox, Medplum, Snowstorm, OpenMRS, OpenEMR, GNU Health, Bahmni).
- Also covers public health/epidemiology (CDC Epi Info, EpiModel, EpiEstim, EpiNow2, epiR, surveillance,
  OpenSAFELY, DHIS2, REDCap, WHO, CDC, ECDC, OECD Health Statistics, Eurostat Health, World Bank Health
  Indicators), biomedical engineering (OpenSignals, BioSPPy, NeuroKit2, MNE-Python, EEGLAB, FieldTrip,
  OpenSim, SimVascular, SOFA, OpenBCI), datasets/repositories (PubChem, ChEMBL, DrugBank, BindingDB,
  ZINC, ChEBI, Open Targets, Human Protein Atlas, PhysioNet, Dryad, Dataverse), clinical research
  (ClinicalTrials.gov, WHO ICTRP, EU CTIS, Cochrane Library, RevMan, Covidence, Rayyan, ROBINS-I,
  PROSPERO, OpenClinica), laboratory automation (PyLabRobot, Autoprotocol, PyVISA, QCoDeS, Bluesky,
  Micro-Manager, OpenFlexure, OpenChrom, OpenMS, ProteoWizard, Agilent OpenLab, ImageJ/Fiji,
  CellProfiler) and formats (FASTA, FASTQ, SAM/BAM/CRAM, VCF/BCF, GFF/GTF, BED, PDB/mmCIF, mzML,
  mzIdentML, mzTab, AnIML, ISA-Tab, NIfTI, OME-TIFF).
- Enriched **42 pre-P8 entries** without duplication (Python, R, JupyterLab, pandas, NumPy, SciPy,
  MATLAB, PostgreSQL, FEBio, VTK, PyTorch, OpenCV, SAM/SAM2, Zenodo/Figshare/OSF and related anchors)
  with P8 tags, umbrellas and **103 additional related links** to existing entries; 35 deferred forward
  links were applied to P8 entries. No existing relationships were removed.
- Taxonomy audit: **no new categories, types or statuses were added**. P8 reused existing functional
  categories/types—including `Standard` for DICOM/HL7/terminology formats, standards and data models,
  `Component` for libraries/model families/toolkits, and `Application`/`Website` for tools,
  repositories and portals—and added 12 canonical tags, two umbrellas and 13 `component_type` values
  (`bioinformatics_library`, `biomedical_signal_library`, `biomedical_simulation_framework`,
  `cheminformatics_library`, `epidemiology_library`, `instrument_control_library`,
  `lab_automation_library`, `mass_spectrometry_library`, `medical_imaging_ai_library`,
  `medical_imaging_ai_model`, `medical_imaging_library`, `neuroimaging_library`,
  `single_cell_library`); P10 added 4 kinds (`nat_traversal_server`, `network_operating_system`, `sip_proxy`, `telephony_platform`). Validator, renderer, catalog UI/CSS and Tracks remain unchanged.
- New P8 entries add **849** structured outgoing relations (518 `related`, 331 `alternative`), all
  targeting catalogued IDs; with 103 enrichment links to existing entries, navigable relations rise
  from 10,720 to **11,672** (plus 11 descriptive-only relations). The reverse index now indexes 2,257
  targets. P8 introduced no unresolved targets; legacy unresolved references remain 404 pairs/386 IDs.
- Sources: P8 entries add **401** official sources (2.27 per new entry; 6,508 total; 3.2 average per
  entry), and all 177 have at least two distinct official sources plus licence and platform metadata.
  The initial sweep of 397 unique P8 URLs found dead links and connection failures; broken/unreachable
  sources were repaired/replaced with verified official repositories/documentation or accessible
  alternate official pages. The final 397-URL sweep returned 384 HTTP 2xx responses and no 404/503/
  connection errors, with 13 bot-protected 403 pages (DrugBank, LabArchives help, Rayyan help, Agilent
  OpenLab, CDC/Epi Info, Cochrane Library and OECD pages) remaining flagged for manual verification.
- Licensing/provenance distinctions recorded: open-source libraries/platforms (BSD/MIT/GPL/LGPL/AGPL/
  EPL/Apache and Biopython/Bioconductor package-specific licences); proprietary commercial or
  no-cost-but-restricted tools (Benchling, LabArchives, RSpace dual, DrugBank, REDCap, Cochrane
  Library, Covidence, Rayyan freemium, Aidbox, Firely dual, Agilent OpenLab, OpenClinica LGPL plus
  enterprise, RevMan free proprietary); standards/terminology terms (NEMA DICOM, HL7 v2/CDA vs CC0
  FHIR core, SNOMED CT member/affiliate licence, LOINC licence, WHO ICD, NLM RxNorm/UMLS, openEHR
  CC BY-SA, OHDSI OMOP, IHE); public vs controlled-access data (SRA/GTEx/Human Cell Atlas/gnomAD/
  ClinVar/PhysioNet/BioStudies/clinical registries and per-dataset terms); research-vs-clinical-use
  caveats (no medical device/clinical validation claims; de-identification/privacy/consent and local
  validation required; no patient data processed). Archived BioSPPy is marked discontinued; ArrayExpress
  is documented as integrated into EMBL-EBI BioStudies. No Tracks, backend or runtime dependencies were
  changed; the larger catalogue (2,026 full JSON fetches, ~15.0 MB, 2,839 tag values, 113 component
  types, 225 components) increases the documented performance/discovery pressure.

### Library Expansion P7 — Artificial Intelligence & Intelligent Systems (2026-12-17)

- Added **178 new entries** (145 resources and 33 components) across 14 canonical P7 AI tags:
  foundations/models (12), agents/orchestration (19), training/fine-tuning (18), model formats (4),
  inference/serving (8), RAG/retrieval (12), computer vision (16), audio/speech (11), video/multimodal
  (4), edge AI/acceleration (16), evaluation/observability (8), security/governance (27),
  datasets/research (14) and application infrastructure (9). The umbrella tag `ai` appears on 324
  entries. P7 categories are Application (116), Component (33), Standard (16), Website (12) and Web
  Service (1); top-level types are application (116), component (33), website (12), standard (9),
  framework (5), protocol (2) and service (1); 176 entries are active and 2 are discontinued
  (`apache-mxnet`, `demucs`). The catalog grew from 1,671 to **1,849 entries** (1,657 resources and
  192 technical components).
- Coverage includes open-weight/foundation model families and architecture references (Llama,
  Mistral, Qwen, DeepSeek, Gemma, Phi, OLMo, SmolLM, Whisper, CLIP, Stable Diffusion, Mamba, LLaVA,
  SAM/SAM2); agent SDKs/frameworks, interoperability protocols, memory, sandboxes and coding/browser
  agents; PEFT/RLHF/distributed training, data curation and experiment tooling; inference engines,
  serving stacks, kernels, model formats and hardware/runtime backends; RAG ingestion, graph/hybrid
  retrieval, embedding/reranking and vector indexing; computer vision, OCR, diffusion, speech, music
  analysis and video models/toolkits; edge/mobile/NPU/web inference and accelerator toolchains
  (CUDA/ROCm/Metal/WebGPU/WebNN/Jetson/Qualcomm); LLM/agent/RAG evaluation, benchmarks and tracing;
  red-teaming, guardrails, privacy/federated learning, fairness, interpretability, security standards
  and AI governance frameworks (NIST AI RMF, ISO/IEC 42001 and 23894, OWASP LLM Top 10, MITRE ATLAS,
  EU AI Act); datasets, research repositories and documentation frameworks; and application UIs,
  gateways, structured generation and MCP tooling.
- Enriched **143 pre-P7 entries** without duplication across P3 AI/ML, RAG, serving, vector
  database, model-hub, MLOps/evaluation and adjacent development/simulation entries. They gained
  P7 canonical tags plus the `ai` umbrella, **338** tag assignments and **757** related-resource
  links; no existing relationships were removed.
- Taxonomy audit: **no new categories, types or statuses were added**. P7 reused existing functional
  categories/types (including P5's `Standard` category for model formats, protocols, standards and
  governance/reference frameworks) and added 14 canonical AI tags plus the `ai` umbrella and 15
  `component_type` values (`audio_model_family`, `deep_learning_framework`, `edge_ai_platform`,
  `edge_inference_runtime`, `embedded_kernel_library`, `foundation_model_family`, `gpu_computing_api`,
  `gpu_computing_toolkit`, `inference_kernel_library`, `media_io_library`,
  `model_conversion_library`, `model_optimization_library`, `tensor_library`, `video_model_family`,
  `vision_model_family`). Validator, renderer, catalog UI/CSS and Tracks remain unchanged.
- New P7 entries add **1,124** structured outgoing relations (693 `related`, 431 `alternative`), all
  targeting catalogued IDs; with 757 anchor relations, navigable relations rise from 8,839 to
  **10,720** (plus 11 descriptive-only relations). The reverse index now indexes 2,088 targets. P7
  introduced no unresolved targets; legacy unresolved references remain 404 pairs/386 IDs.
- Sources: P7 entries add **401** official sources (2.25 per new entry; 6,107 total; 3.3 average per
  entry), and all 178 have at least two distinct official sources plus licence and platform metadata.
  A 401-URL initial sweep found broken/unreachable links which were repaired or replaced with verified
  official alternatives (including renamed projects); a final 399-URL sweep returned 392 HTTP 2xx
  responses and no 404/503, with bot-protected 403s (three ISO pages and two W3C TR pages that also
  answered 200 on retry), one transient GitHub 429 that resolved on retry, and one connection failure
  for the ImageNet official site (supplemented by its arXiv paper and flagged for manual verification).
- Licensing/lifecycle distinctions recorded: open-weight model licences (custom Llama/Gemma terms,
  Apache-2.0 Mistral/Qwen/OLMo/SmolLM, MIT/Apache releases, Stable Diffusion custom/OpenRAIL terms)
  are separated from software licences; local/self-hosted versus hosted APIs; proprietary/free and
  dual-licence hardware/edge/EDA-adjacent tools (CUDA, Metal, JetPack, Qualcomm, Ultralytics
  AGPL/enterprise, E2B/Daytona/Portkey/Zep commercial editions); copyleft (ComfyUI, A1111, Essentia,
  current Piper GPL-3.0 vs archived MIT); dataset provenance/licences/consent (LAION metadata vs
  linked images, LibriSpeech, Common Voice, COCO, ImageNet, Dolma) and standards terms (NIST, ISO,
  OWASP CC-BY-SA, MITRE ATLAS data Apache-2.0, EU legislation). Project renames were reflected:
  Llama Stack → OGX, AI Edge Torch → LiteRT Torch, NVIDIA TensorRT Model Optimizer → NVIDIA Model
  Optimizer, and NVIDIA NeMo repositories/docs; Apache MXNet and Demucs are marked discontinued.
- Tracks, Tracks engine, backend and runtime dependencies remain unchanged; no runtime or CDN
  dependencies were added. The larger catalogue (1,849 full JSON fetches, ~13.8 MB, 2,643 tag values,
  100 component types, 192 components) increases existing performance/discovery pressure documented
  as future work.

### Library overhaul (2026-12-15)

- Audited all 210 pre-existing entries; corrected category/type classifications and normalized
  reference aliases to existing IDs.
- Added 46 curated technical component entries, converted 8 pre-existing component-like entries to
  the component model, and added 5 foundational protocol/tool entries (`http`, `tls`, `dns`, `git`,
  `openssh`). The catalog held 261 entries at that point; M6 added the sourced `python` reference,
  Phase 2 added the sourced GNU `bash` reference, Phase 3 added sourced `tcp-ip` and `dhcp`
  references, and Cloud & Infrastructure added sourced `opentofu`, `kubernetes`, `ansible` and
  `prometheus` references, bringing the catalog to 269 at that stage; Library Expansion P1 later
  raised it to 652, Library Expansion P2 raised it to 857, Library Expansion P3 raised it to 1,147,
  Library Expansion P4 raised it to 1,322, Library Expansion P5 raised it to 1,516 and Library
  Expansion P6 raised it to 1,671, P7 raised it to 1,849, P8 raised it to 2,026 and P9 raised it to 2,139.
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
- A content index or compact catalog payload to avoid fetching 2,744 full JSON files.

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

7. **385 undocumented reference targets remain.** Of 16,350 component/relation references, 403 pairs
   target 385 undocumented IDs and 11 relations are descriptive-only. The curated 280 components cover
   the reusable core; vendor-specific one-off targets still render inert by design. P1–P15 new entries
   introduced no unresolved targets (P12–P15 added zero unresolved targets).
8. **37 `relations` entries use the legacy `type` key** instead of the canonical `relation` key.
9. **Library coverage remains uneven outside completed missions.**
   Applications (1,535), websites (328), components (280), standards (206) and web services (194)
   dominate, followed by operating systems (115), extensions (28), web tools (25), browsers (24) and
   web technologies (9). P13 completed static-web platform engineering/quality coverage (82 anchors
   enriched), P14 completed research/technical documentation coverage (157 anchors enriched) and P15
   completed advanced software/infrastructure coverage (121 anchors enriched); P1–P15 content is
   retained. No P16 is planned; a separate final Library-wide audit is recommended next. No P16
   work, backend architecture or technical refactor has begun.
10. **Some original entries still have no licence or platform metadata.** 71 entries lack `license`
    and 87 lack `platforms`, including most components.
11. **Six `test-*` fixtures remain in `data/library/`.** They are excluded from the catalog but remain
    directly routable.

### Performance and architecture

12. **The catalog fetches 2,744 full JSON documents on load.** The catalogued corpus is about 19.6 MB
    (before compression); search deliberately indexes full content, but there is no compact index.
13. **GitHub Pages serves Library routes with HTTP 404.** The page renders correctly but crawlers do not
    index it. This is a documented platform trade-off.
14. **Google Fonts is an external request.** It is the only runtime third-party request, but it is still
    a CDN dependency that a privacy-first project may prefer to remove.
15. **`_library-preview.html` is a 61 KB unused standalone preview** that duplicates CSS and is scanned
    by the language guard. It is not linked from the site.

### Interface

- **The full 2,744-row catalog still needs a real-browser interaction pass.** The pre-expansion 269-row
  baseline was exercised with a full-dataset Node DOM harness and serialized CSS previews; the expanded
  dataset still needs a fresh browser/DOM interaction pass.
- **The tag filter has 3,241 unique tags (19,132 tag assignments).** It is scrollable and has styled scrollbars, but has no in-filter
  search yet; finding a rare tag still takes scrolling, and the growing tag vocabulary increases
  discoverability pressure.
- **Tags are intentionally neutral.** Category and status carry semantic colour; tags do not, to avoid
  a rainbow interface with competing meanings.
- **Tracks pager is presentation-only.** It derives position from loaded track metadata; it does not
  record completion or persist progress.
- **Light theme now needs a full-page pass**, including Tracks exercises and filter panels, not only
  the homepage.
- **Google Fonts remains the only third-party runtime service.**
- **The catalog still fetches all 2,744 JSON documents** on load.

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
| JSON parse, all 2,744 catalogued Library files | Pass |
| Required fields, all 2,744 catalogued files | Pass |
| ID ↔ filename consistency, all 2,744 catalogued files | Pass |
| Catalog list ↔ files | 2,744 listed, 2,744 present, no duplicates |
| Reverse index freshness | Pass — `_relations.json` matches canonical relationships |
| Library validation (`scripts/validate-library.py`) | Pass — 0 errors, 44 warnings (32 legacy HTTP source URLs, 11 descriptive-only relations, 1 aggregate unresolved-target warning); strict mode still fails while 385 target IDs remain undocumented |
| Track manifest ↔ lesson files | 5 public tracks / 52 lessons; 1 development fixture hidden |
| Tracks validation (`scripts/validate-tracks.py`) | Pass — 0 errors, 0 warnings over 5 public tracks / 52 lessons plus hidden lab |
| `node --check`, all JS | Pass |
| `python3 -m py_compile`, all scripts | Pass |
| `node scripts/check-language.js --titles` | `CONFORME` — 2,744/2,744 rendered, 0 detections, 40/40 approved section labels |
| Curriculum documentation validation | Pass — 13 Tracks, 144 unique lesson IDs, required lesson fields, required prerequisite graph acyclic, all Library anchors resolve; 52 lessons implemented across 5 Tracks |
| Generated shells reproducible | `build-pages.py` reproduces all six shells byte-for-byte |
| Catalog DOM harness | Pre-expansion 269-row baseline passed; 2,744-row expanded-catalog browser/DOM interaction pass remains manual |
| Resource builder harness | Component (systemd/gecko) and resource pages render metadata, related links and backlinks; category/status presentation attributes present |
| Tracks renderer harness | All 52 public lessons render; 312 exercises with visible prompts; position/pager present; all five exercise types evaluate correctly; hidden widget lab isolated |
| Discord scan | All public occurrences use `VAK8RP43a9`; no obsolete invitation remains |
| CSS syntax balance | 530 opening / 530 closing braces |
| Automated unit/integration tests | Ad-hoc Node DOM harness for catalog/builder; no committed test framework |
| Working tree | Clean after the final Library Expansion P15 commit |

The codebase remains small and readable: a single stylesheet, a handful of vanilla JavaScript
modules, generated HTML shells and Python authoring tools. There is no runtime dependency graph to
manage and no build artifact to drift.

---

## 7. Current technical debt, ranked

1. **Remaining content debt** — Digital Fundamentals (6 lessons), Programming Foundations (12 lessons), Operating Systems & Linux (12 lessons), Computer Networking (12 lessons) and Cloud & Infrastructure (10 lessons) are complete. The 13-Track/144-lesson curriculum and phased delivery plan are documented in `TRACKS-CURRICULUM.md` and `ROADMAP.md` §1.1; eight Tracks remain planned (Phase 4 Web Development is next).
2. **Reference debt** — 385 undocumented component/relation targets remain inert (core components documented).
3. **Discovery debt** — no progress, no curated paths, weak cross-linking between Tracks and Library;
   the 3,241-value tag filter still needs scrolling rather than search; the expanded catalogue also needs stronger discovery entry points.
4. **Validation debt** — Library and Tracks validators exist, but there is no CI or committed unit-test framework;
   dynamic catalog and Tracks interaction still need manual browser passes.
5. **Performance debt** — full-corpus catalog fetch.
6. **Privacy polish** — external fonts, no offline story.
7. **Housekeeping** — unused preview file, test fixtures still routable, legacy relation keys.

---

## 8. Document history

- **2026-12-18** — Library Expansion P15 completed: 127 new advanced software and infrastructure resources (110 resources, 17 components; compiler/toolchain 17, build/reproducibility 13, distributed systems 18, storage/filesystems 22, OS internals 13, formal methods/verification 20, advanced software engineering 24) raised the Library from 2,617 to 2,744 entries (2,464 resources, 280 components), 2,751 JSON files, 3,241 unique tags (19,132 instances), 8,102 source entries (7,945 unique URLs), 15,697 navigable relations and 2,897 reverse-index targets; 121 existing anchors enriched (256 added relations), 10 P15-relevant legacy metadata fills reduced missing licences/platforms to 61/77, no new categories/types/statuses/component types, tags `software-infrastructure` and `binary-format` added. Unresolved legacy refs remain 403 pairs/385 IDs; warnings unchanged at 44; manual browser validation NOT TESTED. P15 was the final planned expansion; no P16 planned; a separate final Library-wide audit is recommended; technical refactor remains deferred/not started.
- **2026-12-18** — Library Expansion P14 completed: 136 new durable research and technical documentation resources (136 entries, 0 components; standards organizations and open-source foundations 26, official documentation ecosystems 25, research institutions/laboratories 15, research/scholarly knowledge infrastructures 18, documentation/knowledge tools 23, educational platforms 15, technical editorial platforms 14) raised the Library from 2,481 to 2,617 entries (2,354 resources, 263 components), 2,624 JSON files, 3,239 unique tags (18,110 instances), 7,848 source entries (7,691 unique URLs), 14,765 navigable relations and 2,765 reverse-index targets; 157 existing anchors enriched (156 with new links), no new categories/types/statuses/component types, umbrella `research-documentation` plus nine reusable domain tags. Unresolved legacy refs remain 403 pairs/385 IDs; warnings unchanged at 44; manual browser validation NOT TESTED. All resources are durable platforms/organizations/institutions/tools rather than individual publications. VERN remains fully static; P15 Advanced Software Development & Infrastructure is the next proposed expansion; technical refactor remains deferred/not started.
- **2026-12-18** — Library Expansion P13 completed: 75 new static-web platform engineering/quality entries (68 resources, 7 components; 15 standards/fundamentals, 8 accessibility, 17 security, 12 QA/testing, 8 hosting/workflows, 9 performance, 6 JSON/data validation) raised the Library from 2,406 to 2,481 entries (2,218 resources, 263 components), 2,488 JSON files, 3,229 unique tags, 13,755 navigable relations and 2,624 reverse-index targets; 82 existing anchors enriched, 162 new official sources (7,576 total), no new categories/types/statuses; added `static-web-platform` umbrella and 4 precise component types (121 total). Unresolved legacy refs remain 403 pairs/385 IDs; manual browser validation NOT TESTED. VERN remains fully static; prior backend-oriented strategic proposal withdrawn; P14 Research & Technical Documentation and P15 Advanced Software Development & Infrastructure remain next proposed; technical refactor still deferred/not started.
- **2026-12-18** — Strategic Audit & Nullsec Alignment completed (documentation only): canonical Nullsec platform inspected read-only (`NeonMC23/NullSec-Website` at `0c08fced`; no local checkout found; no Nullsec or VERN Library data modified); 2,406 Library entries classified A 15 (0.6%), B 355 (14.8%), C 354 (14.7%), D 812 (33.7%), E 870 (36.2%); capability matrix, missing resources/relationships and debt recorded in `AUDIT.md` and `ROADMAP.md`. Prior backend-oriented post-P12 proposal was later withdrawn/not approved and superseded by the approved P13 Static Web Platform Engineering & Quality scope; technical refactor remains deferred/not started.
- **2026-12-18** — Library Expansion P12 completed: 104 new sciences/instrumentation entries (78 resources, 26 components) across 11 canonical tags raised the Library from 2,302 to 2,406 entries (2,150 resources, 256 components), with 386 new-entry relations plus 73 anchor relations (12,970 navigable total) and 255 new official sources (7,414 total). Thirty-four existing anchors enriched; no new categories/types/statuses/component types; unresolved legacy refs remain 403 pairs/385 IDs; docs/shells/source repairs/validation refreshed. P12 completes Sciences & Instrumentation and leaves P13 Mathematics & Scientific Computing as next in roadmap order, followed by P14 Research & Technical Documentation (resources/platforms/infrastructures only; no individual articles/papers/publications/isolated blog posts), P15 Advanced Software Development & Infrastructure, post-P15 global audit and the deferred technical refactor.
- **2026-12-18** — Library Expansion P11 completed and post-P11 global Library coverage audit documented: 79 new robotics/autonomous-systems entries raised the Library from 2,223 to 2,302 entries (2,072 resources, 230 components), 189 new official sources (7,170 total), 12,511 navigable relations, reverse index 2,449 targets; no new categories/types/statuses/component types; 28 anchors enriched; residual unresolved legacy refs 403 pairs/385 IDs; docs/shells/source repairs/validation refreshed. Global audit identifies Sciences & Instrumentation, Mathematics & Scientific Computing, Research & Technical Documentation and Advanced Software Development & Infrastructure as prioritized additional content groups before the deferred transversal technical refactor.
- **2026-12-18** — Library Expansion P10 completed: 84 new telecommunications/network infrastructure entries raised the Library from 2,139 to 2,223 entries (1,993 resources, 230 components), with 200 new official sources (6,981 total); 22 existing network anchors enriched; no new categories/types/statuses; unresolved legacy references 403 pairs/385 IDs; docs/shells/reverse index and validation refreshed.
- **2026-12-18** — Library Expansion P9 completed: 113 new cybersecurity and information-security entries across 15 domain tags raised the Library from 2,026 to 2,139 entries (1,914 resources, 225 components), with 424 new P9 relations (12,167 navigable total after cross-linking/enrichment) and 273 new official sources (6,781 total). Fifty-five anchors/deferred relationships were integrated; no new categories, types, component types or statuses were added; no renderer/Tracks/backend/dependency changes were made. Source URL repairs, dual-use/authorization boundaries, licence/standards distinctions, docs/shells/reverse index and language/validator checks were refreshed.
- **2026-12-18** — Library Expansion P8 completed: 177 new life-science, healthcare and laboratory-informatics entries (144 resources, 33 components) across 12 canonical tags raised the Library from 1,849 to 2,026 entries (1,801 resources, 225 components), with 849 new P8 relations and 103 anchor relations (11,672 navigable total after cross-linking/enrichment) and 401 new official sources (6,508 total). Forty-two existing entries were enriched without duplication; no new categories, types or statuses were added (existing Standard/application/component/website types and 13 new component_type values were used), and no renderer/Tracks/backend/dependency changes were made. Open-source/commercial/terminology/data-access distinctions, research-vs-clinical caveats, source URL repairs, docs/shells/reverse index and language/validator checks were refreshed.
- **2026-12-17** — Library Expansion P7 completed: 178 new artificial-intelligence and intelligent-systems entries (145 resources, 33 components) across 14 canonical AI tags raised the Library from 1,671 to 1,849 entries (1,657 resources, 192 components), with 1,124 new P7 relations and 757 anchor relations (10,720 navigable total after cross-linking/enrichment) and 401 new official sources (6,107 total). One hundred forty-three existing entries were enriched without duplication; no new categories, types or statuses were added (existing Standard/protocol/framework/application/component/service/website types and 15 new component_type values were used), and no renderer/Tracks/backend/dependency changes were made. Open-weight/model/dataset/licence distinctions, source URL repairs, project renames, docs/shells/reverse index and language/validator checks were refreshed.
- **2026-12-17** — Library Expansion P6 completed: 155 new industrial, semiconductor, energy, earth-science, GNSS/surveying and engineering-data entries across 13 canonical tags raised the Library from 1,516 to 1,671 entries (1,512 resources, 159 components), with 936 new P6 relations (8,839 navigable total after cross-linking/enrichment) and 347 new official sources (5,706 total). Forty existing entries were enriched without duplication; no new categories, types or statuses were added (P5's Standard category and 15 new component_type values were used), and no renderer/Tracks/backend/dependency changes were made. URLs, licensing/lifecycle distinctions, docs/shells/reverse index and language/validator checks were refreshed.
- **2026-12-17** — Library Expansion P5 completed: 194 new CAD, engineering, electronics, simulation and GIS entries across 18 canonical tags and 13 kinds of components raised the Library from 1,322 to 1,516 entries (1,382 resources, 134 components), with 1,261 new P5 relations (7,717 navigable total after cross-linking/enrichment) and 479 new official sources (5,359 total). Thirteen existing entries were enriched without duplication; a new functional Standard category and explicit reclassification of seven existing standards were introduced (validator, fixed filter, CSS token and docs updated), with no new types/statuses and no renderer/Tracks/backend/dependency changes. Lifecycle/licence findings (EAGLE, Mbed OS, gEDA, OpenSees, Mapbox/MapLibre, SpatiaLite, etc.), URL sweeps and docs/shells/reverse index were completed.
- **2026-12-17** — Library Expansion P4 completed: 175 new Creative & Media Production entries across 9 disciplines raised the Library from 1,147 to 1,322 entries (1,221 resources, 101 components), with 799 new structured relations (6,390 navigable relations total after enrichment/cross-linking) and 435 new official sources (4,880 total). Twenty existing entries were enriched without duplication (9 pre-P4 anchors plus 11 earlier P4 entries); no schema, category, type, status, renderer, Tracks or engine changes were made. The taxonomy audit retained existing categories/types/statuses, per-asset licences were distinguished from open-source software, source URLs were swept/repaired, and docs/shells/reverse index were refreshed.
- **2026-12-17** — Library Expansion P3 completed: 290 new Data, Databases & AI/ML entries across 15 subcategories raised the Library from 857 to 1,147 entries (1,054 resources, 93 components), with 1,538 new structured relations (5,567 navigable relations total after enrichment/cross-linking) and 778 new official sources (4,445 total). Twenty-four existing entries were enriched without duplication; no schema, category, type, renderer, Tracks or engine changes were made. Local AI/inference distinctions, hardware/model-format caveats, source-available licences and discontinued products (Flowise, Neptune.ai, Amundsen, Papers with Code, TorchServe) were documented; source URLs were swept/repaired and docs/shells/reverse index refreshed.
- **2026-12-17** — Library Expansion P2 completed: 205 new Web Development, Browsers & Accessibility entries across 15 subcategories raised the Library from 652 to 857 entries (765 resources, 92 components), with 1,224 new structured relations (3,931 navigable relations total after enrichment/cross-linking) and 545 new official sources (3,667 total). Sixty-five existing entries were enriched without duplication; no schema, category, type, renderer, Tracks or engine changes were made. Source URLs were verified and repaired, licences/status notes were clarified (including Directus, Sentry, WebPageTest, Adobe XD, Highlight.io and experimental engines), and docs/shells/reverse index were refreshed.
- **2026-12-17** — Library Expansion P1 completed: 383 new Development & Programming entries across 15 subcategories raised the Library from 269 to 652 entries (570 resources, 82 components), with 1,792 new structured relations and 934 new official sources. Ten existing development anchors were enriched instead of duplicated; no schema, category, type, renderer, Tracks or engine changes were made. Four discontinued/historical products were documented with status notes, official source URLs were repaired after an HTTP sweep, and docs/shells/reverse index were refreshed.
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

### Post-P11 global Library coverage audit and post-P12 status (2026-12-18)

**Scope:** all 2,302 entries / 17 subject groups: P1 Development & Programming (383), P2 Web/Browsers/Accessibility (205), P3 Data/Databases/AI-ML (290), P4 Creative & Media Production (175), P5 CAD/Engineering/Electronics/Simulation/GIS (194), P6 Industrial/Semiconductor/Energy/Earth Sciences (155), P7 AI & Intelligent Systems (178), P8 Life Sciences/Healthcare/Lab Informatics (177), P9 Cybersecurity (113), P10 Telecommunications & Network Infrastructure (84), P11 Robotics & Autonomous Systems (79), plus cross-domain engineering/data resources and pre-expansion foundational/platform entries. **Assessment:** strong breadth for technically oriented readers across software, AI, engineering, life sciences, security, telecom and robotics; remaining coverage is uneven in deep physical-science/instrumentation, mathematics/scientific-computing, research/technical-documentation, and advanced software/infrastructure internals. P6 secondary engineering domains remain intentionally light as planned.

**Post-P15 status (2026-12-18):** P15 **Advanced Software Development & Infrastructure** is complete (127 entries; 121 anchors enriched; see above). The earlier Nullsec-oriented backend/identity P13–P16 proposal remains withdrawn/not approved and is not part of the roadmap; VERN remains fully static. P15 was the last currently planned Library expansion; **no P16 is planned or started**, and a separate final Library-wide audit is recommended next. Broad Mathematics & Scientific Computing remains withdrawn and is not reintroduced. **Taxonomy/data-quality audit:** 10 categories, 12 types (5+ technology), 5 statuses (4 used), 121 component types and 3,241 tags; 37 legacy relation `type` keys and 11 descriptive-only relations remain. Debt: 403 unresolved relation pairs/385 IDs, 61 missing licences, 77 missing platforms, 32 legacy HTTP source URLs, residual P11/P12/P14 source caveats and P15 bot-protected OSDev endpoints, 2,744 individual JSON fetches (~19.6 MB), no compact index, manual browser validation pending. Global technical refactor remains deferred/not started and requires a separate final audit and explicit decision.

**Deferred technical refactor (not started):** (1) generated compact catalog/search index + loading/pagination strategy while preserving prose search; (2) filtering/tag-search scalability (3,241 unique tags), relationship-index lazy loading/backlink optimization; (3) accessibility/mobile/theme/browser performance verification; (4) data normalization: legacy relation keys, descriptive-only refs, missing licences/platforms, source-URL remediation and validation automation/CI; (5) generated-shell/version consistency; (6) documentation/coverage traceability. Dependencies: complete the separate final Library-wide audit and obtain explicit approval first; then consider a bounded, separately approved refactor with regression tests/DOM harnesses against the full catalogue. No refactor or schema migration was begun.
