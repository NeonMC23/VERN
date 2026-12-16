# VΞRN — Resource Inventory

**Snapshot:** 2026-12-16, `main` after the Phase 2 Operating Systems & Linux implementation.

This is an inventory of what can be reused. Before proposing a new dependency, asset or content
format, check whether an equivalent already exists here.

---

## 1. Educational content

### 1.1 Library corpus

| Measure | Value |
| --- | --- |
| Catalogued entries | 263 (209 resources + 54 components) |
| JSON files in `data/library/` | 270 (263 catalogued + 6 test fixtures + generated `_relations.json`) |
| Total size | ~3.8 MB of catalogued JSON |
| Average sections per entry | 13.9 (max 25) |
| Average sources per entry | 8.2 (none has zero) |
| Verified date range | 2026-09-19 → 2026-12-16 |
| Entries with a category | 263 / 263 |
| Entries with all required fields | 263 / 263 |
| Licences recorded | 194 / 263 |
| Platforms recorded | 178 / 263 |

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
| Application | 9 |
| Web Technology | 4 |

**By technical type**

| Type | Count |
| --- | --- |
| operating_system | 109 |
| component | 54 |
| browser | 21 |
| application | 21 |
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

**Status values:** `active` 260, `discontinued` 3.

**Most common section keys:** `introduction` (263), `verdict` (217), `what_is_it` (203),
`who_is_it_for`/`who_is_it_not_for` (200 each), with legacy editorial sections retained across the
original corpus.

**Reference graph:** 1,216 component/relation references: 642 `components` entries and 574
`relations` entries. 794 resolve to a catalogued entry; 411 target 393 undocumented IDs; 11 relations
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
| Track manifest | `data/tracks/index.json` | — | — | 4 entries, 31 lesson entries; 3 tracks and 30 lessons are public, the widget lab is development-only |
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
| Widget Laboratory (dev) | `data/tracks/lab/widget-laboratory.json` | 28,099 B | 63 | 25 sections, every widget, **not a lesson**; marked `development: true` and hidden from the public list |

Digital Fundamentals uses headings, text, lists, definitions, tables, callouts, code, steps,
accordions, tabs and exercises. Programming Foundations adds all five exercise types, worked Python
examples, official lesson sources, a complete project brief and optional extensions (65 exercises
across 12 lessons). Operating Systems & Linux adds 76 exercises across 12 lessons, practical Bash
examples, explicit safe/modifying command guidance and the Linux System Workshop runbook project. All
five exercise types appear across all three public Tracks (158 exercises total).

**Tracks curriculum and Phase 2 implementation (2026-12-16):** `TRACKS-CURRICULUM.md` defines the
definitive 13-Track, 144-lesson curriculum. Public implementation now contains Digital Fundamentals
(6 lessons), Programming Foundations (12 lessons, 65 exercises and the Study Session Log project) and
Operating Systems & Linux (12 lessons, 76 exercises and the Linux System Workshop runbook project),
for 30 implemented lessons across 3 public Tracks; the hidden widget laboratory remains outside the
public list. Ten Tracks are planned: Algorithms & Data Structures, Computer Architecture & Digital
Systems, Computer Networking, Cloud & Infrastructure, Web Development, Software Engineering, Data &
Databases, Cybersecurity & Privacy, Artificial Intelligence Foundations and Electronics & Embedded
Systems. The Python and GNU Bash Library gaps identified by the curriculum were addressed with
`data/library/python.json` and `data/library/bash.json`; remaining recommendations (SQL/databases,
HTML/CSS/JavaScript/accessibility, AI/ML and electronics/microcontrollers) are future work only.

**Course integration notes**

- Library links used: `android-aosp`, `bind-9`, `cloudflare-1-1-1-1`, `curl`, `debian`,
  `google-public-dns`, `ios`, `lets-encrypt`, `macos`, `mozilla-firefox`, `rocky-linux`,
  `tor-browser`, `windows`, plus `python`, `git` and `archivebox` in Programming Foundations;
  Operating Systems & Linux uses the Linux/distribution/component references (`linux-kernel`, `glibc`,
  `musl`, `systemd`, `openrc`, `runit`, `sysvinit`, `systemd-boot`, `grub`, `dracut`, `elogind`,
  `apt`, `dpkg`, `dnf`, `rpm`, `pacman`, `zypper`, `flatpak`, `snapd`, `rpm-ostree`, `apparmor`,
  `selinux`, `firewalld`, `cockpit`, `btrfs`, `zfs`, `bash`, `busybox`, `openssh`, `debian`, `ubuntu`,
  `fedora`, `arch-linux`, `alpine-linux`, `nixos`, `freebsd`, `kvm`, `podman`), plus the Library catalog.
- External sources used: RFC 1034, RFC 8200, RFC 8446, RFC 9110, MDN HTTP/TLS pages, the NIST
  glossary, OWASP Top 10; official Python documentation/tutorial/PEP 8/`json`/`unittest`/`pathlib`;
  Linux kernel documentation, Linux man-pages, systemd manual pages, Debian/Fedora/Ubuntu
  documentation, Arch Wiki, GNU Bash/Coreutils/GRUB manuals, Btrfs and OpenZFS documentation.
- Content limitations: no custom diagrams in most lessons; some explanations are deliberately
  simplified and flagged in callouts. Progress and completion are not stored. Digital Fundamentals,
  Programming Foundations and Operating Systems & Linux are complete with project/workshop briefs;
  ten curriculum Tracks remain planned.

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
- **Lesson schema:** 17 block/widget types, inline union, exercise answer semantics, container
  nesting tiers, optional `schema_version`, lesson-level `sources` and block `source_ref` (see
  `TRACKS-WIDGET-DESIGN.md`); validated by `scripts/validate-tracks.py`.
- **Type accents:** semantic category/status colour attributes with neutral fallback.
- **Categories:** 9 fixed catalog categories (including Component).

---

## 7. Gaps in the resource base

1. **Learning content**, not rendering capability, remains the largest gap: Digital Fundamentals,
   Programming Foundations and Operating Systems & Linux are complete (30 lessons), but ten curriculum
   Tracks are planned.
2. **Library coverage gaps** remain for SQL/databases, HTML/CSS/JavaScript/accessibility, AI/ML and
   electronics/microcontrollers; kernels, package managers, init systems, filesystems, display
   protocols, tools, Python and GNU Bash are now represented.
3. **Exercises** appear across all three public Tracks (158 total: 17 in Digital Fundamentals, 65 in
   Programming Foundations and 76 in Operating Systems & Linux); the widget laboratory remains
   development-only.
4. **Media** is one SVG diagram in the hidden laboratory; most lessons use text, tables and code but
   no custom diagrams.
5. **No progress model** or exported state format exists.
6. **No compact catalog index** exists; the catalog fetches all 263 resource documents.
7. **No repository license or formal contribution guide** exists yet.
8. **393 undocumented reference targets** remain in the Library graph (down from 631 before the
   component curation), both a gap and a backlog.
