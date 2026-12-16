#!/usr/bin/env python3
"""Generates the static HTML shells so navbar/footer stay identical everywhere.
Output files are plain static HTML committed to the repo; this script is a local
authoring convenience only and is never needed at runtime.

BASE PATH
---------
Every URL emitted here is RELATIVE (no leading slash). A tiny inline bootstrap
in <head> computes the site root at runtime and installs <base href="...">, so
the same files work at a domain root and under a project subpath such as
/VERN/. Nothing is hardcoded.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DISCORD = "https://discord.gg/VAK8RP43a9"
GITHUB = "https://github.com/neonmc23/VERN"

# Top-level sections of the site. Used by the runtime base detection: whatever
# precedes one of these segments in the URL is the site root.
SECTIONS = ["library", "tracks", "tools", "about"]

NAV = [("Tracks", "tracks/"), ("Library", "library/"),
       ("Tools", "tools/"), ("About", "about/")]


def brand(href="", extra=""):
    """`>_ VΞRN`. The underscore is its own element so the cursor can blink
    between `>_` and `>` — no other character is ever introduced."""
    cls = "brand" + (" " + extra if extra else "")
    return (f'<a class="{cls}" href="{href}">'
            f'<span class="brand__mark" aria-hidden="true">'
            f'<span class="brand__chevron">&gt;</span>'
            f'<span class="brand__cursor">_</span>'
            f'</span>'
            f'<span class="brand__name">V\u039eRN</span></a>')


# Discord wordmark glyph, inlined (no CDN, no icon library, no image request).
# aria-hidden: the adjacent "Discord" label already names the link.
DISCORD_ICON = ('<svg class="site-tools__icon" viewBox="-0.6 -0.8 25.2 19.6" aria-hidden="true" focusable="false">'
                '<path fill="currentColor" d="M20.317 1.492A19.79 19.79 0 0 0 15.432 0a13.9 13.9 0 0 0-.63 1.28'
                'a18.3 18.3 0 0 0-5.606 0A13 13 0 0 0 8.56 0a19.7 19.7 0 0 0-4.886 1.496C.567 6.093-.32 10.575.124 14.994'
                'a19.9 19.9 0 0 0 6.002 3.03 14.4 14.4 0 0 0 1.285-2.077 13 13 0 0 1-2.023-.966c.17-.123.335-.25.495-.374'
                'a14.2 14.2 0 0 0 12.234 0c.162.132.327.259.494.374a13 13 0 0 1-2.027.968 14.3 14.3 0 0 0 1.286 2.075'
                'a19.9 19.9 0 0 0 6.005-3.029c.522-5.124-.892-9.565-3.558-13.503M8.02 12.276c-1.183 0-2.157-1.069-2.157-2.38'
                'S6.816 7.513 8.02 7.513s2.176 1.078 2.156 2.382c0 1.312-.953 2.381-2.156 2.381m7.975 0c-1.183 0-2.157-1.069-2.157-2.38'
                's.952-2.383 2.157-2.383 2.174 1.078 2.153 2.382c0 1.312-.95 2.381-2.153 2.381"/>'
                '</svg>')

DISCORD_LINK = (f'<a class="site-tools__link" href="{DISCORD}" rel="noopener noreferrer" aria-label="Discord">'
                f'{DISCORD_ICON}'
                f'<span class="site-tools__label">Discord</span></a>')


def header(current):
    items = "\n".join(
        f'            <li><a href="{href}"'
        + (' aria-current="page"' if href == current else "")
        + f'>{label}</a></li>'
        for label, href in NAV)
    return f'''<header class="site-header">
  <div class="wrap site-header__inner">
    {brand()}
    <div class="nav-cluster">
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul class="site-nav__list">
{items}
        </ul>
      </nav>
      <div class="site-tools">
        {DISCORD_LINK}
        <button class="icon-btn" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch to light theme">&#9728;</button>
        <button class="icon-btn nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="site-nav" aria-label="Open navigation">&#9776;</button>
      </div>
    </div>
  </div>
</header>'''


FOOTER = f'''<footer class="site-footer">
  <div class="wrap">
    <div class="site-footer__main">
      <div class="site-footer__identity">
        {brand()}
        <p class="site-footer__tagline">Learn &rarr; Explore &rarr; Build</p>
        <p class="site-footer__desc">An independent, open-source-oriented knowledge
        and learning platform. Static by design: no accounts, no tracking.</p>
      </div>
      <nav class="site-footer__nav" aria-label="Footer">
        <section class="footer-col">
          <h2>Explore</h2>
          <ul>
            <li><a href="tracks/">Tracks</a></li>
            <li><a href="library/">Library</a></li>
            <li><a href="tools/">Tools</a></li>
          </ul>
        </section>
        <section class="footer-col">
          <h2>Project</h2>
          <ul>
            <li><a href="about/">About</a></li>
            <li><a href="{GITHUB}" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="{DISCORD}" rel="noopener noreferrer">Discord</a></li>
          </ul>
        </section>
      </nav>
    </div>
    <div class="site-footer__base">
      <p>&copy; 2026 V\u039eRN</p>
      <p class="site-footer__status">static / no accounts / no tracking</p>
      <p class="site-footer__note">Independent open-source project</p>
    </div>
  </div>
</footer>'''

# Runs before any relative URL is resolved. Keeps the site portable between
# https://host/ and https://host/VERN/ without hardcoding either.
BASE_BOOTSTRAP = '''<script>
(function () {
  var SECTIONS = %s;
  var parts = location.pathname.split("/");
  var base = location.pathname.replace(/[^/]*$/, "");
  for (var i = 1; i < parts.length; i++) {
    if (SECTIONS.indexOf(parts[i]) !== -1) { base = parts.slice(0, i).join("/") + "/"; break; }
  }
  var el = document.createElement("base");
  el.setAttribute("href", base);
  document.head.appendChild(el);
  // Favicon emitted here, with the base already applied, because the browser's
  // preload scanner resolves <link rel="icon"> against the DOCUMENT url, not
  // the injected <base>. On a deep route such as /VERN/library/fedora/ a plain
  // relative href would be requested as .../library/fedora/assets/icon/icon.png.
  var icon = document.createElement("link");
  icon.setAttribute("rel", "icon");
  icon.setAttribute("type", "image/png");
  icon.setAttribute("href", base + "assets/icon/icon.png");
  document.head.appendChild(icon);
})();
</script>''' % str(SECTIONS).replace("'", '"')

HEAD = '''<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="color-scheme" content="dark light">
__BASE_BOOTSTRAP__
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap">
<link rel="stylesheet" href="assets/css/vern.css">
</head>
<body data-page="{page_id}">
<a class="skip-link" href="#{mount}">Skip to content</a>
'''

TAIL = '''
<script src="assets/js/vern-ui.js"></script>
{scripts}</body>
</html>
'''


def library_count():
    folder = os.path.join(ROOT, "data", "library")
    return sum(
        1 for name in os.listdir(folder)
        if name.endswith(".json") and not name.startswith("test-") and not name.startswith("_")
    )


def track_counts():
    with open(os.path.join(ROOT, "data", "tracks", "index.json"), encoding="utf-8") as handle:
        data = json.load(handle)
    tracks = [t for t in data.get("tracks", []) if not t.get("development")]
    return len(tracks), sum(len(t.get("lessons", [])) for t in tracks)


def page(path, title, current, body, mount="main", scripts="", skip=None, page_id=""):
    # `skip` overrides the skip-link target. The Tracks page uses the hash for
    # routing, so it must not emit href="#tracks-app" (the router would read
    # that as a track id and show "Track not found").
    body = body.replace("__LIBRARY_COUNT__", str(library_count()))
    track_count, lesson_count = track_counts()
    body = (body.replace("__TRACK_COUNT__", str(track_count))
                .replace("__LESSON_COUNT__", str(lesson_count)))
    html = (HEAD.format(title=title, mount=(skip if skip is not None else mount), page_id=page_id)
            .replace("__BASE_BOOTSTRAP__", BASE_BOOTSTRAP)
            + header(current) + "\n"
            + body + "\n"
            + FOOTER
            + TAIL.format(scripts=scripts))
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full) or ".", exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(html)
    print("wrote", path)


HOME = '''<main id="main">
  <div class="wrap home">
    <section class="home-hero">
      <p class="kicker"><span aria-hidden="true">&gt;</span> Learn &rarr; Explore &rarr; Build</p>
      <h1>Understand the technology you use.</h1>
      <p class="home-hero__lede">V\u039eRN is a free, privacy-first learning platform. Follow guided tracks, look things up in a structured reference Library, and build understanding at your own pace.</p>
      <div class="home-hero__actions">
        <a class="action action--primary" href="tracks/#digital-fundamentals">Start Digital Fundamentals <span aria-hidden="true">&rarr;</span></a>
        <a class="action action--quiet" href="library/">Browse the Library</a>
      </div>
      <div class="home-hero__status" aria-label="Platform status">
        <span><strong>__LIBRARY_COUNT__</strong> library entries</span>
        <span><strong>__LESSON_COUNT__</strong> lessons</span>
        <span><strong>__TRACK_COUNT__</strong> learning tracks</span>
        <span><strong>0</strong> accounts or trackers</span>
      </div>
    </section>

    <section class="home-section" aria-labelledby="home-routes-title">
      <div class="home-section__head">
        <h2 id="home-routes-title">Choose a route</h2>
        <span class="section-label">Index</span>
      </div>
      <ul class="home-routes">
        <li><a class="home-route" href="tracks/">
          <span class="home-route__num">01</span>
          <span class="home-route__body">
            <span class="home-route__title">Learn</span>
            <span class="home-route__desc">Digital Fundamentals is a complete six-lesson introduction, Programming Foundations is a twelve-lesson Python path, Operating Systems & Linux is a twelve-lesson practical administration course, Computer Networking is a twelve-lesson layered networking course, and Cloud & Infrastructure is a ten-lesson provider-neutral infrastructure course.</span>
          </span>
          <span class="home-route__action">Tracks &rarr;</span>
        </a></li>
        <li><a class="home-route" href="library/">
          <span class="home-route__num">02</span>
          <span class="home-route__body">
            <span class="home-route__title">Explore</span>
            <span class="home-route__desc">Search __LIBRARY_COUNT__ structured reference entries and components covering operating systems, applications, browsers, services, protocols and web technology.</span>
          </span>
          <span class="home-route__action">Library &rarr;</span>
        </a></li>
        <li><a class="home-route" href="tools/">
          <span class="home-route__num">03</span>
          <span class="home-route__body">
            <span class="home-route__title">Build</span>
            <span class="home-route__desc">Small local utilities are planned. Nothing is available yet; the Tools page explains the intended direction without pretending otherwise.</span>
          </span>
          <span class="home-route__action">Tools &rarr;</span>
        </a></li>
      </ul>
    </section>

    <section class="home-section" aria-labelledby="home-method-title">
      <div class="home-section__head">
        <h2 id="home-method-title">How V\u039eRN works</h2>
        <span class="section-label">Method</span>
      </div>
      <ol class="home-method">
        <li>
          <span class="home-method__index">01</span>
          <strong>Learn</strong>
          <p>Follow a guided track. Each lesson introduces one idea, explains it with an example and gives you a way to check your understanding.</p>
        </li>
        <li>
          <span class="home-method__index">02</span>
          <strong>Explore</strong>
          <p>Use the Library when a term or technology needs more context. Reference pages are supplementary, not prerequisites.</p>
        </li>
        <li>
          <span class="home-method__index">03</span>
          <strong>Build</strong>
          <p>Apply what you read through exercises and practical tasks. The goal is usable understanding, not a score or a streak.</p>
        </li>
      </ol>
    </section>
  </div>
</main>'''

ABOUT = '''<main id="main">
  <div class="wrap page about-page">
    <header class="about-hero">
      <p class="kicker">About / V\u039eRN</p>
      <h1 class="page-heading">A knowledge base that explains, not advertises.</h1>
      <p class="page-intro">V\u039eRN is an independent, privacy-first learning platform for understanding the technology we use every day. It pairs guided lessons with a reference Library and keeps both readable, source-aware and free of noise.</p>
    </header>

    <div class="about-layout">
      <aside class="about-facts" aria-label="V\u039eRN at a glance">
        <p class="about-facts__title">At a glance</p>
        <dl>
          <div><dt>Library</dt><dd>__LIBRARY_COUNT__ reference entries and components</dd></div>
          <div><dt>Tracks</dt><dd>__TRACK_COUNT__ tracks; __LESSON_COUNT__ lessons</dd></div>
          <div><dt>Architecture</dt><dd>Static files, no backend</dd></div>
          <div><dt>Tracking</dt><dd>None; no accounts or analytics</dd></div>
          <div><dt>Tools</dt><dd>Planned; no utility available yet</dd></div>
        </dl>
      </aside>

      <div class="about-sections">
        <section class="about-section">
          <h2>What V\u039eRN is</h2>
          <p>V\u039eRN is a free, static website about operating systems, applications, protocols and the concepts around them. Lessons explain a subject from the beginning; the Library provides deeper reference material on specific technologies.</p>
          <p>It documents technology rather than advertising it. Pages aim to explain what something is, how it works, who it is for and where its limits are.</p>
        </section>

        <section class="about-section">
          <h2>Why it exists</h2>
          <p>Technical explanations are often either too shallow to be useful or written for people who already understand the subject. V\u039eRN aims for the middle: plain-language explanations that define their terms, build progressively and remain accurate enough for readers who already know the basics.</p>
          <p>The project is independent and developed in the open. It has no accounts, no advertising and no reason to collect information about its readers.</p>
        </section>

        <section class="about-section">
          <h2>Learn &rarr; Explore &rarr; Build</h2>
          <ol class="about-method">
            <li><strong>Learn</strong><span>Follow a guided track. Each lesson introduces one idea, explains it with an example and checks understanding where appropriate.</span></li>
            <li><strong>Explore</strong><span>Use the Library when a lesson mentions a technology you want to understand more deeply, or browse it directly.</span></li>
            <li><strong>Build</strong><span>Practise with exercises and guided tasks. The goal is usable understanding, not a certificate or a score.</span></li>
          </ol>
        </section>

        <section class="about-section">
          <h2>Accessible, progressive learning</h2>
          <p>Tracks are designed to be followed progressively, with each lesson readable in a single sitting. Jargon is defined when it first appears, examples stay concrete, and difficulty increases gradually. Interactive widgets are keyboard-operable, feedback is text as well as colour, and motion respects the reader's system preference.</p>
          <p>There is no time pressure, no streak to maintain and no account to create. Learning progress is not stored today. If progress is added, it will be an explicit file you export and import yourself, never silent browser storage.</p>
        </section>

        <section class="about-section">
          <h2>Privacy by design</h2>
          <p>V\u039eRN is built as static files. There is no backend, database, account system, analytics or tracking pixel, and the site does not use cookies or browser storage. It does not remember what you read or which answers you tried.</p>
          <p>The only third-party runtime service is Google Fonts, used for the typefaces. All other assets are served from this site.</p>
        </section>

        <section class="about-section">
          <h2>Current state</h2>
          <p>The Library holds __LIBRARY_COUNT__ documented entries, including resources and technical components. Digital Fundamentals is a complete six-lesson introduction with interactive exercises, Programming Foundations is a complete twelve-lesson Python course ending in a small program, Operating Systems & Linux is a complete twelve-lesson practical administration course ending in a workspace runbook, Computer Networking is a complete twelve-lesson layered networking course ending in a small network design and troubleshooting portfolio, and Cloud & Infrastructure is a complete ten-lesson provider-neutral infrastructure course ending in a cloud deployment architecture capstone. Tools is planned but contains no utility yet.</p>
          <div class="about-links">
            <a href="https://github.com/neonmc23/VERN" rel="noopener noreferrer">GitHub</a>
            <a href="https://discord.gg/VAK8RP43a9" rel="noopener noreferrer">Discord</a>
          </div>
        </section>
      </div>
    </div>
  </div>
</main>'''

TOOLS = '''<main id="main">
  <div class="wrap page tools-page">
    <header class="tools-hero">
      <p class="kicker">Tools / planned</p>
      <h1 class="page-heading">Small tools, local by default.</h1>
      <p class="page-intro">Practical utilities for working with technology, designed to run entirely in your browser. The section is planned; no tool is available today.</p>
    </header>

    <section class="tools-status" aria-labelledby="tools-status-title">
      <div class="tools-status__head">
        <span class="tools-status__label">Planned</span>
      </div>
      <h2 id="tools-status-title">No tool is available yet.</h2>
      <p>This page exists so the direction is explicit rather than leaving a dead navigation item. Tools will be small utilities that run on your own device: no uploads, no account and no external processing.</p>
      <dl class="tools-facts">
        <div><dt>Status</dt><dd>Planned</dd></div>
        <div><dt>Availability</dt><dd>None yet</dd></div>
        <div><dt>Model</dt><dd>Local browser execution</dd></div>
      </dl>
    </section>

    <section class="tools-notes">
      <h2>What to expect</h2>
      <p>Any tool added here will have a clear, narrow purpose and will not require sending data to a server. The first implementations will stay small and tested before the section grows.</p>
      <p>If you have a suggestion that would support the learning tracks or the Library, open an issue on <a class="text-link" href="https://github.com/neonmc23/VERN" rel="noopener noreferrer">GitHub</a> or discuss it on <a class="text-link" href="https://discord.gg/VAK8RP43a9" rel="noopener noreferrer">Discord</a>.</p>
    </section>
  </div>
</main>'''

LIBRARY_INDEX = '''<main id="main">
  <div class="wrap page">
    <header class="catalog-header">
      <div>
        <p class="kicker">Library / index</p>
        <h1 class="page-heading">Library</h1>
        <p class="page-intro">A structured reference to operating systems, applications, browsers, services, web technology and technical components. Search by name, tag, platform or content, then narrow the index with filters.</p>
      </div>
      <p class="catalog-header__count"><strong>__LIBRARY_COUNT__</strong> entries</p>
    </header>
    <div id="library-catalog"></div>
  </div>
</main>'''

TRACKS_INDEX = '''<!-- Generic mount point. Every Tracks view is built by the
     Tracks app from data/tracks/*.json — no per-Track or per-Lesson HTML. -->
<a id="tracks-top" tabindex="-1"></a>
<main id="tracks-app" class="tracks-app">
  <div class="wrap page stack">
    <p class="status">Loading Tracks\u2026</p>
  </div>
</main>'''

RESOURCE_SHELL = '''<!-- Generic mount point. All content is built by the Library Builder from JSON. -->
<main id="library-resource" class="wrap page"></main>'''


def main():
    page("index.html", "V\u039eRN", "", HOME, page_id="home")
    page("tracks/index.html", "Tracks \u2014 V\u039eRN", "tracks/", TRACKS_INDEX,
         mount="tracks-app", skip="tracks-top", page_id="tracks",
         scripts='<script src="assets/js/tracks/tracks-router.js"></script>\n'
                 '<script src="assets/js/tracks/tracks-data.js"></script>\n'
                 '<script src="assets/js/tracks/tracks-renderer.js"></script>\n'
                 '<script src="assets/js/tracks/tracks-app.js"></script>\n')
    page("tools/index.html", "Tools \u2014 V\u039eRN", "tools/", TOOLS, page_id="tools")
    page("about/index.html", "About \u2014 V\u039eRN", "about/", ABOUT, page_id="about")
    page("library/index.html", "Library \u2014 V\u039eRN", "library/", LIBRARY_INDEX,
         page_id="library",
         scripts='<script src="assets/js/library-catalog.js"></script>\n')
    # 404.html is the single generic shell: real 404 page, GitHub Pages
    # fallback for /library/{id}/, and Cloudflare rewrite target.
    # No section is marked current at generation time because the same shell
    # serves both Library resources and arbitrary missing pages. The builder
    # marks Library as current only when the URL really is a Library route.
    page("404.html", "V\u039eRN", "", RESOURCE_SHELL,
         mount="library-resource", page_id="library",
         scripts='<script src="assets/js/library-builder.js"></script>\n')


if __name__ == "__main__":
    main()
