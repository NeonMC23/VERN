# VΞRN — development

## Adding a Library resource

```text
1. Create:
   data/library/firefox.json

2. Add:
   "firefox"
   to LIBRARY_RESOURCES in assets/js/library-catalog.js

3. Push

That's it.
```

Before committing data changes, regenerate derived relationships and run the Library validator:

```bash
python3 scripts/build-library-relations.py
python3 scripts/validate-library.py
```

A technical **component** uses the same schema but sets `category: "Component"`,
`type: "component"` and a lowercase snake_case `component_type` (for example `init_system` or
`web_engine`). Add its ID to `LIBRARY_RESOURCES` like any resource so it appears in the catalog.
Component pages show related components from `relations` and a “Referenced by” list from the
generated `_relations.json` index. Curated components should be reusable technical building blocks
referenced across the corpus, not one-off vendor helpers or stub pages for every dangling reference.

No HTML file, no build step, no GitHub Action. Nothing in the builder has to be touched for a
resource to render: a `content` key missing from `SECTION_TITLES` falls back to the humanised key
name. One optional line in that table is what gives a section an approved English heading.

### Development & Programming catalogue conventions (Library Expansion P1)

The 383 Development & Programming entries added in Library Expansion P1 use the existing schema without new
categories or top-level fields. Each carries the `development` tag plus one canonical subcategory tag:

`programming-languages`, `code-editors`, `integrated-development-environments`,
`source-code-hosting`, `version-control`, `git-clients`, `compilers-and-runtimes`,
`build-and-package-managers`, `debugging-and-code-quality`, `testing-and-software-quality`,
`api-and-database-tools`, `developer-documentation`, `developer-collaboration`, `cicd-automation`,
`developer-learning-and-playgrounds`.

The development relationship graph uses the existing `relations` array with explicit `relation` values to
distinguish direct alternatives, related ecosystem tools, complementary technologies
(`complementary_technology`), integrated components (`part_of`), historical lineage (`fork_of`,
`successor`) and ecosystem roles (`implementation`, `runtime`, `hosting_platform`, `linter`, `extension`). Every new relation targets an existing catalogued ID;
do not introduce unresolved one-off references. Entries normally include at least two official sources
(`sources` with `accessed`) and a `links` object for homepage/documentation/source repository. Discontinued
products (`gitpod`, `jetbrains-fleet`, `jetbrains-space`, `phabricator`) carry a clear `status_note` and must
not be presented as current recommendations.

### Web Development, Browsers & Accessibility conventions (Library Expansion P2)

Library Expansion P2 uses the same schema and existing categories/types without adding top-level fields.
Its entries carry the `development` tag plus one canonical web-subcategory tag (products that genuinely
belong to two subcategories, such as design-to-site builders or visual testing services, may carry both):

`web-frontend-frameworks`, `web-fullstack-frameworks`, `web-backend-frameworks`, `web-cms-platforms`,
`web-browsers`, `web-engines-runtimes`, `web-devtools`, `web-accessibility`, `web-design-tools`,
`web-standards-reference`, `web-build-tooling`, `web-testing-automation`, `web-hosting-deployment`,
`web-extensions`, `web-performance-monitoring`.

Library Expansion P2 added 205 entries and enriched 65 existing entries (plus web-platform cross-links on
JavaScript, TypeScript, HTML, CSS, WebAssembly and HTTP) with the new tags and structured relationships
rather than duplicating them. Library Expansion P3 added 290 entries and enriched 24 existing entries
(15 tagged with P3 subcategories plus 9 relation cross-links) using the database/data/AI tags below.
Library Expansion P4 added 175 entries across the nine creative/media tags below and enriched 20 existing
entries (9 pre-P4 anchors plus 11 earlier P4 entries) with creative cross-tags and relationships. Browser entries
must point to their actual engine (`gecko`, `blink`, `webkit`, `v8`, `spidermonkey`, `javascriptcore`,
`libweb`, `servo`) and must not present Chromium-based browsers as independent rendering engines.
Relationships use the existing `relations` array and canonical `relation` key (`alternative`,
`partial_alternative`, `related`, `complementary_technology`, `part_of`, `successor`, `fork_of` and
ecosystem roles where useful). New entries must include official sources with `last_verified`, at least
two sources where available, accurate licence/hosting metadata and explicit discontinued/maintenance
notes where applicable.

### Data, Databases & AI/ML conventions (Library Expansion P3)

Library Expansion P3 uses the existing schema, categories and technical types without adding top-level
fields. Entries carry the `development` tag plus one canonical P3 subcategory tag (products genuinely
serving two subcategories may carry a second canonical tag where justified):

`database-systems`, `database-clients`, `database-development-tooling`, `data-engineering-etl`,
`data-processing-query`, `data-notebooks`, `business-intelligence-visualization`,
`machine-learning-frameworks`, `ai-development-frameworks`, `local-ai-runtimes`,
`model-serving-inference`, `vector-databases-retrieval`, `model-hubs-datasets`,
`mlops-evaluation-observability`, `data-quality-governance-streaming`.

Existing database clients, SQL, DVC, notebook/IDE entries, observability/OpenTelemetry and related
development entries are enriched with P3 tags and relationships instead of being duplicated. The
relationship graph must respect scope: database engines use different data models/consistency
guarantees and are not all direct alternatives; ORMs, query builders and migration tools have distinct
roles; local runtimes, model managers, desktop UIs, model hubs and serving engines must not be conflated.
Local AI entries must state verified model formats, CPU/GPU/backend support, quantization where
applicable, API compatibility and deployment scope without unsupported hardware or performance claims.
Source-available licences (BSL, Elastic License, custom community licences, Redis tri-licensing, etc.)
must be labelled distinctly from OSI-approved open source, and model/dataset licences recorded separately
where relevant.

### Creative & Media Production conventions (Library Expansion P4)

Library Expansion P4 keeps the existing nine categories, technical types and five status values. It added
175 new entries across creative/media disciplines and enriched 20 existing entries (9 pre-P4 anchors plus
11 earlier P4 entries) rather than duplicating them; the catalogue grew from 1,147 to 1,322 entries
(1,221 resources, 101 components). Creative entries carry the umbrella tag `creative` plus one canonical
P4 discipline tag (or two where a product genuinely spans disciplines):

`creative-image-editing`, `creative-vector-publishing`, `creative-video-production`,
`creative-audio-production`, `creative-3d-rendering`, `creative-animation-pixel-art`,
`creative-streaming-capture`, `creative-assets-resources`, `creative-asset-management`.

**Taxonomy audit decision (2026-12-17):** existing `category` values already describe broad delivery/functional
groups (`Application`, `Website`, `Web Service`, `Component`, `Web Technology`, `Extension`), so
creative software, hosted repositories/services, plugin/component ecosystems and standards are placed
there; a new `Creative`/`Media` category was rejected because it would mix a subject domain with the
existing functional axis, overlap `Application`/`Website`/`Web Service`, require UI colour/filter list
and validator changes, and complicate future cross-domain entries. Existing `type` values cover desktop
applications (`application`), hosted services (`service`), asset websites (`website`), components,
standards and extensions; a speculative `asset_repository` type was rejected because asset repositories
are distribution/business-model classifications better represented by tags and category. Existing
`status` values (`active`, `maintained`, `experimental`, `discontinued`, `deprecated`) were retained:
archived/unmaintained projects use `discontinued` with a `status_note`, early-stage/beta projects use
`experimental`, and stable low-activity tools use `maintained`; adding `archived`/`beta` values was
rejected to avoid breaking validator/UI conventions that already express those distinctions. Tags carry
domain, workflow, format, license/hosting and capability metadata using consistent lowercase hyphenated
terms such as `open-source`, `proprietary`, `self-hosted`, `raw-processing`, `photo-management`,
`desktop-publishing`, `typography`, `color-management`, `nle`, `compositing`, `transcoding`, `daw`,
`midi`, `music-notation`, `3d-modeling`, `sculpting`, `rendering`, `texturing`, `pixel-art`,
`screen-recording`, `asset-repository`, `stock-media`, `sound-effects`, `textures`, `hdri`, `dam` and
`interchange`.

The P4 tag `creative-assets-resources` always documents per-asset licences and distinguishes free
availability from open-source/public-domain permissions; hosted marketplaces, subscription libraries and
per-file community licences must not be described as automatically open or unrestricted.

### Engineering, geospatial and technical standards conventions (Library Expansion P5)

Library Expansion P5 keeps the schema, technical types and five status values, but adds one
functional catalog category: `Standard`. The existing `Web Technology` category had been used for
all `type: "standard"` entries, including non-web specifications such as SQL and TCP/IP; as P5 adds
engineering and geospatial specifications, those seven existing standards were explicitly
reclassified into `Standard` rather than leaving non-web standards mislabelled. Existing
subject-domain categories (`Engineering`, `CAD`, `Electronics`, `Simulation`, `Geospatial`, `GIS`,
`scientific-computing`) were rejected because they mix subject domain with the established
functional/delivery axis and would overlap `Application`, `Component`, `Website` and `Web Service`.
Discipline context is carried by tags, while functional category/type remains Application,
Component, Standard, Website, Web Service or (for RTOSes) Operating System.

Library Expansion P5 added 194 new entries and enriched 13 pre-P5 entries with engineering/geospatial
context and relationships rather than duplicating them; the catalogue grew from 1,322 to 1,516 entries
(1,382 resources, 134 components). P5 entries carry an umbrella tag (`engineering` for
CAD/EDA/embedded/simulation/robotics and `geospatial` for GIS/remote sensing/cartography) plus one
canonical discipline tag (or two where a resource genuinely spans disciplines):

`cad-mechanical-design`, `cad-architecture-bim`, `fabrication-additive-manufacturing`,
`electronics-eda`, `electronics-circuit-simulation`, `embedded-systems`, `fpga-hdl`,
`simulation-fea`, `simulation-cfd`, `simulation-mesh-visualization`, `scientific-numerical-computing`,
`robotics-control-automation`, `gis-geospatial`, `web-mapping`, `remote-sensing-photogrammetry`,
`cartography-surveying`, `engineering-standards-formats`. `simulation-multiphysics` covers coupled
multiphysics/EM/acoustic tools; `simulation-fea`/`simulation-cfd` cover structural/fluid solvers.

Existing taxonomies were audited and retained: existing types already distinguish applications,
components/libraries/SDKs/kernels, standards, frameworks, services, websites and operating systems,
with `component_type` describing kernels/libraries/SDKs/firmware numerically; the five statuses
(`active`, `maintained`, `experimental`, `discontinued`, `deprecated`) already express lifecycle
states such as EOL/discontinued products and stable low-activity tools, so `archived`/`beta` were
not added. The category addition is backward-compatible: validator, fixed category filter, CSS
colour token (`Standard`/indigo), documentation and generated shells were updated together.

### Industrial systems, semiconductor, energy, earth-science and GNSS conventions (Library Expansion P6)

Library Expansion P6 added 155 new entries and enriched 40 pre-P6 entries with tags, context and
cross-domain relationships rather than duplicating them; the catalogue grew from 1,516 to 1,671
entries (1,512 resources, 159 components). P6 made **no new category, type or status changes**: the
functional categories already distinguish applications, components, standards, hosted services and
websites (with `Standard` introduced in P5 covering non-web specifications), existing `protocol`
entries cover industrial/power/earth protocols, `operating_system` continues to cover RTOS/platform
software and the five existing statuses cover lifecycle states. Hardware platforms, device families
and hosted data portals are represented through existing categories/types plus tags and
component-specific `component_type` values (15 new P6 component_type values such as `protocol_stack`,
`pdk`, `power_system_library`, `hydrology_library` and
`scientific_data_format_library`).

P6 entries carry one domain umbrella tag (`enterprise`, `industrial`, `semiconductor`, `energy`,
`earth-science`, or existing `geospatial` for GNSS/surveying and `engineering` for cross-domain data
resources) plus one canonical P6 discipline tag:

`enterprise-databases`, `industrial-automation-control`, `industrial-communications`,
`industrial-cybersecurity`, `semiconductor-eda`, `semiconductor-pdk-manufacturing`,
`energy-power-systems`, `renewable-energy-storage`, `building-energy-simulation`,
`earth-geology-mining`, `hydrology-water-resources`, `gnss-surveying`,
`engineering-data-resources`.

Subject-domain categories (industrial/energy/earth-science/semiconductor), new types and new statuses
were rejected for the same backward-compatibility and functional-axis reasons as P4/P5; existing
`Standard`/`protocol`/`component` types and tags distinguish software, standards, protocols,
libraries, PDKs, commercial tools, open datasets and hosted services. Relationship labels use existing
`alternative`/`related` conventions, with standards/libraries/users linked to their implementation
and workflow ecosystems. Asset/data resources document per-dataset or per-item licences, attribution,
registration and redistribution terms rather than treating free access as open source.

### Artificial intelligence and intelligent-systems conventions (Library Expansion P7)

Library Expansion P7 added 178 new entries and enriched 143 pre-P7 entries with tags and
relationships rather than duplicating them; the catalogue grew from 1,671 to 1,849 entries (1,657
resources, 192 components). P7 made **no new category, type, status, schema or validator changes**:
existing functional categories and types cover AI resources, with `Standard` (introduced by P5) used
for model formats, protocols, standards and governance/reference frameworks, `Component` for model
families and technical building blocks, and `Application`/`Website`/`Web Service` for tools, data
portals and hosted services. The five existing statuses cover active/maintained/experimental/
discontinued/deprecated offerings, and `component_type` carries granular component roles through 15
new values (`audio_model_family`, `deep_learning_framework`, `edge_ai_platform`,
`edge_inference_runtime`, `embedded_kernel_library`, `foundation_model_family`, `gpu_computing_api`,
`gpu_computing_toolkit`, `inference_kernel_library`, `media_io_library`, `model_conversion_library`,
`model_optimization_library`, `tensor_library`, `video_model_family`, `vision_model_family`).

P7 entries carry the `ai` umbrella tag plus one or more canonical AI tags (existing P3 entries were
also enriched with `ai` and relevant canonical tags):

`ai-foundations-models`, `ai-agents-orchestration`, `ai-training-fine-tuning`, `ai-inference-serving`,
`ai-model-formats`, `ai-rag-retrieval`, `ai-computer-vision`, `ai-audio-speech`, `ai-video-multimodal`,
`ai-edge-acceleration`, `ai-evaluation-observability`, `ai-security-governance`, `ai-datasets-research`,
`ai-app-infrastructure`.

Subject-domain categories such as `AI`, `LLM`, `Models`, `Agents` or `Hardware`, new types such as
`model`/`dataset`/`benchmark`/`accelerator`, and new statuses were rejected for the same
functional-axis/backward-compatibility reasons as P4–P6. Model families, model formats, inference
engines, hardware toolchains, benchmark suites, governance frameworks and datasets are distinguished
through category/type, `component_type`, tags, sources and relationships; relationships use existing
`related`/`alternative` conventions, with no new relationship types added. Open-weight models are not
described as OSI open-source software merely because weights are downloadable; software licences,
model/weight licences, dataset terms and hardware support claims are recorded separately and only
when verified. Dataset entries document provenance, consent/privacy, licence and redistribution
restrictions, and standards/governance entries are reference frameworks rather than software tools.
Source URLs use official documentation/repositories (at least two distinct sources per new entry);
dead/unreachable links were replaced with verified official alternatives, renamed projects were
updated and remaining bot-protected or unreachable sources are documented as caveats.

### Life sciences, healthcare and laboratory informatics conventions (Library Expansion P8)

Library Expansion P8 added 177 new entries and enriched 42 pre-P8 entries with tags and
relationships rather than duplicating them; the catalogue grew from 1,849 to 2,026 entries (1,801
resources, 225 components). P8 made **no new category, type, status, schema or validator changes**:
existing functional categories/types cover biomedical resources, with `Standard` for biological/
healthcare formats, DICOM/HL7/terminology/data models, `Component` for bioinformatics/clinical
libraries, model families and toolkits, and `Application`/`Website` for tools, EHR/LIMS platforms,
registries, datasets and repositories. Thirteen new `component_type` values describe specialized
libraries/models/platforms (`bioinformatics_library`, `biomedical_signal_library`,
`biomedical_simulation_framework`, `cheminformatics_library`, `epidemiology_library`,
`instrument_control_library`, `lab_automation_library`, `mass_spectrometry_library`,
`medical_imaging_ai_library`, `medical_imaging_ai_model`, `medical_imaging_library`,
`neuroimaging_library`, `single_cell_library`); P10 added 4 kinds (`nat_traversal_server`, `network_operating_system`, `sip_proxy`, `telephony_platform`).

P8 entries carry `life-science` and/or `healthcare` umbrella tags plus one or more canonical tags
(existing anchors were also enriched with relevant tags):

`bioinformatics-genomics`, `biological-databases`, `lab-informatics`, `medical-imaging`,
`clinical-interoperability`, `healthcare-information-systems`, `public-health-epidemiology`,
`biomedical-engineering`, `life-science-datasets`, `clinical-research-evidence`,
`laboratory-automation`, `scientific-formats`.

Subject-domain categories such as `Biology`, `Medicine`, `Healthcare`, `Genomics` or `Imaging`, new
types such as `dataset`/`registry`/`terminology`, and new statuses were rejected for the same
functional-axis/backward-compatibility reasons as P4–P7. Model/clinical/standards distinctions live in
category/type, `component_type`, tags, content and relationships; existing `related`/`alternative`
relationships were used without adding new relationship types. P8 distinguishes research software from
clinically validated/medical-device software and makes no unsupported regulatory/clinical-validation
claims; medical/clinical software entries include educational-only caveats and do not process patient
data. Dataset entries document provenance, maintainer, access conditions, licences/attribution,
controlled-access/privacy/consent and citation requirements; public accessibility is never treated as
unrestricted reuse. Standards/terminology entries record the responsible organization and licensing/
IP terms (e.g., NEMA DICOM, HL7, SNOMED International, Regenstrief LOINC, WHO, NLM, openEHR, OHDSI,
IHE). Sources use official project documentation/repositories, government/health agencies, standards
organizations and research databases (at least two distinct sources per new entry); bot-protected
official pages are retained only with documented verification caveats and accessible alternatives are
preferred when available.

### Section headings (`SECTION_TITLES`)

`content` keys are structural: they are quoted by the audits under `research/verify/` and the
conformity measure classifies a section by its key name. Headings are display text, produced at
one place in `assets/js/library-builder.js` from a table keyed by section name.

- Key present in `SECTION_TITLES` → the table string is rendered.
- Key absent → `humanize(key)`: underscores become spaces, first letter capitalised, a question
  phrasing gets its mark. That is the historical behaviour, and it raises no error: an
  untranslated key simply shows its humanised name.

Procedure when a heading must be added or changed:

1. add or edit **one** entry in `SECTION_TITLES`, keyed by the exact JSON key (lowercase,
   underscores, ASCII);
2. leave `data/library/*.json` alone: never rename a `content` key to fix a heading, and never
   add a heading field to the data for that purpose;
3. check the syntax (`node --check assets/js/library-builder.js`) and read the rendered heading
   back from the DOM of `/library/{id}/` — a passing build is not a rendered page;
4. remember the entry applies to every resource using that key, and that a new key name can move
   a thematic count in the measure: re-run the measure after adding a resource.

Step 2 is only what makes the resource appear on `/library/`. It is **not**
required for routing: `/library/firefox/` works the moment
`data/library/firefox.json` exists.

The list holds **ids only** — never documentation. Every value shown on a
catalog card is read from that resource's own JSON at runtime.

### Component roles (`operating_system_kernel`, `upstream_base`)

`role` on a `components` entry is a free-form string. There is no enum, no schema and no
automatic check of its value: it is humanised for display and nothing else reads it, so a wrong
role raises no error — it simply states something false on the page. The convention below is
therefore editorial, and it is applied by reading sources, not by trusting a field name.

- `operating_system_kernel` — the kernel the documented system actually runs or ships: a
  software component built or packaged by that system.
- `upstream_base` — a system or base upstream from which the documented system derives. It is
  not the kernel of the documented system, even when that upstream also publishes a kernel.

Four rules follow:

1. An upstream distribution or system is **not** automatically the kernel used by its
   derivative. The kernel of the derivative is whatever that derivative builds or ships.
2. A source tree that bundles the kernel with drivers, libraries and utilities is not a kernel.
   Calling it `operating_system_kernel` requires evidence that the entry designates the kernel
   itself, not the tree that contains it.
3. A `relations` entry (`upstream_base`, `upstream`, `downstream_of`…) neither turns a base into
   a kernel nor settles how a component is classified: the two fields answer different
   questions, and both have to be right.
4. Verify what the component really is — project documentation, build or packaging
   documentation, source repository — before choosing a role. A project name, a repository name
   or a filename is not proof of what the entry designates.

Examples, illustrating the distinction at one point in time rather than acting as a rule of
their own: OmniOS builds its system from its own fork `illumos-omnios`, SmartOS from
`illumos-joyent` (which carries the core kernel, libraries and user commands), while
`illumos-gate` is a source tree that *contains* the kernel alongside drivers and utilities. The
same word can therefore name an upstream base in one context and something of another nature
next to it; only the documentation of the system at hand decides, case by case.

Two prohibitions: never change a role merely to make labels look uniform, and never resolve an
uncertain case by picking a role anyway. When the sources do not settle the question, leave the
uncertainty visible and report it instead of asserting a classification they do not support.

### `operating_system_core` (VΞRN convention)

`operating_system_core` designates the core software set of an operating system: the kernel
together with essential userland components — device drivers, core libraries and system
utilities, for instance — when they are built and treated as one coherent set. It applies to a
source tree or a software set of that nature, and neither to the kernel alone nor to the complete
operating system.

This role is a **classification convention internal to this corpus**, added to close the case that
rule 2 above raises. It is not the official name of a category used by OpenIndiana or illumos: the
sources consulted describe the object in their own words, and no stable official term for it was
found. It must not be presented as an external standard, and it must not be reused for another
kind of object on the strength of its name alone.

How it relates to the roles already in use:

- `kernel` — a kernel, in the corpus's existing usage.
- `operating_system_kernel` — a component that is the kernel of an operating system, per the
  convention above.
- `operating_system_core` — a core set wider than the kernel alone, which may include essential
  userland components.
- `upstream_base` — an upstream system or distribution from which another system derives. It is not
  to be used merely because a source tree happens to be maintained upstream.
- `core_utilities`, `system_libraries` — narrower components; they must not be taken automatically
  for the core software set defined here.
- `build_system` — build infrastructure or a build system; it must not be confused with the product
  or with the source tree it builds.

Example: `openindiana:illumos-gate` applies the convention. The OpenIndiana documentation consulted
describes `illumos-gate` as including the illumos kernel along with many of the device drivers, core
libraries and system utilities, and the build documentation lists it as "Kernel and core userland
components". The entry is therefore `operating_system_core`, not `operating_system_kernel`. This
states nothing about the boundary between `illumos-gate` and `oi-userland`: the sources consulted do
not settle it at the level of individual files.

### Components and relations side by side (`upstream_base`)

A `components` entry describes an element of the documented system, and may describe the base that
system uses. A `relations` entry describes a link between the current resource and another
resource. Both can carry the value `upstream_base`, and that shared value does not make the two
entries interchangeable: the field they belong to is what says which question is answered.

Rule 3 above still applies: the two fields answer different questions, and both have to be right.
Their coexistence in one resource is legitimate when the two entries document different aspects —
for instance a component attesting what the base is for this system, next to a relation pointing to
the upstream resource. Coexistence is not required either: nothing here states that a component
`upstream_base` must be accompanied by a relation of the same value, or the reverse. Neither
direction has been turned into a rule, because the editorial intention behind individual resources
has not been formalised.

**What the current rendering does** — a description of the code as it stands, not a guarantee.
`assets/js/library-builder.js` qualifies every reference card through the same mechanism, reading
`role`, `type` and `relation` in that order and humanising the value it finds. A component and a
relation can therefore both display `Upstream base`. They are nevertheless rendered in two distinct
sections, "Components" and "Related / Alternatives", and a shared label does not by itself mean that
the two entries describe the same object. Nothing here promises that the labels will stay identical,
and nothing here is a compatibility contract. That shared mechanism is display only: `role`, `type`
and `relation` are not interchangeable at the semantic level — see *Relation fields* below.

**References whose target is not documented.** A reference id with no `data/library/<id>.json` is
served without an active link, and its card carries the tooltip `Not documented yet`. That
presentation says nothing about the correctness of the reference: it records that the target
resource does not exist in the corpus. It does not justify creating a resource on its own — a new
library resource follows the usual source-verification and documentation rules above, and is added
because it can be documented, not because a link looks missing.

**Editorial check before contributing.**

1. Verify that the component describes the element it names, and not the upstream system as a whole
   merely because the names coincide.
2. Verify that the relation describes the documented filiation or link, with sources to support it.
3. Ask whether the two entries bring different information. If they do, keeping both is allowed; if
   they do not, the duplication is a reason to go back to the sources, not a reason to delete either
   entry on the spot.
4. Check the ids against `data/library/` and the claims against the sources of the resource itself.
5. Never remove a component or a relation because its label resembles another entry's label.
6. Never rename two ids to make cards clickable before checking the structure and the meaning of
   each entry: pointing an id at an existing resource changes what the page links to.
7. When an ambiguity remains, document it and ask for an arbitration. The rendering cannot settle
   it, and no conclusion is inferred from a label alone.

**What this section does not settle.** It does not say that resources carrying both entries contain
errors; it does not say that every coexistence is correct; it does not describe how the stylesheets
render two similar cards in every context, since the audit behind this section read the rendered
DOM and not the CSS; it does not ask for undocumented targets to be removed or completed; and it
does not settle the relation field names, which are described in *Relation fields* below. On the key
itself the convention is now stated: `relation` is the canonical key, and the entries written with
the historical `type` remain accepted until an explicit decision is taken on whether they are
converted. A key normalisation does not, by itself, justify changing a value. That question is
distinct from this section.

### Relation fields (`relation`, `type`)

A `relations` entry carries its qualifier under a key. Two keys exist in the corpus, and they do not
play the same role.

- `relation` — **the canonical key**. It is what a new entry is written with, and what any later
  normalisation explicitly authorised would use.
- `type` — the historical key for the same qualifier. Entries written with it are still accepted and
  still rendered: their presence is not an error the build can catch, and it is not treated as one
  here. It is not the convention to follow for anything new.

The corpus was not converted in one go, and no schedule is attached to the part that still uses
`type`. Whether those entries are converted is an explicit decision, taken on a named scope and
approved before it is applied. Nothing in this document announces or promises that conversion.

**A key and its value are two different questions.** Renaming a key does not alter the value it
carries, and settles nothing about that value's meaning or validity. Changing a value — mapping a
historical value onto another, reversing the direction of a filiation, merging two near-synonyms —
is a separate editorial decision, taken on sources and explicitly approved. A normalised entry must
be read as "same value, new key", never as "value approved".

**`type` names three different things, and they never meet.** At the top level of a resource, `type`
is a required field of the schema (`operating_system`, `project`…) rendered as the header kicker; it
is current and must be present. Inside a `components` or `relations` entry, `type` is the historical
name of the card qualifier described above. Inside a `sources` entry, `type` names the kind of source
(`documentation`, `repository`…) — a current and expected field, unrelated to the two others. The
three sit at different depths and are read by different code: a statement about one says nothing about
the others, and a rule about relation keys never applies to a resource's own type — nor to a source's
kind, nor the reverse.

**A shared label is not a shared meaning.** The rendering can turn `role`, `type` and `relation`
into similar-looking labels on a card. That mechanism is display, not semantics: the three keys
answer different questions, and identical wording on two cards never establishes an equivalence
between what they designate.

Rules when writing or editing an entry:

1. Use `relation` for every new `relations` entry. Not `type`, even though the rendering reads both.
2. When a key is normalised, keep the value unchanged. A key change is not an occasion to reword a
   value, to adjust a note or to retarget an id.
3. Treat any change of value as a separate decision: it needs sources, an explicit approval, and a
   scope that names the entries concerned.
4. Mind the depth. A top-level field and a field inside a `relations` or `components` entry are
   different objects, even when they carry the same name.
5. Never infer a semantic equivalence from an identical rendered label, nor from an identical value
   string alone: check the entry, its target and the sources behind it.

## How `/library/{id}/` works

```text
/library/fedora/
        ↓  no file on disk → generic shell served, URL unchanged
404.html                       navbar, footer, empty mount point
        ↓
assets/js/library-builder.js   reads "fedora" from location.pathname
        ↓
/data/library/fedora.json      source of truth
        ↓
DOM built client-side
```

`404.html` is the single generic shell. It plays three roles at once: the real
404 page, the GitHub Pages fallback for `/library/{id}/`, and the Cloudflare
rewrite target. It contains no resource content.

| Environment      | Mechanism                                       |
| ---------------- | ----------------------------------------------- |
| GitHub Pages     | `404.html` fallback (URL preserved, status 404) |
| Cloudflare Pages | `_redirects` → `/library/:id/ /404.html 200`    |
| Local            | `scripts/dev-server.py`                          |

Note: GitHub Pages returns HTTP **404** while displaying the correct page.
Invisible to users; crawlers will not index those routes. Cloudflare Pages
returns a true 200.

### Base path

All URLs in the HTML and JS are **relative** — none start with `/`. A small
inline script in `<head>` computes the site root at runtime and installs
`<base href="…">`:

* served at a domain root  → `base = /`
* served under `/VERN/`    → `base = /VERN/`

It works by scanning `location.pathname` for the first known section segment
(`library`, `tracks`, `tools`, `about`); everything before it is the site root.
This matters because `404.html` is served at varying depths (e.g.
`/VERN/library/fedora/`), where fixed relative paths would break.

`library-builder.js` and `library-catalog.js` read the same base and derive
`<base>data/library/{id}.json` from it. Nothing is hardcoded, so the repo can be
renamed or moved to a custom domain with no code change.

## Local server

```bash
./scripts/start-dev.sh            # http://127.0.0.1:5500/
./scripts/start-dev.sh 5510       # custom port
python3 scripts/diagnose.py       # which server owns port 5500?
```

In VS Code: **Terminal → Run Task… → `VΞRN Dev Server`**. Python 3 only — no
Node, no npm.

### DO NOT use VS Code Live Server / Live Preview for VΞRN. Use `scripts/start-dev.sh`.

A Library resource has no HTML file of its own. `/library/fedora/` is a
*rewritten route*, not a directory. Plain static servers answer
`Cannot GET /library/fedora/` or `Not found: /library/fedora`. That is a
limitation of those servers — never a reason to create per-resource HTML.

The dev server is a convenience only: the published site does not need it.

## Tracks and curriculum development

The definitive Track portfolio, lesson outlines, prerequisites, shared-concept ownership, exercise
standards, final projects and Library mapping live in [TRACKS-CURRICULUM.md](TRACKS-CURRICULUM.md).
Before authoring a Track or lesson, read its specification and `TRACKS-WIDGET-DESIGN.md`; keep stable
Track/lesson IDs, use only the supported leaf/container/exercise widgets, teach canonical concepts in
their owning Track, and verify every referenced Library ID exists in `data/library/`. The current
manifest supports only the existing track/lesson fields; metadata such as prerequisites, difficulty
and effort is documented as future work, not rendered today. Planned Tracks must not be added to the
public manifest as placeholders; publish a Track only after its complete lesson set and exercises pass
`scripts/validate-tracks.py`, `scripts/check-language.js --titles` and the checks in `TEST_PLAN.md`.

Lesson JSON may set `schema_version: 1` (absent means 1). Future integer versions must be refused
whole-lesson rather than partially rendered. Lesson-level `sources` entries and block `source_ref`
references are supported through D5; source entries require `id` and `title`, URLs must pass the safe
URL policy, and renderer-owned anchors (`src-1`, `src-2`, ...) are generated from array order—never
authored ids. `scripts/validate-tracks.py` checks these rules as well as supported block/exercise
schemas and local media paths. Digital Fundamentals (6 lessons), Programming Foundations
(12 lessons), Operating Systems & Linux (12 lessons), Computer Networking (12 lessons) and Cloud &
Infrastructure (10 lessons) are public; the remaining eight Tracks are specified in
`TRACKS-CURRICULUM.md` and remain planned until their own implementation phases.

## Tracks development fixture

`data/tracks/lab/widget-laboratory.json` exercises every supported lesson widget. It is marked
`"development": true` in `data/tracks/index.json`, and `tracks-data.js` removes development tracks
from the normal public list. It remains available for manual validation only on a local server with
an explicit opt-in:

```text
http://127.0.0.1:5500/tracks/?dev=1#widget-lab
```

The opt-in is deliberately restricted to `localhost`, `127.0.0.1` and `[::1]`. A production host
never exposes the fixture, even if the query string is added by hand.

## Regenerating the static shells

`scripts/build-pages.py` regenerates the HTML pages so navbar and footer stay
identical everywhere. It reads the current catalogued Library count dynamically. Optional — the
generated files are committed.

## Tracks validation

`scripts/validate-tracks.py` is read-only and checks the Tracks manifest, track and lesson IDs,
contiguous orders, lesson file paths, supported block/container tiers, exercise schemas, inline
links, lesson provenance (`sources`/`source_ref`), schema versions and local image paths. It is
intended to catch authoring errors before rendering and complements the browser-level manual checks
in `TEST_PLAN.md`.

## Library data validation

`scripts/build-library-relations.py` regenerates `data/library/_relations.json` from the canonical
`components` and `relations` arrays of every catalogued entry. Never edit `_relations.json` by hand.

`scripts/validate-library.py` is read-only and checks JSON parsing, required fields and field
types, filename/id consistency, category/type/status enums, component metadata, duplicate names and
source URLs, source URL schemes, internal generated routes, catalog membership and reverse-index
freshness. Undocumented reference targets are reported as warnings; `--strict-refs` makes them
errors.

## Language guard (`scripts/check-language.js`)

A read-only check that looks for French text in what a visitor would see. It runs the real
`assets/js/library-builder.js` over every catalogued Library resource in a minimal DOM (Node's standard
library only: `fs`, `path`, `vm`, `crypto`), then examines the rendered text, the section labels
produced by `SECTION_TITLES` and `humanize()`, the Tracks data, the fixed text of the seven HTML pages, and the
display strings (`text`, `label`, `title`, `placeholder`, `aria-label`, `emptyMessage`, `error`,
`heading`) of the six interface scripts. The dev tools under `scripts/` and the Markdown files are
not part of what a visitor sees, so they are not scanned. Nothing is written: the tool hashes every
input file it reads before and after, and reports a mismatch instead of staying quiet.

```bash
node scripts/check-language.js                    # 2,744 catalogued entries, no options needed
node scripts/check-language.js --titles           # also the section-label register
node scripts/check-language.js --only debian      # one resource
node scripts/check-language.js --help             # options and documented limits
```

The current expected result is `CONFORME` with 2,744/2,744 entries rendered. The count grows when an
entry is added to `LIBRARY_RESOURCES`.

| State | Exit code | Meaning |
| --- | --- | --- |
| `CONFORME` | 0 | every target rendered, no French marker found |
| `DETECTION` | 1 | at least one string carries a French marker; the line shows the file, the key or the page, and the rule that fired |
| `NON_CONCLUANT` | 2 | missing or unreadable input, a diverging `LIBRARY_RESOURCES` list, a page that failed to render, a label table whose size no longer matches, an unexpected exception |

An incomplete run is never reported as `CONFORME`.

Procedure before a review of changes:

1. run `node scripts/check-language.js --titles` from the repository root;
2. on `DETECTION`, read the context of each line. Fix the wording in `data/library/<id>.json` or add
   one `SECTION_TITLES` entry — never rename a `content` key to hide a heading (see *Section
   headings* above);
3. on `NON_CONCLUANT`, repair the coverage first: the exit code says the check did not happen;
4. `CONFORME` is a text check, not a visual one, and not a proof that no French exists anywhere in
   the repository. Documentation and workshop scripts may hold French, and a French sentence built
   only from words English shares (`Filtrer les ressources`) is not detected — the lexicon needs an
   unambiguous word, an accent or an elision. Section labels are checked more strictly than prose,
   because they are a curated register where no accented proper name is expected.

Optional arguments: `--expect-titles N` (label-table size the check insists on, default 40),
`--approved-csv FILE` (compare the table with an approved register; asking for it and not finding it
gives `NON_CONCLUANT`), `--dom DIR` (read a rendered-text sweep), `--json FILE` (machine output — the
one write the tool can perform, and it is refused with `NON_CONCLUANT` if the path points inside the
repository), `--root DIR` (check another tree, used by the test campaigns).

Periodic complement, not a replacement: a browser sweep of the running site reads what
`library-catalog.js` and the Tracks widget produce at execution time. `--dom <dir>` consumes such a
sweep. Earlier phases referred to `research/verify/phase111/p111_sweep_dom.sh`, but that `research/`
tree is **not present in this checkout**; the sweep must be recreated if it is needed. It requires
the local server and a browser, so it is run occasionally, while the check above is the one for
every review.

### Cybersecurity and information-security conventions (Library Expansion P9)

P9 added 113 entries across 15 canonical tags (`security-foundations`, `network-security`, `application-security`, `offensive-security`, `cloud-container-security`, `identity-access-management`, `cryptography-pki`, `security-operations`, `threat-intelligence`, `vulnerability-management`, `digital-forensics`, `privacy-engineering`, `hardware-security`, `governance-risk-compliance`, `security-education`) under the `cybersecurity` umbrella. No new categories, types, statuses, component types, validator, renderer or Tracks changes were made; 55 anchors/deferred links were enriched. Standards/frameworks/regulations use `Standard`; tools/platforms use `Application`/`Website`/`Component`; dual-use tools must state legitimate purpose and authorization/isolation boundaries without operational attack instructions or guarantees. Official project/standards/government sources are required (at least two distinct sources per new entry); licence/commercial/open-source and bot-protected URL caveats are documented.

### Telecommunications and network infrastructure conventions (Library Expansion P10)

P10 uses existing functional categories/types plus 14 canonical tags (`telecom-foundations`, `telecom-standards`, `internet-protocols`, `routing-switching`, `sdn-nfv`, `mobile-networks`, `radio-wireless`, `optical-transport`, `satellite-ntn`, `realtime-communications`, `network-monitoring`, `network-simulation`, `telecom-oss-bss`, `network-automation`) under the `telecommunications` umbrella. No new categories/types/statuses were introduced; 5 new components add 4 descriptive component_type values (`nat_traversal_server`, `network_operating_system`, `sip_proxy`, `telephony_platform`). Prefer official standards bodies/projects/regulators with 2+ distinct sources; document protocol versions, licences, deployment/hardware requirements and no live network/radio functionality in VERN.

### Robotics & autonomous systems conventions (Library Expansion P11)

P11 adds 79 entries using existing functional categories/types and 15 canonical tags under the `robotics` umbrella (`robotics-foundations`, `robot-middleware`, `robot-simulation`, `motion-planning-control`, `slam-navigation`, `robot-perception`, `manipulation-grasping`, `industrial-robotics`, `autonomous-vehicles`, `drones-uav`, `legged-humanoid`, `embedded-robotics`, `robot-learning`, `multi-robot-fleets`, `robotics-safety-standards`). No new categories/types/statuses/component types or validator/renderer changes. Standards/organizations use Standard/website; software uses Application/Component; hardware/vendor platforms are reference websites. Document simulation vs physical deployment, hardware/ROS/licence constraints, experimental status and safety/regulatory caveats; no physical robot/drone/vehicle operation or simulator/control functionality in VERN.


### Sciences & instrumentation conventions (Library Expansion P12)

P12 adds 104 entries (78 resources and 26 components) using existing functional categories/types and 11 canonical tags under the `science` umbrella: `physics-experimental`, `chemistry-analytical`, `materials-characterization`, `scientific-instrumentation`, `metrology-calibration`, `research-facilities`, `instrumentation-software`, `scientific-sensors`, `scientific-imaging-spectroscopy`, `scientific-data-formats` and `environmental-geophysical-instrumentation`. No new categories, types, statuses or component_type values were introduced; 26 new components reuse `scientific_library`, `instrument_control_library` and `scientific_data_format_library`, and no validator/renderer/Tracks changes were needed. Standards/specifications and metrology/facility organizations use `Standard`/`Website` with `standard` or `website` types; scientific software uses `Application`, reusable libraries/SDKs use `Component`, and hosted environmental data services use `Web Service`. Every new entry has at least two distinct official sources plus licence/platform metadata; document open-source vs proprietary/commercial/dual/standard terms, instrument/beamline/facility access limits, calibration/uncertainty caveats, data licences and URL bot-protection/connection caveats. VERN documents scientific resources only: never imply operation of physical instruments, accelerators, beamlines, telescopes, laboratories or hazardous experiments, nor clinical/regulatory validation. P12 is complete; its earlier post-P12 roadmap ordering is historical and was superseded by the approved P13 Static Web Platform Engineering & Quality scope and the next proposed P14/P15 expansions documented in `ROADMAP.md` §2.7.3.


### Static web platform engineering conventions (Library Expansion P13)

P13 added 75 entries (68 resources, 7 components) for static-web platform engineering and quality, using existing categories, types, statuses and canonical tags. Entries carry the reusable umbrella tag `static-web-platform` plus existing layer tags (`web-standards-reference`, `web-accessibility`, `web-security`, `web-testing-automation`, `web-hosting-deployment`, `web-performance-monitoring`, `schema-validation`, `cicd-automation`, `developer-documentation`, `debugging-and-code-quality`, `version-control`, etc.) and precise descriptive tags. Standards and official specifications use Standard/standard; documentation/guidance portals use Website/website; CLI/validators/linters/tools use Application or Web Tool; hosted static hosting uses Web Service/service (e.g., Codeberg Pages); genuine JavaScript libraries use Component/component with `component_type` (`sanitization_library` for DOMPurify, `web_performance_library` for web-vitals, `image_optimization_library` for Sharp, `schema_validation_library` for Ajv/Zod; existing `testing_library` for @axe-core/playwright and `font_library` for Fontsource). No new categories, types or statuses were added and no validator/renderer/Tracks changes were required.

Every P13 entry has 2–3 distinct official sources plus licence and platform metadata; prefer standards bodies, official docs/repositories, and clearly distinguish open-source tools, free hosted services, proprietary/commercial hosted platforms, and standards/documentation terms. Verify source URLs and avoid inventing support/licence/status claims. VERN is strictly static: do not add or recommend Supabase, PostgREST, PostgreSQL/backend databases, server/backend frameworks, accounts/authentication, OAuth/SSO/email identity, remote APIs, analytics/tracking/telemetry, mandatory external runtime services or CDN dependencies as VERN architecture. P13 content must stay educational/reference-only and must not add runtime dependencies or change application behavior. Relationships should connect standards ↔ implementation/accessibility/security/testing/CI/hosting/validation resources meaningfully (no invented targets or density padding). P14 Research & Technical Documentation was subsequently completed (see the P14 conventions below); P15 Advanced Software Development & Infrastructure has also been completed (see the P15 conventions below); no P16 is currently planned; technical refactor remains deferred/not started.


### Research and technical documentation conventions (Library Expansion P14)

P14 added **136 durable resources** (136 entries, 0 new components) using existing categories, types and statuses: standards organizations and open-source foundations (26), official technical documentation ecosystems (25), research institutions and laboratories (15), research and scholarly knowledge infrastructures (18), documentation and knowledge-management tools (23), educational platforms (15) and technical editorial platforms (14). Categories used: Website 105, Application 19, Web Service 10 and Standard 2; types: website 105, application 19, service 10, standard 1 and framework 1. No new categories, types, statuses or component_type values were introduced and no validator, renderer, schema or Tracks changes were required.

The content-selection rule is strict: **catalogue durable resources, not individual publications**. Allowed subjects are official documentation portals, standards organizations, research institutions and laboratories, scholarly or research-data infrastructures, maintained educational platforms, technical blogs or editorial platforms treated as a whole, and documentation/knowledge tools. Never create standalone entries for individual articles, blog posts, papers, books, tutorials, videos, conference talks or isolated documentation pages; an organization, platform or portal may publish such content and still qualify if the durable resource itself is the subject. Do not split one documentation portal into entries per section.

Entries carry the umbrella tag `research-documentation` plus nine new reusable domain tags where appropriate (`technical-blog`, `research-institution`, `open-educational-resources`, `scholarly-communication`, `open-access`, `documentation-tooling`, `knowledge-management`, `software-engineering`, `systems`); other descriptive needs reuse existing tags. Standards bodies and foundations use Website/website; specific standards or frameworks use Standard/standard or Standard/framework; documentation portals, institutions, infrastructure portals and editorial platforms use Website/website; API/identifier/registry services and hosted learning/security platforms use Web Service/service; documentation and knowledge tools use Application/application; no new component types are created for non-library resources.

Every new entry has exactly two distinct official HTTPS sources plus licence and platform metadata, and records access model honestly (free/public, freemium, subscription, membership-restricted, paid certificates or bot-protected portals). Distinguish software licences, content licences, standards-document sales/membership terms and service agreements; never call a resource open source without evidence or imply paywalled content is free. Relationships connect standards bodies to governed standards, documentation portals to the technologies they document, research institutions to expertise and outputs, scholarly infrastructures to repositories/identifiers, educational platforms to subjects, editorial platforms to domains and documentation tools to formats/workflows. Preserve existing valid relationships and avoid inventing targets.

VERN remains static: do not add or recommend Supabase, PostgREST, PostgreSQL/backend databases, server applications, accounts/authentication, remote APIs, analytics/tracking, mandatory runtime services or CDN dependencies as VERN architecture. P14 content is reference-only and must not add runtime behavior. Manual browser validation remains **NOT TESTED**; automated validation checks schema, sources formatting, relationships, Tracks and the language guard. P15 Advanced Software Development & Infrastructure has since been completed (see the P15 conventions below); no P16 is currently planned; broad Mathematics & Scientific Computing remains withdrawn and technical refactor remains deferred/not started.


### Advanced software development and infrastructure conventions (Library Expansion P15)

P15 added **127 durable resources** (110 resources and 17 components) across the nine requested subject areas, organized into seven authoring groups: compiler engineering and language toolchains (17: compiler frameworks/backends, parsers/generators, assemblers/linkers, WASI, binary/debug formats, ABI and FFI); build systems and reproducible builds (13); distributed systems engineering (18); storage systems and filesystem engineering (22); operating-system internals (13); formal methods and software verification (20); and advanced software engineering (24). All entries are active. Reused categories: Application (77), Component (17), Standard (16: 14 standard + 2 framework), Website (16) and Operating System (1); types: application (77), component (17), website (16), standard (14), framework (2) and operating_system (1).

No new categories, types, statuses or component types were introduced. Added only two reusable tags: the umbrella `software-infrastructure` and `binary-format`; other new descriptive tags were normalized to the existing tag vocabulary. P15 components reuse existing component types: `filesystem` (5), `library` (3), `compiler_framework` (2), `hypervisor` (2), `container_engine` (2), `toolchain` (1), `kernel` (1) and `testing_library` (1); component_type vocabulary remains 121. Schemas, validators, renderer, Tracks and runtime architecture were unchanged.

Every new entry has exactly two distinct official HTTPS sources plus licence and platform metadata; access model (source-available/BSL, paid tiers, membership/registration, academic/commercial licences, bot-protected sites) is stated explicitly. Verify source URLs and record HTTP 200/202/403/429/404 or connection status honestly; HTTP status is not full content verification. P15 source sweep (254 unique URLs): 252 HTTP 200 (244 direct Firefox-UA + 8 requiring curl-UA fallback for sourceware.org/dwarfstd.org bot filtering) and 2 HTTP 403 bot-protected OSDev Wiki URLs; no 404/connection errors. Manual browser validation remains **NOT TESTED**.

Relationships connect compiler/toolchain tools to standards and OS/runtime anchors, build tools to caches/reproducibility/CI, distributed components to consensus/messaging/observability, storage tools to filesystems/kernels/backups, OS tools to virtualization/containers/tracing, formal tools to specifications and proof assistants, and advanced engineering resources to API/architecture/testing/supply-chain anchors. P15 enriched 121 existing anchors with `software-infrastructure` and 256 added relations; 10 P15-relevant legacy entries received verified licence/platform metadata (btrfs, busybox, gcc, glibc, grub, kvm, linux-kernel, podman, systemd-boot, zfs), reducing legacy missing metadata from 71→61 licences and 87→77 platforms.

VERN remains strictly static and privacy-first; do not introduce backend services, Supabase/PostgREST/PostgreSQL architecture, accounts/auth, remote APIs, analytics/tracking, runtime dependencies, cookies/storage/sync or application code execution as part of Library work. P15 was the last currently planned expansion: do **not** start a P16 or the deferred technical refactor automatically. The recommended next step is a separate final Library-wide audit covering coverage gaps, duplicates, unresolved references, missing metadata, legacy HTTP/inaccessible sources, taxonomy consistency, relationship integrity, catalog loading/performance, documentation consistency and validation limitations.
