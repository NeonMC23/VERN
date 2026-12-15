# VΞRN — Resource Inventory

**Snapshot:** 2026-12-15, `main` after the Library overhaul.

This is an inventory of what can be reused. Before proposing a new dependency, asset or content
format, check whether an equivalent already exists here.

---

## 1. Educational content

### 1.1 Library corpus

| Measure | Value |
| --- | --- |
| Catalogued entries | 261 (207 resources + 54 components) |
| JSON files in `data/library/` | 268 (261 catalogued + 6 test fixtures + generated `_relations.json`) |
| Total size | ~3.8 MB of catalogued JSON |
| Average sections per entry | 13.9 (max 25) |
| Average sources per entry | 8.3 (none has zero) |
| Verified date range | 2026-09-19 → 2026-12-15 |
| Entries with a category | 261 / 261 |
| Entries with all required fields | 261 / 261 |
| Licences recorded | 192 / 261 |
| Platforms recorded | 176 / 261 |

**By catalog category**

| Category | Count |
| --- | --- |
| Operating System | 110 |
| Component | 54 |
| Browser | 21 |
| Web Tool | 19 |
| Website | 17 |
| Extension | 15 |
| Web Service | 14 |
| Application | 7 |
| Web Technology | 4 |

**By technical type**

| Type | Count |
| --- | --- |
| operating_system | 109 |
| component | 54 |
| browser | 21 |
| application | 19 |
| service | 19 |
| browser_extension | 15 |
| website | 14 |
| project | 5 |
| protocol | 3 |
| standard | 1 |
| framework | 1 |

**Component kinds:** 54 components across 33 `component_type` values, including `package_manager` (5),
`init_system` (4), `desktop_environment` (4), `javascript_engine` (3), `security_module` (2),
`hypervisor` (2), `filesystem` (2), `web_engine` (2), `display_manager` (2), `boot_loader` (2),
`application_format` (2), `system_installer` (2), `library` (2) and 20 single-entry kinds.

**Status values:** `active` 258, `discontinued` 3.

**Most common section keys:** `introduction` (261), `what_is_it` (261 among resources; components
use short introduction/what-it-is/role sections), `verdict` (207), with legacy editorial sections
retained across the original corpus.

**Reference graph:** 1,215 component/relation references: 642 `components` entries and 573
`relations` entries. 793 resolve to a catalogued entry; 411 target 393 undocumented IDs; 11 relations
are descriptive-only without an ID. The curated 54 components cover the reusable core; vendor-specific
one-off names remain inert rather than becoming stubs.

**Reverse index:** `data/library/_relations.json` is generated from canonical relationships and
currently indexes 536 targets for component backlinks. It is not hand-edited.

**Legacy data conventions:** 37 `relations` entries use the historical `type` key instead of the
canonical `relation` key. The 11 relations without an ID remain descriptive-only and non-navigable
(documented as validation warnings).

### 1.2 Tracks content

| Item | File | Size | Blocks | Notes |
| --- | --- | --- | --- | --- |
| Track manifest | `data/tracks/index.json` | — | — | 3 entries, 9 lesson entries; 2 tracks and 8 lessons are public, the widget lab is development-only |
| Digital Fundamentals / Understanding the Digital World | `data/tracks/digital-fundamentals/hardware-and-software.json` | 13.8 KB | 34 | ~1,400 words; choice + matching |
| Digital Fundamentals / How Computers Work | `data/tracks/digital-fundamentals/how-computers-work.json` | 18.2 KB | 41 | ~1,750 words; matching + choice + fill-in |
| Digital Fundamentals / Understanding Operating Systems | `data/tracks/digital-fundamentals/understanding-operating-systems.json` | 17.7 KB | 40 | ~1,550 words; choice + matching + fill-in |
| Digital Fundamentals / Understanding the Internet | `data/tracks/digital-fundamentals/understanding-the-internet.json` | 17.5 KB | 40 | ~1,750 words; ordering + matching + text input |
| Digital Fundamentals / Understanding the Web | `data/tracks/digital-fundamentals/understanding-the-web.json` | 19.4 KB | 44 | ~1,830 words; ordering + choice + fill-in |
| Digital Fundamentals / Digital Security and Privacy Foundations | `data/tracks/digital-fundamentals/digital-security-and-privacy.json` | 20.3 KB | 47 | ~1,990 words; choice + matching + text input |
| Programming / What Is Programming? | `data/tracks/programming/what-is-programming.json` | 587 B | 4 | ~30 words; starter note |
| Programming / Variables | `data/tracks/programming/variables.json` | 783 B | 6 | ~50 words; starter note |
| Widget Laboratory (dev) | `data/tracks/lab/widget-laboratory.json` | 28,099 B | 63 | 25 sections, every widget, **not a lesson**; marked `development: true` and hidden from the public list |

Digital Fundamentals uses the full range of teaching components: headings, text, lists,
definitions, tables, callouts, code, steps, accordions, tabs and exercises. All five exercise types
appear across the course. Programming still uses only `heading`, `text`, `list` and `code`.

**Tracks curriculum architecture (2026-12-15):** `TRACKS-CURRICULUM.md` defines the definitive
13-Track, 144-lesson curriculum. Current public implementation is unchanged: Digital Fundamentals
(6 complete lessons) and Programming (2 seed lessons), plus the hidden widget laboratory. Eleven
Tracks are planned: Algorithms & Data Structures, Computer Architecture & Digital Systems,
Operating Systems & Linux, Computer Networking, Cloud & Infrastructure, Web Development, Software
Engineering, Data & Databases, Cybersecurity & Privacy, Artificial Intelligence Foundations and
Electronics & Embedded Systems. The curriculum maps each Track to existing Library anchors and
documents genuine Library gaps (Python, SQL/databases, HTML/CSS/JavaScript/accessibility, AI/ML and
electronics/microcontrollers) as future recommendations only; no new Track or Library entry is
created by the curriculum mission.

**Course integration notes**

- Library links used: `android-aosp`, `bind-9`, `cloudflare-1-1-1-1`, `curl`, `debian`,
  `google-public-dns`, `ios`, `lets-encrypt`, `macos`, `mozilla-firefox`, `rocky-linux`,
  `tor-browser`, `windows` and the Library catalog itself.
- External sources used: RFC 1034, RFC 8200, RFC 8446, RFC 9110, MDN HTTP/TLS pages, the NIST
  glossary and the OWASP Top 10.
- Content limitations: no custom diagrams; some explanations are deliberately simplified and
  flagged in callouts. Progress and completion are not stored. Programming remains a seed track.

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

The Library JSON contains roughly 3,444 external URLs. The most frequent hosts are:

```
raw.githubusercontent.com   318
github.com                  253
distrowatch.com              78
api.github.com               68
en.opensuse.org              45
tampermonkey.net             42
addons.mozilla.org           38
debian.org                   38
learn.microsoft.com          37
docs.searxng.org             34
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
- **Lesson block schema:** 17 block types, inline union, exercise answer semantics, container nesting
  tiers (see `TRACKS-WIDGET-DESIGN.md`).
- **Type accents:** 23 type → colour tokens with neutral fallback.
- **Categories:** 8 fixed catalog categories.

---

## 7. Gaps in the resource base

1. **Learning content**, not rendering capability, is the largest gap: four very short lessons.
2. **Foundational concepts** are underrepresented: no primary resources for kernels, package
   managers, init systems, filesystems, display protocols or generic protocols.
3. **Exercises** exist only in the development laboratory, which is no longer publicly listed.
4. **Media** is one SVG diagram; no diagrams for the Library or for most lesson concepts.
5. **No progress model** or exported state format exists.
6. **No compact catalog index** exists; the catalog relies on fetching all resource documents.
7. **No license or contribution metadata** exists in the repository.
8. **631 referenced concepts are undocumented**, which is both a gap and a ready-made backlog.
