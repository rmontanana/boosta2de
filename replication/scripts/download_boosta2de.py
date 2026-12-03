#!/usr/bin/env python3
"""Download the BoostA2DE experiment datasets from OpenML and write them in the
layout Platform reads (``source_data=CsvJSON``):

    <out>/<name>.csv             features in OpenML order, class last as ``target``
    <out>/<name>_metadata.json   schema used since 2026-08 (see 05 Datasets in the vault)

Categorical features are written as their string values, numeric ones as floats,
missing values are *not* allowed (the script aborts on a dataset with missing
values unless ``--allow-missing`` is given).  Bands: A = 30..99 features,
B = 100..1000 features (decided 2026-10-31).

Usage (from ``experiment/``):

    uv run --with openml,pandas,numpy,scipy,pyarrow python scripts/download_boosta2de.py            # all missing ones
    uv run --with openml,pandas,numpy,scipy,pyarrow python scripts/download_boosta2de.py --only jasmine,volkert
    uv run --with openml,pandas,numpy,scipy,pyarrow python scripts/download_boosta2de.py --refresh-metadata

The dataset list below is the source of truth for *which* OpenML ids make up
the experiment; the vault note "05 Datasets" documents why.
"""
import argparse
import json
import os
import sys

# numpy/pandas/openml are imported inside build() so that other scripts can
# import DATASETS (the list of record) with a bare interpreter.

# name -> OpenML data id.  Order is irrelevant; names are the file stems.
DATASETS = {
    # ---- band A: 30-99 features -------------------------------------------
    "cardiotocography": 1466,
    "connect-4": 40668,
    "first-order-theorem-proving": 1475,
    "gesture-phase": 4538,
    "jannis": 41168,
    "kr-vs-kp": 3,
    "meta_stream_intervals": 279,
    "mfeat-karhunen": 16,
    "miniboone": 41150,
    "naticusdroid": 46969,
    "optdigits": 28,
    "otto": 45548,
    "phishing-websites": 4534,
    "qsar-biodeg": 1494,
    "satimage": 182,
    "spambase": 44,
    "splice": 46,
    "steel-plates-fault": 1504,
    "texture": 40499,
    "waveform-5000": 60,
    # ---- band B: 100-1000 features ------------------------------------------
    "bioresponse": 45019,
    "cnae-9": 1468,
    "dna": 40670,
    "dota2": 45563,
    "gas-drift": 1476,
    "har": 1478,
    "hill-valley": 1479,
    "indian-pines": 41972,
    "isolet": 300,
    "jasmine": 41143,
    "madeline": 41144,
    "madelon": 1485,
    "mfeat-factors": 12,
    "musk": 1116,
    "nomao": 1486,
    "philippine": 41145,
    "scene": 312,
    "semeion": 1501,
    "usps": 41082,
    "volkert": 41166,
}


def band_of(n_features: int):
    if 30 <= n_features < 100:
        return "A", "30-100"
    if 100 <= n_features <= 1000:
        return "B", "100-1000"
    raise ValueError(f"{n_features} features is outside both bands")


def build(name: str, did: int, out: str, allow_missing: bool, metadata_only: bool):
    import numpy as np
    import openml
    import pandas as pd

    ds = openml.datasets.get_dataset(did, download_data=True, download_qualities=False,
                                     download_features_meta_data=True)
    target = ds.default_target_attribute
    X, y, categorical, names = ds.get_data(target=target, dataset_format="dataframe")
    df = X.copy()
    cat_cols = [c for c, is_cat in zip(names, categorical) if is_cat]
    num_cols = [c for c in names if c not in cat_cols]
    for c in cat_cols:
        df[c] = df[c].astype("string")
    for c in num_cols:
        df[c] = pd.to_numeric(df[c], errors="coerce").astype("float64")
    df["target"] = y.astype("string")

    n_missing = int(df.isna().sum().sum())
    if n_missing and not allow_missing:
        raise SystemExit(f"{name}: {n_missing} missing values; refusing (use --allow-missing)")

    n, F = len(df), len(names)
    band, feature_band = band_of(F)
    counts = df["target"].value_counts()
    corr = None
    if len(num_cols) >= 2:
        sub = df[num_cols].astype("float64")
        sub = sub.loc[:, sub.std(ddof=0) > 0]
        if sub.shape[1] >= 2:
            m = np.abs(np.corrcoef(sub.to_numpy(np.float64), rowvar=False))
            iu = np.triu_indices_from(m, k=1)
            corr = float(np.nanmean(m[iu]))
    meta = {
        "name": name,
        "openml_data_id": did,
        "openml_name": ds.name,
        "openml_version": ds.version,
        "band": band,
        "feature_band": feature_band,
        "n_samples": int(n),
        "n_features": int(F),
        "n_classes": int(len(counts)),
        "n_numeric_features": int(len(num_cols)),
        "n_categorical_features": int(len(cat_cols)),
        "target_name": "target",
        "feature_types": {"numeric": num_cols, "categorical": cat_cols},
        "mean_correlation": None if corr is None else round(corr, 6),
        "imbalance_ratio": round(float(counts.max() / counts.min()), 4),
        "majority_fraction": round(float(counts.max() / n), 4),
        "samples_per_class": round(float(n / len(counts)), 1),
        "missing_percentage": round(100.0 * n_missing / (n * (F + 1)), 6),
        "class_distribution": {str(k): int(v) for k, v in counts.items()},
    }
    os.makedirs(out, exist_ok=True)
    if not metadata_only:
        df.to_csv(os.path.join(out, f"{name}.csv"), index=False)
    with open(os.path.join(out, f"{name}_metadata.json"), "w") as fh:
        json.dump(meta, fh, indent=2)
    return meta


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default="datasets", help="output folder (default: datasets)")
    ap.add_argument("--only", default=None, help="comma-separated dataset names")
    ap.add_argument("--force", action="store_true", help="re-download datasets whose CSV already exists")
    ap.add_argument("--refresh-metadata", action="store_true",
                    help="rewrite only the *_metadata.json of every dataset (downloads the data to compute it)")
    ap.add_argument("--allow-missing", action="store_true")
    args = ap.parse_args()

    wanted = DATASETS if not args.only else {k: DATASETS[k] for k in args.only.split(",")}
    done, skipped = [], []
    for name, did in wanted.items():
        csv = os.path.join(args.out, f"{name}.csv")
        if os.path.exists(csv) and not args.force and not args.refresh_metadata:
            skipped.append(name)
            continue
        print(f"[{name}] OpenML {did} ...", file=sys.stderr, flush=True)
        meta = build(name, did, args.out, args.allow_missing, metadata_only=args.refresh_metadata)
        print(f"[{name}] N={meta['n_samples']} F={meta['n_features']} C={meta['n_classes']} "
              f"num/cat={meta['n_numeric_features']}/{meta['n_categorical_features']} "
              f"mayoría={meta['majority_fraction']} banda={meta['band']}", file=sys.stderr, flush=True)
        done.append(name)
    print(f"escritos: {len(done)}  ya existentes (omitidos): {len(skipped)}", file=sys.stderr)


if __name__ == "__main__":
    main()
