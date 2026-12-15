/* VΞRN — Library Builder
 * Generic, schema-aware renderer for data/library/{id}.json
 * Knows the VΞRN library schema and JSON shapes — never a specific resource.
 * Data is treated as data: createElement / textContent only, no innerHTML.
 */
(function () {
  "use strict";

  // Site root, shared with the <base> element installed by the inline
  // bootstrap in <head>. Works at a domain root and under a project subpath
  // such as /VERN/ — nothing is hardcoded.
  function siteBase() {
    var el = document.querySelector("base");
    if (el) return new URL(el.getAttribute("href"), location.href).pathname;
    return location.pathname.replace(/[^/]*$/, "");
  }

  var BASE = siteBase();
  var DATA_BASE = BASE + "data/library/";
  var LIBRARY_BASE = BASE + "library/";
  var ID_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  /* ------------------------------------------------------------------ URL */

  // Distinguishes a real missing page from a Library resource address. The
  // same 404.html shell serves both, so the builder has to decide which message
  // the visitor should see.
  function routeInfo(loc) {
    var queryId = null;
    try { queryId = new URLSearchParams(loc.search).get("id"); } catch (e) { queryId = null; }
    if (queryId) return { kind: "library", id: normalizeId(queryId) };

    var parts = loc.pathname.split("/").filter(Boolean); // e.g. ["library","{id}"]
    var i = parts.lastIndexOf("library");
    if (i === -1) return { kind: "page" };

    var raw = parts.length > i + 1 ? parts[i + 1].replace(/\.html$/, "") : "";
    return { kind: "library", id: normalizeId(raw) };
  }

  function normalizeId(raw) {
    if (!isStr(raw)) return null;
    try {
      var id = decodeURIComponent(raw).trim().toLowerCase();
      return ID_PATTERN.test(id) ? id : null;
    } catch (e) {
      return null; // malformed percent-encoding is simply an invalid id
    }
  }

  // The 404 shell is generated without an aria-current marker because it serves
  // multiple kinds of page. Mark Library only when the URL really is a Library
  // route, and leave navigation unmarked on an arbitrary missing page.
  function setCurrentSection(isLibrary) {
    if (typeof document.querySelectorAll !== "function") return; // renderer test DOMs
    var links = document.querySelectorAll(".site-nav__list a");
    Array.prototype.forEach.call(links, function (a) {
      a.removeAttribute("aria-current");
      var href = a.getAttribute("href") || "";
      if (isLibrary && /(^|\/)library\/$/.test(href)) {
        a.setAttribute("aria-current", "page");
      }
    });
  }

  function setTitle(text) { document.title = text + " \u2014 V\u039eRN"; }

  /* -------------------------------------------------------------- helpers */

  function el(tag, opts) {
    var n = document.createElement(tag);
    opts = opts || {};
    if (opts.text != null) n.textContent = String(opts.text);
    if (opts.className) n.className = opts.className;
    if (opts.attrs) {
      Object.keys(opts.attrs).forEach(function (k) { n.setAttribute(k, String(opts.attrs[k])); });
    }
    (opts.children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function frag(nodes) {
    var f = document.createDocumentFragment();
    (nodes || []).forEach(function (n) { if (n) f.appendChild(n); });
    return f;
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  function isStr(v) { return typeof v === "string" && v.trim() !== ""; }
  function isArr(v) { return Array.isArray(v) && v.length > 0; }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function isScalar(v) { return typeof v === "string" || typeof v === "number" || typeof v === "boolean"; }
  function isStrArray(v) { return isArr(v) && v.every(isStr); }

  function humanize(key) {
    var s = String(key).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
    // "who is it for" reads better with a question mark when phrased as one.
    s = s.replace(/^./, function (c) { return c.toUpperCase(); });
    // Interrogative phrasing ("who is it for") reads better with a question mark.
    if (/^(what|who|how|why|when|where)\s+(is|are|was|were|does|do|did|can|should)\b/i.test(s)
        && !/[?.!]$/.test(s)) s += "?";
    return s;
  }

  // Approved English headings for the section keys that arrived in French.
  // The table is keyed by the structural JSON key only - never by a resource id
  // - so it holds no resource-specific logic, and the keys themselves are never
  // renamed. A key missing from the table falls back to humanize(), which is the
  // historical behaviour, so an untranslated key still renders (in French): add
  // an entry here when a new section key needs an English heading.
  var SECTION_TITLES = {
    "versions_images_et_cibles_materielles": "Release images and target hardware",
    "dates_de_branche_et_fin_de_maintenance": "Branch dates and end of maintenance",
    "origine_du_projet_et_lignee_googlebook": "Project origin and googlebook lineage",
    "diffusion_de_sculpt_et_cycle_de_publication": "Sculpt distribution and publication cycle",
    "versions_publiees_et_cibles_materielles": "Published versions and target hardware",
    "origine_iphone_os_and_ios_naming": "Origin iphone os and ios naming",
    "app_store_et_canaux_de_mise_a_disposition_des_applications": "App store and application distribution channels",
    "installation_et_mises_a_jour_logicielles": "Software installation and updates",
    "origine_et_lancement_d_ipados": "Ipados origin and launch",
    "images_par_architecture_et_modes_de_mise_a_disposition": "Images by architecture and distribution modes",
    "installation_sur_materiel_et_images_d_amorcage": "Installation on hardware and boot images",
    "canaux_de_mise_a_jour_et_fenetre_de_support": "Update channels and support window",
    "installation_et_reinstallation_de_macos": "Macos installation and reinstallation",
    "origine_et_nomenclature_des_versions": "Origin and version nomenclature",
    "avis_de_securite_et_traitement_des_correctifs": "Security advisories and patch handling",
    "origine_et_premieres_versions_stables": "Origin and first stable versions",
    "cadence_de_publication_et_versions_prises_en_charge": "Publication cadence and supported versions",
    "installation_et_supports_d_amorcage": "Installation and boot media",
    "installation_multivariante_et_conditions_d_emploi": "Multi variant installation and usage conditions",
    "origine_et_lignee_du_projet": "Project origin and lineage",
    "canal_de_publication_et_versions_maintenues": "Publication channel and maintained versions",
    "installation_par_image_iso_et_etat_initial_du_pare_feu": "Iso image installation and initial firewall state",
    "depot_contrib_et_distribution_du_logiciel": "Contrib repository and software distribution",
    "distribution_quatrieme_edition_et_supports_d_installation": "Fourth edition distribution and installation media",
    "origine_et_lignee_de_recherche_bell_labs": "Bell labs research origin and lineage",
    "catalogue_de_paquets_rapps_et_depot_rapps_db": "Rapps package catalog and rapps db repository",
    "modele_de_securite_herite_de_nt_et_reglages_par_defaut": "Nt inherited security model and default settings",
    "origine_freewin95_et_lancement_de_reactos": "Freewin95 origin and reactos launch",
    "origine_et_chronologie_du_projet": "Project origin and timeline",
    "deploiement_et_mises_a_jour": "Deployment and updates",
    "securite_systeme_et_confinement": "System security and confinement",
    "depot_de_ports_et_scripts_de_construction": "Ports repository and build scripts",
    "installation_sur_materiel_et_prerequis_de_compilation": "Installation on hardware and build prerequisites",
    "catalogue_dapplications_et_depots_logiques": "Application catalog and logical repositories",
    "cycle_de_versions_et_profils_de_mise_a_jour": "Version cycle and update profiles",
    "historique_et_transition_du_socle_freebsd_vers_linux": "History and freebsd to linux base transition",
    "installation_et_verification_des_images": "Installation and image verification",
    "canaux_de_maintenance_et_duree_de_service": "Servicing channels and service duration",
    "installation_et_conditions_materielles": "Installation and hardware requirements",
    "origine_de_la_lignee_et_fin_de_windows_10": "Lineage origin and end of windows 10"
  };

  function sectionTitle(key) {
    return Object.prototype.hasOwnProperty.call(SECTION_TITLES, key)
      ? SECTION_TITLES[key] : humanize(key);
  }

  function safeHref(url) {
    if (!isStr(url)) return null;
    var u = url.trim();
    if (/^(https?:|mailto:)/i.test(u)) return u;
    if (/^\//.test(u) && !/^\/\//.test(u)) return u;
    return null;
  }

  function hostOf(url) {
    try { return new URL(url).host.replace(/^www\./, ""); } catch (e) { return null; }
  }

  /* ------------------------------------------------- primitive renderers */

  function paragraphs(text, className) {
    var box = el("div", { className: className || "prose" });
    String(text).split(/\n{2,}/).forEach(function (p) {
      if (p.trim()) box.appendChild(el("p", { text: p.trim() }));
    });
    return box.childNodes.length ? box : null;
  }

  function bulletList(values) {
    var ul = el("ul", { className: "bullets" });
    values.forEach(function (v) {
      if (isScalar(v)) ul.appendChild(el("li", { text: String(v) }));
    });
    return ul.childNodes.length ? ul : null;
  }

  function pillList(values) {
    var ul = el("ul", { className: "pill-row" });
    values.forEach(function (v) {
      ul.appendChild(el("li", { children: [el("span", { className: "badge", text: String(v) })] }));
    });
    return ul.childNodes.length ? ul : null;
  }

  // Short string arrays (feature names, technologies) read best as pills;
  // sentence-like entries read best as bullets. Purely shape-based.
  function stringArray(values) {
    var short = values.every(function (v) { return v.trim().length <= 28 && !/[.,;]/.test(v); });
    return short ? pillList(values) : bulletList(values);
  }

  /* ----------------------------------------------- recursive content tree */

  // Renders any JSON value into structured UI.
  // level 0 = top-level entry of `content` → card block with heading
  // level 1+ = nested field inside a block → sub-heading + body
  function renderNode(key, value, level) {
    if (value == null || value === "") return null;

    var label = key != null ? sectionTitle(key) : null;

    if (isScalar(value)) {
      var text = String(value);
      if (label && text.length <= 90 && !/\n/.test(text) && level >= 1) {
        return el("div", {
          className: "field",
          children: [el("p", {
            className: "field__inline",
            children: [el("strong", { text: label + " — " }), document.createTextNode(text)]
          })]
        });
      }
      var body = paragraphs(text);
      if (!body) return null;
      return wrapField(label, body, level);
    }

    if (Array.isArray(value)) {
      var scalars = value.filter(isScalar);
      var body2;
      if (scalars.length === value.length) {
        body2 = isStrArray(value) ? stringArray(value) : bulletList(value);
      } else {
        var container = el("div", { className: "stack-tight" });
        value.forEach(function (v, i) {
          var node = renderNode(null, v, level + 1);
          if (node) container.appendChild(node);
        });
        body2 = container.childNodes.length ? container : null;
      }
      if (!body2) return null;
      return wrapField(label, body2, level);
    }

    if (isObj(value)) {
      var inner = el("div");
      Object.keys(value).forEach(function (k) {
        var child = renderNode(k, value[k], level + 1);
        if (child) inner.appendChild(child);
      });
      if (!inner.childNodes.length) return null;
      return wrapField(label, inner, level, true);
    }

    return null;
  }

  function wrapField(label, body, level, isBlock) {
    if (level === 0) {
      var block = el("section", { className: "block" });
      if (label) block.appendChild(el("h3", { className: "block__title", text: label }));
      block.appendChild(body);
      return block;
    }
    var field = el("div", { className: "field" });
    if (label) field.appendChild(el("h4", { className: "block__title--sub", text: label }));
    field.appendChild(body);
    return field;
  }

  // Conventional field names carry an editorial role. Giving them distinct,
  // low-saturation tones stops a resource reading as 25 identical cards.
  // Purely presentational and entirely generic: driven by the key, never the id.
  var TONES = {
    positive: ["advantages", "pros", "strengths", "benefits", "who_is_it_for"],
    negative: ["disadvantages", "cons", "weaknesses", "drawbacks", "limitations", "who_is_it_not_for"],
    lead: ["introduction", "what_is_it", "overview"],
    verdict: ["verdict", "conclusion", "bottom_line"]
  };
  function toneFor(key) {
    if (typeof key !== "string") return null;
    var k = key.toLowerCase();
    for (var tone in TONES) {
      if (Object.prototype.hasOwnProperty.call(TONES, tone) && TONES[tone].indexOf(k) !== -1) return tone;
    }
    return null;
  }

  // `content` root: each top-level entry becomes a block; simple text entries
  // and structured objects are laid out in a responsive grid where useful.
  function renderContent(content) {
    if (isScalar(content)) return paragraphs(content);
    if (Array.isArray(content)) return renderNode(null, content, 0);
    if (!isObj(content)) return null;

    var container = el("div");
    var buffer = [];

    function flushPair() {
      if (!buffer.length) return;
      if (buffer.length === 1) {
        container.appendChild(buffer[0]);
      } else {
        container.appendChild(el("div", { className: "block-grid", children: buffer }));
      }
      buffer = [];
    }

    Object.keys(content).forEach(function (k) {
      var value = content[k];
      var node = renderNode(k, value, 0);
      if (!node) return;
      // Field-name driven, schema-level tone. Applies to any resource that
      // happens to carry these conventional keys; no per-resource branching.
      var tone = toneFor(k);
      if (tone && node.classList && node.classList.contains("block")) {
        node.setAttribute("data-tone", tone);
      }
      // Short string arrays pair nicely side by side (e.g. pros / cons lists).
      var pairable = isStrArray(value) && value.length <= 8;
      if (pairable) {
        buffer.push(node);
        if (buffer.length === 2) flushPair();
      } else {
        flushPair();
        container.appendChild(node);
      }
    });
    flushPair();

    return container.childNodes.length ? container : null;
  }

  /* ------------------------------------------------ references & links */

  function refCard(ref) {
    var id = isStr(ref.id) ? normalizeId(ref.id) : null;
    var label = isStr(ref.name) ? ref.name : (isStr(ref.id) ? humanize(ref.id) : null);
    if (!label) return null;

    var qualifier = ["role", "type", "relation"]
      .map(function (k) { return isStr(ref[k]) ? humanize(ref[k]) : null; })
      .filter(Boolean).join(" · ");

    var children = [el("span", {
      className: "ref__name",
      children: [
        el("span", { className: "marker", text: "\u003e", attrs: { "aria-hidden": "true" } }),
        document.createTextNode(label)
      ]
    })];
    if (qualifier) children.push(el("span", { className: "ref__role", text: qualifier }));
    var noteText = isStr(ref.note) ? ref.note : (isStr(ref.description) ? ref.description : null);
    if (noteText) children.push(el("span", { className: "muted", text: noteText }));

    // Optimistically a link; resolveReferences() downgrades it if no JSON exists.
    if (id) {
      return el("a", {
        className: "ref",
        attrs: { href: LIBRARY_BASE + id + "/", "data-ref-id": id },
        children: children
      });
    }
    return el("div", { className: "ref ref--inert", children: children });
  }

  function renderRefs(value) {
    var arr = Array.isArray(value) ? value : (isObj(value) ? [value] : null);
    if (!isArr(arr)) return null;
    var ul = el("ul", { className: "ref-grid" });
    arr.forEach(function (ref) {
      var card = isObj(ref) ? refCard(ref)
        : (isStr(ref) ? refCard({ id: ref }) : null);
      if (card) ul.appendChild(el("li", { children: [card] }));
    });
    return ul.childNodes.length ? ul : null;
  }

  function renderLinks(value) {
    // Accepts an array of entries or a map { label: url }.
    var arr;
    if (isObj(value)) {
      arr = Object.keys(value).map(function (k) {
        if (isStr(value[k])) return { label: humanize(k), url: value[k] };
        if (isObj(value[k])) {
          var o = Object.assign({}, value[k]);
          if (!isStr(o.label) && !isStr(o.title) && !isStr(o.name)) o.label = humanize(k);
          return o;
        }
        return null;
      }).filter(Boolean);
    } else {
      arr = value;
    }
    if (!isArr(arr)) return null;

    var ul = el("ul", { className: "linklist" });
    arr.forEach(function (item) {
      var li = el("li");

      if (isStr(item)) {
        var h0 = safeHref(item);
        li.appendChild(h0 ? el("a", { text: item, attrs: { href: h0, rel: "noopener noreferrer" } })
                          : document.createTextNode(item));
      } else if (isObj(item)) {
        var href = safeHref(item.url || item.href || item.link);
        var label = [item.title, item.label, item.name].find(isStr)
          || (href ? hostOf(href) || href : null);
        if (href && label) {
          li.appendChild(el("a", { text: label, attrs: { href: href, rel: "noopener noreferrer" } }));
          var host = hostOf(href);
          if (host && host !== label) li.appendChild(el("span", { className: "url", text: host }));
        } else if (label) {
          li.appendChild(el("span", { text: label }));
        }
        var extra = ["type", "publisher", "author", "date", "accessed", "note", "description"]
          .map(function (k) { return isStr(item[k]) ? item[k] : null; })
          .filter(Boolean).join(" · ");
        if (extra) li.appendChild(el("span", { className: "muted", text: extra }));
      }

      if (li.childNodes.length) ul.appendChild(li);
    });
    return ul.childNodes.length ? ul : null;
  }

  function renderVariants(value) {
    if (isStrArray(value)) return pillList(value);
    if (!isArr(value)) return renderNode(null, value, 0);
    var wrapper = el("div");
    value.forEach(function (v) {
      if (isStr(v)) { wrapper.appendChild(el("div", { className: "block", children: [el("p", { text: v })] })); return; }
      if (!isObj(v)) return;
      var name = [v.name, v.title, v.id].find(isStr);
      var block = el("section", { className: "block" });
      if (name) block.appendChild(el("h3", { className: "block__title", text: name }));
      Object.keys(v).forEach(function (k) {
        if (["name", "title"].indexOf(k) !== -1) return;
        var node = renderNode(k, v[k], 1);
        if (node) block.appendChild(node);
      });
      if (block.childNodes.length) wrapper.appendChild(block);
    });
    return wrapper.childNodes.length ? wrapper : null;
  }

  /* -------------------------------------------------------- schema layout */

  var SECTIONS = [
    { key: "content",    label: "Documentation",       render: renderContent },
    { key: "components", label: "Components",          render: renderRefs },
    { key: "relations",  label: "Related / Alternatives", render: renderRefs },
    { key: "variants",   label: "Variants",            render: renderVariants },
    { key: "links",      label: "Links",               render: renderLinks },
    { key: "articles",   label: "Articles",            render: renderLinks },
    { key: "sources",    label: "Sources",             render: renderLinks }
  ];

  var HEADER_KEYS = ["id", "name", "type", "component_type", "category", "summary", "tags",
                     "status", "platforms", "license", "last_verified"];

  function metaBadge(key, value, status) {
    var valueNode = el("span", {
      className: "resource-meta__value",
      text: String(value),
      attrs: status ? { "data-status": status } : null
    });
    return el("li", {
      className: "resource-meta__item",
      children: [
        el("span", { className: "resource-meta__key", text: key }),
        valueNode
      ]
    });
  }

  function renderHeader(data) {
    var header = el("header", {
      className: "resource__header",
      attrs: isStr(data.category) ? { "data-category": data.category } : null
    });

    header.appendChild(el("a", {
      className: "resource__back",
      attrs: { href: LIBRARY_BASE },
      text: "\u2190 Library"
    }));

    if (isStr(data.category)) {
      header.appendChild(el("p", { className: "resource__kicker", text: data.category }));
    } else if (isStr(data.type)) {
      header.appendChild(el("p", { className: "resource__kicker", text: humanize(data.type) }));
    }
    header.appendChild(el("h1", {
      className: "resource__title",
      text: isStr(data.name) ? data.name : data.id
    }));
    if (isStr(data.summary)) {
      header.appendChild(el("p", { className: "resource__summary", text: data.summary }));
    }

    var meta = el("ul", { className: "resource__meta", attrs: { "aria-label": "Metadata" } });
    if (isStr(data.category)) meta.appendChild(metaBadge("category", data.category));
    if (isStr(data.type)) meta.appendChild(metaBadge("type", humanize(data.type)));
    if (isStr(data.component_type)) meta.appendChild(metaBadge("component type", humanize(data.component_type)));
    if (isStr(data.status)) meta.appendChild(metaBadge("status", data.status, data.status));
    if (isStr(data.license)) meta.appendChild(metaBadge("license", data.license));
    if (isStrArray(data.platforms)) meta.appendChild(metaBadge("platforms", data.platforms.join(", ")));
    if (isStr(data.id)) meta.appendChild(metaBadge("id", data.id));
    if (isStr(data.last_verified)) meta.appendChild(metaBadge("verified", data.last_verified));
    if (meta.childNodes.length) header.appendChild(meta);

    if (isStrArray(data.tags)) {
      var tags = el("ul", { className: "resource__tags", attrs: { "aria-label": "Tags" } });
      data.tags.forEach(function (t) {
        tags.appendChild(el("li", { children: [el("span", { className: "resource-tag", text: t })] }));
      });
      header.appendChild(tags);
    }

    return header;
  }

  function section(label, body, id) {
    var secId = "section-" + id;
    var titleId = secId + "-title";
    var sec = el("section", {
      className: "resource__section",
      attrs: { id: secId, "aria-labelledby": titleId }
    });
    sec.appendChild(el("h2", { className: "section-title", text: label, attrs: { id: titleId } }));
    sec.appendChild(body);
    return sec;
  }

  function renderToc(items) {
    if (items.length < 2) return null;
    var nav = el("nav", { className: "resource-toc", attrs: { "aria-label": "On this page" } });
    nav.appendChild(el("p", { className: "resource-toc__title", text: "On this page" }));
    var list = el("ol");
    items.forEach(function (item) {
      list.appendChild(el("li", {
        children: [el("a", {
          text: item.label,
          attrs: { href: window.location.pathname + "#" + item.id }
        })]
      }));
    });
    nav.appendChild(list);
    return nav;
  }

  function renderResource(data) {
    var article = el("article", {
      className: "resource",
      attrs: { "data-resource-id": String(data.id || "") }
    });
    article.appendChild(renderHeader(data));

    var main = el("div", { className: "resource__main" });
    var toc = [];

    SECTIONS.forEach(function (s) {
      var value = data[s.key];
      if (value == null || (Array.isArray(value) && !value.length)) return;
      var body = s.render(value);
      if (!body) return;
      main.appendChild(section(s.label, body, s.key));
      toc.push({ id: "section-" + s.key, label: s.label });
    });

    // Any further schema-conformant field is still rendered, generically.
    var known = HEADER_KEYS.concat(SECTIONS.map(function (s) { return s.key; }));
    Object.keys(data).forEach(function (k) {
      if (known.indexOf(k) !== -1) return;
      var body = renderNode(null, data[k], 0);
      if (!body) return;
      main.appendChild(section(humanize(k), body, k));
      toc.push({ id: "section-" + k, label: humanize(k) });
    });

    var layout = el("div", { className: "resource__layout", children: [main] });
    var tocNav = renderToc(toc);
    if (tocNav) layout.appendChild(tocNav);
    else layout.className += " resource__layout--single";
    article.appendChild(layout);

    return article;
  }

  /* ------------------------------------ reference resolution (no invention) */

  function resolveReferences(root) {
    Array.prototype.slice.call(root.querySelectorAll("a[data-ref-id]")).forEach(function (a) {
      var id = a.getAttribute("data-ref-id");
      fetch(DATA_BASE + id + ".json", { method: "GET", cache: "no-cache" })
        .then(function (r) { if (!r.ok) throw new Error("missing"); })
        .catch(function () {
          var inert = el("div", { className: "ref ref--inert" });
          inert.setAttribute("title", "Not documented yet");
          while (a.firstChild) inert.appendChild(a.firstChild);
          a.parentNode.replaceChild(inert, a);
        });
    });
  }

  // Component pages read the generated reverse index and list the resources
  // that reference them. Canonical relationship data stays in resource JSON.
  function renderBacklinks(article, id) {
    fetch(DATA_BASE + "_relations.json", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      })
      .then(function (text) {
        var index = JSON.parse(text);
        var ids = index && index.targets && Array.isArray(index.targets[id])
          ? index.targets[id] : [];
        var host = (typeof article.querySelector === "function" && article.querySelector(".resource__main")) || article;

        if (!ids.length) {
          host.appendChild(section("Referenced by", el("p", {
            className: "note",
            text: "No Library resources currently reference this component."
          }), "referenced-by"));
          return;
        }

        return Promise.all(ids.map(function (rid) {
          return fetch(DATA_BASE + rid + ".json", { cache: "no-cache" })
            .then(function (r) { return r.ok ? r.json() : null; })
            .catch(function () { return null; })
            .then(function (data) { return data && isStr(data.name) ? data : null; });
        })).then(function (items) {
          var resources = items.filter(Boolean).sort(function (a, b) {
            return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
          });
          if (!resources.length) return;
          var list = el("ul", { className: "linklist" });
          resources.forEach(function (resource) {
            var li = el("li");
            li.appendChild(el("a", {
              text: resource.name,
              attrs: { href: LIBRARY_BASE + resource.id + "/" }
            }));
            if (isStr(resource.type)) {
              li.appendChild(el("span", { className: "muted", text: humanize(resource.type) }));
            }
            list.appendChild(li);
          });
          host.appendChild(section("Referenced by", list, "referenced-by"));
        });
      })
      .catch(function () { /* backlinks are supplementary; never break the page */ });
  }

  /* ------------------------------------------------------------ validation */

  var REQUIRED = ["id", "name", "type", "summary", "tags", "status",
                  "content", "sources", "last_verified"];

  function missingRequired(data) {
    return REQUIRED.filter(function (k) {
      var v = data[k];
      if (v == null) return true;
      if (typeof v === "string") return v.trim() === "";
      if (Array.isArray(v)) return v.length === 0;
      if (typeof v === "object") return Object.keys(v).length === 0;
      return false;
    });
  }

  /* ----------------------------------------------------------------- mount */

  function showMessage(mount, title, detail, links, code) {
    clear(mount);
    var actions = el("p", { className: "error-panel__actions" });
    (links || [{ label: "\u2190 Back to Library", href: LIBRARY_BASE }]).forEach(function (link) {
      actions.appendChild(el("a", { text: link.label, attrs: { href: link.href } }));
    });
    mount.appendChild(el("div", {
      className: "error-panel",
      children: [
        el("p", { className: "error-panel__code", text: code || "error" }),
        el("h1", { text: title }),
        detail ? el("p", { text: detail }) : null,
        actions
      ].filter(Boolean)
    }));
  }

  function build(mount) {
    var info = routeInfo(window.location);
    setCurrentSection(info.kind === "library");

    if (info.kind === "page") {
      setTitle("Page not found");
      showMessage(mount, "Page not found",
        "The page you requested does not exist. It may have been moved, or the address may be incomplete.",
        [
          { label: "\u2190 Back to home", href: BASE },
          { label: "Browse the Library", href: LIBRARY_BASE }
        ], "404");
      return;
    }

    if (!info.id) {
      setTitle("Resource not found");
      showMessage(mount, "Resource not found",
        "This address does not point to a valid Library resource.",
        [{ label: "\u2190 Back to Library", href: LIBRARY_BASE }], "404");
      return;
    }

    var id = info.id;
    mount.setAttribute("aria-busy", "true");
    clear(mount);
    mount.appendChild(el("p", { className: "status", text: "Loading " + id + "\u2026" }));

    fetch(DATA_BASE + id + ".json", { cache: "no-cache" })
      .then(function (r) {
        if (!r.ok) {
          var error = new Error("HTTP " + r.status);
          error.status = r.status;
          throw error;
        }
        return r.text();
      })
      .then(function (text) {
        var data = JSON.parse(text);
        var missing = missingRequired(data);
        if (missing.length) throw new Error("missing required field(s): " + missing.join(", "));
        if (isStr(data.id) && data.id !== id) throw new Error("id mismatch: file declares '" + data.id + "'");

        clear(mount);
        var article = renderResource(data);
        mount.appendChild(article);
        document.title = (isStr(data.name) ? data.name : id) + " \u2014 V\u039eRN Library";
        resolveReferences(article);
        if (data.type === "component") renderBacklinks(article, id);
      })
      .catch(function (err) {
        // Keep diagnostics for developers, but show the visitor a plain message.
        if (typeof console !== "undefined" && console.error) {
          console.error("VERN library: could not build /library/" + id + "/", err);
        }
        if (err && err.status === 404) {
          setTitle("Resource not found");
          showMessage(mount, "Resource not found",
            "There is no Library entry for \u201c" + id + "\u201d.",
            [{ label: "\u2190 Back to Library", href: LIBRARY_BASE }], "404");
        } else {
          setTitle("Resource unavailable");
          showMessage(mount, "Resource unavailable",
            "This resource could not be loaded. Please try again, or return to the Library.",
            [{ label: "\u2190 Back to Library", href: LIBRARY_BASE }], "error");
        }
      })
      .finally(function () { mount.removeAttribute("aria-busy"); });
  }

  function init() {
    var mount = document.getElementById("library-resource");
    if (mount) build(mount);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
