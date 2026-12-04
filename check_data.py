#!/usr/bin/env python3
"""Data regression test.

1. Regenerates the JSON of data/ in a temporary directory and compares them
   with the ones served (data/ was not edited by hand and matches the
   pipeline). They are identical byte for byte on the system where they were
   generated; on another one the last digit of a p-value can change, so a file
   that is not identical is compared value by value with a relative tolerance
   of 1e-12.
2. Compares data/analysis.json with replication/expected/resultados.json, the
   output of the analysis of the experiment (the web shows the numbers of the
   report).

    python check_data.py     # exit code 0 = OK
"""
import filecmp
import json
import math
import os
import sys
import tempfile

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
sys.path.insert(0, BASE_DIR)
import generate_data  # noqa: E402


def differences(a, b, path=""):
    if isinstance(a, dict) and isinstance(b, dict):
        out = [f"{path}/{k}: only in one side" for k in set(a) ^ set(b)]
        for k in set(a) & set(b):
            out += differences(a[k], b[k], f"{path}/{k}")
        return out
    if isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            return [f"{path}: length {len(a)} != {len(b)}"]
        return [x for i, (u, v) in enumerate(zip(a, b)) for x in differences(u, v, f"{path}[{i}]")]
    if isinstance(a, float) or isinstance(b, float):
        if a is None or b is None:
            ok = (a is None or (isinstance(a, float) and math.isnan(a))) and (b is None or (isinstance(b, float) and math.isnan(b)))
        else:
            ok = math.isclose(a, b, rel_tol=1e-12, abs_tol=1e-15)
        return [] if ok else [f"{path}: {a} != {b}"]
    return [] if a == b else [f"{path}: {a!r} != {b!r}"]


def main():
    failures = []
    not_identical = []
    with tempfile.TemporaryDirectory(prefix="boosta2de-data-check-") as tmp:
        generate_data.OUTPUT_DIR = tmp
        generate_data.main()
        expected = sorted(f for f in os.listdir(tmp) if f.endswith(".json"))
        served = sorted(f for f in os.listdir(DATA_DIR) if f.endswith(".json"))
        for name in expected:
            path = os.path.join(DATA_DIR, name)
            if not os.path.exists(path):
                failures.append(f"{name}: missing in data/")
            elif not filecmp.cmp(os.path.join(tmp, name), path, shallow=False):
                with open(os.path.join(tmp, name), encoding="utf-8") as fh:
                    new = json.load(fh)
                with open(path, encoding="utf-8") as fh:
                    old = json.load(fh)
                diff = differences(new, old)
                failures += [f"{name} regenerated vs served {d}" for d in diff[:20]]
                if not diff:
                    not_identical.append(name)
        failures += [f"{name}: in data/ but not generated" for name in served if name not in expected]
    with open(os.path.join(DATA_DIR, "analysis.json"), encoding="utf-8") as fh:
        web = json.load(fh)
    with open(os.path.join(BASE_DIR, "replication", "expected", "resultados.json"), encoding="utf-8") as fh:
        ref = json.load(fh)
    for k in ("generado", "entrada_sha256"):
        ref.pop(k, None)
    for k in ("ir_min", "clc_alphas"):
        web["parametros"].pop(k, None)
    diff = differences(web, ref)
    failures += [f"analysis.json vs resultados.json {d}" for d in diff[:20]]
    print()
    if failures:
        print("FAIL:")
        for f in failures:
            print(f"  - {f}")
        return 1
    if not_identical:
        print(f"Not identical byte for byte, but equal within a relative tolerance of 1e-12: {', '.join(not_identical)}")
    print(f"OK: the {len(expected)} JSON of data/ are reproducible and analysis.json matches replication/expected/resultados.json")
    return 0


if __name__ == "__main__":
    sys.exit(main())
