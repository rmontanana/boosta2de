#!/usr/bin/env python3
"""Generate the JSON files served by the web (data/) from the raw results.

Everything is computed by ``analysis_lib/stats.py``, an unmodified copy of the
analysis script of the experiment (``analysis/stats.py``), so every number on
the web is the number of the written report.

    python generate_data.py          # needs analysis_lib/requirements.txt

Inputs:  results/ (40 Platform JSON of the second execution), datasets/
         (metadata of the 40 datasets and provenance.csv).
Outputs: data/analysis.json      all the statistics (same content as resultados.json)
         data/observations.json  one observation per (classifier, dataset), with the 25 fold scores
         data/datasets.json      the 40 datasets: size, band, imbalance ratio, provenance
         data/manifest.json      input files with their SHA-256 and software versions
"""
import csv
import json
import math
import os
import sys

import numpy as np

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(BASE_DIR, "analysis_lib"))
import stats as st  # noqa: E402

RESULTS_DIR = os.path.join(BASE_DIR, "results")
DATASETS_DIR = os.path.join(BASE_DIR, "datasets")
OUTPUT_DIR = os.path.join(BASE_DIR, "data")
EXECUTION = "E2"


def clean(o):
    """NumPy scalars to Python, tuples to lists, NaN/Inf to None."""
    if isinstance(o, dict):
        return {str(k): clean(v) for k, v in o.items()}
    if isinstance(o, (list, tuple)):
        return [clean(v) for v in o]
    if isinstance(o, np.ndarray):
        return [clean(v) for v in o.tolist()]
    if isinstance(o, np.bool_):
        return bool(o)
    if isinstance(o, np.integer):
        return int(o)
    if isinstance(o, (float, np.floating)):
        o = float(o)
        return None if math.isnan(o) or math.isinf(o) else o
    return o


def write_json(name, data):
    with open(os.path.join(OUTPUT_DIR, name), "w", encoding="utf-8") as fh:
        json.dump(clean(data), fh, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
        fh.write("\n")


def run_analysis():
    obs, manifest, meta = st.load(RESULTS_DIR, DATASETS_DIR, EXECUTION)
    st.check_coverage(obs, meta)
    an = st.Analysis(obs, meta, st.BAYES_NSAMPLES, False, EXECUTION)
    # the steps of Analysis.run() without the matplotlib figures
    an.pairwise()
    an.global_comparison()
    an.summary()
    an.clc_analysis()
    an.ablation()
    an.bands()
    an.per_dataset()
    an.times()
    an.complementary()
    an.results["validez"] = st.validity_checks(obs, meta)
    return obs, manifest, meta, an


def analysis_json(an):
    return {"ejecucion": an.execution,
            "parametros": {"delta": st.DELTA, "alpha": st.ALPHA_TEST, "empate": st.TIE, "redondeo_rangos": st.ROUND_RANK,
                           "bayes_semilla": st.BAYES_SEED, "bayes_muestras": st.BAYES_NSAMPLES, "ir_min": st.IR_MIN,
                           "clc_alphas": list(st.CLC_ALPHAS)},
            **an.results}


def observations_json(obs, an):
    series = {}
    for s, (model, hyper, name) in st.SERIES.items():
        rows = {}
        for d in sorted(obs[s]):
            o = obs[s][d]
            tmax = st.t_max(s, o.n)
            rows[d] = {"acc": o.acc, "std": o.acc_std, "T": o.T, "T_max": tmax, "T_rel": o.T / tmax, "cells": o.cells,
                       "train": o.train_time, "test": o.test_time, "f1": o.f1_macro, "bal": o.bal_acc,
                       "scores": o.scores, "json": o.source}
        series[s] = {"model": model, "hyper": hyper, "name": name, "second_order": s in st.SECOND_ORDER, "datasets": rows}
    # ranks of the blocks of the Friedman tests (accuracy rounded as in the analysis)
    ranks = {}
    blocks = {"k4_38": (st.MAIN, an.with_a2de), "k3_40": (("S1", "S3", "S4"), an.all40),
              "ablation_acc": (st.ABLATION, an.all40)}
    for key, (ss, dd) in blocks.items():
        m = np.array([[obs[s][d].acc for s in ss] for d in dd])
        r = st.friedman_ranks(m)
        ranks[key] = {"series": list(ss), "datasets": list(dd), "ranks": r}
    return {"series": series, "main": list(st.MAIN), "ablation": list(st.ABLATION), "control": st.CONTROL,
            "pairwise_order": list(st.PAIRWISE_ORDER), "not_executable_a2de": st.NOT_EXECUTABLE_A2DE, "ranks": ranks}


def datasets_json(meta, an):
    with open(os.path.join(DATASETS_DIR, "provenance.csv"), newline="", encoding="utf-8") as fh:
        prov = {r["dataset"]: r for r in csv.DictReader(fh)}
    out = {}
    for d in sorted(meta, key=lambda x: (meta[x]["n_features"], x)):
        m, p = meta[d], prov[d]
        out[d] = {"band": m["band"], "n": m["n_features"], "N": m["n_samples"], "C": m["n_classes"], "ir": an.ir[d],
                  "imbalanced": d in an.imbalanced, "pairs": math.comb(m["n_features"], 2),
                  "openml_id": int(p["openml_id"]), "openml_name": p["openml_name"], "openml_version": p["openml_version"],
                  "source": p["source"], "source_url": p["source_url"], "licence": p["licence"],
                  "included": p["included"] == "yes", "sha256_csv": p["sha256_csv"], "citation": p["citation"]}
    return out


def manifest_json(manifest):
    files, env = [], {}
    for name, digest, model, n_results, used, origin, title in manifest:
        with open(os.path.join(RESULTS_DIR, name), encoding="utf-8") as fh:
            j = json.load(fh)
        files.append({"json": name, "sha256": digest, "model": model, "results": n_results, "used": used, "title": title,
                      "date": j.get("date"), "time": j.get("time"), "duration": j.get("duration")})
        for k in ("platform", "language", "language_version", "discretization_algorithm", "smooth_strategy", "stratified",
                  "folds", "seeds", "score_name", "version"):
            env.setdefault(k, set()).add(json.dumps(j.get(k)))
    return {"files": files, "environment": {k: [json.loads(x) for x in sorted(v)] for k, v in env.items()}}


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    obs, manifest, meta, an = run_analysis()
    write_json("analysis.json", analysis_json(an))
    write_json("observations.json", observations_json(obs, an))
    write_json("datasets.json", datasets_json(meta, an))
    write_json("manifest.json", manifest_json(manifest))
    n = sum(len(v) for v in obs.values())
    print(f"data/: 4 JSON from {len(manifest)} result files, {n} observations, {len(meta)} datasets")


if __name__ == "__main__":
    main()
