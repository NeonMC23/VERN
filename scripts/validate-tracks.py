#!/usr/bin/env python3
"""Validate VERN Tracks manifest, lesson JSON and frozen widget constraints.

Read-only. Usage:
    python3 scripts/validate-tracks.py

Exit codes: 0 valid, 1 validation errors.
"""
import glob
import json
import os
import re
import sys
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TRACKS = os.path.join(ROOT, "data", "tracks")
LIBRARY = os.path.join(ROOT, "data", "library")
INDEX = os.path.join(TRACKS, "index.json")

ID_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")

LEAF = {"heading", "text", "code", "list", "definition", "table", "quote", "image"}
CONTAINERS = {"callout", "accordion", "tabs", "steps"}
EXERCISES = {"choice", "text_input", "fill_blank", "matching", "ordering"}
COMPARE_MODES = {"exact", "ci", "numeric", "contains"}
CALLOUT_VARIANTS = {"note", "tip", "warning", "key-points"}

errors = []
warnings = []


def err(msg):
    errors.append(msg)


def warn(msg):
    warnings.append(msg)


def read_json(path, label):
    try:
        with open(path, encoding="utf-8") as handle:
            return json.load(handle)
    except Exception as exc:  # noqa: BLE001 - report file and parser detail
        err(f"{label}: invalid JSON: {exc}")
        return None


def safe_href(href):
    if not isinstance(href, str) or not href.strip():
        return False
    raw = href.strip()
    if raw.startswith("//") or re.search(r"[\x00-\x1f\x7f]", raw):
        return False
    parsed = urlparse(raw)
    if parsed.scheme:
        if parsed.scheme == "https":
            return bool(parsed.netloc)
        if parsed.scheme == "http":
            return parsed.hostname in ("localhost", "127.0.0.1", "::1", "[::1]")
        return False
    return True


def check_inline(value, ctx, required=True):
    if isinstance(value, str):
        if required and not value.strip():
            err(f"{ctx}: inline text must not be empty")
            return
        return
    if not isinstance(value, list):
        if required:
            err(f"{ctx}: expected inline string or array")
        return
    if required and not value:
        err(f"{ctx}: inline array must not be empty")
        return
    for i, item in enumerate(value):
        ictx = f"{ctx}[{i}]"
        if isinstance(item, str):
            continue
        if not isinstance(item, dict):
            err(f"{ictx}: inline item must be a string or object")
            continue
        if not isinstance(item.get("text"), str) or not item["text"].strip():
            err(f"{ictx}: inline object needs non-empty text")
        typ = item.get("type")
        if typ not in ("inline_code", "strong", "emphasis", "link"):
            err(f"{ictx}: unsupported inline type {typ!r}")
        if typ == "link":
            href = item.get("href")
            if not safe_href(href):
                err(f"{ictx}: link href is missing or uses a disallowed target {href!r}")
            else:
                check_library_link(href, ictx)


def check_library_link(href, ctx):
    raw = href.strip()
    parsed = urlparse(raw)
    if parsed.scheme or parsed.netloc:
        return
    rel = raw.lstrip("/")
    if rel.startswith("library/"):
        rest = rel[len("library/"):].strip("/")
        if not rest:
            return
        rid = rest.split("/")[0]
        if rid.endswith(".html"):
            rid = rid[:-5]
        if not ID_RE.match(rid):
            err(f"{ctx}: invalid Library route {href!r}")
        elif not os.path.exists(os.path.join(LIBRARY, rid + ".json")):
            err(f"{ctx}: Library link target does not exist: {href!r}")


def check_source_refs(refs, ctx, source_ids):
    if refs is None:
        return
    values = [refs] if isinstance(refs, str) else refs
    if not isinstance(values, list):
        err(f"{ctx}: source_ref must be a string or array of strings")
        return
    for ref in values:
        if not isinstance(ref, str) or not ref.strip():
            err(f"{ctx}: source_ref entries must be non-empty strings")
        elif ref not in source_ids:
            warn(f"{ctx}: source_ref {ref!r} has no matching lesson source")


def check_leaf(block, ctx, source_ids):
    typ = block.get("type")
    if typ not in LEAF:
        err(f"{ctx}: unsupported leaf block type {typ!r}")
        return
    check_source_refs(block.get("source_ref"), ctx, source_ids)

    if typ == "heading":
        if not isinstance(block.get("text"), str) or not block["text"].strip():
            err(f"{ctx}: heading needs non-empty text")
    elif typ == "text":
        has_content = "content" in block
        has_text = isinstance(block.get("text"), str) and block["text"].strip()
        if has_content:
            check_inline(block["content"], f"{ctx}.content")
        if not has_content and not has_text:
            err(f"{ctx}: text needs non-empty text or content")
    elif typ == "code":
        if not (isinstance(block.get("code"), str) and block["code"].strip()) and not (
            isinstance(block.get("text"), str) and block["text"].strip()
        ):
            err(f"{ctx}: code needs code or text")
    elif typ == "list":
        items = block.get("items")
        if not isinstance(items, list) or not items:
            err(f"{ctx}: list needs non-empty items")
        else:
            for i, item in enumerate(items):
                check_inline(item, f"{ctx}.items[{i}]")
    elif typ == "definition":
        items = block.get("items")
        if not isinstance(items, list) or not items:
            err(f"{ctx}: definition needs non-empty items")
        else:
            for i, item in enumerate(items):
                if not isinstance(item, dict):
                    err(f"{ctx}.items[{i}]: definition item must be an object")
                    continue
                check_inline(item.get("term"), f"{ctx}.items[{i}].term")
                check_inline(item.get("definition"), f"{ctx}.items[{i}].definition")
    elif typ == "table":
        columns = block.get("columns")
        if not isinstance(columns, list) or not columns or any(
            not isinstance(c, str) or not c.strip() for c in columns
        ):
            err(f"{ctx}: table needs non-empty string columns")
            columns = []
        rows = block.get("rows")
        if not isinstance(rows, list) or not rows:
            err(f"{ctx}: table needs non-empty rows")
        elif columns:
            for i, row in enumerate(rows):
                if not isinstance(row, list) or len(row) != len(columns):
                    err(f"{ctx}.rows[{i}]: row must have {len(columns)} cells")
                    continue
                for j, cell in enumerate(row):
                    check_inline(cell, f"{ctx}.rows[{i}][{j}]")
    elif typ == "quote":
        check_inline(block.get("content"), f"{ctx}.content")
        if "href" in block and block["href"] is not None and not isinstance(block["href"], str):
            err(f"{ctx}: quote href must be a string")
    elif typ == "image":
        src = block.get("src")
        alt = block.get("alt")
        if not isinstance(src, str) or not src.strip():
            err(f"{ctx}: image needs src")
        elif not isinstance(alt, str) or not alt.strip():
            err(f"{ctx}: image needs non-empty alt text")
        else:
            parsed = urlparse(src.strip())
            if not parsed.scheme and not src.strip().startswith("//"):
                # Repository media resolves relative to the lesson JSON directory.
                relbase = ctx.split(" ")[0]  # callers prefix ctx with lesson-relative dir
                # The caller supplies image path existence check separately below.
                pass
            elif not safe_href(src):
                err(f"{ctx}: image src uses a disallowed URL {src!r}")


def check_exercise_common(block, ctx, source_ids):
    check_inline(block.get("prompt"), f"{ctx}.prompt")
    if "stem" in block:
        stem = block["stem"]
        if not isinstance(stem, list) or not stem:
            err(f"{ctx}: stem must be a non-empty array of leaf blocks")
        else:
            for i, item in enumerate(stem):
                if not isinstance(item, dict):
                    err(f"{ctx}.stem[{i}]: stem item must be an object")
                elif item.get("type") in CONTAINERS or item.get("type") in EXERCISES:
                    err(f"{ctx}.stem[{i}]: stem accepts leaf blocks only")
                else:
                    check_leaf(item, f"{ctx}.stem[{i}]", source_ids)
    for key in ("hint", "explanation"):
        if key in block:
            check_inline(block[key], f"{ctx}.{key}", required=False)
    if "feedback" in block:
        fb = block["feedback"]
        if not isinstance(fb, dict):
            err(f"{ctx}.feedback: must be an object")
        else:
            for key in ("correct", "incorrect"):
                if key in fb:
                    check_inline(fb[key], f"{ctx}.feedback.{key}", required=False)


def check_exercise(block, ctx, source_ids):
    typ = block.get("type")
    check_exercise_common(block, ctx, source_ids)
    if typ == "choice":
        if not isinstance(block.get("multiple"), bool):
            err(f"{ctx}: choice.multiple must be a boolean")
            multiple = False
        else:
            multiple = block["multiple"]
        options = block.get("options")
        ids = []
        if not isinstance(options, list) or len(options) < 2:
            err(f"{ctx}: choice needs at least two options")
            options = []
        for i, opt in enumerate(options):
            octx = f"{ctx}.options[{i}]"
            if not isinstance(opt, dict):
                err(f"{octx}: option must be an object")
                continue
            oid = opt.get("id")
            if not isinstance(oid, str) or not oid.strip():
                err(f"{octx}: option needs an id")
            elif oid in ids:
                err(f"{octx}: duplicate option id {oid!r}")
            else:
                ids.append(oid)
            check_inline(opt.get("text"), f"{octx}.text")
            if "feedback" in opt:
                check_inline(opt["feedback"], f"{octx}.feedback", required=False)
        answer = block.get("answer")
        if not isinstance(answer, list) or not answer or any(
            not isinstance(a, str) or not a for a in answer
        ):
            err(f"{ctx}: choice needs non-empty string answer array")
        else:
            deduped = set(answer)
            if len(answer) == 1 and not multiple:
                pass
            elif len(deduped) == 1 and not multiple:
                pass
            elif not multiple and len(deduped) != 1:
                err(f"{ctx}: single-answer choice needs exactly one answer id")
            if any(a not in ids for a in deduped):
                err(f"{ctx}: choice answer references an unknown option id")
    elif typ == "text_input":
        accepts = block.get("accept")
        if not isinstance(accepts, list) or not accepts or any(
            not (isinstance(a, str) and a != "") and not (isinstance(a, (int, float)) and not isinstance(a, bool))
            for a in accepts
        ):
            err(f"{ctx}: text_input needs non-empty accept array of strings/numbers")
        if "compare" in block and block["compare"] not in COMPARE_MODES:
            err(f"{ctx}: unsupported compare mode {block.get('compare')!r}")
        if "tolerance" in block and not (
            isinstance(block["tolerance"], (int, float)) and not isinstance(block["tolerance"], bool)
        ):
            err(f"{ctx}: tolerance must be a number")
    elif typ == "fill_blank":
        content = block.get("content")
        if not isinstance(content, list) or not content:
            err(f"{ctx}: fill_blank needs non-empty content array")
        else:
            blanks = 0
            for i, item in enumerate(content):
                ictx = f"{ctx}.content[{i}]"
                if isinstance(item, str):
                    continue
                if not isinstance(item, dict) or item.get("blank") is not True:
                    err(f"{ictx}: fill_blank content item must be a string or a blank object")
                    continue
                blanks += 1
                accepts = item.get("accept")
                if not isinstance(accepts, list) or not accepts or any(
                    not (isinstance(a, str) and a != "") and not (isinstance(a, (int, float)) and not isinstance(a, bool))
                    for a in accepts
                ):
                    err(f"{ictx}: blank needs non-empty accept array")
                if "compare" in item and item["compare"] not in COMPARE_MODES:
                    err(f"{ictx}: unsupported blank compare mode {item.get('compare')!r}")
                if "size" in item and not (
                    isinstance(item["size"], int) and not isinstance(item["size"], bool) and item["size"] > 0
                ):
                    err(f"{ictx}: blank size must be a positive integer")
            if blanks == 0:
                err(f"{ctx}: fill_blank needs at least one blank object")
    elif typ == "matching":
        pairs = block.get("pairs")
        if not isinstance(pairs, list) or len(pairs) < 2:
            err(f"{ctx}: matching needs at least two pairs")
            pairs = []
        lefts, rights = set(), set()
        for i, pair in enumerate(pairs):
            pctx = f"{ctx}.pairs[{i}]"
            if not isinstance(pair, dict):
                err(f"{pctx}: pair must be an object")
                continue
            left, right = pair.get("left"), pair.get("right")
            if not isinstance(left, str) or not left.strip():
                err(f"{pctx}: pair.left must be non-empty text")
            elif left in lefts:
                err(f"{pctx}: duplicate left value {left!r}")
            else:
                lefts.add(left)
            if not isinstance(right, str) or not right.strip():
                err(f"{pctx}: pair.right must be non-empty text")
            elif right in rights:
                err(f"{pctx}: duplicate right value {right!r}")
            else:
                rights.add(right)
    elif typ == "ordering":
        items = block.get("items")
        if not isinstance(items, list) or len(items) < 2:
            err(f"{ctx}: ordering needs at least two items")
            items = []
        ids = []
        for i, item in enumerate(items):
            ictx = f"{ctx}.items[{i}]"
            if not isinstance(item, dict):
                err(f"{ictx}: ordering item must be an object")
                continue
            iid, text = item.get("id"), item.get("text")
            if not isinstance(iid, str) or not iid.strip():
                err(f"{ictx}: ordering item needs an id")
            elif iid in ids:
                err(f"{ictx}: duplicate ordering item id {iid!r}")
            else:
                ids.append(iid)
            if not isinstance(text, str) or not text.strip():
                err(f"{ictx}: ordering item needs non-empty text")
        answer = block.get("answer")
        if not isinstance(answer, list) or len(answer) != len(items) or len(set(answer)) != len(answer):
            err(f"{ctx}: ordering answer must list every item id exactly once")
        elif set(answer) != set(ids):
            err(f"{ctx}: ordering answer ids do not match items")


def check_block(block, ctx, source_ids, allow_container=True):
    if not isinstance(block, dict):
        err(f"{ctx}: block must be an object")
        return
    typ = block.get("type")
    if typ in EXERCISES:
        check_exercise(block, ctx, source_ids)
        return
    if typ in LEAF:
        check_leaf(block, ctx, source_ids)
        return
    if typ not in CONTAINERS or not allow_container:
        if typ in CONTAINERS:
            err(f"{ctx}: containers are not allowed inside containers")
        else:
            err(f"{ctx}: unsupported block type {typ!r}")
        return
    check_source_refs(block.get("source_ref"), ctx, source_ids)
    if typ == "callout":
        if "variant" in block and block["variant"] not in CALLOUT_VARIANTS:
            warn(f"{ctx}: unknown callout variant {block.get('variant')!r} falls back to note")
        content = block.get("content")
        if not isinstance(content, list) or not content:
            err(f"{ctx}: callout needs leaf content")
        else:
            for i, item in enumerate(content):
                check_block(item, f"{ctx}.content[{i}]", source_ids, allow_container=False)
    elif typ == "accordion":
        items = block.get("items")
        if not isinstance(items, list) or not items:
            err(f"{ctx}: accordion needs non-empty items")
        else:
            for i, item in enumerate(items):
                ictx = f"{ctx}.items[{i}]"
                if not isinstance(item, dict) or not isinstance(item.get("title"), str) or not item["title"].strip():
                    err(f"{ictx}: accordion item needs a title")
                    continue
                content = item.get("content")
                if not isinstance(content, list) or not content:
                    err(f"{ictx}: accordion item needs leaf content")
                else:
                    for j, leaf in enumerate(content):
                        check_block(leaf, f"{ictx}.content[{j}]", source_ids, allow_container=False)
    elif typ == "tabs":
        items = block.get("items")
        if not isinstance(items, list) or len(items) < 2:
            err(f"{ctx}: tabs needs at least two items")
            items = []
        for i, item in enumerate(items):
            ictx = f"{ctx}.items[{i}]"
            if not isinstance(item, dict) or not isinstance(item.get("label"), str) or not item["label"].strip():
                err(f"{ictx}: tab needs a label")
                continue
            content = item.get("blocks")
            if not isinstance(content, list) or not content:
                err(f"{ictx}: tab needs leaf blocks")
            else:
                for j, leaf in enumerate(content):
                    check_block(leaf, f"{ictx}.blocks[{j}]", source_ids, allow_container=False)
    elif typ == "steps":
        items = block.get("items")
        if not isinstance(items, list) or not items:
            err(f"{ctx}: steps needs non-empty items")
        else:
            for i, item in enumerate(items):
                ictx = f"{ctx}.items[{i}]"
                if not isinstance(item, dict):
                    err(f"{ictx}: step item must be an object")
                    continue
                content = item.get("content")
                if not isinstance(content, list) or not content:
                    err(f"{ictx}: step needs leaf content")
                else:
                    for j, leaf in enumerate(content):
                        check_block(leaf, f"{ictx}.content[{j}]", source_ids, allow_container=False)


def validate_lesson(meta, track_id, lesson_file):
    label = f"{track_id}/{meta['id']}"
    lesson = read_json(lesson_file, label)
    if lesson is None:
        return
    if not isinstance(lesson, dict):
        err(f"{label}: lesson root must be an object")
        return
    if lesson.get("id") != meta["id"]:
        err(f"{label}: root id {lesson.get('id')!r} does not match manifest lesson id")
    if not isinstance(lesson.get("title"), str) or not lesson["title"].strip():
        err(f"{label}: title must be non-empty")
    if not isinstance(lesson.get("description"), str) or not lesson["description"].strip():
        err(f"{label}: description must be non-empty")

    schema_version = lesson.get("schema_version", 1)
    if isinstance(schema_version, bool) or not isinstance(schema_version, int) or schema_version < 1:
        err(f"{label}: schema_version must be a positive integer when present")

    source_ids = set()
    if "sources" in lesson:
        sources = lesson["sources"]
        if not isinstance(sources, list):
            err(f"{label}: sources must be an array")
        else:
            for i, src in enumerate(sources):
                sctx = f"{label}.sources[{i}]"
                if not isinstance(src, dict):
                    err(f"{sctx}: source must be an object")
                    continue
                sid, title = src.get("id"), src.get("title")
                if not isinstance(sid, str) or not sid.strip():
                    err(f"{sctx}: source needs non-empty id")
                elif sid in source_ids:
                    warn(f"{sctx}: duplicate source id {sid!r}; first entry wins")
                else:
                    source_ids.add(sid)
                if not isinstance(title, str) or not title.strip():
                    err(f"{sctx}: source needs non-empty title")
                if "url" in src and src["url"] is not None:
                    if not safe_href(src["url"]):
                        err(f"{sctx}: source url uses a disallowed target {src['url']!r}")
                if "publisher" in src and not isinstance(src["publisher"], str):
                    err(f"{sctx}: publisher must be a string")
                if "accessed" in src:
                    if not isinstance(src["accessed"], str) or not DATE_RE.match(src["accessed"]):
                        err(f"{sctx}: accessed must be YYYY-MM-DD")
                    else:
                        import datetime
                        try:
                            datetime.date.fromisoformat(src["accessed"])
                        except ValueError:
                            err(f"{sctx}: accessed is not a valid date")

    content = lesson.get("content")
    if not isinstance(content, list) or not content:
        err(f"{label}: content must be a non-empty array")
        return

    lesson_dir = os.path.dirname(lesson_file)
    for i, block in enumerate(content):
        bctx = f"{label}.content[{i}]"
        check_block(block, bctx, source_ids)
        # Relative image existence is layout-dependent; check separately with lesson dir.
        if isinstance(block, dict) and block.get("type") == "image":
            src = block.get("src")
            if isinstance(src, str) and src.strip():
                parsed = urlparse(src.strip())
                if not parsed.scheme and not src.strip().startswith("//"):
                    target = os.path.normpath(os.path.join(lesson_dir, src.strip()))
                    if not target.startswith(os.path.normpath(TRACKS) + os.sep):
                        err(f"{bctx}: image path escapes data/tracks: {src!r}")
                    elif not os.path.exists(target):
                        err(f"{bctx}: missing local image file {src!r}")


def main():
    raw = read_json(INDEX, "data/tracks/index.json")
    if raw is None:
        print("Tracks validation: 1 error")
        for e in errors:
            print("  error:", e)
        return 1
    if not isinstance(raw, dict) or not isinstance(raw.get("tracks"), list):
        err("data/tracks/index.json: root must have a tracks array")
        raw = {"tracks": []}

    track_ids = set()
    track_orders = []
    public_tracks = []
    public_lessons = 0
    referenced_files = set()
    total_lessons = 0

    for ti, track in enumerate(raw["tracks"]):
        tctx = f"tracks[{ti}]"
        if not isinstance(track, dict):
            err(f"{tctx}: track must be an object")
            continue
        tid = track.get("id")
        if not isinstance(tid, str) or not ID_RE.match(tid):
            err(f"{tctx}: invalid track id {tid!r}")
            continue
        tctx = f"track {tid}"
        if tid in track_ids:
            err(f"{tctx}: duplicate track id")
        track_ids.add(tid)
        for key in ("name", "description"):
            if not isinstance(track.get(key), str) or not track[key].strip():
                err(f"{tctx}: {key} must be non-empty")
        if "order" in track and (isinstance(track["order"], bool) or not isinstance(track["order"], (int, float))):
            err(f"{tctx}: order must be a number")
        elif isinstance(track.get("order"), (int, float)):
            track_orders.append(track["order"])
        if "development" in track and not isinstance(track["development"], bool):
            err(f"{tctx}: development must be a boolean")
        lessons = track.get("lessons")
        if not isinstance(lessons, list):
            err(f"{tctx}: lessons must be an array")
            continue
        lesson_ids = set()
        orders = []
        for li, meta in enumerate(lessons):
            lctx = f"{tctx} lessons[{li}]"
            if not isinstance(meta, dict):
                err(f"{lctx}: lesson entry must be an object")
                continue
            lid = meta.get("id")
            if not isinstance(lid, str) or not ID_RE.match(lid):
                err(f"{lctx}: invalid lesson id {lid!r}")
                continue
            lctx = f"{tid}/{lid}"
            if lid in lesson_ids:
                err(f"{lctx}: duplicate lesson id in track")
            lesson_ids.add(lid)
            for key in ("title", "description"):
                if not isinstance(meta.get(key), str) or not meta[key].strip():
                    err(f"{lctx}: {key} must be non-empty")
            if isinstance(meta.get("order"), bool) or not isinstance(meta.get("order"), (int, float)):
                err(f"{lctx}: order must be a number")
            else:
                orders.append(meta["order"])
            rel = meta.get("file")
            if not isinstance(rel, str) or not rel.strip():
                err(f"{lctx}: file must be non-empty")
                continue
            rel_norm = os.path.normpath(rel)
            if os.path.isabs(rel) or rel_norm.startswith(".."):
                err(f"{lctx}: file must stay inside data/tracks")
                continue
            lesson_path = os.path.join(TRACKS, rel_norm)
            if not os.path.exists(lesson_path):
                err(f"{lctx}: missing lesson file {rel}")
                continue
            referenced_files.add(os.path.normpath(lesson_path))
            total_lessons += 1
            validate_lesson(meta, tid, lesson_path)
        if orders and sorted(orders) != list(range(1, len(orders) + 1)):
            err(f"{tctx}: lesson order values should be contiguous 1..{len(orders)}")
        if track.get("development") is not True:
            public_tracks.append(tid)
            public_lessons += len(lessons)

    if len(track_orders) == len(raw["tracks"]) and len(set(track_orders)) != len(track_orders):
        err("track order values contain duplicates")

    for path in sorted(glob.glob(os.path.join(TRACKS, "*", "*.json"))):
        norm = os.path.normpath(path)
        if norm not in referenced_files:
            warn(f"unreferenced lesson JSON file: {os.path.relpath(path, ROOT)}")

    print(f"Tracks: {len(track_ids)} total, {len(public_tracks)} public; lessons: {total_lessons} total, {public_lessons} public")
    print(f"Warnings: {len(warnings)}")
    for w in warnings[:30]:
        print("  warn:", w)
    if len(warnings) > 30:
        print(f"  ... {len(warnings) - 30} more warnings")
    print(f"Errors: {len(errors)}")
    for e in errors[:50]:
        print("  error:", e)
    if len(errors) > 50:
        print(f"  ... {len(errors) - 50} more errors")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
