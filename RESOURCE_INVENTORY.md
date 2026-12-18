# VΞRN — Resource Inventory

**Snapshot:** 2026-12-18, `main` after Library Expansion P15 — Advanced Software Development & Infrastructure.

This is an inventory of what can be reused. Before proposing a new dependency, asset or content
format, check whether an equivalent already exists here.

---

## 1. Educational content

### 1.1 Library corpus

| Measure | Value |
| --- | --- |
| Catalogued entries | 2,744 (2,464 resources + 280 components) |
| JSON files in `data/library/` | 2,751 (2,744 catalogued + 6 test fixtures + generated `_relations.json`) |
| Total size | ~19.6 MB of catalogued JSON |
| Average sections per entry | 13.1 (max 25) |
| Average sources per entry | 2.95 (none has zero) |
| Verified date range | 2026-09-19 → 2026-12-18 |
| Entries with a category | 2,744 / 2,744 |
| Entries with all required fields | 2,744 / 2,744 |
| Licences recorded | 2,683 / 2,744 |
| Platforms recorded | 2,667 / 2,744 |

**By catalog category**

| Category | Count |
| --- | --- |
| Application | 1,535 |
| Website | 328 |
| Component | 280 |
| Standard | 206 |
| Web Service | 194 |
| Operating System | 115 |
| Extension | 28 |
| Web Tool | 25 |
| Browser | 24 |
| Web Technology | 9 |

**By technical type**

| Type | Count |
| --- | --- |
| application | 1,542 |
| website | 324 |
| component | 280 |
| service | 200 |
| standard | 167 |
| operating_system | 114 |
| framework | 37 |
| browser_extension | 28 |
| browser | 24 |
| protocol | 17 |
| project | 6 |
| technology | 5 |

**Component kinds:** 280 components across 121 `component_type` values. Largest kinds are
`scientific_library` (17), `foundation_model_family` (12), `instrument_control_library` (12),
`runtime` (11), `geospatial_library` (9), `mapping_library`/`bioinformatics_library` (6 each),
`package_manager`/`interpreter`/`scientific_data_format_library`/`medical_imaging_library`/
`epidemiology_library` (5 each), `init_system`/`desktop_environment`/`browser_engine`/
`numerical_library` (4 each), with 28 two-entry kinds and 69 single-entry kinds (with the remainder
larger). P3 added `protocol_sdk`; P4 added 7 kinds; P5 added 13 kinds; P6 added 15 kinds; P7 added
15 kinds; P8 added 13 kinds (`bioinformatics_library`, `biomedical_signal_library`,
`biomedical_simulation_framework`, `cheminformatics_library`, `epidemiology_library`,
`instrument_control_library`, `lab_automation_library`, `mass_spectrometry_library`,
`medical_imaging_ai_library`, `medical_imaging_ai_model`, `medical_imaging_library`,
`neuroimaging_library`, `single_cell_library`); P10 added 4 kinds (`nat_traversal_server`, `network_operating_system`, `sip_proxy`, `telephony_platform`). P12 added 26 components reusing existing kinds (`scientific_library`, `instrument_control_library`, `scientific_data_format_library`). P13 added 7 components reusing `font_library` (Fontsource) and `testing_library` (@axe-core/playwright) and adding 4 precise kinds: `sanitization_library` (DOMPurify), `web_performance_library` (web-vitals), `image_optimization_library` (Sharp) and `schema_validation_library` (Ajv, Zod), taking the vocabulary from 117 to 121 values. P14 added no components or component_type values. P15 added 17 components reusing existing component types (`filesystem` 5, `library` 3, `compiler_framework` 2, `hypervisor` 2, `container_engine` 2, `toolchain` 1, `kernel` 1, `testing_library` 1), leaving the vocabulary at 121 values.

**Status values:** `active` 2,708, `discontinued` 20, `experimental` 5, `maintained` 11. All 127 P15 entries are active.
Discontinued entries include P8 BioSPPy, P7 Apache MXNet and Demucs, P5 Autodesk EAGLE, Mbed OS and
gEDA, P3 historical/retired products (Flowise, Neptune.ai, Amundsen, Papers with Code, TorchServe),
P2 Highlight.io and P1 tools plus pre-existing entries. Experimental entries include P4 Olive, P3
PowerInfer and P2 Ladybird/Servo/LibWeb; maintained entries include P6 GRASSMARLIN plus P5 Qucs,
Orocos, gvSIG Desktop and SAGA GIS, P4 Peek, Luigi, Apache Hadoop, Adobe XD, tota11y and Gogs.

**Most common section keys:** `introduction` (2,744), `verdict` (2,698), `what_is_it` (2,684),
`who_is_it_for`/`who_is_it_not_for` (2,681 each), `advantages`/`disadvantages` (2,635 each),
`how_it_works` (2,539), `key_capabilities`/`ecosystem_and_integrations`/`compatibility_and_platforms`/
`licensing_and_business_model`/`privacy_and_control` (2,475 each), with legacy editorial sections
retained across the original corpus.

**Reference graph:** 16,350 component/relation references: 642 `components` entries, 15,697 navigable
`relations` entries and 11 descriptive-only relations without an ID. 403 pairs target 385 undocumented
IDs; P12–P15 introduced zero unresolved targets. The curated 280 components cover the reusable core;
vendor-specific one-off names remain inert rather than becoming stubs.

**Reverse index:** `data/library/_relations.json` is generated from canonical relationships and
currently indexes 2,897 targets for component backlinks. It is not hand-edited.

**Legacy data conventions:** 37 `relations` entries use the historical `type` key instead of the
canonical `relation` key. The 11 relations without an ID remain descriptive-only and non-navigable
(documented as validation warnings).

### 1.1.1 Development & Programming catalogue (Library Expansion P1)

The first Library Expansion category added **383 new entries** across all 15 scoped subcategories,
bringing the Library to 652 entries. Ten existing development-related entries (`python`, `bash`, `git`,
`gcc`, `curl`, `playwright`, `v8`, `spidermonkey`, `javascriptcore`, `http-toolkit`) were enriched with
`development`/subcategory tags and structured relationships rather than duplicated. No schema change
was required: existing nine categories, technical types, `component_type`, `relations` and `links`
are used, while consistent tags encode the subcategory.

| Subcategory | Canonical tag | New entries |
| --- | --- | --- |
| Programming languages | `programming-languages` | 52 |
| Code editors | `code-editors` | 20 |
| Integrated development environments | `integrated-development-environments` | 27 |
| Source-code hosting and forges | `source-code-hosting` | 13 |
| Version control and source management | `version-control` | 11 |
| Git clients and repository managers | `git-clients` | 13 |
| Compilers, interpreters, runtimes and toolchains | `compilers-and-runtimes` | 24 |
| Build systems, dependency and package managers | `build-and-package-managers` | 37 |
| Debugging, profiling and code quality | `debugging-and-code-quality` | 34 |
| Testing and software quality | `testing-and-software-quality` | 33 |
| API development, inspection and database clients | `api-and-database-tools` | 20 |
| Documentation, knowledge and developer reference | `developer-documentation` | 27 |
| Collaboration, issue tracking and project management | `developer-collaboration` | 23 |
| CI/CD, automation and developer workflow | `cicd-automation` | 24 |
| Developer learning, playgrounds and hosted environments | `developer-learning-and-playgrounds` | 25 |

**Quality and relationship data:** the new entries add 1,792 structured outgoing relations (all
targeting existing catalogued IDs; unresolved targets fell from 410 pairs/392 IDs to 406/388) and 934
official sources (average 2.4 per new entry; 3,122 sources total). Entries include identity, purpose,
features, compatibility, licensing/business model, privacy/control, strengths/limitations, audience,
verdict and structured alternatives where applicable. New entries use `alternative`, `related`,
`complementary_technology`, `part_of`, `partial_alternative`, `successor` and `fork_of`; the wider
enriched development graph adds ecosystem roles such as `implementation`, `runtime`,
`hosting_platform`, `linter` and `extension`. Discontinued products (`gitpod`,
`jetbrains-fleet`, `jetbrains-space`, `phabricator`) are clearly marked and excluded from current
recommendations; `phorge` is documented as Phorge's maintained fork/successor of Phabricator.

### 1.1.2 Web Development, Browsers & Accessibility catalogue (Library Expansion P2)

Library Expansion P2 added **205 new entries** across all 15 scoped web subcategories, bringing the
Library to **857 entries** (765 resources and 92 components). Sixty-five existing entries were enriched
with P2 tags and relationships instead of being duplicated: 21 browsers, 15 browser extensions, 6
existing testing tools, 3 HTTP debugging proxies, 6 documentation/standards entries, 13 engine/runtime
entries and nginx; JavaScript, TypeScript, HTML, CSS, WebAssembly and HTTP also received `web-platform`
tags and cross-links. No schema change was required: existing categories/types, `component_type`,
`relations` with canonical `relation` keys and `sources` remain in use.

| Subcategory | Canonical tag | New entries | Total entries with tag |
| --- | --- | ---: | ---: |
| Frontend frameworks and UI libraries | `web-frontend-frameworks` | 29 | 29 |
| Full-stack frameworks and meta-frameworks | `web-fullstack-frameworks` | 15 | 19 |
| Backend web frameworks and API platforms | `web-backend-frameworks` | 18 | 18 |
| CMS, publishing and website platforms | `web-cms-platforms` | 19 | 19 |
| Browsers and browser ecosystems | `web-browsers` | 3 | 24 |
| Browser engines and web runtimes | `web-engines-runtimes` | 5 | 18 |
| Browser developer tools and debugging | `web-devtools` | 15 | 18 |
| Web accessibility tools and assistive technology | `web-accessibility` | 15 | 15 |
| Web design, prototyping and visual development | `web-design-tools` | 16 | 16 |
| Web standards, specifications and reference resources | `web-standards-reference` | 10 | 12 |
| Bundling, compilation and frontend tooling | `web-build-tooling` | 20 | 20 |
| Web testing and browser automation | `web-testing-automation` | 8 | 15 |
| Web hosting, deployment and edge platforms | `web-hosting-deployment` | 20 | 21 |
| Web extensions and extension-development tooling | `web-extensions` | 6 | 21 |
| Web performance, monitoring and analytics | `web-performance-monitoring` | 16 | 16 |

**Multi-subcategory tagging:** nine new entries carry two or more P2 tags where justified — Webflow,
Framer (CMS + design), Cloudflare Workers (runtime + hosting), WebPageTest (devtools + performance),
BrowserStack and LambdaTest (devtools + testing), Lighthouse (accessibility + performance + devtools),
Chromatic (design + testing) and webhint (devtools + standards). Tag totals therefore exceed 205;
every new entry has at least two official sources, licence and platform metadata.

**Quality and relationship data:** new entries contribute **1,224** structured outgoing relations
(655 `alternative`, 559 `related`, 8 `part_of`, 2 `partial_alternative`), all targeting catalogued
IDs. Enrichment and cross-linking added another 265 navigable relations across existing and connected
entries. Library navigable relations total 3,931; unresolved references fell from 406 pairs/388 IDs
to 405/387 because P2 entries resolved one prior target. New sources total **545** (2.66 per new
entry; 3,667 sources in the catalogue). An HTTP sweep of 537 unique new URLs found broken 404
documentation links in 19 entries, which were replaced with verified official URLs or removed; the
remaining temporary connection timeouts cleared on retry and a few bot-protected pages returned
403/406/429 while remaining live official endpoints.

**Licence, status and maintenance findings:** Directus is documented as source-available under
MSCL-1.0-GPL (not OSI open source); Sentry uses source-available FSL-1.1-Apache-2.0; WebPageTest
server code uses PolyForm Shield 1.0.0; Requestly is AGPL-3.0 outside `ee/`; Strapi Community Edition
is MIT Expat outside `ee/`; PostHog is MIT outside `ee/`; GoatCounter uses a modified EUPL-1.2.
Highlight.io is marked discontinued (hosted service ended 28 February 2026 after LaunchDarkly
acquisition), Adobe XD and tota11y are marked maintained with notes, and Ladybird/Servo/LibWeb are
experimental. The archived `webextension-polyfill` repository was omitted rather than promoted.

### 1.1.3 Data, Databases & AI/ML catalogue (Library Expansion P3)

Library Expansion P3 added **290 new entries** across all 15 scoped data/AI subcategories, bringing the
Library to **1,147 entries** (1,054 resources and 93 components). Twenty-four existing entries were
enriched instead of duplicated: 15 received P3 tags/relationships (8 database clients plus Django, DVC,
RStudio, Positron, Spyder, VS Code and OpenTelemetry), while SQL, Conda, Prometheus, Python, R, Julia,
.NET SDK, Java and Ray received cross-links. No schema change was required.

| Subcategory | Canonical tag | New entries tagged | Total entries with tag |
| --- | --- | ---: | ---: |
| Database management systems | `database-systems` | 26 | 26 |
| Database clients and administration | `database-clients` | 15 | 23 |
| Database development, ORM and migrations | `database-development-tooling` | 20 | 21 |
| Data engineering, ETL and orchestration | `data-engineering-etl` | 19 | 20 |
| Data processing and query engines | `data-processing-query` | 17 | 17 |
| Data science and notebook environments | `data-notebooks` | 14 | 18 |
| Business intelligence and visualization | `business-intelligence-visualization` | 22 | 22 |
| Machine learning frameworks | `machine-learning-frameworks` | 24 | 24 |
| AI development frameworks and agents | `ai-development-frameworks` | 22 | 22 |
| Local AI runtimes and interfaces | `local-ai-runtimes` | 23 | 23 |
| Model serving and inference infrastructure | `model-serving-inference` | 22 | 22 |
| Vector databases and retrieval | `vector-databases-retrieval` | 20 | 20 |
| Model hubs and datasets | `model-hubs-datasets` | 13 | 13 |
| MLOps, evaluation and observability | `mlops-evaluation-observability` | 22 | 24 |
| Data quality, governance and streaming | `data-quality-governance-streaming` | 25 | 25 |

Fourteen new entries carry two justified P3 tags (DuckDB, Redis, Kaggle, Transformers, MLX, tinygrad,
Candle, ONNX Runtime, OpenVINO, Core ML, TensorRT, Accelerate, LiteLLM and LocalAI), so tag counts sum
to 304 across 290 unique entries. Every new entry has at least two official sources, a licence and
platform metadata.

**Relationships and sources:** new entries contribute **1,538** structured outgoing relations
(652 `alternative`, 876 `related`, 6 `partial_alternative`, 4 `complementary_technology`), all
targeting catalogued IDs. Enrichment/cross-linking added 98 relations to existing entries; the Library
now has 5,567 navigable relations. New sources total **778** (total 4,445; average 3.9 per entry; all 290 new entries have at least two
sources). HTTP verification covered 762 unique new URLs plus second README sources for 15 entries;
broken documentation links in 17 entries were repaired or replaced and transient connection failures
resolved on retry; a few bot-protected official endpoints returned
403/406/429 while remaining live.

**Licensing and status findings:** source-available and custom licences are recorded distinctly from
OSI open source: P3 examples include CockroachDB Software License, MongoDB SSPL, Dragonfly DSAL,
ArangoDB/SurrealDB/Materialize BSL 1.1, Open WebUI's custom licence, Dify/LobeHub modified Apache
conditions, Arize Phoenix/Soda Core/Airbyte ELv2, Redpanda Community Edition, Redis 8 tri-licensing and
TimescaleDB's mixed Apache/Timescale License (alongside P2 findings such as Directus MSCL, Sentry FSL and
WebPageTest PolyForm). Flowise, Neptune.ai, Amundsen, Papers with Code and TorchServe are marked
`discontinued` with migration/status notes; PowerInfer is `experimental` and Luigi/Apache Hadoop are
marked `maintained`.

**Local AI and inference coverage:** the local AI subcategory separates low-level engines (llama.cpp,
ExLlamaV2, mistral.rs, MLC LLM), model managers/servers (Ollama, LocalAI, llama-box, TabbyAPI,
Aphrodite), desktop applications (LM Studio, Jan, GPT4All, KoboldCpp) and self-hosted chat interfaces
(Open WebUI, AnythingLLM, LibreChat, LobeChat). Model formats (GGUF, safetensors, EXL2, MLX),
accelerator backends (CPU, CUDA, ROCm, Metal, Vulkan, WebGPU, etc. where verified), quantization, API
compatibility and hardware/deployment constraints are stated with explicit caveats rather than
universal compatibility claims. Serving coverage distinguishes vLLM/SGLang/TGI/TensorRT-LLM/Triton,
Kubernetes/autoscaling stacks (KServe, Ray Serve, llm-d, Dynamo), BentoML/OpenLLM/MLServer and managed
GPU clouds (Baseten, Modal, RunPod, Inferless).

### 1.1.4 Creative & Media Production catalogue (Library Expansion P4)

Library Expansion P4 added **175 new entries** across 9 creative/media disciplines, bringing the
Library to **1,322 entries** (1,221 resources and 101 components). Thirteen new entries carry two
justified P4 discipline tags, so tag counts sum to 188 across 175 unique entries. Existing entries
were enriched instead of duplicated: 9 pre-P4 anchors (PipeWire and RenderDoc with P4 tags/workflow
links; Figma, Penpot, Adobe XD, Sketch, Lunacy, Zeroheight and Storybook with design cross-links)
plus 11 earlier P4 entries given a second discipline tag or cross-links (digiKam, PhotoPrism, Immich,
ExifTool, MediaInfo, DisplayCAL, Argyll CMS, Little CMS, FontBase, Fontconfig and Adobe Photoshop).
The umbrella tag `creative` covers 177 entries (175 new plus PipeWire and RenderDoc). No schema
change was required; P4 retained the nine categories, technical types and five status values after
a documented taxonomy audit.

| Discipline | Canonical tag | New entries tagged | Total entries with tag |
| --- | --- | ---: | ---: |
| Image editing and photography | `creative-image-editing` | 24 | 24 |
| Vector, publishing, typography and colour | `creative-vector-publishing` | 20 | 20 |
| Video production and post-production | `creative-video-production` | 23 | 24 |
| Audio production and sound design | `creative-audio-production` | 25 | 26 |
| 3D creation, rendering and animation | `creative-3d-rendering` | 20 | 21 |
| 2D animation, motion graphics and pixel art | `creative-animation-pixel-art` | 20 | 20 |
| Streaming, recording and media capture | `creative-streaming-capture` | 15 | 15 |
| Creative assets, fonts and media resources | `creative-assets-resources` | 22 | 22 |
| Creative asset management and interchange | `creative-asset-management` | 19 | 19 |

**Multi-subcategory tagging:** thirteen new entries carry two P4 discipline tags: Krita (image
editing + animation/pixel art), Affinity (image editing + vector/publishing), digiKam, PhotoPrism,
Immich and ExifTool (image editing + asset management), Fontconfig, FontBase, DisplayCAL, Argyll CMS
and Little CMS (vector/publishing + asset management), FFmpeg (video + audio production) and
MediaInfo (video + asset management). PipeWire adds video/audio tags and RenderDoc adds 3D rendering
to their existing entries. New P4 entries comprise 141 applications, 16 websites, 10 web services
and 8 components across seven new component types.

**Relationships and sources:** new entries contribute **799** structured outgoing relations (356
`alternative`, 443 `related`), all targeting catalogued IDs. Enrichment/cross-linking added 24 more;
the Library now has **6,390** navigable relations. New sources total **435** (2.49 per new entry;
4,880 total; average 3.7 per entry); all 175 new entries have at least two distinct official
sources plus licence and platform metadata. They introduced no unresolved targets; legacy
unresolved references fell from 405 pairs/387 IDs to **404 pairs/386 IDs**. An HTTP sweep covered 433
unique new URLs plus candidate replacements, repairing dead or bot-blocked documentation/home links
across 22 entries and adding second official sources for `material-maker` and `sox`; transient
failures cleared on retry and a few bot-protected endpoints returned 403/429 while live.

**Licensing and asset findings:** P4 explicitly separates open source, source-available, proprietary,
freemium and hosted services. Affinity is now one free proprietary Canva-account app with paid Canva
AI; Aseprite is source-available under its EULA (paid binaries, not OSI open source); Pimcore 2025.1+
uses the source-available Pimcore Open Core License (not GPLv3); Streamlabs Desktop has a GPL core
with proprietary cloud/Ultra services; ResourceSpace uses a BSD-style license with a trademark
clause; Rive is proprietary SaaS with open runtimes; NDI Tools is proprietary freeware; Fontshare
uses the ITF Free Font License with redistribution limits. Asset repositories document per-asset
terms rather than treating free downloads as open source: OpenGameArt mixed per-asset licences,
Freesound CC0/CC-BY/CC-BY-NC, BBC Sound Effects RemArc (non-commercial), Unsplash/Pexels/Pixabay
licenses (not CC0), Free Music Archive mixed CC, Incompetech CC BY, Google Fonts per-family open
licences, Adobe Fonts subscription/no redistribution, Font Squirrel per-font licences, Font Awesome
mixed CC BY/OFL/MIT plus Pro, Sketchfab/BlenderKit/Textures.com proprietary terms, and CC0
repositories Poly Haven, ambientCG and Kenney. Olive is marked `experimental`; Peek is `maintained`.

### 1.1.5 CAD, Engineering, Electronics, Simulation & GIS catalogue (Library Expansion P5)

Library Expansion P5 added **194 new entries** (161 resources and 33 components) across 18 canonical
P5 discipline tags, bringing the Library to **1,516 entries** (1,382 resources and 134 components).
Four entries carry two P5 tags (Elmer FEM and COMSOL Multiphysics: FEA + multiphysics; GeoJSON and
Cloud Optimized GeoTIFF: web mapping + engineering/geospatial standards), so P5 tag counts sum to
198 across 194 unique entries. Umbrella tags are `engineering` (139 entries) and `geospatial` (55
entries). P5 entries map to existing functional categories plus the new `Standard` category:
Application 121, Component 33, Web Service 7, Operating System 4 (RTOSes), Standard 27 and Website
2. By top-level type they are 112 applications, 33 components, 9 frameworks, 7 services, 4 operating
systems, 27 standards, 1 website and 1 project.

| Discipline / area | Canonical tag | New entries tagged | Total entries with tag |
| --- | --- | ---: | ---: |
| Mechanical and parametric CAD | `cad-mechanical-design` | 16 | 16 |
| Architecture, BIM and construction | `cad-architecture-bim` | 6 | 6 |
| 3D printing and fabrication | `fabrication-additive-manufacturing` | 9 | 10 |
| Electronic design automation / PCB | `electronics-eda` | 12 | 12 |
| Circuit simulation / SPICE | `electronics-circuit-simulation` | 6 | 6 |
| Embedded systems and MCUs | `embedded-systems` | 15 | 16 |
| FPGA and hardware description languages | `fpga-hdl` | 14 | 14 |
| Mesh generation and visualisation | `simulation-mesh-visualization` | 5 | 6 |
| Finite element analysis | `simulation-fea` | 11 | 11 |
| Computational fluid dynamics | `simulation-cfd` | 6 | 6 |
| Multiphysics, EM and acoustics | `simulation-multiphysics` | 6 | 6 |
| Scientific and numerical computing | `scientific-numerical-computing` | 10 | 16 |
| Robotics, control and automation | `robotics-control-automation` | 12 | 12 |
| Desktop GIS, spatial databases and processing | `gis-geospatial` | 20 | 23 |
| Web mapping and tile serving | `web-mapping` | 14 | 14 |
| Remote sensing and photogrammetry | `remote-sensing-photogrammetry` | 11 | 11 |
| Cartography, geodesy and surveying | `cartography-surveying` | 2 | 2 |
| Engineering/geospatial standards and formats | `engineering-standards-formats` | 23 | 23 |

**Enrichment:** 13 pre-P5 entries were enriched instead of duplicated: Python, Julia, MATLAB,
PostgreSQL, SQLite, R, Blender, MeshLab, Arduino IDE, Fortran, Plotly and Spack received
engineering/geospatial tags, context text and relationships; pandas received GeoPandas/Shapely
cross-links. These anchors gained 66 relations. P5 entries were also cross-linked among themselves
and to standards/formats (217 further relations), for **1,261** total P5 outgoing relations (928
`related`, 333 `alternative`), all resolving to catalogued IDs. Navigable relations rose from 6,390
to **7,717** (plus 11 descriptive-only relations); the reverse index now indexes **1,756** targets.
P5 introduced no unresolved references; legacy unresolved targets remain 404 pairs/386 IDs.

**Sources and URL verification:** P5 entries contribute **479** official sources (2.47 per new
entry; **5,359** sources total; average 3.5 per entry). Every P5 entry has at least two distinct
official sources plus licence and platform metadata. An HTTP sweep of 471 unique new URLs found 24
broken/404 URLs, which were replaced along with other unreachable or bot-blocked documentation/home
links across 34 entries; the final sweep returned no 404/503 responses. A further 37 endpoints were
bot-protected 403 responses, 4 returned 202 and 2 returned 429 rate limits; four official vendor
pages on STMicroelectronics and Analog Devices domains returned connection resets from the audit
environment and remain explicitly unverified.

**Taxonomy and standards:** P5's audit added the functional `Standard` category and reclassified
the seven existing `type: standard` entries (CSS, CSS Modules, HTML, WebAssembly, SQL, TCP/IP,
Memento Web) from Web Technology to Standard; validator, fixed category filter, CSS colour and docs
were updated together. No new top-level types or statuses were added; 13 new `component_type` values
describe CAD kernels, BIM/GIS/scientific/visualisation/point-cloud libraries, embedded runtimes,
printer firmware and physics engines. Subject-domain categories (`Engineering`, `CAD`, `Electronics`,
`Simulation`, `Geospatial`, `GIS`, `scientific-computing`) and `archived`/`beta` statuses were
rejected as explained in `DEVELOPMENT.md`. P5 added 27 standards-format entries (10 geospatial formats,
13 engineering/CAD/EDA/manufacturing standards and the three HDL standards plus web-mapping PMTiles)
covering STEP, IGES, STL, 3MF, IFC, DXF, DWG, Gerber/Excellon, IPC PCB standards, SPICE, G-code,
Modelica, FMI, GeoJSON, GeoPackage, Shapefile, FlatGeobuf, GeoTIFF, Cloud Optimized GeoTIFF, KML, GML,
LAS/LAZ, OGC Simple Features/WKT/WKB and EPSG registry reference alongside the EPSG Registry entry.

**Licensing and lifecycle findings:** Autodesk EAGLE is `discontinued` (standalone sales/support
ended 7 June 2026; Fusion Electronics successor); Mbed OS is `discontinued` (Arm end-of-life July
2026, repository archived/retained); gEDA is `discontinued` (legacy project, primary website
unavailable; Lepton EDA, gerbv and Icarus Verilog continue separately). Qucs, Orocos, gvSIG Desktop
and SAGA GIS are `maintained` with lifecycle notes. OpenSees core uses the UC Regents OpenSees
licence with a non-commercial distribution restriction (source-available for research/internal use,
not standard OSI permissive); SpatiaLite uses an MPL-1.1/GPL-2.0+/LGPL-2.1+ tri-licence; Orfeo
Toolbox is Apache-2.0; Mapbox GL JS v2+ is proprietary source-available versus BSD-3-Clause
MapLibre GL JS; CoppeliaSim EDU is free only for qualifying non-commercial education; Onshape's free
plan requires public documents; NVIDIA Isaac Sim combines Apache-2.0 code with NVIDIA Omniverse
Kit/asset terms; LASzip/LAZ is LGPL-2.1; IPC standards are paid/licensed documents; ISO/OGC/IETF
specifications retain their own publication/licence terms.

### 1.1.6 Industrial Systems, Semiconductor Engineering, Energy & Earth Sciences catalogue (Library Expansion P6)

Library Expansion P6 added **155 new entries** (130 resources and 25 components) across 13 canonical
P6 discipline tags, bringing the Library to **1,671 entries** (1,512 resources and 159 components).
Primary domain umbrella tags are `enterprise` (22 entries), `industrial` (34), `semiconductor` (25),
`energy` (29), `earth-science` (32), existing `geospatial` (10) and existing `engineering` (6); a
few cross-domain entries also carry secondary domain tags such as `energy` or `earth-science`. P6 entries map to
existing functional categories/types: Application 93, Component 25, Standard 17 (including 8
protocol entries), Web Service 16 and Website 4; by type they are 92 applications, 25 components, 16
services, 9 standards, 8 protocols, 4 websites and 1 framework. Statuses are 154 active and 1
maintained (`grassmarlin`). P6 made no category, type or status additions.

| Discipline / area | Canonical tag | New entries | Tagged entries |
| --- | --- | ---: | ---: |
| Enterprise databases and data platforms | `enterprise-databases` | 22 | 26 |
| Industrial automation, SCADA, PLC and DCS | `industrial-automation-control` | 18 | 21 |
| Industrial communications, OPC UA and fieldbus | `industrial-communications` | 11 | 11 |
| OT / industrial cybersecurity | `industrial-cybersecurity` | 5 | 5 |
| Semiconductor EDA, verification and flows | `semiconductor-eda` | 20 | 27 |
| Semiconductor PDKs and manufacturing enablement | `semiconductor-pdk-manufacturing` | 5 | 5 |
| Power systems and grid planning | `energy-power-systems` | 14 | 14 |
| Renewable energy and storage | `renewable-energy-storage` | 7 | 7 |
| Building energy simulation | `building-energy-simulation` | 6 | 6 |
| Earth sciences, geology, mining and geophysics | `earth-geology-mining` | 20 | 20 |
| Hydrology and water resources | `hydrology-water-resources` | 9 | 9 |
| GNSS, geodesy and surveying | `gnss-surveying` | 10 | 10 |
| Cross-domain engineering data/resources | `engineering-data-resources` | 8 | 8 |

**Enrichment and relationships:** 40 pre-P6 entries were enriched without duplication across
databases/clients/migration, industrial PLC/automation, semiconductor open flows/HDL verification,
energy/media/simulation engineering and geospatial/point-cloud workflows; they gained P6 tags,
context text and **186** cross-domain relations. P6 entries contribute **936** structured outgoing
relations (752 `related`, 184 `alternative`), all resolving to catalogued IDs. Navigable relations
rose from 7,717 to **8,839** (plus 11 descriptive-only); the reverse index now indexes **1,909**
targets. P6 introduced no unresolved references; legacy unresolved targets remain 404 pairs/386 IDs.

**Sources and URL verification:** P6 entries add **347** official sources (2.24 per new entry;
**5,706** sources total; average 3.4 per entry). Every P6 entry has at least two distinct official
sources plus licence and platform metadata. An HTTP sweep of 337 unique P6 URLs found 33 404s and 21
connection failures; broken/unreachable documentation/product links were replaced with verified
official alternatives or removed when a repo page served as the second source. The final sweep
returned no 404/503 replies; remaining non-200 results were bot-protected 403s (18), HTTP 202 (3),
redirects (2,301), one 400 on a static API-guide URL and connection resets (20) — most on GitHub due
to rate limiting (known live URLs) plus official NREL/PVWatts, CWLS LAS, RTKLIB and COD pages that
intermittently reset from this environment and remain flagged for manual verification.

**Licensing and lifecycle findings:** P6 distinguishes proprietary/commercial editions (SQL Server,
Azure SQL, Oracle, Db2, EDA/SCADA/DCS/energy/geology/surveying suites), free editions/trials
(SQL Server Express/Developer, Oracle XE, Db2 Community, Ignition trial, educational/student
editions), source-available/freeware/open standards, dual licences (SOEM GPL-3.0/commercial;
OpenEMS AGPL-3.0/EPL-2.0), and open licences (GemPy EUPL-1.2, USGS public-domain MODFLOW/FloPy,
MIT/BSD/GPL scientific libraries, Apache-2.0 open PDKs, per-dataset Battery Archive/PANGAEA/
HydroShare/EarthScope/COD terms). GRASSMARLIN is marked maintained/legacy; OPC UA/
fieldbus/ISO/IEC standards and PDK/cloud/account terms are documented per entry.

### 1.1.7 Artificial Intelligence & Intelligent Systems catalogue (Library Expansion P7)

Library Expansion P7 added **178 new entries** (145 resources and 33 components) across 14 canonical
AI tags, bringing the Library to **1,849 entries** (1,657 resources and 192 components). P7 entries
map to existing functional categories/types: Application 116, Component 33, Standard 16, Website 12
and Web Service 1; by type they are 116 applications, 33 components, 12 websites, 9 standards, 5
frameworks, 2 protocols and 1 service. Statuses are 176 active and 2 discontinued (`apache-mxnet`,
`demucs`). P7 made no category, type or status additions; the umbrella tag `ai` appears on 324
entries.

| AI domain / area | Canonical tag | New entries | Tagged entries |
| --- | --- | ---: | ---: |
| AI foundations, architectures and model families | `ai-foundations-models` | 12 | 30 |
| AI agents, orchestration, protocols and sandboxes | `ai-agents-orchestration` | 19 | 30 |
| Training, fine-tuning, alignment and data curation | `ai-training-fine-tuning` | 18 | 38 |
| Model formats and interchange | `ai-model-formats` | 4 | 6 |
| Inference engines, runtimes and serving | `ai-inference-serving` | 8 | 52 |
| RAG, document parsing, embeddings and reranking | `ai-rag-retrieval` | 12 | 45 |
| Computer vision, OCR and generative imaging | `ai-computer-vision` | 16 | 19 |
| Audio, speech and music AI | `ai-audio-speech` | 11 | 12 |
| Video, temporal and multimodal AI | `ai-video-multimodal` | 4 | 4 |
| Edge AI, embedded AI and hardware acceleration | `ai-edge-acceleration` | 16 | 28 |
| Evaluation, benchmarks and observability | `ai-evaluation-observability` | 8 | 27 |
| AI security, privacy, safety and governance | `ai-security-governance` | 27 | 28 |
| Datasets, research repositories and documentation | `ai-datasets-research` | 14 | 27 |
| AI application infrastructure, UIs and gateways | `ai-app-infrastructure` | 9 | 27 |

**Enrichment and relationships:** 143 pre-P7 entries were enriched without duplication across P3
AI/ML, RAG, serving, vector databases, model hubs, MLOps/evaluation and adjacent development/
simulation resources; they gained P7 tags, the `ai` umbrella, 338 tag assignments and **757** related
links. P7 entries contribute **1,124** structured outgoing relations (693 `related`, 431
`alternative`), all targeting catalogued IDs. Navigable relations rose from 8,839 to **10,720** (plus
11 descriptive-only); the reverse index now indexes **2,088** targets. P7 introduced no unresolved
references; legacy unresolved targets remain 404 pairs/386 IDs.

**Sources and URL verification:** P7 entries add **401** official sources (2.25 per new entry;
**6,107** sources total; 3.3 average per entry). Every P7 entry has at least two distinct official
sources plus licence and platform metadata. Initial URL verification found broken/unreachable links
(including 404s, one 400, an SSL failure and connection errors) and repaired/replaced them with
verified official alternatives; project renames were reflected (Llama Stack → OGX, AI Edge Torch →
LiteRT Torch, NVIDIA TensorRT Model Optimizer → NVIDIA Model Optimizer, NeMo repository moves). The
final 399-URL sweep returned 392 HTTP 2xx responses and no 404/503: five bot-protected 403 responses
(three ISO pages and two W3C TR pages, with the W3C pages also answering 200 on retry), one transient
GitHub 429 that resolved on retry, and one connection failure for the ImageNet official site (which is
supplemented by its arXiv paper source and flagged for manual verification).

**Licensing, openness and lifecycle findings:** P7 distinguishes open-source software from
open-weight models and hosted APIs. Open-weight licences include custom terms (Llama Community
License, Gemma Terms of Use, Stable Diffusion OpenRAIL/Community licences) and permissive licences
(Mistral/Qwen/OLMo/SmolLM and many Phi releases under Apache-2.0/MIT, Whisper/CLIP under MIT, Mamba
under Apache-2.0); model weights and training data are documented separately from code licences.
Local inference, self-hosted serving, proprietary/free hardware SDKs (CUDA, Metal, JetPack,
Qualcomm AI Hub tooling) and commercial SaaS/enterprise editions are distinguished. Copyleft/free
tooling (ComfyUI GPL-3.0, AUTOMATIC1111 AGPL-3.0, Essentia AGPL-3.0, current Piper GPL-3.0 vs
archived MIT) and dual/commercial offerings (Ultralytics AGPL/enterprise, E2B/Daytona/Portkey/Zep)
are explicit. Dataset entries document provenance, access and restrictions (LAION metadata vs linked
images, LibriSpeech CC-BY-4.0, Common Voice CC0, COCO annotations vs image licences, ImageNet
research/non-commercial terms, Dolma ODC-BY upstream rights) and standards/governance terms (NIST
public domain, ISO paywalled standards, OWASP CC-BY-SA, MITRE ATLAS data Apache-2.0, EU legislation).
Apache MXNet and Demucs are marked discontinued/archived.

### 1.1.8 Life Sciences, Healthcare & Laboratory Informatics catalogue (Library Expansion P8)

Library Expansion P8 added **177 new entries** (144 resources and 33 components) across 12 canonical
P8 tags, bringing the Library to **2,026 entries** (1,801 resources and 225 components). P8 entries
map to existing functional categories/types: Application 76, Website 42, Component 33 and Standard
26 (types: application 76, website 42, component 33, standard 26). Statuses are 176 active and 1
discontinued (`biosppy`, archived). P8 made no category, type or status additions; umbrella tags
`life-science` (125 entries) and `healthcare` (92 entries) identify research/life-science and clinical
domains. Thirteen entries carry two canonical tags because formats/standards are also indexed under
their domain (e.g., DICOM under medical imaging and scientific formats).

| Domain / area | Canonical tag | New entries | Tagged entries |
| --- | --- | ---: | ---: |
| Bioinformatics, genomics, workflows and computational biology | `bioinformatics-genomics` | 42 | 48 |
| Biological reference databases and portals | `biological-databases` | 19 | 19 |
| LIMS, ELN and laboratory data management | `lab-informatics` | 10 | 10 |
| Medical imaging, DICOM, PACS, pathology and imaging AI | `medical-imaging` | 15 | 20 |
| Clinical interoperability standards, terminology and FHIR tools | `clinical-interoperability` | 15 | 16 |
| EHR/EMR and health information systems | `healthcare-information-systems` | 4 | 4 |
| Public health, epidemiology and health statistics | `public-health-epidemiology` | 15 | 16 |
| Biomedical engineering, signals, biomechanics and neurotechnology | `biomedical-engineering` | 11 | 14 |
| Life-science datasets, chemical/drug resources and repositories | `life-science-datasets` | 11 | 14 |
| Clinical research, trial registries and evidence synthesis | `clinical-research-evidence` | 10 | 10 |
| Laboratory automation, instrumentation and microscopy | `laboratory-automation` | 13 | 13 |
| Biological/healthcare formats, standards and data models | `scientific-formats` | 25 | 25 |

**Enrichment and relationships:** 42 pre-P8 entries were enriched without duplication—including
Python, R, JupyterLab, pandas, NumPy, SciPy, MATLAB, PostgreSQL, FEBio, VTK, PyTorch, OpenCV, SAM and
SAM2, Zenodo, Figshare and OSF—with P8 tags/umbrellas and **103** additional related links to existing
resources. A further 35 deferred forward links were applied to P8 entries. P8 entries contribute
**849** structured outgoing relations (518 `related`, 331 `alternative`), all targeting catalogued IDs.
Navigable relations rose from 10,720 to **11,672** (plus 11 descriptive-only); the reverse index now
indexes **2,257** targets. P8 introduced no unresolved references; legacy unresolved targets remain
404 pairs/386 IDs.

**Sources and URL verification:** P8 entries add **401** official sources (2.27 per new entry;
**6,508** sources total; 3.2 average per entry). Every P8 entry has at least two distinct official
sources plus licence and platform metadata. An initial sweep of 397 unique P8 URLs found dead links
and connection failures; affected sources were repaired/replaced with verified official repositories,
documentation or accessible alternate official pages. The final 397-URL sweep returned 384 HTTP 2xx
responses and no 404/503/connection errors, with 13 bot-protected 403 pages (DrugBank ×2, LabArchives
help, Rayyan help, Agilent OpenLab ×2, CDC home + Epi Info ×2, Cochrane Library ×2 and OECD Health
Statistics ×2) remaining flagged for manual verification. Cochrane also has an accessible
cochrane.org/evidence source; CDC has accessible data.cdc.gov.

**Licensing, access and lifecycle findings:** P8 distinguishes open-source projects and libraries
(Biopython BSD-style, Bioconductor package-specific, BSD/MIT/Apache/GPL/LGPL/AGPL/EPL licences) from
proprietary/commercial or no-cost-restricted tools (Benchling, LabArchives, RSpace dual, DrugBank
academic/commercial, REDCap consortium, Cochrane Library subscription, Covidence, Rayyan freemium,
Aidbox, Firely dual, Agilent OpenLab, OpenClinica LGPL plus enterprise, RevMan free proprietary).
Standards/terminologies have specific terms: DICOM/NEMA, HL7 v2/CDA versus CC0 FHIR core, SNOMED CT
member/affiliate licence, LOINC licence, WHO ICD, NLM RxNorm/UMLS, openEHR CC BY-SA, OHDSI OMOP and
IHE profiles. Data resources distinguish public access from unrestricted reuse and controlled-access
human data (NCBI/SRA/GEO, GTEx, Human Cell Atlas, gnomAD, ClinVar, EBI/ArrayExpress-BioStudies,
PhysioNet credentialed datasets, trial registries and per-dataset terms). Research tools are not
presented as clinically validated devices; de-identification/privacy/consent and local validation are
required. ArrayExpress is documented as integrated into EMBL-EBI BioStudies; BioSPPy is marked
discontinued (archived).

### 1.1.9 Cybersecurity & Information Security catalogue (Library Expansion P9)

Library Expansion P9 added **113 new entries** across 15 canonical tags under the `cybersecurity` umbrella, bringing the Library to **2,139 entries** (1,914 resources and 225 components). P9 categories are Application (74), Standard (32) and Website (7); all entries are active. No categories/types/statuses/component types were added.

| Security domain | Canonical tag | New entries | Tagged entries |
| --- | --- | ---: | ---: |
| Foundations, frameworks and security engineering | `security-foundations` | 18 | 18 |
| Network security and monitoring | `network-security` | 13 | 23 |
| Application security and secure development | `application-security` | 16 | 21 |
| Authorized offensive security and research | `offensive-security` | 10 | 13 |
| Cloud, container and infrastructure security | `cloud-container-security` | 13 | 13 |
| Identity, authentication and access management | `identity-access-management` | 11 | 13 |
| Cryptography, PKI and trust infrastructure | `cryptography-pki` | 11 | 17 |
| Security operations, SOC and incident response | `security-operations` | 7 | 8 |
| Threat intelligence | `threat-intelligence` | 9 | 11 |
| Vulnerability management | `vulnerability-management` | 8 | 8 |
| Digital forensics and reverse engineering | `digital-forensics` | 6 | 7 |
| Privacy engineering and data protection | `privacy-engineering` | 4 | 10 |
| Hardware, firmware and embedded security | `hardware-security` | 4 | 7 |
| Governance, risk, compliance and standards | `governance-risk-compliance` | 8 | 8 |
| Security education and controlled labs | `security-education` | 5 | 8 |

**Enrichment and relationships:** 55 anchors/deferred relationships were integrated (Wireshark, ZAP, Semgrep, SonarQube, Security Onion, firewall/VPN/TLS/PKI/privacy/education tools and new entries), adding **71 related links** to existing entries plus deferred P9 forward links. P9 entries contribute **424** structured outgoing relations; navigable relations rose from 11,672 to **12,167** (plus 11 descriptive-only); reverse index now indexes **2,368** targets. P9 introduced no unresolved targets; legacy unresolved references remain 404 pairs/386 IDs.

**Sources, licensing and responsible use:** P9 adds **273** official sources (total 6,781; all 113 entries have ≥2 distinct sources plus licence/platform metadata). Initial 271-URL sweep found four 404 URLs and one transient GitHub 429; broken sources were repaired (NIST, sqlmap repository, SABSA, FIRST EPSS) and 9 bot-protected 403 official pages remain flagged (no 404/connection errors). Open-source vs commercial/hosted editions, standards/regulatory and licence terms (ISO/NIST/PCI/SOC 2/FIPS/EU regulations/terminology) are documented. Dual-use offensive, forensics and hardware tools are framed around authorized, isolated use; no operational attack playbooks, malware, payloads, scanning/probing functionality or unsupported certification/security guarantees were added.


### 1.1.10 Telecommunications & Network Infrastructure catalogue (Library Expansion P10)

Library Expansion P10 added **84 new entries** (79 resources, 5 components) across 14 canonical telecom/network tags under the `telecommunications` umbrella: standards/governance bodies, Internet protocols/implementations, foundations, routing/switching, SDN/NFV, mobile networks, radio/wireless/SDR, optical transport, satellite/NTN, real-time communications, monitoring/measurement, simulation, OSS/BSS and automation. Final library: 2,223 entries (1,993 resources, 230 components), 2,230 JSON files, 132 Standard entries, 2,974 tags, 12,210 navigable relations, reverse index 2,386, unresolved legacy 403 pairs/385 IDs. P10 sources: 200 new official sources (6,981 total). No new categories/types/statuses; 5 new components add 4 descriptive component_type values. Residual URL caveats documented in TEST_PLAN/PROJECT_STATUS.

### 1.1.11 Robotics & Autonomous Systems catalogue (Library Expansion P11)

P11 added **79 new entries** (all resources; 0 new components) across 15 canonical robotics tags/40+ manufacturer/software/research/standards domains, bringing the Library to **2,302 entries** (2,072 resources, 230 components), 2,309 JSON files, 143 Standard entries, 3,026 tags, 12,511 navigable relations, reverse index 2,449 targets, unresolved legacy 403 pairs/385 IDs. P11 sources: 189 new official sources (7,170 total); 28 existing anchors enriched. No new categories/types/statuses/component types. See `PROJECT_STATUS.md` post-P11 global audit and `ROADMAP.md` for prioritized additional expansions and deferred refactor.

### 1.1.12 Sciences & Instrumentation catalogue (Library Expansion P12)

P12 added **104 new entries** (78 resources and 26 components) across 11 canonical tags under the `science` umbrella, bringing the Library to **2,406 entries** (2,150 resources, 256 components), 2,413 JSON files, 157 Standard entries, 3,165 unique tags (16,392 tag instances), 12,970 navigable relations (plus 11 descriptive-only), reverse index 2,545 targets, and unresolved legacy 403 pairs/385 IDs. P12 categories: Application (35), Website (27), Component (26), Standard (14) and Web Service (2); types: application (35), website (27), component (26), standard (14) and service (2); all 104 entries are active. The 26 components reuse existing component_type values (`scientific_library` 15, `instrument_control_library` 9, `scientific_data_format_library` 2), leaving the vocabulary at 117.

| Canonical P12 tag | Count | Scope |
| --- | ---: | --- |
| `physics-experimental` | 9 | Experimental/computational physics, astronomy/astrophysics, quantum and plasma simulation |
| `chemistry-analytical` | 10 | Quantum chemistry, cheminformatics, mass spectrometry, NMR and molecular dynamics |
| `materials-characterization` | 10 | Computational materials, crystallography, diffraction, atomistic simulation, materials workflows |
| `scientific-instrumentation` | 9 | Lab automation platforms, test/measurement hardware/software and instrument-interface standards |
| `metrology-calibration` | 10 | National/international metrology institutes, legal metrology, accreditation, GUM and uncertainty/unit libraries |
| `research-facilities` | 9 | Particle/accelerator, synchrotron/neutron, fusion and astronomy research facilities |
| `instrumentation-software` | 10 | Distributed control systems, acquisition frameworks, drivers/bindings and measurement automation |
| `scientific-sensors` | 8 | Environmental sensor buses, DAQ/SDK frameworks, streaming, IIO, machine-vision camera APIs and USB/BLE sensors |
| `scientific-imaging-spectroscopy` | 9 | Multidimensional viewers, electron/spectroscopy analysis, microscopy I/O, tomography, X-ray and image-processing libraries |
| `scientific-data-formats` | 9 | Astronomy, crystallography, neutron/X-ray, particle-mesh, bioimaging, neuroimaging, physiological and seismology formats |
| `environmental-geophysical-instrumentation` | 11 | Climate/air-quality/coastal/ocean data services, seismic monitoring, radar/meteorology/oceanography tools and observation facilities |

**Enrichment and relationships:** 34 existing anchors (Cantera, CoolProp, OpenMC, Materials Project, Crystallography Open Database, PubChem, ChEMBL, Open Babel, RDKit, OpenMS, OpenChrom, ProteoWizard, PyVISA, QCoDeS, Bluesky, PyLabRobot, Autoprotocol, Micro-Manager, OpenFlexure, ImageJ/Fiji, CellProfiler, QuPath, OMERO, HDF5, NetCDF, Zarr, OME-TIFF, AnIML, NIST Chemistry WebBook, ObsPy, EarthScope, PANGAEA, USGS Water Data, GMT) were enriched with `science`/P12 tags and related links. P12 entries add **386** outgoing relations and enrichment adds **73** anchor relations; navigable relations rose from 12,511 to **12,970**, with zero new unresolved targets.

**Sources and caveats:** P12 adds **255** official source entries (total 7,414; 57 entries have 2 sources, 47 have 3; all new entries have licence and platform metadata and no single-source exceptions). The initial 262-URL sweep found 7 obsolete 404 documentation/repository URLs and 3 connection errors; broken duplicates were removed where two authoritative sources remained. The final 255-URL sweep returned 246 HTTP 2xx, 7 bot-protected 403s (OpenHantek, ESRF ×2, Fermilab ×2, IUCr CIF ×2) and 2 connection errors (ILAC publications page, openPMD site), with no 404s; residual URLs are flagged for manual verification. Licence/standards repairs and distinctions include CS-Studio EPL-1.0, TomoPy UChicago Argonne licence, Lab Streaming Layer subproject licences, wradlib mixed code/documentation licence, openPMD standard CC BY 4.0, and SDI-12/SCPI/LXI/SiLA 2/GUM standards. No physical instruments, accelerators, beamlines, telescopes, labs or hazardous experiments were operated. Roadmap order recorded at P12 completion: P13 Mathematics & Scientific Computing next; P14 Research & Technical Documentation; P15 Advanced Software Development & Infrastructure; post-P15 global audit; then deferred technical refactor. **Historical P12 record; superseded by the completed P13 Static Web Platform Engineering & Quality expansion (§1.1.14 and `ROADMAP.md` §2.7.3).**

### 1.1.13 Historical Nullsec alignment audit (2026-12-18; withdrawn roadmap proposal)

A documentation-only strategic audit compared the Library with the external Nullsec platform and
classified the then 2,406 entries as A 15 / B 355 / C 354 / D 812 / E 870 for Nullsec-relevant
engineering context. Its backend/identity-oriented P13–P16 roadmap proposal was **not approved and
was withdrawn**; it is retained only as historical context in `AUDIT.md`. VERN remains a fully
static application, and no backend/database/account/auth architecture or resource expansion is part
of the roadmap. The completed P13–P15 expansions below supersede that proposal; no P16 is planned
and a separate final audit is recommended.

### 1.1.14 Static Web Platform Engineering & Quality catalogue (Library Expansion P13)

P13 added **75 new entries** (68 resources and 7 components) across approved static-web scopes,
raising the Library to **2,481 entries** (2,218 resources, 263 components), 2,488 JSON files,
188 Standard entries, 9 Web Technology entries, 25 Web Tool entries, 3,229 unique tags (16,974 tag
instances), 7,576 source entries (7,442 unique URLs), **13,755 navigable relations** (+11
descriptive-only), **2,624 reverse-index targets** and **403 unresolved legacy pairs/385 IDs**.
P13 categories: Application (17), Standard (31), Website (10), Component (7), Web Service (1),
Web Tool (4) and Web Technology (5); types: standard (31), application (20), website (10),
component (7), service (2) and technology (5); all 75 entries are active and carry 2–3 distinct
official sources plus licence/platform metadata (162 new source entries, no single-source
exceptions).

| P13 scope group | New entries | Representative resources |
| --- | ---: | --- |
| Web-platform standards & fundamentals | 15 | ECMAScript, DOM, Fetch, URL, MIME Sniffing, Encoding, CSS Grid/Flexbox/Container Queries/Cascade Layers/Custom Properties/Media Queries/Nesting, Baseline, Browserslist |
| Accessibility engineering | 8 | WCAG 2.2, WAI-ARIA 1.2, ARIA Authoring Practices, WCAG-EM, ARIA in HTML, W3C WAI, WebAIM, WebAIM Contrast Checker |
| Static web security | 17 | OWASP Cheat Sheet Series, CSP, CSP Evaluator, SRI, Referrer-Policy, Permissions Policy, HSTS, Same-Origin Policy, CORS, Cross-Origin Isolation, Trusted Types, DOMPurify, CSRF/XSS/clickjacking prevention, OpenSSF Scorecard, SLSA |
| Automated QA & browser testing | 12 | html-validate, HTMLHint, W3C Markup/CSS validators, Stylelint, markdownlint-cli2, lychee, Linkinator, Lighthouse CI, sitespeed.io, BackstopJS, @axe-core/playwright |
| Static hosting, caching & workflows | 8 | HTTP Caching, HTTP Redirects, Codeberg Pages, actionlint, zizmor, EditorConfig, commitlint, Lefthook |
| Performance & browser optimization | 9 | Core Web Vitals, web-vitals, Resource Hints, CSS Containment, native lazy loading, CSS Fonts/font-display, Fontsource, Sharp, webpack-bundle-analyzer |
| JSON, content integrity & validation | 6 | JSON (RFC 8259/ECMA-404), JSON Schema, Ajv, Zod, SchemaStore, check-jsonschema |

**Enrichment and relationships:** 82 existing entries were enriched with the `static-web-platform`
umbrella and meaningful relationships across standards, accessibility, security, testing, CI,
hosting, performance and validation. P13 new entries add **473** outgoing relations and enrichment
adds **312**; navigable relations rose 12,970→13,755, reverse index 2,545→2,624 targets. Isolated
`mozilla-observatory`/`securityheaders` are now linked to CSP/header/security resources;
HTML/CSS/JavaScript connect to specs/accessibility/security/validation; Playwright/axe/Lighthouse
connect to CI/hosting/audits. Zero new unresolved targets.

**Taxonomy:** no new categories, types or statuses. Reused existing canonical tags plus **one new
umbrella tag** `static-web-platform`; added **4 precise component types** for genuine JS libraries
(`sanitization_library` — DOMPurify, `web_performance_library` — web-vitals,
`image_optimization_library` — Sharp, `schema_validation_library` — Ajv/Zod; `font_library` and
`testing_library` reused), raising component_type values 117→121.

**Sources and validation:** 159 unique new source URLs; final sweep **159/159 HTTP 200** (155 with
a standard Firefox UA/Accept header; 4 W3C/Codeberg endpoints answered 403 to that UA and 200 with
a curl UA, reflecting UA-based bot filtering); 2 docs URLs replaced earlier by raw official docs
verified 200; no 404s or connection errors remained. `validate-library.py` exit 0 (0 errors, 44 existing
warnings, 403/385 unresolved unchanged, 0 duplicate names), `build-library-relations.py` 2,624
targets, `validate-tracks.py` exit 0, `build-pages.py` reproducible shells with 2,481 entries,
`check-language.js --titles` `CONFORME` 2,481/2,481, syntax checks and `git diff --check` clean.
Manual browser validation remains **NOT TESTED**. No backend, database, account/auth, remote API,
tracking or runtime dependency was introduced. Remaining proposed expansions: **P14 Research &
Technical Documentation** (useful websites/blogs/documentation platforms/standards organizations/
resource infrastructures; no individual articles/publications) and **P15 Advanced Software
Development & Infrastructure** (compilers/toolchains/build/distributed/storage/filesystems/OS
internals/formal methods); broad Mathematics & Scientific Computing is withdrawn/not reintroduced;
technical refactor remains deferred/not started. **Historical P13 record; superseded by the completed P14 expansion (§1.1.15 and `ROADMAP.md` §2.7.4).**

### 1.1.15 Research & Technical Documentation catalogue (Library Expansion P14)

P14 added **136 new durable resources** (136 entries, 0 new components) while preserving the
resource-not-publication rule: every entry catalogues an organization, portal, platform,
institution, infrastructure, tool or editorial publication as a whole, not an individual article,
paper, post, book, tutorial, video or talk. The Library now has **2,617 entries** (2,354 resources,
263 components), 2,624 JSON files, 3,239 unique tags (18,110 tag instances), 7,848 source entries
(7,691 unique URLs), **14,765 navigable relations** (+11 descriptive-only), **2,765 reverse-index
targets** and **403 unresolved legacy pairs/385 IDs**. All 136 new entries are active; categories:
Website (105), Application (19), Web Service (10), Standard (2); types: website (105), application
(19), service (10), standard (1), framework (1).

| P14 resource group | New entries | Representative resources |
| --- | ---: | --- |
| Standards organizations & open-source foundations | 26 | ISO, IEC, IEEE SA, ANSI, Ecma International, OASIS Open, Unicode Consortium, OGC, Khronos Group, PCI-SIG, USB-IF, JEDEC, SAE International, FIDO Alliance, OpenID Foundation, OSI, Linux Foundation, Apache, Eclipse, OpenJS, CNCF, FSF, PSF, Rust Foundation, CVE Program, SPDX |
| Official technical documentation ecosystems | 25 | TypeScript, Node.js, PHP, Ruby, PostgreSQL, SQLite, Redis, nginx, Git, Linux Kernel, GNU Manuals, Debian, freedesktop.org, Swift, Kotlin, Julia, R, Docker, Kubernetes, GitHub, Firefox Source Docs, Chromium, Cloudflare, GitLab, Deno |
| Research institutions & laboratories | 15 | MIT CSAIL, Berkeley AI Research, Microsoft Research, Google Research, Google DeepMind, OpenAI Research, Allen Institute for AI, MITRE, CMU SEI, Inria, Max Planck Institute for Informatics, IBM Research, Nokia Bell Labs, Alan Turing Institute, Mila |
| Research & scholarly knowledge infrastructures | 18 | OpenAlex, Crossref, DataCite, ORCID, ROR, DOAJ, CORE, BASE, OpenAIRE, FAIRsharing, re3data, PubMed, bioRxiv, Software Heritage, Wikidata, NASA NTRS, OSTI, CORDIS |
| Documentation & knowledge-management tools | 23 | Mermaid, PlantUML, Graphviz, Vale, Antora, Asciidoctor, Docutils, MyST Markdown, JSDoc, Redoc, DITA-OT, Diátaxis, Write the Docs, The Good Docs Project, MediaWiki, BookStack, Wiki.js, Zotero, JabRef, Zettlr, Logseq, TiddlyWiki, Binder |
| Educational platforms | 15 | MIT OpenCourseWare, CS50, edX, Khan Academy, OpenLearn, OpenStax, LibreTexts, The Carpentries, Real Python, Cisco Networking Academy, TryHackMe, CyLab Security Academy, OverTheWire, Nand2Tetris, OSSU |
| Technical editorial platforms | 14 | Cloudflare Blog, Netflix Technology Blog, Uber Engineering Blog, GitHub Engineering Blog, Stripe Engineering Blog, Meta Engineering Blog, Mozilla Hacks, WebKit Blog, Trail of Bits Blog, PortSwigger Research, LWN.net, ACM Queue, CACM, IEEE Spectrum |

**Enrichment and relationships:** 157 existing entries were enriched with the `research-documentation`
umbrella and meaningful relationships; 156 gained new explicit forward links. P14 new entries add
**748** outgoing relations and enrichment adds **262**; navigable relations rose 13,755→14,765 and
the reverse index 2,624→2,765 targets. Links connect standards bodies to governed standards,
documentation portals to technologies, institutions to outputs, scholarly infrastructures to
repositories/identifiers, educational platforms to subjects, editorial platforms to domains and
documentation tools to formats/workflows. Zero new unresolved targets.

**Taxonomy:** no new categories, types, statuses or component types. Reused existing tags plus one
umbrella tag `research-documentation` and nine reusable domain tags (`technical-blog`,
`research-institution`, `open-educational-resources`, `scholarly-communication`, `open-access`,
`documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`); other descriptive
needs were normalized onto the existing tag vocabulary. Library totals: 3,239 unique tags (18,110
tag instances), 10 categories, 12 types, 5 statuses (4 used) and 121 component_type values.

**Sources/validation:** 272 new source entries (2 distinct official HTTPS sources for every new
entry; 271 unique URLs because `acm.org` is shared by ACM Queue and CACM). New-source sweep: 253 HTTP
200, 3 HTTP 202 challenge responses (IEC ×2, IEEE), 14 HTTP 403 bot-protected endpoints (ISO ×2,
ANSI ×2, MITRE ×2, Alan Turing Institute ×2, OpenLearn ×2, Netflix Technology Blog, ACM Queue, CACM,
`acm.org`), and 1 HTTP 429 rate-limited `ror.org`; some endpoints resolved via curl UA fallback and
alternate official ROR documentation URLs returned 200; no 404s or connection errors were observed.
HTTP status and UA fallback are not full content verification; manual browser validation remains
**NOT TESTED**. CyLab Security Academy reflects the official picoCTF→CyLab rebrand. `validate-library.py`
exit 0 (2,617 entries, 263 components, 0 errors, 44 warnings, 403/385 unresolved unchanged, 0 duplicate
names), reverse index 2,765 targets, `validate-tracks.py` exit 0, scripts unchanged, reproducible
2,617-entry shells, language guard `CONFORME` 2,617/2,617, syntax and `git diff --check` clean. No
backend/database/account/auth/remote-API/tracking/runtime dependency was added. **Next proposed
expansion: P15 Advanced Software Development & Infrastructure** (compilers, toolchains, build
systems, distributed systems, storage systems, filesystems, OS internals, formal methods and
advanced software engineering); broad Mathematics & Scientific Computing remains withdrawn and the
technical refactor remains deferred/not started. **Historical P14 record; superseded by the completed P15 expansion (§1.1.16 and `ROADMAP.md` §2.7.5).**

### 1.1.16 Advanced Software Development & Infrastructure catalogue (Library Expansion P15)

P15 added **127 new durable resources** (110 resources, 17 components) across the nine requested
subject areas, organized into seven authoring groups below. The Library now has **2,744 entries**
(2,464 resources, 280 components), 2,751 JSON files, ~19.6 MB, **3,241 unique tags** (19,132 tag
instances), **8,102 source entries** (7,945 unique URLs), **15,697 navigable relations** (+11
descriptive-only), **2,897 reverse-index targets** and **403 unresolved legacy pairs/385 IDs**.
All 127 new entries are active. Categories: Application (77), Component (17), Standard (16: 14
standard + 2 framework), Website (16) and Operating System (1); types: application (77), component
(17), website (16), standard (14), framework (2) and operating_system (1).

| P15 authoring group / areas covered | New entries | Representative resources |
| --- | ---: | --- |
| Compiler engineering and language toolchains (A/B) | 17 | MLIR, Cranelift, ANTLR 4, Tree-sitter, GNU Flex, GNU Bison, GNU Binutils, Mold, Binaryen, wasm-tools, Capstone, libffi, wasm-bindgen, Itanium C++ ABI, ELF, DWARF, WASI |
| Build systems and reproducible builds (C) | 13 | SCons, Waf, just, sccache, ccache, BuildKit, Reproducible Builds, in-toto, diffoscope, BitBake, Buildroot, Dune, GN |
| Distributed systems engineering (D) | 18 | Raft, etcd, Apache ZooKeeper, HashiCorp Consul, HashiCorp Nomad, Dapr, Envoy, Istio, Linkerd, TiKV, OpenRaft, HashiCorp Raft, Jepsen, Microservices.io, CloudEvents, Apache BookKeeper, Akka, Microsoft Orleans |
| Storage systems and filesystem engineering (E/F) | 22 | Ceph, GlusterFS, Lustre, MinIO, SeaweedFS, Samba, NFSv4, NVM Express, nvme-cli, fio, smartmontools, mdadm, LVM2, FUSE, ext4, XFS, F2FS, NTFS3, APFS, exFAT, Restic, BorgBackup |
| Operating-system internals (G) | 13 | eBPF, BCC, OSDev Wiki, xv6, Xen, Firecracker, runc, containerd, Open Container Initiative, coreboot, U-Boot, drgn, SystemTap |
| Formal methods and software verification (H) | 20 | TLA+, Alloy, Rocq Prover, Lean, Isabelle, Dafny, SPIN, CBMC, Frama-C, Z3, CVC5, Why3, Boogie, seL4, angr, KLEE, Apalache, F*, Verus, Kani |
| Advanced software engineering (I) | 24 | OpenAPI Specification, AsyncAPI, GraphQL, gRPC, Protocol Buffers, SemVer, Conventional Commits, Twelve-Factor App, C4 model, arc42, ADRs, Google Engineering Practices, Google SRE, Infer, Stryker, Chaos Mesh, Toxiproxy, Loom, herdtools7, OpenSSF Best Practices Badge, CycloneDX, REUSE, NIST SSDF, SEI CERT Coding Standards |

**Enrichment and relationships:** 121 existing entries were enriched with the `software-infrastructure`
umbrella and 256 added relations. P15 new entries add **676** outgoing relations and enrichment adds
**256**; navigable relations rose 14,765→15,697 and the reverse index 2,765→2,897 targets. Links
connect compilers/toolchains to standards, formats and runtimes; build tools to reproducibility,
caches and supply-chain anchors; distributed systems to consensus, messaging, service mesh and
observability; storage/filesystems to kernel, backup and hardware anchors; OS internals to
virtualization, containers and tracing; formal methods to specs/solvers and systems anchors; and
advanced engineering resources to API, architecture, testing, reliability and supply-chain anchors.
Zero new unresolved targets.

**Taxonomy and metadata:** no new categories, types, statuses or component types. Added only two
reusable tags: umbrella `software-infrastructure` and `binary-format`; all other descriptive tags
normalized onto the existing vocabulary. 17 new components reuse existing `component_type` values
(`filesystem` 5, `library` 3, `compiler_framework` 2, `hypervisor` 2, `container_engine` 2,
`toolchain` 1, `kernel` 1, `testing_library` 1). Verified licence/platform metadata was added to
10 P15-relevant legacy anchors (btrfs, busybox, gcc, glibc, grub, kvm, linux-kernel, podman,
systemd-boot, zfs), reducing missing metadata from 71→61 licences and 87→77 platforms.

**Sources and validation:** 254 new source entries (254 unique HTTPS URLs; exactly two distinct
sources per entry). Final source sweep: 252 HTTP 200 (244 direct Firefox-UA + 8 curl-UA fallback for
sourceware.org/dwarfstd.org bot filtering), 2 HTTP 403 bot-protected OSDev Wiki URLs, no
404/429/202/connection errors. `xfs.org` showed intermittent 000/301/200 responses and was replaced
by the stable official `git.kernel.org` XFS documentation repository. HTTP status and UA fallback
are not full content verification. `validate-library.py` exit 0 (2,744 entries, 280 components,
0 errors, 44 warnings, 403/385 unresolved unchanged, 0 duplicate names); reverse index 2,897 targets;
`validate-tracks.py` exit 0 (0 warnings/errors, Tracks unchanged); `build-pages.py` reproduced six
shells with count 2,744; `check-language.js --titles` `CONFORME` 2,744/2,744 (0 detections, 40/40
labels); syntax checks and `git diff --check` clean. Manual browser validation remains **NOT TESTED**.
P15 was the final currently planned expansion: no P16 or technical refactor has begun; a separate
final Library-wide audit is recommended next.

### 1.2 Tracks content

| Item | File | Size | Blocks | Notes |
| --- | --- | --- | --- | --- |
| Track manifest | `data/tracks/index.json` | — | — | 6 entries, 53 lesson entries; 5 tracks and 52 lessons are public, the widget lab is development-only |
| Digital Fundamentals / Understanding the Digital World | `data/tracks/digital-fundamentals/hardware-and-software.json` | 13.8 KB | 34 | ~1,400 words; choice + matching |
| Digital Fundamentals / How Computers Work | `data/tracks/digital-fundamentals/how-computers-work.json` | 18.2 KB | 41 | ~1,750 words; matching + choice + fill-in |
| Digital Fundamentals / Understanding Operating Systems | `data/tracks/digital-fundamentals/understanding-operating-systems.json` | 17.7 KB | 40 | ~1,550 words; choice + matching + fill-in |
| Digital Fundamentals / Understanding the Internet | `data/tracks/digital-fundamentals/understanding-the-internet.json` | 17.5 KB | 40 | ~1,750 words; ordering + matching + text input |
| Digital Fundamentals / Understanding the Web | `data/tracks/digital-fundamentals/understanding-the-web.json` | 19.4 KB | 44 | ~1,830 words; ordering + choice + fill-in |
| Digital Fundamentals / Digital Security and Privacy Foundations | `data/tracks/digital-fundamentals/digital-security-and-privacy.json` | 20.3 KB | 47 | ~1,990 words; choice + matching + text input |
| Programming / What Is Programming? | `data/tracks/programming/what-is-programming.json` | 15.4 KB | 41 | 5 exercises; algorithms, first Python program, sources |
| Programming / Variables | `data/tracks/programming/variables.json` | 14.8 KB | 44 | 5 exercises; assignment, reassignment, naming |
| Programming / Values, Types and Expressions | `data/tracks/programming/values-types-expressions.json` | 16.7 KB | 51 | 5 exercises; core types, operators, f-strings |
| Programming / Decisions and Logic | `data/tracks/programming/decisions-and-logic.json` | 16.4 KB | 45 | 6 exercises; boolean logic and branches |
| Programming / Loops and Repetition | `data/tracks/programming/loops-and-repetition.json` | 16.8 KB | 48 | 5 exercises; for/while, accumulators |
| Programming / Functions and Reuse | `data/tracks/programming/functions-and-reuse.json` | 16.8 KB | 45 | 6 exercises; parameters, return, scope |
| Programming / Lists and Sequences | `data/tracks/programming/lists-and-sequences.json` | 15.6 KB | 47 | 5 exercises; mutation, slicing, aliases |
| Programming / Dictionaries and Structured Data | `data/tracks/programming/dictionaries-and-structured-data.json` | 16.8 KB | 44 | 5 exercises; lookup, nesting, JSON |
| Programming / Errors and Validation | `data/tracks/programming/errors-and-validation.json` | 18.5 KB | 42 | 6 exercises; tracebacks, try/except |
| Programming / Debugging and Testing | `data/tracks/programming/debugging-and-testing.json` | 17.2 KB | 41 | 6 exercises; debug loop, assertions |
| Programming / Files and Modules | `data/tracks/programming/files-and-modules.json` | 18.5 KB | 45 | 6 exercises; paths, JSON files, imports |
| Programming / Building a Small Python Program | `data/tracks/programming/programming-project.json` | 21.3 KB | 38 | 5 exercises; Study Session Log brief and rubric |
| Operating Systems & Linux / Operating Systems Overview | `data/tracks/operating-systems-linux/operating-systems-overview.json` | 20.6 KB | 38 | 6 exercises; OS responsibilities, distributions, boot-to-app path |
| Operating Systems & Linux / Kernel and System Calls | `data/tracks/operating-systems-linux/kernel-and-system-calls.json` | 22.3 KB | 43 | 6 exercises; modes, calls, libraries, drivers |
| Operating Systems & Linux / Processes and Scheduling | `data/tracks/operating-systems-linux/processes-and-scheduling.json` | 23.5 KB | 48 | 6 exercises; states, signals, jobs, inspection |
| Operating Systems & Linux / Threads and Concurrency | `data/tracks/operating-systems-linux/threads-and-concurrency.json` | 22.5 KB | 47 | 6 exercises; races, mutexes, deadlocks |
| Operating Systems & Linux / Memory Management | `data/tracks/operating-systems-linux/memory-management.json` | 24.5 KB | 45 | 6 exercises; paging, faults, inspection |
| Operating Systems & Linux / Filesystems and Storage | `data/tracks/operating-systems-linux/filesystems-and-storage.json` | 27.1 KB | 51 | 7 exercises; inodes, links, mounts, df/du |
| Operating Systems & Linux / Users, Groups and Permissions | `data/tracks/operating-systems-linux/users-groups-and-permissions.json` | 25.1 KB | 53 | 6 exercises; mode bits, octal, umask, sudo |
| Operating Systems & Linux / Shell and Command Line | `data/tracks/operating-systems-linux/shell-and-command-line.json` | 25.4 KB | 53 | 6 exercises; quoting, pipes, scripts |
| Operating Systems & Linux / Packages and Software Management | `data/tracks/operating-systems-linux/packages-and-software-management.json` | 28.5 KB | 45 | 7 exercises; APT/DNF/Zypper/pacman/apk, trust |
| Operating Systems & Linux / Services and Boot | `data/tracks/operating-systems-linux/services-and-boot.json` | 28.2 KB | 47 | 7 exercises; boot, init, systemctl, journals |
| Operating Systems & Linux / Administration and Troubleshooting | `data/tracks/operating-systems-linux/administration-and-troubleshooting.json` | 29.0 KB | 44 | 7 exercises; logs, resources, runbooks |
| Operating Systems & Linux / Linux System Workshop | `data/tracks/operating-systems-linux/linux-system-workshop.json` | 31.5 KB | 43 | 6 exercises; workspace runbook project and rubric |
| Computer Networking / Network Fundamentals | `data/tracks/computer-networking/network-fundamentals.json` | 24.5 KB | 43 | 6 exercises; layers, encapsulation, OSI vs TCP/IP, performance |
| Computer Networking / Topologies, Devices and Media | `data/tracks/computer-networking/topologies-devices-and-media.json` | 26.3 KB | 40 | 6 exercises; topologies, media, switch/router/AP roles, domains |
| Computer Networking / Ethernet and Data Link | `data/tracks/computer-networking/ethernet-and-data-link.json` | 23.1 KB | 40 | 6 exercises; frames, MAC, switching, ARP, MTU |
| Computer Networking / IPv4 Addressing and Subnets | `data/tracks/computer-networking/ipv4-addressing-and-subnets.json` | 23.0 KB | 40 | 7 exercises; binary, CIDR, network/broadcast,/26 plans, VLSM |
| Computer Networking / IPv6 and Address Planning | `data/tracks/computer-networking/ipv6-and-address-planning.json` | 23.1 KB | 40 | 6 exercises; notation, address types, /64 plans, NDP/SLAAC |
| Computer Networking / Routing and Gateways | `data/tracks/computer-networking/routing-and-gateways.json` | 26.4 KB | 44 | 7 exercises; routing tables, longest-prefix, TTL, IGP/BGP roles |
| Computer Networking / TCP, UDP and Ports | `data/tracks/computer-networking/tcp-udp-and-ports.json` | 27.7 KB | 40 | 7 exercises; ports/sockets, handshake, TCP vs UDP, QUIC/TLS context |
| Computer Networking / DNS and Naming | `data/tracks/computer-networking/dns-and-naming.json` | 28.6 KB | 43 | 7 exercises; hierarchy, resolvers, records, TTL, DNSSEC/DoH |
| Computer Networking / DHCP, NAT and Network Services | `data/tracks/computer-networking/dhcp-nat-and-network-services.json` | 26.9 KB | 41 | 7 exercises; DORA, leases, PAT, NTP, proxies |
| Computer Networking / Encryption and Secure Network Connections | `data/tracks/computer-networking/encryption-and-secure-connections.json` | 34.1 KB | 45 | 7 exercises; TLS/certificates, VPN/firewall boundaries, segmentation |
| Computer Networking / Network Troubleshooting | `data/tracks/computer-networking/network-troubleshooting.json` | 31.4 KB | 45 | 7 exercises; layered evidence, captures, MTU, incident reporting |
| Computer Networking / Network Design Case Study | `data/tracks/computer-networking/network-design-case-study.json` | 48.4 KB | 56 | 6 exercises; small network design and troubleshooting portfolio |
| Cloud & Infrastructure / Cloud Computing and Service Models | `data/tracks/cloud-infrastructure/cloud-computing-and-service-models.json` | 36.4 KB | 43 | 7 exercises; characteristics, IaaS/PaaS/SaaS, deployment models, shared responsibility |
| Cloud & Infrastructure / Virtualization and Virtual Machines | `data/tracks/cloud-infrastructure/virtualization-and-virtual-machines.json` | 32.3 KB | 37 | 7 exercises; hypervisors, VM lifecycle, isolation, snapshots vs backups |
| Cloud & Infrastructure / Containers and Container Images | `data/tracks/cloud-infrastructure/containers-and-container-images.json` | 34.6 KB | 42 | 7 exercises; namespaces/cgroups, OCI layers/digests, volumes, Containerfile |
| Cloud & Infrastructure / Cloud Networking and Access Control | `data/tracks/cloud-infrastructure/cloud-networking-and-access-control.json` | 40.8 KB | 43 | 8 exercises; VPC/subnets/routes, gateways, security groups, IAM, secrets, metadata |
| Cloud & Infrastructure / Distributed Storage and Backups | `data/tracks/cloud-infrastructure/distributed-storage-and-backups.json` | 38.3 KB | 41 | 7 exercises; block/file/object storage, replication, snapshots, 3-2-1, RPO/RTO |
| Cloud & Infrastructure / Deployment and Infrastructure as Code | `data/tracks/cloud-infrastructure/deployment-and-infrastructure-as-code.json` | 37.6 KB | 41 | 8 exercises; declarative IaC, plan/apply, state, drift, CI/CD, rollback |
| Cloud & Infrastructure / Infrastructure Management and Automation | `data/tracks/cloud-infrastructure/infrastructure-management-and-automation.json` | 37.8 KB | 44 | 7 exercises; inventory, SSH/keys, Ansible, patching, runbooks, blast radius |
| Cloud & Infrastructure / Monitoring, Logging and Observability | `data/tracks/cloud-infrastructure/monitoring-logging-and-observability.json` | 39.7 KB | 46 | 8 exercises; logs/metrics/traces, health checks, SLIs/SLOs, error budgets, alerts |
| Cloud & Infrastructure / Reliability, Scaling and Cost | `data/tracks/cloud-infrastructure/reliability-scaling-and-cost.json` | 44.5 KB | 43 | 8 exercises; availability, failure domains, scaling, capacity, FinOps/cost math |
| Cloud & Infrastructure / Cloud Infrastructure Capstone | `data/tracks/cloud-infrastructure/cloud-infrastructure-capstone.json` | 82.0 KB | 66 | 8 exercises; provider-neutral deployment architecture project and rubric |
| Widget Laboratory (dev) | `data/tracks/lab/widget-laboratory.json` | 28,099 B | 63 | 25 sections, every widget, **not a lesson**; marked `development: true` and hidden from the public list |

Digital Fundamentals uses headings, text, lists, definitions, tables, callouts, code, steps,
accordions, tabs and exercises. Programming Foundations adds all five exercise types, worked Python
examples, official lesson sources, a complete project brief and optional extensions (65 exercises
across 12 lessons). Operating Systems & Linux adds 76 exercises across 12 lessons, practical Bash
examples, explicit safe/modifying command guidance and the Linux System Workshop runbook project.
Computer Networking adds 79 exercises across 12 lessons, worked subnet/IPv6/routing/DNS/DHCP/TLS
examples, read-only versus authorised-lab command guidance, safe capture boundaries and the Small
Network Design and Troubleshooting Portfolio. Cloud & Infrastructure adds 75 exercises across 10
lessons, provider-neutral infrastructure examples, read-only versus local-lab/conceptual guidance,
official sources and the Cloud Infrastructure Capstone. All five exercise types appear across all
five public Tracks (312 exercises total).

**Tracks curriculum and Cloud & Infrastructure implementation (2026-12-16):** `TRACKS-CURRICULUM.md` defines the
definitive 13-Track, 144-lesson curriculum. Public implementation now contains Digital Fundamentals
(6 lessons), Programming Foundations (12 lessons, 65 exercises and the Study Session Log project),
Operating Systems & Linux (12 lessons, 76 exercises and the Linux System Workshop runbook project),
Computer Networking (12 lessons, 79 exercises and the Small Network Design and Troubleshooting
Portfolio) and Cloud & Infrastructure (10 lessons, 75 exercises and the provider-neutral Cloud
Infrastructure Capstone), for 52 implemented lessons across 5 public Tracks; the hidden widget
laboratory remains outside the public list. Eight Tracks are planned: Algorithms & Data Structures,
Computer Architecture & Digital Systems, Web Development, Software Engineering, Data & Databases,
Cybersecurity & Privacy, Artificial Intelligence Foundations and Electronics & Embedded Systems. The
Python, GNU Bash, TCP/IP and DHCP Library gaps identified by the curriculum were addressed with
`data/library/python.json`, `data/library/bash.json`, `data/library/tcp-ip.json` and
`data/library/dhcp.json`; Cloud & Infrastructure added sourced `data/library/opentofu.json`,
`data/library/kubernetes.json`, `data/library/ansible.json` and `data/library/prometheus.json`.
Library Expansion P1 then added 383 Development & Programming entries across 15 subcategories (see
§1.1.1), including HTML/CSS/JavaScript, Rust/Go/Python tooling, editors/IDEs, forges, package/build
tools, testing/debugging, API/database tools, documentation, collaboration, CI/CD and learning
platforms. Remaining recommendations (SQL/database-specific tools, AI/ML and
electronics/microcontrollers) are future work only.

**Course integration notes**

- Library links used: `android-aosp`, `bind-9`, `cloudflare-1-1-1-1`, `curl`, `debian`,
  `google-public-dns`, `ios`, `lets-encrypt`, `macos`, `mozilla-firefox`, `rocky-linux`,
  `tor-browser`, `windows`, plus `python`, `git` and `archivebox` in Programming Foundations;
  Operating Systems & Linux uses the Linux/distribution/component references (`linux-kernel`, `glibc`,
  `musl`, `systemd`, `openrc`, `runit`, `sysvinit`, `systemd-boot`, `grub`, `dracut`, `elogind`,
  `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `flatpak`, `snapd`, `rpm-ostree`, `apparmor`,
  `selinux`, `firewalld`, `cockpit`, `btrfs`, `zfs`, `bash`, `busybox`, `openssh`, `debian`, `ubuntu`,
  `fedora`, `arch-linux`, `alpine-linux`, `nixos`, `freebsd`, `kvm`, `podman`); Computer Networking
  uses network/service/protocol references (`http`, `tls`, `dns`, `curl`, `wireshark`, `openssh`,
  `firewalld`, `nginx`, `openwrt`, `opnsense`, `pfsense`, `vyos`, `unbound`, `bind-9`, `pi-hole`,
  `nextdns`, `cloudflare-1-1-1-1`, `google-public-dns`, `quad9`, `lets-encrypt`, `certbot`,
  `tor-daemon`, `tor-browser`, `tcp-ip`, `dhcp`); Cloud & Infrastructure uses virtualization,
  container, service, storage and observability references (`proxmox-ve`, `kvm`, `bhyve`, `podman`,
  `systemd`, `nginx`, `tls`, `firewalld`, `openssh`, `zfs`, `btrfs`, `truenas`, `openmediavault`,
  `debian`, `ubuntu`, `alpine-linux`, `busybox`, `cockpit`, `git`, `apparmor`, `selinux`, `nextdns`,
  `fastmail`, `proton-mail`, `common-crawl`, `archivebox`, `opentofu`, `kubernetes`, `ansible`,
  `prometheus`), plus the Library catalog.
- External sources used: RFC 1034, RFC 8200, RFC 8446, RFC 9110, MDN HTTP/TLS pages, the NIST
  glossary, OWASP Top 10; official Python documentation/tutorial/PEP 8/`json`/`unittest`/`pathlib`;
  Linux kernel documentation, Linux man-pages, systemd manual pages, Debian/Fedora/Ubuntu
  documentation, Arch Wiki, GNU Bash/Coreutils/GRUB manuals, Btrfs and OpenZFS documentation;
  Computer Networking adds IETF RFCs (including 768, 791, 792, 826, 1034/1035, 1122, 1812, 1918,
  2131/2132, 4033, 4193, 4271, 4291, 4861, 5280, 5737, 5905, 6335, 8200, 8415, 8446, 8484, 8499,
  9000), IANA port/address registries, Linux man-pages/kernel docs, Wireshark User's Guide, BIND,
  OpenWrt/OPNsense/pfSense/VyOS, nginx, Let's Encrypt, WireGuard and Cloudflare documentation;
  Cloud & Infrastructure adds NIST SP 800-145/146/125/207/34/209, AWS Well-Architected and
  Azure/Google Cloud architecture/shared-responsibility/IAM/VPC references (examples labelled),
  KVM/libvirt/QEMU/Proxmox/FreeBSD virtualization docs, OCI/Podman/Linux namespaces/cgroups,
  Kubernetes, OpenTofu, Ansible, Prometheus, OpenTelemetry, Google SRE, OpenZFS/Btrfs and SQLite
  backup/integrity documentation.
- Content limitations: no custom diagrams in most lessons; some explanations are deliberately
  simplified and flagged in callouts. Progress and completion are not stored. Digital Fundamentals,
  Programming Foundations, Operating Systems & Linux, Computer Networking and Cloud & Infrastructure
  are complete with project/workshop/design-portfolio/architecture briefs; eight curriculum Tracks
  remain planned.

### 1.3 Design and editorial material

- `TRACKS-WIDGET-DESIGN.md` — ~50 KB, frozen widget specification, binding decisions D1–D6,
  widget rationale, rejection list and implementation notes. The documented widgets are implemented.
- `TRACKS-CURRICULUM.md` — definitive curriculum architecture: 13 Tracks, 144 lesson outlines,
  prerequisites/relationships, shared concept map, final projects and Library integration.
- `DEVELOPMENT.md` — Library contribution workflow, `SECTION_TITLES` procedure, component-role
  conventions, relation-key rules, local server guidance, language-guard procedure.
- `README.md` — project introduction and detailed Library schema/editorial rules.
- `AUDIT.md`, `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `ROADMAP.md` — created during this audit.

---

## 2. Images, media and visual assets

| Asset | Path | Use |
| --- | --- | --- |
| Favicon | `assets/icon/icon.png` | Injected by the base bootstrap in every shell. |
| Working-directory diagram | `data/tracks/lab/media/working-directory.svg` | Used by the widget laboratory image block; demonstrates lesson-relative media. |

There are **no photographs, illustrations, icon fonts or logo image files**. The brand mark, Discord
icon and interaction markers are inline SVG or text. This is deliberate: no icon library and no image
request beyond the favicon.

`_library-preview.html` is a 61 KB standalone design preview with its own embedded CSS. It is not
linked from the site and is not generated by `build-pages.py`. It duplicates the design system and
should be treated as a historical artifact.

---

## 3. Reusable code components

### CSS

- One design system in `assets/css/vern.css`: tokens, complete dark/light themes, layout, shared
  shell, actions, home routes/method, compact catalog rows and filters, semantic category/status
  mappings, resource reading layout, About/Tools/error components, and integrated Tracks
  lesson/widget/exercise styles.
- Reusable classes include `.wrap`, `.page`, `.stack`, `.action`, `.kicker`, `.section-label`,
  `.page-heading`, `.home-*`, `.catalog-*`, `.catalog-row`, `.catalog-active`, `.active-filter`,
  `.chip--category`, `.chip--status`, `.resource__*`, `.resource-toc`, `.error-panel`, `.cards`,
  `.card`, `.badge`, `.pill-row`, `.btn`, `.icon-btn`, `.prose`, `.block`, `.field`, `.ref`,
  `.codeblock`, `.table-wrap`, `.callout`, `.accordion`, `.tabs`, `.steps`, `.exercise`, `.choice`,
  `.fill-blank`, `.matching`, `.ordering`, `.lesson-nav`, `.lesson__position`.

### JavaScript

| Module | Reusable capability |
| --- | --- |
| `vern-ui.js` | Mobile nav toggle, theme toggle, sticky-header scroll state. |
| `library-catalog.js` | Data loading, in-memory search/filter/sort, chip filters, removable active filters, empty state. |
| `library-builder.js` | Generic JSON-to-DOM renderer, schema validation, safe URL handling, reference resolution. |
| `tracks-router.js` | Hash parsing and validation. |
| `tracks-data.js` | Index/lesson loading, normalisation, promise cache, retry. |
| `tracks-renderer.js` | 17 block types, 5 exercise widgets, answer normalisation/comparison, accessible interactions, presentation-only lesson position/pager. |
| `tracks-app.js` | Async render orchestration, stale-render guard, focus management, error views. |

All are plain ES5-compatible scripts attached to `window`; no module loader or bundler.

### Shared patterns worth reusing

- `el(tag, { text, className, attrs, children })` DOM helper (duplicated in three modules).
- `safeUrl` / `safeHref` scheme allow-lists.
- `humanize(key)` for section/field headings.
- `fold(value)` for diacritic-insensitive search.
- Data-shape dispatch (`content` objects) and block-type dispatch (lessons).
- `.status` loading text, `.error` error box, `.note` empty state.
- Renderer-controlled DOM IDs (`ex-1`, `ex-2` …) so authored IDs never collide.

---

## 4. Scripts and developer tools

| Script | Language | Purpose | Safe to run? |
| --- | --- | --- | --- |
| `scripts/build-pages.py` | Python 3 | Regenerate the six HTML shells. | Writes generated files (intended). |
| `scripts/dev-server.py` | Python 3 | Local server + `/library/{id}/` rewrite. | Yes. |
| `scripts/start-dev.sh` | POSIX shell | Launcher with Python detection and port preflight. | Yes. |
| `scripts/diagnose.py` | Python 3 | Identify server and test routes. | Yes, read-only. |
| `scripts/check-language.js` | Node (stdlib only) | Render every resource and scan for French markers. | Yes, read-only and hash-verified. |
| `scripts/validate-library.py` | Python 3 | Validate Library JSON, schema, catalog coverage, references, reverse links, URL formats and internal routes. | Yes, read-only. |
| `scripts/validate-tracks.py` | Python 3 | Validate Tracks manifest, IDs/order, lesson files, supported blocks/containers, exercises, provenance, Library links and local media. | Yes, read-only. |
| `scripts/build-library-relations.py` | Python 3 | Regenerate the derived `data/library/_relations.json` backlink index. | Writes generated index (intended). |

No package manifest, lockfile, test runner, linter config or CI workflow exists.

---

## 5. Libraries and external dependencies

### Runtime

- **None** (no JS framework, no utility library, no icon library, no CDN script).
- **Google Fonts** stylesheet and font files for Inter and JetBrains Mono — the only third-party
  runtime service.
  System font fallbacks are declared.
- **Discord** invite and GitHub links are outbound links, not loaded resources.

### Development

- Python 3 (standard library only).
- Node.js (standard library only, for `check-language.js`).
- No npm packages.

### External references in content

The Library JSON contains 15,296 external URL references from `sources` and `links` (8,166 unique URLs). The most
frequent hosts are:

```
github.com                 3,698
raw.githubusercontent.com    332
learn.microsoft.com          103
distrowatch.com               78
api.github.com                68
www.w3.org                    62
developer.mozilla.org         61
www.iso.org                   60
gitlab.com                    55
www.jetbrains.com             52
```

These are citations, not runtime dependencies. No link-rot check is currently automated.

---

## 6. Content formats and schemas already defined

- **Library resource schema:** required/optional fields, nested `content`, reference cards,
  variants, links, articles, sources, and `component_type` for component entries (see `README.md`
  §5–§9). Categories and technical types are separate controlled vocabularies in
  `scripts/validate-library.py`.
- **Library section-key vocabulary:** 40 approved English headings in `SECTION_TITLES`, plus a
  humanising fallback.
- **Tracks manifest schema:** `tracks[] → { id, name, description, order, lessons[] }`, where each
  lesson has `{ id, title, description, order, file }`.
- **Lesson schema:** 17 block/widget types, inline union, exercise answer semantics, container
  nesting tiers, optional `schema_version`, lesson-level `sources` and block `source_ref` (see
  `TRACKS-WIDGET-DESIGN.md`); validated by `scripts/validate-tracks.py`.
- **Type accents:** semantic category/status colour attributes with neutral fallback.
- **Categories:** 10 fixed catalog categories (`Operating System`, `Application`, `Browser`, `Extension`, `Website`, `Web Service`, `Web Tool`, `Web Technology`, `Standard`, `Component`).

---

## 7. Gaps in the resource base

1. **Learning content**, not rendering capability, remains the largest gap: Digital Fundamentals,
   Programming Foundations, Operating Systems & Linux, Computer Networking and Cloud & Infrastructure
   are complete (52 lessons), but eight curriculum Tracks are planned.
2. **Library coverage gaps after P15:** P15 completed the last currently planned expansion
   (compiler/toolchains, builds/reproducibility, distributed systems, storage/filesystems, OS
   internals, formal methods/verification and advanced software engineering). No P16 is planned.
   A separate final Library-wide audit is recommended next to assess coverage gaps, duplicates,
   unresolved references, missing metadata, legacy HTTP/inaccessible sources, taxonomy, graph
   integrity, catalog loading/performance and compact-index justification, documentation consistency
   and validation limitations. Manual browser/assistive-technology validation for P15 and earlier
   expansions remains untested; backend/account expansion is intentionally out of scope for VERN's
   static architecture. Legacy Library debt remains documented below and is not hidden or
   bulk-deleted.
3. **Exercises** appear across all five public Tracks (312 total: 17 in Digital Fundamentals, 65 in
   Programming Foundations, 76 in Operating Systems & Linux, 79 in Computer Networking and 75 in Cloud
   & Infrastructure); the widget laboratory remains development-only.
4. **Media** is one SVG diagram in the hidden laboratory; most lessons use text, tables and code but
   no custom diagrams.
5. **No progress model** or exported state format exists.
6. **No compact catalog index** exists; the catalog fetches all 2,744 resource documents.
7. **No repository license or formal contribution guide** exists yet.
8. **385 undocumented reference targets** (403 reference pairs) remain in the Library graph (down from
   631 before the component curation), both a gap and a backlog.
