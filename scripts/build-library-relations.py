#!/usr/bin/env python3
"""Build data/library/_relations.json from canonical Library relationships.

The reverse index is derived, never hand-edited. Canonical data lives in each
resource's `components` and `relations` arrays; this script only records which
source entries reference each target so component pages can show backlinks.
"""
import glob
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIBRARY = os.path.join(ROOT, "data", "library")
OUT = os.path.join(LIBRARY, "_relations.json")


def is_resource_file(path):
    base = os.path.basename(path)
    return (
        base.endswith(".json")
        and not base.startswith("test-")
        and not base.startswith("_")
    )


def main():
    targets = {}
    for path in sorted(glob.glob(os.path.join(LIBRARY, "*.json"))):
        if not is_resource_file(path):
            continue
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
        rid = data.get("id")
        if not isinstance(rid, str) or not rid:
            continue
        for field in ("components", "relations"):
            refs = data.get(field)
            if not isinstance(refs, list):
                continue
            for ref in refs:
                if not isinstance(ref, dict):
                    continue
                target = ref.get("id")
                if isinstance(target, str) and target:
                    targets.setdefault(target, set()).add(rid)

    document = {
        "schema_version": 1,
        "generated_by": "scripts/build-library-relations.py",
        "targets": {
            target: sorted(resources)
            for target, resources in sorted(targets.items())
        },
    }
    with open(OUT, "w", encoding="utf-8") as handle:
        json.dump(document, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    print("wrote", os.path.relpath(OUT, ROOT), "with", len(targets), "targets")


if __name__ == "__main__":
    main()
