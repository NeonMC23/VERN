#!/usr/bin/env python3
"""Validate VERN Library data and generated relationship index.

Usage:
    python3 scripts/validate-library.py
    python3 scripts/validate-library.py --strict-refs

Exit codes: 0 valid (warnings allowed), 1 validation errors.
"""
import argparse
import collections
import datetime
import glob
import json
import os
import re
import sys
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIBRARY = os.path.join(ROOT, "data", "library")
CATALOG_JS = os.path.join(ROOT, "assets", "js", "library-catalog.js")
RELATIONS = os.path.join(LIBRARY, "_relations.json")

ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
COMPONENT_TYPE_RE = re.compile(r"^[a-z0-9]+(?:_[a-z0-9]+)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

REQUIRED = ["id", "name", "type", "summary", "tags", "status", "content", "sources", "last_verified"]
CATEGORIES = {
    "Operating System", "Application", "Browser", "Extension", "Website",
    "Web Service", "Web Tool", "Web Technology", "Standard", "Component",
}
TYPES = {
    "operating_system", "application", "browser", "browser_extension", "service",
    "website", "framework", "project", "technology", "protocol", "standard", "component",
}
STATUSES = {"active", "maintained", "experimental", "discontinued", "deprecated"}


def read_json(path):
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def load_catalog_ids():
    text = open(CATALOG_JS, encoding="utf-8").read()
    match = re.search(r"var LIBRARY_RESOURCES = \[(.*?)\];", text, re.S)
    if not match:
        return None
    return re.findall(r'"([^"]+)"', match.group(1))


def validate_refs(entry_id, data, errors, warnings, unresolved):
    for field in ("components", "relations"):
        refs = data.get(field)
        if refs is None:
            continue
        if not isinstance(refs, list):
            errors.append(f"{entry_id}: {field} must be an array")
            continue
        seen_targets = set()
        for index, ref in enumerate(refs):
            if not isinstance(ref, dict):
                errors.append(f"{entry_id}: {field}[{index}] must be an object")
                continue
            target = ref.get("id")
            if not isinstance(ref.get("name"), str) or not ref["name"].strip():
                errors.append(f"{entry_id}: {field}[{index}] needs a name")
            if field == "relations" and not (ref.get("relation") or ref.get("type")):
                errors.append(f"{entry_id}: relations[{index}] needs a relation or type")
            if field == "relations" and not target:
                if isinstance(ref.get("name"), str) and ref["name"].strip():
                    warnings.append(
                        f"{entry_id}: relation without id ({ref['name']}) remains non-navigable"
                    )
                    continue
                errors.append(f"{entry_id}: {field}[{index}] needs an id or a name")
                continue
            if not isinstance(target, str) or not ID_RE.match(target):
                errors.append(f"{entry_id}: {field}[{index}] has invalid id {target!r}")
                continue
            if target == entry_id:
                errors.append(f"{entry_id}: {field}[{index}] references its own entry")
            if target in seen_targets:
                warnings.append(f"{entry_id}: duplicate {field} reference to {target}")
            seen_targets.add(target)
            if not os.path.exists(os.path.join(LIBRARY, target + ".json")):
                unresolved[target].add(entry_id)


def local_route_error(raw, base_dir, origin):
    """Return an error string for a broken local path, else None."""
    if not isinstance(raw, str) or not raw.strip():
        return None
    raw = raw.strip()
    parsed = urlparse(raw)
    if parsed.scheme or parsed.netloc or raw.startswith("//") or raw.startswith("#"):
        return None
    path = unquote(parsed.path)
    if not path:
        return None

    if path.startswith("/"):
        rel = path.lstrip("/")
        if rel.startswith("VERN/"):
            rel = rel[len("VERN/"):]
        candidate = os.path.join(ROOT, rel)
        parts = [part for part in rel.split("/") if part]
    else:
        candidate = os.path.normpath(os.path.join(base_dir, path))
        parts = [part for part in path.split("/") if part]

    # Library resource routes are dynamic shells backed by JSON files.
    if "library" in parts:
        index = parts.index("library")
        if index + 1 < len(parts):
            rid = parts[index + 1]
            if rid not in ("index.html",) and not rid.startswith("#"):
                rid = rid[:-5] if rid.endswith(".html") else rid
                if not ID_RE.match(rid):
                    return f"{origin}: invalid Library route {raw!r}"
                if not os.path.exists(os.path.join(LIBRARY, rid + ".json")):
                    return f"{origin}: Library route {raw!r} has no resource file"
                return None

    if path.endswith("/"):
        candidate = os.path.join(candidate, "index.html")
    if not os.path.exists(candidate):
        return f"{origin}: broken internal route {raw!r}"
    return None


def validate_json_links(entry_id, data, errors):
    links = data.get("links")
    if links is None:
        return
    values = []
    if isinstance(links, dict):
        values = list(links.values())
    elif isinstance(links, list):
        for item in links:
            if isinstance(item, str):
                values.append(item)
            elif isinstance(item, dict):
                values.append(item.get("url"))
    else:
        errors.append(f"{entry_id}: links must be an object or array")
        return
    for raw in values:
        problem = local_route_error(raw, LIBRARY, entry_id)
        if problem:
            errors.append(problem)


def validate_html_routes(errors):
    pages = sorted(glob.glob(os.path.join(ROOT, "*.html")))
    pages += sorted(glob.glob(os.path.join(ROOT, "*", "index.html")))
    pages = [p for p in pages if not os.path.basename(p).startswith("_")]
    for page in pages:
        with open(page, encoding="utf-8") as handle:
            text = handle.read()
        relpage = os.path.relpath(page, ROOT)
        for raw in re.findall(r'(?:href|src)="([^"]+)"', text):
            problem = local_route_error(raw, ROOT, relpage)
            if problem:
                errors.append(problem)


def main():
    parser = argparse.ArgumentParser(description="Validate VERN Library data")
    parser.add_argument("--strict-refs", action="store_true",
                        help="fail when any component/relation target is undocumented")
    args = parser.parse_args()

    errors = []
    warnings = []
    unresolved = collections.defaultdict(set)
    records = {}
    names = collections.defaultdict(list)
    source_urls = []

    paths = sorted(glob.glob(os.path.join(LIBRARY, "*.json")))
    data_paths = [p for p in paths if not os.path.basename(p).startswith("_")]
    for path in data_paths:
        base = os.path.basename(path)[:-5]
        if base.startswith("test-"):
            continue
        try:
            data = read_json(path)
        except Exception as exc:
            errors.append(f"{base}: invalid JSON: {exc}")
            continue
        if not isinstance(data, dict):
            errors.append(f"{base}: top-level value must be an object")
            continue
        rid = data.get("id")
        if not isinstance(rid, str) or not ID_RE.match(rid):
            errors.append(f"{base}: invalid or missing id {rid!r}")
            continue
        if rid != base:
            errors.append(f"{base}: id {rid!r} does not match filename")
        if rid in records:
            errors.append(f"{base}: duplicate id")
            continue
        records[rid] = data
        names[str(data.get("name", "")).lower()].append(rid)

        for key in REQUIRED:
            value = data.get(key)
            if value is None or value == "" or value == [] or value == {}:
                errors.append(f"{rid}: missing required field {key}")
        if data.get("category") not in CATEGORIES:
            errors.append(f"{rid}: invalid category {data.get('category')!r}")
        if data.get("type") not in TYPES:
            errors.append(f"{rid}: invalid type {data.get('type')!r}")
        if data.get("status") not in STATUSES:
            errors.append(f"{rid}: invalid status {data.get('status')!r}")
        if not isinstance(data.get("name"), str) or not data["name"].strip():
            errors.append(f"{rid}: name must be a non-empty string")
        if not isinstance(data.get("summary"), str) or not data["summary"].strip():
            errors.append(f"{rid}: summary must be a non-empty string")
        if not isinstance(data.get("tags"), list) or not data.get("tags"):
            errors.append(f"{rid}: tags must be a non-empty array")
        elif any(not isinstance(tag, str) or not tag.strip() for tag in data["tags"]):
            errors.append(f"{rid}: tags must contain non-empty strings")
        if not isinstance(data.get("content"), dict) or not data.get("content"):
            errors.append(f"{rid}: content must be a non-empty object")
        if not isinstance(data.get("sources"), list) or not data.get("sources"):
            errors.append(f"{rid}: sources must be a non-empty array")
        last_verified = data.get("last_verified")
        if not isinstance(last_verified, str) or not DATE_RE.match(last_verified):
            errors.append(f"{rid}: last_verified must be YYYY-MM-DD")
        else:
            try:
                datetime.date.fromisoformat(last_verified)
            except ValueError:
                errors.append(f"{rid}: last_verified is not a valid calendar date")

        if data.get("type") == "component":
            if data.get("category") != "Component":
                errors.append(f"{rid}: component must use category 'Component'")
            ctype = data.get("component_type")
            if not isinstance(ctype, str) or not COMPONENT_TYPE_RE.match(ctype):
                errors.append(f"{rid}: component_type missing or invalid")
        elif "component_type" in data:
            errors.append(f"{rid}: component_type is only valid for component entries")

        if isinstance(data.get("sources"), list):
            seen_source_urls = set()
            for index, source in enumerate(data["sources"]):
                if not isinstance(source, dict) or not isinstance(source.get("url"), str):
                    errors.append(f"{rid}: sources[{index}] needs a url")
                    continue
                if not isinstance(source.get("title"), str) or not source["title"].strip():
                    errors.append(f"{rid}: sources[{index}] needs a title")
                if "type" in source and not isinstance(source["type"], str):
                    errors.append(f"{rid}: sources[{index}] type must be a string")
                url = source["url"]
                parsed = urlparse(url)
                if parsed.scheme not in ("http", "https") or not parsed.netloc:
                    errors.append(f"{rid}: sources[{index}] has invalid URL {url!r}")
                elif parsed.scheme == "http":
                    warnings.append(f"{rid}: source uses http: {url}")
                if url in seen_source_urls:
                    errors.append(f"{rid}: duplicate source URL {url!r}")
                seen_source_urls.add(url)
                source_urls.append(url)

        validate_json_links(rid, data, errors)
        validate_refs(rid, data, errors, warnings, unresolved)

    # Catalog list must match the data files (excluding test fixtures and generated files).
    listed = load_catalog_ids()
    expected = set(records)
    if listed is None:
        errors.append("could not read LIBRARY_RESOURCES from library-catalog.js")
    else:
        if len(listed) != len(set(listed)):
            errors.append("LIBRARY_RESOURCES contains duplicate ids")
        listed_set = set(listed)
        for missing in sorted(expected - listed_set):
            errors.append(f"resource file not listed in LIBRARY_RESOURCES: {missing}")
        for extra in sorted(listed_set - expected):
            errors.append(f"LIBRARY_RESOURCES id has no resource file: {extra}")

    # Generated reverse index must match canonical references.
    computed = {}
    for rid, data in records.items():
        for field in ("components", "relations"):
            refs = data.get(field)
            if not isinstance(refs, list):
                continue
            for ref in refs:
                if isinstance(ref, dict) and isinstance(ref.get("id"), str) and ref["id"]:
                    computed.setdefault(ref["id"], set()).add(rid)
    computed_json = {k: sorted(v) for k, v in sorted(computed.items())}
    if not os.path.exists(RELATIONS):
        errors.append("missing data/library/_relations.json (run scripts/build-library-relations.py)")
    else:
        try:
            index = read_json(RELATIONS)
            if index.get("targets") != computed_json:
                errors.append("data/library/_relations.json is stale; run scripts/build-library-relations.py")
        except Exception as exc:
            errors.append(f"_relations.json invalid: {exc}")

    for name, ids in sorted(names.items()):
        if name and len(ids) > 1:
            errors.append(f"duplicate display name {name!r}: {', '.join(ids)}")

    validate_html_routes(errors)

    if unresolved:
        total = sum(len(v) for v in unresolved.values())
        warnings.append(
            f"{total} references across {len(unresolved)} target ids are not documented yet "
            "(vendor-specific or one-off components remain inert)"
        )

    print(f"Library entries: {len(records)}")
    print(f"Components: {sum(1 for d in records.values() if d.get('type') == 'component')}")
    print(f"Library references: {sum(len(v) for v in unresolved.values())} unresolved source/target pairs; {len(unresolved)} unique unresolved ids")
    print(f"Duplicate display names: {sum(1 for ids in names.values() if len(ids) > 1)}")
    print(f"HTTP source URLs (warning): {sum(1 for u in source_urls if urlparse(u).scheme == 'http')}")
    print(f"Warnings: {len(warnings)}")
    for warning in warnings[:20]:
        print("  warn:", warning)
    if len(warnings) > 20:
        print(f"  ... {len(warnings) - 20} more warnings")
    print(f"Errors: {len(errors)}")
    for error in errors:
        print("  error:", error)
    if args.strict_refs and unresolved:
        print(f"Strict reference check failed: {len(unresolved)} unresolved targets")
        return 1
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
