#!/usr/bin/env python3
"""Análisis post hoc de la discusión: NO forman parte del plan congelado (P3).

Cálculos añadidos el 2026-12-04, después de ver los resultados de la segunda ejecución,
para la discusión de RQ2, de la segunda parte de H5 de los datasets donde A2DE no es
ejecutable y, el 2026-12-06, el desglose por clase de los tres pares desbalanceados que la
enmienda 3 obliga a comentar; el 2026-12-09, la carga con la que se midieron los tiempos de RQ7. Según la P3 §9, se presentan en el artículo como post hoc: son descriptivos,
sus p no llevan ajuste por multiplicidad y no cambian ninguna conclusión del plan.

Lee ``datos.tsv`` (la observación por serie y dataset que escribe ``stats.py``), los JSON
de ``results/`` (matrices de confusión) y los del piloto SAMME, y escribe ``posthoc.md``.
Usa el mismo tratamiento de empates y el mismo Wilcoxon que ``stats.py``.

    analysis/.venv/bin/python analysis/posthoc.py
    python posthoc.py --datos out/datos.tsv --results results --datasets datasets --samme DIR --registro TSV --out out

Sin opciones usa las rutas del repositorio del experimento. ``--samme`` es una carpeta con los
JSON del piloto, o con las subcarpetas ``results`` (WareWulf) y ``galgo``; del piloto solo se
usan las variantes M1 y SAMME de S3 y S4 en los tres datasets de ``M1_AFECTADOS``.
"""
import argparse
import csv
import datetime as dt
import glob
import json
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import stats  # noqa: E402

# Datasets en los que BoostAODE con AdaBoost.M1 casi no construye ensemble (enmienda 2 de la P3)
M1_AFECTADOS = ["volkert", "first-order-theorem-proving", "meta_stream_intervals"]
VARIANTES = ["BoostA2DE", "BoostA2DE β=5", "BoostA2DE weightless", "BoostA2DE β=0", "BoostA2DE order=rand"]
NO_EJECUTABLE = ["har", "isolet"]
# Pares que la enmienda 3 obliga a comentar (Tabla H2 del informe, columna «Se comenta»)
DESBALANCEADOS = [("volkert", "S2"), ("jannis", "S3"), ("scene", "S3")]


def num(x, nd=4, signo=False):
    s = f"{x:+.{nd}f}" if signo else f"{x:.{nd}f}"
    return s.replace(".", ",")


def carga_samme(carpeta):
    """runs[(serie, dataset)][variante] = resultado. WareWulf manda; de Galgo entra lo que falta."""
    subs = [d for d in (os.path.join(carpeta, "results"), os.path.join(carpeta, "galgo")) if os.path.isdir(d)]
    runs = {}
    for sub in subs or [carpeta]:
        for f in sorted(glob.glob(os.path.join(sub, "*.json"))):
            with open(f, encoding="utf-8") as fh:
                j = json.load(fh)
            partes = [p.strip() for p in j["title"].split("|")]   # samme | S4 BoostA2DE | M1 | ...
            serie, variante = partes[1].split()[0], partes[2]
            for r in j["results"]:
                runs.setdefault((serie, r["dataset"]), {}).setdefault(variante, r)
    return runs


def carga(datos):
    obs = {}
    with open(datos, encoding="utf-8") as f:
        for r in csv.DictReader(f, delimiter="\t"):
            obs[(r["clasificador"], r["dataset"])] = r
    return obs


def diferencias(obs, a, b, datasets):
    return np.array([float(obs[(a, d)]["acc"]) - float(obs[(b, d)]["acc"]) for d in datasets])


def recall_por_clase(o, dataset, results):
    """Recall de cada clase y fracción de predicciones, sumando las matrices de confusión de los 25 folds."""
    ruta = os.path.join(results, os.path.basename(o.source))
    with open(ruta, encoding="utf-8") as f:
        r = next(x for x in json.load(f)["results"] if x["dataset"] == dataset)
    etiquetas = list(r["confusion_matrices"][0].keys())
    m = sum(np.array(list(cm.values()), dtype=float) for cm in r["confusion_matrices"])
    return etiquetas, m.sum(axis=1) / m.sum(), np.diag(m) / m.sum(axis=1), m.sum(axis=0) / m.sum()


def desbalanceados(L, results, datasets):
    obs, _, _ = stats.load(results, datasets)
    L += ["## 5. Recall por clase en los tres pares desbalanceados que se comentan (enmienda 3)", "",
          "Suma de las matrices de confusión de los 25 folds. Clases ordenadas de más a menos frecuente. "
          "«pred.» es la fracción de instancias que el modelo asigna a la clase. La selección de los pares es la "
          "del plan (Tabla H2); el desglose por clase es descriptivo.", ""]
    for d, rival in DESBALANCEADOS:
        et, sop, rec_r, pred_r = recall_por_clase(obs[rival][d], d, results)
        et2, _, rec_b, pred_b = recall_por_clase(obs["S4"][d], d, results)
        if et != et2:
            sys.exit(f"{d}: las etiquetas de las matrices no coinciden")
        nr = stats.SERIES[rival][2]
        L += [f"### `{d}`: BoostA2DE frente a {nr}", "",
              f"| Clase | frecuencia | recall {nr} | recall BoostA2DE | Δ recall | pred. {nr} | pred. BoostA2DE |",
              "| --- | ---: | ---: | ---: | ---: | ---: | ---: |"]
        for i in np.argsort(-sop):
            L.append(f"| {et[i]} | {num(sop[i], 3)} | {num(rec_r[i], 3)} | {num(rec_b[i], 3)} | "
                     f"{num(rec_b[i] - rec_r[i], 3, signo=True)} | {num(pred_r[i], 3)} | {num(pred_b[i], 3)} |")
        o_r, o_b = obs[rival][d], obs["S4"][d]
        L += ["", f"{nr}: acierto {num(o_r.acc)}, F1 macro {num(o_r.f1_macro)}, acierto balanceado {num(o_r.bal_acc)}, "
              f"T = {num(o_r.T, 1)}. BoostA2DE: acierto {num(o_b.acc)}, F1 macro {num(o_b.f1_macro)}, "
              f"acierto balanceado {num(o_b.bal_acc)}, T = {num(o_b.T, 1)}.", ""]


def condiciones_tiempos(L, registro, results, datos):
    """Carga real de cada lanzamiento de S1–S4: tareas simultáneas de media = tiempo de CPU de reloj sumado / duración."""
    def t(x):
        return dt.datetime.strptime(x, "%Y-%m-%d %H:%M:%S")
    with open(registro, encoding="utf-8") as f:
        filas = list(csv.DictReader(f, delimiter="\t"))
    L += ["## 6. Carga del nodo en cada lanzamiento de S1–S4 (condiciones de la medida de tiempos, RQ7)", "",
          "Del registro de la segunda ejecución y de los tiempos por fold de cada JSON. «Tareas simultáneas» es la suma de "
          "los tiempos de entrenamiento y predicción de todos los folds del lanzamiento dividida por su duración: el número "
          "medio de folds del propio lanzamiento que se ejecutaban a la vez. «Grupo H» es el dataset de A2DE que corría "
          "en paralelo, un fold cada vez, al empezar y al terminar.", "",
          "| Lanzamiento | Modelo | Procesos MPI | Datasets | Inicio | Duración (min) | Tareas simultáneas | Fold más largo (min) | Grupo H |",
          "| --- | --- | ---: | ---: | --- | ---: | ---: | ---: | --- |"]
    inicio = {}
    grupo = {}   # dataset -> L, M o H: con qué carga se midió A2DE
    trabajos, nodos, fallos = set(), set(), 0
    for r in filas:
        trabajos.add(r["trabajo"])
        nodos.add(r["nodo"])
        if r["evento"] == "inicio":
            inicio[r["clave"]] = r
            continue
        fallos += r["rc"] != "0"
        if not r["clave"].startswith(("S1", "S2", "S3", "S4")):
            continue
        with open(os.path.join(results, r["json"]), encoding="utf-8") as f:
            res = json.load(f)["results"]
        if r["clave"].startswith("S2"):
            grupo.update({x["dataset"]: r["clave"][2] for x in res})
        ini = inicio[r["clave"]]
        pared = (t(r["fecha"]) - t(ini["fecha"])).total_seconds()
        total = sum(sum(x["times_train"]) + sum(x["times_test"]) for x in res)
        largo = max(max(a + b for a, b in zip(x["times_train"], x["times_test"])) for x in res)
        h = ini["H_activo"] if ini["H_activo"] == r["H_activo"] else f"{ini['H_activo']} → {r['H_activo']}"
        L.append(f"| {r['clave']} | {r['serie'].split(' ', 1)[1]} | {r['ranks']} | {len(res)} | {ini['fecha'][5:16]} | "
                 f"{num(pared / 60, 1)} | {num(total / pared, 1)} | {num(largo / 60, 1)} | {h} |")
    fechas = sorted(r["fecha"] for r in filas)
    L += ["", f"Todo el registro: {len(filas) // 2} lanzamientos, trabajo(s) de Slurm {', '.join(sorted(trabajos))} en "
          f"{', '.join(sorted(nodos))}, del {fechas[0]} al {fechas[-1]}; lanzamientos con código de salida distinto de 0: {fallos}.", "",
          "Razón de tiempos entre BoostA2DE y A2DE según la carga con que se midió A2DE (grupo L: 40 procesos, como "
          "BoostA2DE; grupo M: 4 procesos; grupo H: un fold cada vez):", "",
          "| A2DE medido en | datasets | entrenamiento BoostA2DE / A2DE, mediana | mínimo | máximo | BoostA2DE más rápido en | "
          "predicción A2DE / BoostA2DE, mediana |",
          "| --- | ---: | ---: | ---: | ---: | ---: | ---: |"]
    for nombre, letras in (("grupo L", "L"), ("grupo M", "M"), ("grupo H", "H"), ("grupos M y H", "MH"), ("todos", "LMH")):
        ds = [d for d in sorted(grupo) if grupo[d] in letras]
        tr = np.array([float(datos[("BoostA2DE", d)]["train_time"]) / float(datos[("A2DE", d)]["train_time"]) for d in ds])
        te = np.array([float(datos[("A2DE", d)]["test_time"]) / float(datos[("BoostA2DE", d)]["test_time"]) for d in ds])
        L.append(f"| {nombre} | {len(ds)} | {num(float(np.median(tr)), 2)} | {num(tr.min(), 2)} | {num(tr.max(), 2)} | "
                 f"{int((tr < 1).sum())} | {num(float(np.median(te)), 1)} |")
    L.append("")


def fila_test(etiqueta, d):
    w = stats.wilcoxon(d)
    v, e, p = stats.wde(d)
    hl, lo, hi = stats.hodges_lehmann(d)
    return (f"| {etiqueta} | {len(d)} | {num(d.mean(), signo=True)} | {num(float(np.median(d)), signo=True)} | "
            f"{v}/{e}/{p} | {num(w['p'])} | {num(hl, signo=True)} [{num(lo, signo=True)}; {num(hi, signo=True)}] |")


CABECERA = ("| {} | m | d̄ | mediana | V/E/D | p | Hodges–Lehmann [IC 95 %] |\n"
            "| --- | ---: | ---: | ---: | :---: | ---: | :---: |")


def main(argv=None):
    ap = argparse.ArgumentParser(description="Análisis post hoc de la discusión (fuera de la P3)")
    ap.add_argument("--datos", default=os.path.join(HERE, "out_e2", "datos.tsv"), help="datos.tsv de stats.py")
    ap.add_argument("--results", default=os.path.join(ROOT, "results"), help="JSON de Platform")
    ap.add_argument("--datasets", default=os.path.join(ROOT, "datasets"), help="metadatos de los datasets")
    ap.add_argument("--samme", default=os.path.join(ROOT, "exploratorio", "samme"), help="JSON del piloto SAMME")
    ap.add_argument("--registro", default=os.path.join(ROOT, "jobs", "registro_e2.tsv"), help="registro de la segunda ejecución")
    ap.add_argument("--out", default=os.path.join(HERE, "out_e2"), help="carpeta de salida")
    args = ap.parse_args(argv)
    obs = carga(args.datos)
    todos = sorted({d for (c, d) in obs if c == "BoostA2DE"})
    con_a2de = sorted({d for (c, d) in obs if c == "A2DE"})
    L = ["# Análisis post hoc de la discusión (segunda ejecución)", "",
         "Generado por `posthoc.py` a partir de `datos.tsv`, de `results/` y de los JSON del piloto SAMME. "
         "**No forma parte del plan congelado (P3)**: son cálculos hechos después de ver los resultados. "
         "Wilcoxon bilateral con el tratamiento de empates de la P3 §2; las p no llevan ajuste por "
         "multiplicidad y solo orientan la discusión. d = primero − segundo, por dataset.", ""]

    # 1. Sensibilidad de RQ2
    L += ["## 1. RQ2: BoostA2DE frente a BoostAODE sin los datasets afectados por el umbral de AdaBoost.M1", "",
          CABECERA.format("Datasets")]
    for k in (0, 2, 3):
        fuera = M1_AFECTADOS[:k]
        ds = [d for d in todos if d not in fuera]
        etiqueta = "Todos" if not fuera else "Sin " + ", ".join(f"`{d}`" for d in fuera)
        L.append(fila_test(etiqueta, diferencias(obs, "BoostA2DE", "BoostAODE", ds)))
    L += ["", "T de BoostAODE en esos datasets: "
          + ", ".join(f"`{d}` {num(float(obs[('BoostAODE', d)]['T']), 1)}" for d in M1_AFECTADOS) + ".", ""]

    # 2. Piloto SAMME en esos datasets
    runs = carga_samme(args.samme)
    L += ["## 2. Los mismos datasets en el piloto SAMME", "",
          "Acierto medio de los 25 folds. M1 es el algoritmo publicado (el de la experimentación); SAMME, el del "
          "piloto exploratorio (umbral 1 − 1/K). Δ = BoostA2DE − BoostAODE con la misma variante en los dos modelos.", "",
          "| Dataset | K | BoostAODE M1 | BoostA2DE M1 | Δ M1 | BoostAODE SAMME | BoostA2DE SAMME | Δ SAMME |",
          "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"]
    for d in M1_AFECTADOS:
        s3, s4 = runs[("S3", d)], runs[("S4", d)]
        for serie, clasif, r in (("S3", "BoostAODE", s3), ("S4", "BoostA2DE", s4)):
            e2 = float(obs[(clasif, d)]["acc"])
            if abs(r["M1"]["score"] - e2) > 5e-5:
                sys.exit(f"{d} {serie}: M1 del piloto {r['M1']['score']} ≠ segunda ejecución {e2}")
        a = {v: (s3[v]["score"], s4[v]["score"]) for v in ("M1", "SAMME")}
        L.append(f"| `{d}` | {obs[('BoostA2DE', d)]['C']} | {num(a['M1'][0])} | {num(a['M1'][1])} | "
                 f"{num(a['M1'][1] - a['M1'][0], signo=True)} | {num(a['SAMME'][0])} | {num(a['SAMME'][1])} | "
                 f"{num(a['SAMME'][1] - a['SAMME'][0], signo=True)} |")
    L += ["", "El acierto M1 del piloto coincide con el de la segunda ejecución en los seis casos (comprobado).", ""]

    # 3. A2DE como referencia
    L += ["## 3. H5: A2DE como referencia (38 datasets)", "", CABECERA.format("Frente a A2DE")]
    for c in ["AODE", "BoostAODE"] + VARIANTES:
        nombre = {"BoostA2DE": "BoostA2DE β=1"}.get(c, c)
        L.append(fila_test(nombre, diferencias(obs, c, "A2DE", con_a2de)))
    L += ["", "De estas filas, la P3 solo prevé BoostA2DE β=1 (RQ1) y `weightless` (§4.4); las demás son post hoc.", ""]

    # 4. Datasets donde A2DE no es ejecutable
    L += ["## 4. Datasets donde A2DE no es ejecutable", "",
          "| Dataset | n | C | AODE | BoostAODE | BoostA2DE | T BoostAODE | T BoostA2DE | C(n,2) | "
          "celdas BoostA2DE / AODE | entrenamiento BoostA2DE (min/fold) |",
          "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |"]
    for d in NO_EJECUTABLE:
        o = {c: obs[(c, d)] for c in ("AODE", "BoostAODE", "BoostA2DE")}
        n = int(o["AODE"]["n"])
        pares = f"{n * (n - 1) // 2:,}".replace(",", ".")
        L.append(f"| `{d}` | {n} | {o['AODE']['C']} | " + " | ".join(num(float(o[c]["acc"])) for c in o)
                 + f" | {num(float(o['BoostAODE']['T']), 1)} | {num(float(o['BoostA2DE']['T']), 1)} | "
                 f"{pares} | {num(float(o['BoostA2DE']['celdas']) / float(o['AODE']['celdas']), 2)} | "
                 f"{num(float(o['BoostA2DE']['train_time']) / 60, 1)} |")
    L.append("")

    desbalanceados(L, args.results, args.datasets)
    condiciones_tiempos(L, args.registro, args.results, obs)

    os.makedirs(args.out, exist_ok=True)
    destino = os.path.join(args.out, "posthoc.md")
    with open(destino, "w", encoding="utf-8") as f:
        f.write("\n".join(L))
    print("\n".join(L))


if __name__ == "__main__":
    main()
