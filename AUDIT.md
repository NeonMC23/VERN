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
