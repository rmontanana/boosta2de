#!/usr/bin/env python3
"""Compare result files written by Platform with the published ones.

    python3 compare_results.py <results directory> [--tolerance 0]

For every dataset of every result file found in the directory, looks up the
published result of the same model, hyperparameters and dataset (the 40 files
in results/ of this repository) and compares the 25 test accuracies, fold by
fold. Prints one line per comparison and exits with 1 if any of them differs
by more than the tolerance or has no published counterpart.

Only the standard library is needed.
"""
import argparse
import glob
import json
import os
import sys

PUBLISHED = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "results")


def key(model, result):
    return model, json.dumps(result.get("hyperparameters") or {}, sort_keys=True), result["dataset"]


def load(folder):
    for path in sorted(glob.glob(os.path.join(folder, "*.json"))):
        with open(path, encoding="utf-8") as fh:
            data = json.load(fh)
        for result in data.get("results", []):
            yield path, key(data["model"], result), result["scores_test"]


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("results", help="directory with the result files to check")
    parser.add_argument("--tolerance", type=float, default=0.0, help="largest difference accepted in a fold (default 0: identical)")
    args = parser.parse_args()

    published = {k: scores for _, k, scores in load(PUBLISHED)}
    if not published:
        sys.exit(f"no published results found in {os.path.normpath(PUBLISHED)}")
    checked = failed = 0
    for path, k, scores in load(args.results):
        model, hyper, dataset = k
        label = f"{model:8} {hyper:22} {dataset:32}"
        checked += 1
        if k not in published:
            failed += 1
            print(f"{label} NOT PUBLISHED  ({os.path.basename(path)})")
            continue
        reference = published[k]
        if len(scores) != len(reference):
            failed += 1
            print(f"{label} DIFFERENT      {len(scores)} folds, {len(reference)} published")
            continue
        diff = max(abs(a - b) for a, b in zip(scores, reference))
        if diff <= args.tolerance:
            mean = sum(scores) / len(scores)
            print(f"{label} OK             {len(scores)} folds, mean accuracy {mean:.6f}" + ("" if diff == 0 else f", largest difference {diff:.2e}"))
        else:
            failed += 1
            print(f"{label} DIFFERENT      largest difference in a fold {diff:.2e}")
    if not checked:
        sys.exit(f"no result files in {args.results}")
    print(f"{checked - failed} of {checked} comparisons match the published results")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
