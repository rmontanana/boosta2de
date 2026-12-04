#!/usr/bin/env python3
"""Compares the output of the analysis with the published one.

    python3 replication/scripts/compare_analysis.py out/resultados.json
    python3 replication/scripts/compare_analysis.py out/resultados.json replication/expected/resultados.json

The two files must have the same structure and the same values. Numbers with
decimals are compared with a relative tolerance (1e-12 by default): on a
different processor or system library the last digit of a p-value can change.
The date of the run and the hash of the list of input files are left out.
Only the standard library is needed. Exit code 0 = they match.
"""
import argparse
import json
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
EXPECTED = os.path.join(HERE, "..", "expected", "resultados.json")
LEFT_OUT = ("generado", "entrada_sha256")


def is_nan(x):
    return x is None or (isinstance(x, float) and math.isnan(x))


def differences(a, b, rel_tol, path=""):
    """List of (path, a, b, exact) of the leaves that differ; exact=False when
    they differ but are within the tolerance."""
    if isinstance(a, dict) and isinstance(b, dict):
        out = [(f"{path}/{k}", "only in one file", "", True) for k in sorted(set(a) ^ set(b))]
        for k in sorted(set(a) & set(b)):
            out += differences(a[k], b[k], rel_tol, f"{path}/{k}")
        return out
    if isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            return [(path, f"{len(a)} elements", f"{len(b)} elements", True)]
        return [x for i, (u, v) in enumerate(zip(a, b)) for x in differences(u, v, rel_tol, f"{path}[{i}]")]
    if isinstance(a, bool) or isinstance(b, bool):
        return [] if a is b else [(path, a, b, True)]
    if isinstance(a, float) or isinstance(b, float):
        if is_nan(a) or is_nan(b):
            return [] if is_nan(a) and is_nan(b) else [(path, a, b, True)]
        if not isinstance(a, (int, float)) or not isinstance(b, (int, float)):
            return [(path, a, b, True)]
        if a == b:
            return []
        return [(path, a, b, not math.isclose(a, b, rel_tol=rel_tol, abs_tol=1e-15))]
    return [] if a == b else [(path, a, b, True)]


def load(path):
    with open(path, encoding="utf-8") as fh:
        data = json.load(fh)
    for k in LEFT_OUT:
        data.pop(k, None)
    return data


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("output", help="resultados.json written by the analysis")
    ap.add_argument("expected", nargs="?", default=EXPECTED, help="published file (default: replication/expected/resultados.json)")
    ap.add_argument("--tolerance", type=float, default=1e-12, help="relative tolerance for numbers with decimals (default 1e-12)")
    args = ap.parse_args()
    diff = differences(load(args.output), load(args.expected), args.tolerance)
    real = [d for d in diff if d[3]]
    close = [d for d in diff if not d[3]]
    for path, a, b, _ in real[:50]:
        print(f"DIFFERENT  {path}: {a} != {b}")
    if len(real) > 50:
        print(f"... and {len(real) - 50} more")
    if close:
        worst = max(abs(a - b) / max(abs(a), abs(b)) for _, a, b, _ in close)
        print(f"{len(close)} values differ within the tolerance (largest relative difference {worst:.1e})")
    if real:
        print(f"{len(real)} values differ from the published analysis")
        return 1
    print("OK: the analysis matches the published one" + ("" if close else ", digit by digit"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
