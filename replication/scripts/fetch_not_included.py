#!/usr/bin/env python3
"""Rebuild the datasets that are not redistributed in this package.

Ten of the forty datasets of the BoostA2DE experiment carry no licence that
allows redistribution (see ``provenance.csv``, column ``included``).  This
script downloads each of them from OpenML by its data id, writes it in the
layout of the other thirty (features in OpenML order, class last and named
``target``) and checks the SHA-256 of the result against ``SHA256SUMS``, so the
files are byte-for-byte the ones used in the experiment.

    pip install openml pandas pyarrow
    python fetch_not_included.py            # writes into ./datasets
    python fetch_not_included.py --only otto,scene

Numeric columns are written as floats (``rebuild = float``) or, for the two
datasets downloaded with the first version of the experiment's script, as
integers when every value of the column is an integer (``rebuild = int``).
"""
import argparse
import csv
import hashlib
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def build(row, out):
    import openml
    import pandas as pd

    ds = openml.datasets.get_dataset(int(row["openml_id"]), download_data=True, download_qualities=False,
                                     download_features_meta_data=True)
    X, y, categorical, names = ds.get_data(target=ds.default_target_attribute, dataset_format="dataframe")
    df = X.copy()
    for c, is_cat in zip(names, categorical):
        if is_cat:
            df[c] = df[c].astype("string")
            continue
        v = pd.to_numeric(df[c], errors="coerce").astype("float64")
        df[c] = v.astype("int64") if row["rebuild"] == "int" and (v == v.round()).all() else v
    df["target"] = y.astype("string")
    path = os.path.join(out, row["dataset"] + ".csv")
    df.to_csv(path, index=False)
    with open(path, "rb") as fh:
        return hashlib.sha256(fh.read()).hexdigest()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default=os.path.join(HERE, "datasets"))
    ap.add_argument("--only", default=None, help="comma-separated dataset names")
    args = ap.parse_args()
    with open(os.path.join(HERE, "provenance.csv"), newline="", encoding="utf-8") as fh:
        rows = [r for r in csv.DictReader(fh) if r["included"] == "no"]
    if args.only:
        rows = [r for r in rows if r["dataset"] in args.only.split(",")]
    os.makedirs(args.out, exist_ok=True)
    bad = 0
    for r in rows:
        got = build(r, args.out)
        ok = got == r["sha256_csv"]
        bad += not ok
        print(f"{r['dataset']:24s} OpenML {r['openml_id']:>6s}  {'OK' if ok else 'SHA-256 MISMATCH'}", flush=True)
    if bad:
        sys.exit(f"{bad} dataset(s) do not match SHA256SUMS: OpenML may have changed the file, or the library versions differ")


if __name__ == "__main__":
    main()
