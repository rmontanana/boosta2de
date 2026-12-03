#!/usr/bin/env python3
"""Análisis estadístico de la experimentación BoostA2DE, tal como lo fija la P3.

Implementa el plan congelado el 2026-10-31 (``docs/P3_analisis_estadistico.md``,
con sus enmiendas 1 y 2). Lee los JSON de Platform de ``results/``, elige los de
la ejecución que se analiza y genera las tablas A–G, RQ7, la de medidas
complementarias y las figuras 1–5 en ``analysis/out/``.

Qué JSON entran (``--ejecucion``):

* ``E2`` (por defecto; enmienda 2): solo los JSON cuyo título empieza por ``E2``,
  los de la segunda ejecución completa. De ellos salen todas las medidas, también
  los tiempos, F1 macro y el acierto balanceado. El resto de ``results/`` se
  ignora y queda anotado como tal en ``entrada.tsv``.
* ``1`` (histórico): la ejecución principal con la precedencia de las
  repeticiones ``rep-47`` de la enmienda 1, tal como se analizó el 2026-11-08.
  Los JSON ``E2`` se ignoran. Conviene usar ``--out`` para no pisar el informe.

Salidas:

* ``informe.md``        todas las tablas en Markdown, con las decisiones de implementación;
* ``tablas/*.tex``      las mismas tablas en LaTeX (``booktabs``);
* ``figuras/*.pdf``     figuras 1–5 (y ``.png`` para la Vault);
* ``datos.tsv``         la observación por (serie, dataset) que entra en los tests;
* ``resultados.json``   todos los números calculados;
* ``entrada.tsv``       la lista de JSON leídos con su SHA-256 (entrada congelada).

Uso (con el entorno de ``analysis/requirements.txt``)::

    analysis/.venv/bin/python analysis/stats.py [--ejecucion E2|1] [--results DIR] [--out DIR] [--nsamples N]

Correspondencia con la P3: §2 unidad y empates, §3 A2DE no ejecutable, §4.1 pares
(Wilcoxon, no inferioridad, Hodges–Lehmann, r, bayesiano, Holm), §4.2 Friedman,
§4.3 CLC, §4.4 ablación, §4.5 bandas, §4.6 tiempos, §4.7 medidas complementarias,
§6 plantillas. Cada función cita su apartado.
"""
from __future__ import annotations

import argparse
import datetime as dt
import glob
import hashlib
import json
import math
import os
import sys
from collections import defaultdict
from dataclasses import dataclass, field

import numpy as np
from scipy import stats

# --------------------------------------------------------------------------- constantes (P3)
DELTA = 0.01            # margen de no inferioridad y ROPE (§1 H2, §4.1.3, §4.1.5)
IR_MIN = 4.0            # razón de desbalance n_max/n_min a partir de la cual un dataset es desbalanceado (§4.7, enmienda 3)
ALPHA_TEST = 0.05       # nivel de significación (§2)
TIE = 1e-4              # empate: |d| < 1e-4 (§2)
ROUND_RANK = 4          # los rangos de Friedman se calculan sobre el acierto redondeado a 4 decimales (§2: iguales a cuatro decimales)
CLC_ALPHAS = (0.5, 0.6, 0.7, 0.8, 0.9, 1.0)   # §4.3
BAYES_SEED = 20261031   # semilla fija de la posterior (§7): fecha de congelación
BAYES_NSAMPLES = 50000  # muestras de la posterior (valor por defecto de baycomp)
BAYES_READ = 0.95       # umbral de la regla de lectura (§4.1.5)
REP_PREFIX = "rep-47"   # enmienda 1: un JSON cuyo título empieza así prevalece (solo en la ejecución 1)
E2_PREFIX = "E2"        # enmienda 2: los JSON de la segunda ejecución, los únicos que se analizan
EXECUTIONS = ("E2", "1")

# Serie → (modelo de Platform, hiperparámetros, nombre en el artículo)
SERIES = {
    "S1": ("XA1DE", {}, "AODE"),
    "S2": ("XA2DE", {}, "A2DE"),
    "S3": ("XBAODE", {}, "BoostAODE"),
    "S4": ("XBA2DE", {}, "BoostA2DE"),
    "S5": ("XBA2DE", {"beta": 0}, "BoostA2DE β=0"),
    "S6": ("XBA2DE", {"beta": 5}, "BoostA2DE β=5"),
    "S7": ("XBA2DE", {"order": "rand"}, "BoostA2DE order=rand"),
    "S8": ("XBA2DE", {"weightless": True}, "BoostA2DE weightless"),
}
MAIN = ("S1", "S2", "S3", "S4")              # las cuatro series principales
ABLATION = ("S4", "S5", "S6", "S7", "S8")    # §4.4: β=1 (control), β=0, β=5, rand, weightless
CONTROL = "S4"                               # BoostA2DE
PAIRWISE = (("S2", "RQ1"), ("S3", "RQ2"), ("S1", "RQ3"))   # §4.1: BoostA2DE frente a cada rival
PAIRWISE_ORDER = ("S2", "S3", "S1")          # orden de las filas de la Tabla B
SECOND_ORDER = {"S2", "S4", "S5", "S6", "S7", "S8"}        # modelos de pares: T_max = C(n,2)
NOT_EXECUTABLE_A2DE = {"har": "≈3 TB", "isolet": "≈10 TB"} # §3.2: memoria estimada (06 Memoria de A2DE)
# Valores críticos de Nemenyi q_0.05 (Demšar 2006, tabla 5a) para el diagrama CD (§4.2.3)
NEMENYI_Q05 = {2: 1.960, 3: 2.343, 4: 2.569, 5: 2.728, 6: 2.850}


# --------------------------------------------------------------------------- carga de datos
@dataclass
class Obs:
    """Observación de un (serie, dataset): media de las 25 evaluaciones (§2)."""
    serie: str
    dataset: str
    acc: float                 # media de scores_test
    acc_std: float             # desviación típica de las 25 evaluaciones (estabilidad)
    scores: list               # las 25 evaluaciones (para la variante jerárquica)
    T: float                   # número medio de submodelos por fold
    cells: float               # tamaño medio en celdas por fold (depth de Platform)
    n: int                     # atributos
    N: int                     # instancias
    C: int                     # clases
    source: str                # JSON del que sale la observación
    rep47: bool                # True si sale de una repetición rep-47 (enmienda 1)
    train_time: float          # tiempos medios por fold: de la segunda ejecución (enmienda 2, punto 3) o, en la
    test_time: float           # ejecución 1, de la ejecución principal (enmienda 1, punto 2)
    time_source: str
    has_confusion: bool
    f1_macro: float = float("nan")    # medias de los 25 folds (§4.7); nan si el JSON no trae matrices de confusión
    bal_acc: float = float("nan")


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def serie_of(model, hyper):
    for s, (m, h, _) in SERIES.items():
        if m == model and (hyper or {}) == h:
            return s
    return None


def confusion_measures(cm):
    """Acierto, F1 macro y acierto balanceado de la matriz de confusión de un fold (§4.7).

    ``cm`` es el objeto que guarda Platform: etiqueta → fila, con las clases reales
    en filas y las predichas en columnas, unas y otras en el mismo orden.

    * Acierto balanceado: media del recall de las clases presentes en el fold de test.
    * F1 macro: media del F1 de las clases que aparecen en el fold, como reales o como
      predichas; una clase que solo aparece como predicha cuenta con F1 = 0. Es el
      criterio por defecto de scikit-learn.
    """
    m = np.array(list(cm.values()) if isinstance(cm, dict) else cm, dtype=float)
    if m.ndim != 2 or m.shape[0] != m.shape[1] or m.sum() <= 0:
        raise ValueError(f"matriz de confusión no válida: forma {m.shape}")
    tp, support, predicted = np.diag(m), m.sum(axis=1), m.sum(axis=0)
    present = support > 0
    seen = (support + predicted) > 0
    return (float(tp.sum() / m.sum()), float(np.mean(2 * tp[seen] / (support[seen] + predicted[seen]))),
            float(np.mean(tp[present] / support[present])))


def complementary_of(key, rr, src):
    """(F1 macro, acierto balanceado) medios de los folds, o (nan, nan) si no hay matrices.

    Comprueba que hay una matriz por evaluación y que el acierto de cada una es el de
    ``scores_test`` en la misma posición: así se sabe que los folds están en el mismo orden.
    """
    cms = rr.get("confusion_matrices") or []
    if not cms:
        return float("nan"), float("nan")
    if len(cms) != len(rr["scores_test"]):
        raise SystemExit(f"{key}: {len(cms)} matrices de confusión para {len(rr['scores_test'])} evaluaciones en {src}")
    f1s, bas = [], []
    for i, (cm, sc) in enumerate(zip(cms, rr["scores_test"])):
        try:
            acc, f1, ba = confusion_measures(cm)
        except ValueError as e:
            raise SystemExit(f"{key}: fold {i} de {src}: {e}")
        if abs(acc - sc) > 1e-5:   # scores_test se guarda como float32
            raise SystemExit(f"{key}: fold {i} de {src}: acierto de la matriz {acc} ≠ scores_test {sc}")
        f1s.append(f1)
        bas.append(ba)
    return float(np.mean(f1s)), float(np.mean(bas))


def load(results_dir, datasets_dir, execution="E2"):
    """Lee los JSON de la ejecución pedida y valida la entrada.

    Devuelve (obs, manifest, meta) con obs[serie][dataset] = Obs.

    ``execution="E2"`` (enmienda 2): solo entran los JSON cuyo título empieza por
    ``E2``. Para cada (serie, dataset) tiene que haber exactamente uno, del que
    salen todas las medidas, tiempos incluidos, y que debe traer las matrices de
    confusión. Los demás JSON se ignoran.

    ``execution="1"`` (enmienda 1, histórico): para cada (serie, dataset) hay como
    mucho un resultado de la ejecución principal y como mucho uno rep-47; si hay
    rep-47, prevalece en todas las medidas del modelo, y los tiempos se toman
    siempre de la ejecución principal. Los JSON ``E2`` se ignoran.
    """
    if execution not in EXECUTIONS:
        raise SystemExit(f"ejecución desconocida: {execution!r} (valen {EXECUTIONS})")
    meta = {}
    for f in sorted(glob.glob(os.path.join(datasets_dir, "*_metadata.json"))):
        with open(f) as fh:
            m = json.load(fh)
        meta[m["name"]] = m
    main, rep = {}, {}
    manifest = []
    for f in sorted(glob.glob(os.path.join(results_dir, "*.json"))):
        with open(f) as fh:
            j = json.load(fh)
        title = str(j.get("title", ""))
        is_e2 = title.startswith(E2_PREFIX)
        is_rep = title.startswith(REP_PREFIX)
        origin = E2_PREFIX if is_e2 else REP_PREFIX if is_rep else "principal"
        if is_e2 != (execution == "E2"):
            # de la otra ejecución: no entra en nada, pero consta en la entrada
            manifest.append((os.path.basename(f), sha256(f), j["model"], len(j["results"]), 0,
                             f"{origin} (ignorado)", title))
            continue
        used = 0
        for r in j["results"]:
            s = serie_of(j["model"], r.get("hyperparameters"))
            if s is None:
                continue
            key = (s, r["dataset"])
            target = rep if is_rep else main
            if key in target:
                raise SystemExit(f"duplicado {origin} para {key}: "
                                 f"{target[key][0]} y {os.path.basename(f)}")
            target[key] = (os.path.basename(f), r, j)
            used += 1
        manifest.append((os.path.basename(f), sha256(f), j["model"], len(j["results"]), used, origin, title))
    orphan = set(rep) - set(main)
    if orphan:
        raise SystemExit(f"rep-47 sin resultado principal: {sorted(orphan)}")

    obs = defaultdict(dict)
    for key, (fname, r, j) in main.items():
        s, ds = key
        src, rr, jj = rep.get(key, (fname, r, j))
        sc = rr["scores_test"]
        if len(sc) != 25:
            raise SystemExit(f"{key}: {len(sc)} evaluaciones en {src}, se esperaban 25")
        acc = float(np.mean(sc))
        if abs(acc - rr["score"]) > 1e-6:
            raise SystemExit(f"{key}: score {rr['score']} ≠ media de scores_test {acc} en {src}")
        n, N, C = int(rr["features"]), int(rr["samples"]), int(rr["classes"])
        md = meta.get(ds)
        if md is None:
            raise SystemExit(f"{ds} sin metadatos en {datasets_dir}")
        if (n, N, C) != (md["n_features"], md["n_samples"], md["n_classes"]):
            raise SystemExit(f"{key}: n/N/C {(n, N, C)} no coincide con los metadatos "
                             f"{(md['n_features'], md['n_samples'], md['n_classes'])}")
        T = rr["nodes"] / (n + 1)   # los cuatro motores cuentan n+1 nodos por submodelo
        # `nodes` se guarda como float32 en el JSON: tolerancia relativa de 1e-6
        if s == "S1" and not math.isclose(T, n, rel_tol=1e-6):
            raise SystemExit(f"{key}: AODE con T={T}, se esperaba n={n}")
        if s == "S2" and not math.isclose(T, math.comb(n, 2), rel_tol=1e-6):
            raise SystemExit(f"{key}: A2DE con T={T}, se esperaba C(n,2)={math.comb(n, 2)}")
        f1 = ba = float("nan")   # la ejecución 1 no las tiene para todos los pares: no se calculan (§4.7 quedó sin hacer)
        if execution == "E2":
            f1, ba = complementary_of(key, rr, src)
            if math.isnan(f1):
                raise SystemExit(f"{key}: {src} no trae matrices de confusión (enmienda 2, punto 4)")
        obs[s][ds] = Obs(s, ds, acc, float(np.std(sc, ddof=1)), list(sc), T, float(rr["depth"]),
                         n, N, C, src, key in rep, float(r["train_time"]), float(r["test_time"]),
                         fname, bool(rr.get("confusion_matrices")), f1, ba)
    return obs, manifest, meta


def check_coverage(obs, meta):
    """§3: 40 datasets por serie salvo A2DE (38: no ejecutable en har e isolet)."""
    names = set(meta)
    problems = []
    for s in SERIES:
        have = set(obs.get(s, {}))
        expected = names - set(NOT_EXECUTABLE_A2DE) if s == "S2" else names
        if have != expected:
            problems.append(f"{s}: faltan {sorted(expected - have)}, sobran {sorted(have - expected)}")
    if problems:
        raise SystemExit("cobertura incompleta:\n  " + "\n  ".join(problems))


def validity_checks(obs, meta, tol=0.002):
    """Señala observaciones sospechosas sin excluirlas (la decisión es de la P3 §3.4, no del script).

    * Predictor constante: en los 25 folds el acierto coincide (±tol) con la proporción de una
      misma clase en el dataset, es decir, el modelo predice esa clase para todo. Es la huella de
      unas probabilidades nulas o NaN cuyo argmax cae siempre en el mismo índice.
    """
    flags = []
    for s in SERIES:
        for d, o in sorted(obs.get(s, {}).items()):
            cd = meta[d].get("class_distribution") or {}
            props = {k: v / meta[d]["n_samples"] for k, v in cd.items()} if isinstance(cd, dict) else {}
            for cls, pr in props.items():
                if all(abs(x - pr) <= tol for x in o.scores):
                    flags.append({"serie": s, "dataset": d, "tipo": "predictor constante", "clase": cls,
                                  "proporcion": pr, "acc": o.acc, "T": o.T, "json": o.source})
                    break
    return flags


# --------------------------------------------------------------------------- estadística básica
def zero_ties(d, tie=TIE):
    """§2: |d| < 1e-4 es un empate (cuenta en E y se excluye de Wilcoxon)."""
    d = np.asarray(d, dtype=float).copy()
    d[np.abs(d) < tie] = 0.0
    return d


def wde(d):
    """Victorias / empates / derrotas del primer clasificador (d = primero − segundo)."""
    d = zero_ties(d)
    return int((d > 0).sum()), int((d == 0).sum()), int((d < 0).sum())


def signed_ranks(d):
    """R+, R− de Wilcoxon con los ceros (empates) excluidos y rangos medios en los empates de |d|."""
    d = np.asarray(d, dtype=float)
    d = d[d != 0]
    ranks = stats.rankdata(np.abs(d))
    return float(ranks[d > 0].sum()), float(ranks[d < 0].sum()), len(d)


def wilcoxon(d, alternative="two-sided"):
    """§4.1.2: Wilcoxon de rangos con signo, zero_method='wilcox', sobre d con empates a cero.

    Devuelve dict con W (min(R+,R−) en el bilateral; R+ en el unilateral), p, R+, R−,
    m efectivo y método (exacto o aproximación normal, según elige SciPy).
    """
    d = zero_ties(d)
    rp, rm, m = signed_ranks(d)
    if m == 0:
        return {"W": float("nan"), "p": 1.0, "R+": 0.0, "R-": 0.0, "m": 0, "metodo": "-"}
    nz = d[d != 0]
    has_ties = len(np.unique(np.abs(nz))) < m
    # Método explícito, sin depender del valor por defecto de SciPy (que cambia entre versiones):
    # distribución exacta si m <= 50 y no hay empates en |d|; si no, aproximación normal con
    # corrección por empates y sin corrección de continuidad.
    exact = m <= 50 and not has_ties
    res = stats.wilcoxon(nz, zero_method="wilcox", alternative=alternative,
                         method="exact" if exact else "approx", correction=False)
    method = "exacto" if exact else "aprox. normal"
    W = min(rp, rm) if alternative == "two-sided" else rp
    return {"W": W, "p": float(res.pvalue), "R+": rp, "R-": rm, "m": m, "metodo": method}


def noninferiority(d, delta=DELTA):
    """§4.1.3: Wilcoxon unilateral sobre d + δ; H1: med(d) > −δ."""
    return wilcoxon(zero_ties(d) + delta, alternative="greater")


def signed_rank_null_cdf(m):
    """Distribución exacta del estadístico de rangos con signo T+ con m observaciones sin empates.

    Devuelve un array cdf[t] = P(T+ ≤ t), t = 0..m(m+1)/2.
    """
    M = m * (m + 1) // 2
    counts = [1] + [0] * M          # counts[t] = nº de subconjuntos de {1..m} que suman t (enteros exactos)
    for k in range(1, m + 1):
        for t in range(M, k - 1, -1):
            counts[t] += counts[t - k]
    total = 2 ** m
    cum, acc = [], 0
    for c in counts:
        acc += c
        cum.append(acc / total)
    return np.array(cum)


def hodges_lehmann(d, level=0.95):
    """§4.1.4: estimador de Hodges–Lehmann (mediana de los promedios de Walsh) e IC de Walsh.

    El IC es [W_(k), W_(M−k+1)] con W_(i) los promedios de Walsh ordenados, M = m(m+1)/2 y
    k el mayor entero con P(T+ ≤ k−1) ≤ (1−level)/2 bajo la distribución nula exacta de m
    observaciones. Se calcula sobre las diferencias sin tratamiento de empates (el
    estimador es continuo); no depende de que haya ceros.
    """
    d = np.asarray(d, dtype=float)
    m = len(d)
    i, j = np.triu_indices(m)
    walsh = np.sort((d[i] + d[j]) / 2.0)
    est = float(np.median(walsh))
    cdf = signed_rank_null_cdf(m)
    a2 = (1 - level) / 2
    k = int(np.searchsorted(cdf, a2, side="right"))   # nº de t con P(T+ ≤ t) ≤ a2 → k−1 = último t válido
    k = max(k, 1)
    M = len(walsh)
    return est, float(walsh[k - 1]), float(walsh[M - k])


def rank_biserial(d):
    """§4.1.4: r = (R+ − R−)/(R+ + R−) (Kerby 2014), con los empates excluidos."""
    rp, rm, m = signed_ranks(zero_ties(d))
    return (rp - rm) / (rp + rm) if m else float("nan")


def holm(pvals):
    """Ajuste de Holm (1979) de una familia de p-valores; devuelve los ajustados en el orden de entrada."""
    p = np.asarray(pvals, dtype=float)
    order = np.argsort(p)
    k = len(p)
    adj = np.empty(k)
    running = 0.0
    for rank, idx in enumerate(order):
        running = max(running, (k - rank) * p[idx])
        adj[idx] = min(1.0, running)
    return adj


def bayes_signed_rank(rival, boost, rope=DELTA, nsamples=BAYES_NSAMPLES, seed=BAYES_SEED):
    """§4.1.5: test bayesiano de rangos con signo (Benavoli et al. 2017) con baycomp.

    baycomp toma diferencias y − x, así que con x = rival e y = BoostA2DE devuelve
    (P(peor), P(equiv), P(mejor)) desde el punto de vista de BoostA2DE. Devuelve
    también la posterior para el gráfico del símplex.
    """
    from baycomp import SignedRankTest
    from baycomp.multiple import Posterior
    sample = SignedRankTest.sample(np.asarray(rival), np.asarray(boost), rope, nsamples=nsamples,
                                   random_state=seed)
    post = Posterior(sample)
    return tuple(float(x) for x in post.probs()), post


def bayes_reading(pw, pe, pb):
    """Regla de lectura de §4.1.5 (umbral 0,95)."""
    if pb >= BAYES_READ:
        return "superior en la práctica"
    if pw >= BAYES_READ:
        return "inferior en la práctica"
    if pe + pb >= BAYES_READ:
        return "no pierde acierto"
    return "no concluyente"


HIER_RUNS = 5           # 5 semillas × 5 folds: rho = 1/5 en el modelo jerárquico
HIER_CHAINS = 4         # valores por defecto de baycomp.HierarchicalTest
HIER_NSAMPLES = 10000


def bayes_hierarchical(rival_scores, boost_scores, rope=DELTA, seed=BAYES_SEED,
                       nsamples=HIER_NSAMPLES, chains=HIER_CHAINS):
    """§4.1.5, variante jerárquica opcional (Benavoli et al. 2017) con las 25 evaluaciones por dataset.

    Reproduce ``baycomp.HierarchicalTest.sample`` (1.0.3) con su modelo Stan y sus
    hiperparámetros por defecto, con dos cambios que no tocan el modelo:
    * la semilla se pasa a Stan (``random_seed``); baycomp no la pasa y la posterior
      cambiaba en cada ejecución;
    * no se usa su caché ``last-sample.pickle`` en el directorio de trabajo.
    Devuelve (P(peor), P(equiv), P(mejor)) de BoostA2DE frente al rival, la misma
    orientación que ``bayes_signed_rank``, o None si pystan no está instalado.
    """
    try:
        import stan
    except ImportError:
        return None
    import baycomp
    x = np.asarray(rival_scores, dtype=float)
    y = np.asarray(boost_scores, dtype=float)
    rs = np.random.RandomState(seed)
    # scaled_data: escala homogénea entre datasets
    diff = y - x
    std_diff = np.mean(np.std(diff, axis=1))
    rope_s, diff = rope / std_diff, diff / std_diff
    # prepare_stan_data
    ndatasets, nscores = diff.shape
    half = nscores // 2
    for row in diff:   # varianza nula: baycomp la sustituye por ruido simétrico dentro de la ROPE
        if np.var(row) == 0:
            row[:half] = rs.uniform(-rope_s, rope_s, half)
            row[half:] = -row[:half]
    std_within = np.mean(np.std(diff, axis=1))
    std_among = np.std(np.mean(diff, axis=1)) if ndatasets > 1 else std_within
    maxdiff = np.max(np.abs(diff))
    data = dict(x=diff, Nsamples=nscores, q=ndatasets, rho=1 / (nscores / HIER_RUNS),
                deltaLow=-maxdiff, deltaHi=maxdiff, lowerAlpha=1, upperAlpha=2,
                lowerBeta=0.01, upperBeta=0.1, stdLow=0, stdHi=std_within * 1000,
                std0Low=0, std0Hi=std_among * 1000)
    stan_file = os.path.join(os.path.dirname(baycomp.__file__), "hierarchical-t-test.stan")
    with open(stan_file) as f:
        code = f.read()
    model = stan.build(code, data=data, random_seed=seed)
    fit = model.sample(num_samples=nsamples, num_chains=chains)
    mu, sd, nu = fit["delta0"][0], fit["std0"][0], fit["nu"][0]
    sample = np.empty((len(nu), 3))
    sample[:, 2] = 1 - stats.t.cdf(rope_s, nu, mu, sd)
    sample[:, 0] = stats.t.cdf(-rope_s, nu, mu, sd)
    sample[:, 1] = 1 - sample[:, 0] - sample[:, 2]
    # Posterior.probs de baycomp: fracción de muestras en que gana cada región
    p = np.bincount(np.argmax(sample, axis=1), minlength=3) / len(sample)
    return float(p[0]), float(p[1]), float(p[2])


def friedman_ranks(matrix):
    """Rangos por dataset (filas) de los k clasificadores (columnas): 1 = mejor acierto.

    El acierto se redondea a 4 decimales antes de ordenar: dos clasificadores iguales a
    cuatro decimales empatan (§2) y reciben el rango medio.
    """
    a = np.round(np.asarray(matrix, dtype=float), ROUND_RANK)
    return np.vstack([stats.rankdata(-row) for row in a])


def friedman(matrix, ranks=None):
    """§4.2.1: Friedman con SciPy (corrección por empates incluida) e Iman–Davenport.

    ``matrix`` es N datasets × k clasificadores (mayor = mejor). Si se pasan ``ranks``
    (análisis de sensibilidad con peor rango imputado), el estadístico se calcula a partir
    de ellos con la fórmula de Demšar (sin corrección por empates).
    """
    if ranks is None:
        a = np.round(np.asarray(matrix, dtype=float), ROUND_RANK)
        ranks = friedman_ranks(a)
        chi2, _ = stats.friedmanchisquare(*a.T)
    else:
        N, k = ranks.shape
        R = ranks.mean(axis=0)
        chi2 = 12 * N / (k * (k + 1)) * (np.sum(R ** 2) - k * (k + 1) ** 2 / 4)
    N, k = ranks.shape
    p_chi2 = float(stats.chi2.sf(chi2, k - 1))
    FF = (N - 1) * chi2 / (N * (k - 1) - chi2)
    df1, df2 = k - 1, (k - 1) * (N - 1)
    p_FF = float(stats.f.sf(FF, df1, df2))
    return {"N": N, "k": k, "chi2": float(chi2), "p_chi2": p_chi2, "FF": float(FF), "df": (df1, df2),
            "p_FF": p_FF, "ranks_mean": ranks.mean(axis=0).tolist()}


def posthoc_control(ranks_mean, N, control):
    """§4.2.2: z = (R_i − R_c)/sqrt(k(k+1)/(6N)) frente al control, p bilateral y Holm."""
    k = len(ranks_mean)
    se = math.sqrt(k * (k + 1) / (6 * N))
    others = [i for i in range(k) if i != control]
    z = [(ranks_mean[i] - ranks_mean[control]) / se for i in others]
    p = [float(2 * stats.norm.sf(abs(x))) for x in z]
    padj = holm(p)
    return {i: {"z": z[j], "p": p[j], "p_holm": float(padj[j])} for j, i in enumerate(others)}


def critical_difference(k, N):
    """Diferencia crítica de Nemenyi a 0,05 (Demšar 2006), solo para la figura (§4.2.3)."""
    return NEMENYI_Q05[k] * math.sqrt(k * (k + 1) / (6 * N))


def clc(acc, T, n, alpha):
    """§4.3: CLC_α = α·acc + (1−α)·(1 − T/C(n,2))."""
    return alpha * acc + (1 - alpha) * (1 - T / math.comb(n, 2))


def break_even(acc_b2de, T_b2de, acc_a2de, n):
    """§4.3: α de break-even; None si BoostA2DE no pierde acierto frente a A2DE."""
    if not acc_a2de > acc_b2de:
        return None
    simp = 1 - T_b2de / math.comb(n, 2)
    return simp / (simp + acc_a2de - acc_b2de)


def t_max(serie, n):
    return math.comb(n, 2) if serie in SECOND_ORDER else n


# --------------------------------------------------------------------------- formato
def imbalance_ratio(md):
    """Razón de desbalance n_max/n_min del dataset completo (enmienda 3); nan si los metadatos no traen las clases."""
    dist = (md or {}).get("class_distribution")
    if not dist:
        return float("nan")
    counts = [int(v) for v in dist.values()]
    if min(counts) <= 0:
        raise ValueError(f"clase sin instancias en class_distribution: {dist}")
    return max(counts) / min(counts)


def changes_reading(d_acc, d_comp, delta=DELTA):
    """Enmienda 3: la medida complementaria cambia la lectura si va en sentido contrario al acierto y supera δ."""
    return d_acc * d_comp < 0 and abs(d_comp) > delta


def fnum(x, nd=4, md=True):
    """Número con nd decimales; coma decimal en Markdown (la Vault está en español), punto en LaTeX."""
    if x is None or (isinstance(x, float) and math.isnan(x)):
        return "—"
    s = f"{x:.{nd}f}"
    return s.replace(".", ",") if md else s


def fp(p, md=True):
    """p-valor: cuatro decimales, o notación científica por debajo de 10⁻⁴."""
    if p is None or (isinstance(p, float) and math.isnan(p)):
        return "—"
    s = f"{p:.4f}" if p >= 1e-4 else f"{p:.2e}"
    return s.replace(".", ",") if md else s


def fbig(x, md=True):
    """Entero grande con separador de miles (punto en Markdown, coma fina en LaTeX)."""
    if x is None or (isinstance(x, float) and math.isnan(x)):
        return "—"
    s = f"{x:,.0f}"
    return s.replace(",", ".") if md else s.replace(",", "{,}")


def fsci(x, md=True):
    s = f"{x:.2e}"
    return s.replace(".", ",") if md else s


@dataclass
class Table:
    """Tabla que se escribe en Markdown y en LaTeX a partir de las mismas celdas."""
    name: str
    caption: str
    header: list
    rows: list = field(default_factory=list)   # cada fila: lista de (md, tex)
    align: str = ""
    notes: list = field(default_factory=list)

    def add(self, cells):
        self.rows.append([c if isinstance(c, tuple) else (str(c), str(c)) for c in cells])

    def markdown(self):
        al = self.align or "l" + "r" * (len(self.header) - 1)
        sep = ["---:" if a == "r" else (":---:" if a == "c" else "---") for a in al]
        out = [f"**{self.caption}**", "", "| " + " | ".join(self.header) + " |", "| " + " | ".join(sep) + " |"]
        out += ["| " + " | ".join(c[0] for c in r) + " |" for r in self.rows]
        out += [""] + [f"{x}" for x in self.notes]
        return "\n".join(out) + "\n"

    def latex(self):
        al = self.align or "l" + "r" * (len(self.header) - 1)
        esc = lambda s: s.replace("%", r"\%").replace("&", r"\&").replace("_", r"\_").replace("#", r"\#")
        head = " & ".join(esc(h) for h in self.header)
        body = "\n".join(" & ".join(c[1] for c in r) + r" \\" for r in self.rows)
        return (f"% {self.name}: generado por analysis/stats.py; no editar a mano\n"
                f"\\begin{{table}}[t]\n\\centering\n\\caption{{{esc(self.caption)}}}\n\\label{{tab:{self.name}}}\n"
                f"\\begin{{tabular}}{{{al}}}\n\\toprule\n{head} \\\\\n\\midrule\n{body}\n\\bottomrule\n"
                f"\\end{{tabular}}\n\\end{{table}}\n")


def both(md, tex=None):
    return (md, md if tex is None else tex)


# --------------------------------------------------------------------------- análisis
class Analysis:
    def __init__(self, obs, meta, nsamples, hierarchical, execution="E2"):
        self.obs, self.meta = obs, meta
        self.execution = execution
        self.nsamples = nsamples
        self.hierarchical = hierarchical
        self.tables, self.results, self.figs = [], {}, {}
        self.all40 = sorted(meta)
        self.with_a2de = sorted(obs["S2"])
        self.band = {d: meta[d]["band"] for d in meta}
        self.ir = {d: imbalance_ratio(meta[d]) for d in meta}
        self.imbalanced = sorted((d for d in meta if self.ir[d] >= IR_MIN), key=lambda d: -self.ir[d])

    # ---- utilidades
    def vec(self, serie, datasets, attr="acc"):
        return np.array([getattr(self.obs[serie][d], attr) for d in datasets])

    def name(self, s):
        return SERIES[s][2]

    # ---- §4.1 comparaciones pareadas (RQ1–RQ3) y Tabla B
    def hierarchical_item(self, rival, ds):
        """§4.1.5, variante jerárquica, solo si las 25 evaluaciones están pareadas fold a fold.

        El modelo usa la diferencia de acierto en cada fold, así que las dos listas de 25
        tienen que estar en el mismo orden (semilla × fold). b_main las escribe en ese
        orden; b_grid, en el orden en que llegan de los workers y sin anotar semilla ni
        fold, de modo que sus folds no se pueden emparejar. Una observación de b_main se
        reconoce porque trae matrices de confusión (b_grid las deja vacías).
        """
        paired = [x for x in ds if self.obs[rival][x].has_confusion and self.obs[CONTROL][x].has_confusion]
        item = {"m": len(ds), "pareados": len(paired)}
        if len(paired) < len(ds):
            item["no_calculable"] = (f"solo {len(paired)} de {len(ds)} datasets tienen los folds de ambos "
                                     "clasificadores en orden semilla × fold (los de b_grid no lo conservan)")
            return item
        h = bayes_hierarchical([self.obs[rival][x].scores for x in ds], [self.obs[CONTROL][x].scores for x in ds])
        if h is None:
            item["no_calculable"] = "pystan no está instalado"
        else:
            item.update(zip(("p_peor", "p_equiv", "p_mejor"), h))
        return item

    def hierarchical_note(self, requested):
        """Frase del informe sobre la variante jerárquica (§4.1.5)."""
        if not requested:
            return "La variante jerárquica (opcional) no se ha pedido en esta ejecución (`--jerarquico`)."
        parts = []
        for rival, rq in PAIRWISE:
            h = self.results["pares"][rival].get("bayes_jerarquico", {})
            if "no_calculable" in h:
                parts.append(f"{rq} ({self.name(rival)}): no calculable, {h['no_calculable']}")
            else:
                parts.append(f"{rq} ({self.name(rival)}): P(peor/equiv/mejor) = {fp(h['p_peor'])}/"
                             f"{fp(h['p_equiv'])}/{fp(h['p_mejor'])}")
        return ("Variante jerárquica (`baycomp`, modelo Stan de la 1.0.3 con semilla fija, 5 repeticiones × 5 folds): "
                + "; ".join(parts) + ".")

    def pairwise(self):
        rows, raw_p = [], []
        res = {}
        for rival, rq in PAIRWISE:
            ds = self.with_a2de if rival == "S2" else self.all40
            b, r = self.vec(CONTROL, ds), self.vec(rival, ds)
            d = b - r
            w = wilcoxon(d)
            hl, lo, hi = hodges_lehmann(d)
            (pw, pe, pb), post = bayes_signed_rank(r, b, nsamples=self.nsamples)
            item = {"rq": rq, "m": len(ds), "acc_boost": float(b.mean()), "acc_rival": float(r.mean()),
                    "d_mean": float(d.mean()), "d_median": float(np.median(d)), "hl": hl, "ci": (lo, hi),
                    "wde": wde(d), "wilcoxon": w, "r": rank_biserial(d),
                    "bayes": {"p_peor": pw, "p_equiv": pe, "p_mejor": pb, "lectura": bayes_reading(pw, pe, pb),
                              "nsamples": self.nsamples, "seed": BAYES_SEED}}
            if self.hierarchical:
                item["bayes_jerarquico"] = self.hierarchical_item(rival, ds)
            if rival == "S2":
                item["no_inferioridad"] = noninferiority(d)
                self.posterior_rq1 = post
            res[rival] = item
            raw_p.append(w["p"])
        for (rival, _), pa in zip(PAIRWISE, holm(raw_p)):
            res[rival]["wilcoxon"]["p_holm"] = float(pa)
        self.results["pares"] = res

        t = Table("tabla_B", "Tabla B. Comparaciones pareadas en acierto (BoostA2DE frente a cada rival)",
                  ["Comparación", "m", "d̄", "HL [IC 95 %]", "V/E/D", "W", "p", "p Holm", "r",
                   "P(mejor/equiv/peor)"], align="lrrlcrrrrl")
        for rival in PAIRWISE_ORDER:
            it = res[rival]
            w = it["wilcoxon"]
            v, e, dd = it["wde"]
            pb = it["bayes"]
            t.add([f"BoostA2DE vs {self.name(rival)}", str(it["m"]),
                   both(fnum(it["d_mean"]), fnum(it["d_mean"], md=False)),
                   both(f"{fnum(it['hl'])} [{fnum(it['ci'][0])}; {fnum(it['ci'][1])}]",
                        f"{fnum(it['hl'], md=False)} [{fnum(it['ci'][0], md=False)}, {fnum(it['ci'][1], md=False)}]"),
                   f"{v}/{e}/{dd}", both(fnum(w["W"], 1), fnum(w["W"], 1, md=False)),
                   both(fp(w["p"]), fp(w["p"], md=False)), both(fp(w["p_holm"]), fp(w["p_holm"], md=False)),
                   both(fnum(it["r"], 3), fnum(it["r"], 3, md=False)),
                   both(f"{fnum(pb['p_mejor'], 3)} / {fnum(pb['p_equiv'], 3)} / {fnum(pb['p_peor'], 3)}",
                        f"{fnum(pb['p_mejor'], 3, md=False)} / {fnum(pb['p_equiv'], 3, md=False)} / {fnum(pb['p_peor'], 3, md=False)}")])
        ni = res["S2"]["no_inferioridad"]
        t.add([both("No inferioridad vs A2DE (δ = 0,01)", "No inferioridad vs A2DE ($\\delta=0.01$)"),
               str(res["S2"]["m"]), "", "", "", both(fnum(ni["W"], 1), fnum(ni["W"], 1, md=False)),
               both(fp(ni["p"]) + " (unilat.)", fp(ni["p"], md=False) + " (unilat.)"), "—", "", ""])
        t.notes = [
            "d = acierto de BoostA2DE − acierto del rival, por dataset (media de las 25 evaluaciones). "
            "V/E/D desde BoostA2DE, empate si |d| < 10⁻⁴. W = min(R⁺, R⁻) del Wilcoxon bilateral "
            "(empates excluidos); en la no inferioridad, W = R⁺ de d + δ. HL: estimador de Hodges–Lehmann "
            "con IC de Walsh al 95 %. r: correlación rango-biserial pareada. p Holm: familia de las tres "
            "comparaciones. Bayesiano: test de rangos con signo con ROPE ±0,01 "
            f"({self.nsamples} muestras, semilla {BAYES_SEED}). A2DE no es ejecutable en har e isolet (m = 38).",
            "Lectura bayesiana (§4.1.5): " + "; ".join(
                f"vs {self.name(r)}: {res[r]['bayes']['lectura']}" for r in PAIRWISE_ORDER) + ".",
        ]
        self.tables.append(t)

    # ---- §4.2 Friedman (RQ4) y Tabla D
    def global_comparison(self):
        res = {}
        blocks = [("k4_38", ("S1", "S2", "S3", "S4"), self.with_a2de),
                  ("k3_40", ("S1", "S3", "S4"), self.all40)]
        for tag, series, ds in blocks:
            mat = np.column_stack([self.vec(s, ds) for s in series])
            fr = friedman(mat)
            ctrl = series.index(CONTROL)
            fr["posthoc"] = {series[i]: v for i, v in posthoc_control(fr["ranks_mean"], fr["N"], ctrl).items()}
            fr["series"] = list(series)
            fr["cd"] = critical_difference(len(series), fr["N"])
            res[tag] = fr
        # §3.3 sensibilidad: 40 datasets, A2DE con el peor rango donde no es ejecutable
        series = ("S1", "S2", "S3", "S4")
        ranks = []
        for d in self.all40:
            if d in self.obs["S2"]:
                ranks.append(friedman_ranks([[self.obs[s][d].acc for s in series]])[0])
            else:
                others = [s for s in series if s != "S2"]
                r3 = friedman_ranks([[self.obs[s][d].acc for s in others]])[0]
                row = dict(zip(others, r3))
                row["S2"] = len(series)
                ranks.append([row[s] for s in series])
        ranks = np.array(ranks, dtype=float)
        fr = friedman(None, ranks=ranks)
        fr["posthoc"] = {series[i]: v for i, v in posthoc_control(fr["ranks_mean"], fr["N"], series.index(CONTROL)).items()}
        fr["series"] = list(series)
        res["k4_40_sensibilidad"] = fr
        self.results["friedman"] = res

        t = Table("tabla_D", "Tabla D. Friedman (Iman–Davenport) y post hoc de Holm con BoostA2DE como control",
                  ["Bloque", "Clasificador", "rango medio", "z", "p", "p Holm"], align="llrrrr")
        labels = {"k4_38": "k = 4, 38 datasets (con A2DE)", "k3_40": "k = 3, 40 datasets (sin A2DE)",
                  "k4_40_sensibilidad": "k = 4, 40 datasets, A2DE con el peor rango donde no es ejecutable (sensibilidad)"}
        for tag in ("k4_38", "k3_40", "k4_40_sensibilidad"):
            fr = res[tag]
            t.add([both(f"**{labels[tag]}**", f"\\multicolumn{{6}}{{l}}{{{labels[tag]}}}"), "", "", "", "", ""])
            t.add([both(f"χ²_F = {fnum(fr['chi2'], 3)} (p = {fp(fr['p_chi2'])}); F_F = {fnum(fr['FF'], 3)} "
                        f"con ({fr['df'][0]}, {fr['df'][1]}) gl (p = {fp(fr['p_FF'])})",
                        f"$\\chi^2_F={fnum(fr['chi2'], 3, md=False)}$ ($p={fp(fr['p_chi2'], md=False)}$); "
                        f"$F_F={fnum(fr['FF'], 3, md=False)}$ ({fr['df'][0]}, {fr['df'][1]}) ($p={fp(fr['p_FF'], md=False)}$)"),
                   "", "", "", "", ""])
            for i, s in enumerate(fr["series"]):
                ph = fr["posthoc"].get(s)
                t.add(["", self.name(s), both(fnum(fr["ranks_mean"][i], 3), fnum(fr["ranks_mean"][i], 3, md=False)),
                       both(fnum(ph["z"], 3), fnum(ph["z"], 3, md=False)) if ph else "control",
                       both(fp(ph["p"]), fp(ph["p"], md=False)) if ph else "",
                       both(fp(ph["p_holm"]), fp(ph["p_holm"], md=False)) if ph else ""])
        t.notes = ["Rango 1 = mejor acierto; aciertos iguales a cuatro decimales empatan y reciben el rango medio. "
                   "χ²_F de SciPy (con corrección por empates) en los dos bloques principales; en el de sensibilidad, "
                   "fórmula de Demšar sobre los rangos con imputación. El post hoc se interpreta solo si Friedman "
                   "rechaza H0 (§4.2.2). Diferencia crítica de Nemenyi (solo para la figura 2): "
                   f"{fnum(res['k4_38']['cd'], 3)} (k = 4, N = 38) y {fnum(res['k3_40']['cd'], 3)} (k = 3, N = 40)."]
        self.tables.append(t)

    # ---- §6 Tabla A
    def summary(self):
        fr = self.results["friedman"]["k4_38"]
        rank = dict(zip(fr["series"], fr["ranks_mean"]))
        t = Table("tabla_A", "Tabla A. Resumen por clasificador",
                  ["Clasificador", "acc (38)", "acc (40)", "rango medio (38)", "T̄", "celdas", "T/T_max"])
        res = {}
        for s in MAIN:
            a38 = float(self.vec(s, self.with_a2de).mean())
            a40 = float(self.vec(s, self.all40).mean()) if s != "S2" else None
            ds = sorted(self.obs[s])
            T = float(self.vec(s, ds, "T").mean())
            cells = float(self.vec(s, ds, "cells").mean())
            comp = float(np.mean([self.obs[s][d].T / t_max(s, self.obs[s][d].n) for d in ds]))
            res[s] = {"acc38": a38, "acc40": a40, "rank38": rank[s], "T_mean": T, "cells_mean": cells, "T_rel": comp,
                      "datasets": len(ds)}
            t.add([self.name(s), both(fnum(a38), fnum(a38, md=False)), both(fnum(a40), fnum(a40, md=False)),
                   both(fnum(rank[s], 3), fnum(rank[s], 3, md=False)), both(fnum(T, 1), fnum(T, 1, md=False)),
                   both(fsci(cells), fsci(cells, md=False)), both(fnum(comp, 4), fnum(comp, 4, md=False))])
        t.notes = ["acc: media de las medias por dataset. T̄, celdas y T/T_max sobre los datasets con resultado "
                   "(38 en A2DE, 40 en el resto); T_max = n en los modelos de un superpadre y C(n,2) en los de pares. "
                   "T y celdas son medias por fold; las celdas son las de Platform (`depth`, BayesNet ≥ 1.4.1)."]
        self.results["resumen"] = res
        self.tables.append(t)

    # ---- §4.3 CLC y break-even (H4) y Tabla C
    def clc_analysis(self):
        ds = self.with_a2de
        res = {}
        t = Table("tabla_C", "Tabla C. CLC_α, BoostA2DE frente a A2DE (38 datasets)",
                  ["α", "W", "p", "sig.", "V/E/D", "d̄"], align="rrrccr")
        for a in CLC_ALPHAS:
            b = np.array([clc(self.obs["S4"][d].acc, self.obs["S4"][d].T, self.obs["S4"][d].n, a) for d in ds])
            r = np.array([clc(self.obs["S2"][d].acc, self.obs["S2"][d].T, self.obs["S2"][d].n, a) for d in ds])
            d = b - r
            w = wilcoxon(d)
            res[a] = {"wilcoxon": w, "wde": wde(d), "d_mean": float(d.mean())}
            v, e, l = wde(d)
            t.add([both(fnum(a, 1), fnum(a, 1, md=False)), both(fnum(w["W"], 1), fnum(w["W"], 1, md=False)),
                   both(fp(w["p"]), fp(w["p"], md=False)), "sí" if w["p"] < ALPHA_TEST else "no",
                   f"{v}/{e}/{l}", both(fnum(d.mean()), fnum(d.mean(), md=False))])
        be = {}
        for d in ds:
            o4, o2 = self.obs["S4"][d], self.obs["S2"][d]
            be[d] = break_even(o4.acc, o4.T, o2.acc, o4.n)
        res["break_even"] = be
        vals = [v for v in be.values() if v is not None]
        t.notes = ["CLC_α = α·acc + (1 − α)·(1 − T/C(n,2)); A2DE tiene T = C(n,2) y simplicidad 0. Wilcoxon bilateral "
                   "por α, sin ajuste (perfil); la conclusión formal se toma en α = 0,5 y α = 1,0 (= RQ1).",
                   f"α de break-even: {len(vals)} de {len(ds)} datasets lo tienen (A2DE acierta más); "
                   + (f"mediana {fnum(float(np.median(vals)), 4)}, mínimo {fnum(min(vals), 4)}, máximo {fnum(max(vals), 4)}. "
                      "Por dataset: " + ", ".join(f"`{d}` {fnum(v, 4)}" for d, v in sorted(be.items(), key=lambda x: (x[1] is None, x[1] or 0))
                                                   if v is not None) + "; en los demás no hay break-even."
                      if vals else "ninguno.")]
        self.results["clc"] = res
        self.tables.append(t)

    # ---- §4.4 ablación (RQ5) y Tabla G
    def ablation(self):
        ds = self.all40
        res = {}
        for measure, sign in (("acc", 1), ("T", -1)):   # en T, rango 1 = menos submodelos
            mat = np.column_stack([sign * self.vec(s, ds, measure) for s in ABLATION])
            fr = friedman(mat)
            fr["posthoc"] = {ABLATION[i]: v for i, v in posthoc_control(fr["ranks_mean"], fr["N"], 0).items()}
            fr["series"] = list(ABLATION)
            res[measure] = fr
        dsa = self.with_a2de
        d = self.vec("S8", dsa) - self.vec("S2", dsa)
        res["weightless_vs_a2de"] = {"m": len(dsa), "wilcoxon": wilcoxon(d), "wde": wde(d), "d_mean": float(d.mean()),
                                     "hl": hodges_lehmann(d)}
        self.results["ablacion"] = res
        t = Table("tabla_G", "Tabla G. Ablación de BoostA2DE (40 datasets)",
                  ["Variante", "acc", "rango (acc)", "p Holm (acc)", "T̄", "rango (T)", "p Holm (T)"])
        for i, s in enumerate(ABLATION):
            fa, ft = res["acc"], res["T"]
            pa, pt = fa["posthoc"].get(s), ft["posthoc"].get(s)
            acc = float(self.vec(s, ds).mean())
            T = float(self.vec(s, ds, "T").mean())
            label = "β = 1 (control)" if s == "S4" else self.name(s).replace("BoostA2DE ", "")
            t.add([label, both(fnum(acc), fnum(acc, md=False)),
                   both(fnum(fa["ranks_mean"][i], 3), fnum(fa["ranks_mean"][i], 3, md=False)),
                   both(fp(pa["p_holm"]), fp(pa["p_holm"], md=False)) if pa else "—",
                   both(fnum(T, 1), fnum(T, 1, md=False)),
                   both(fnum(ft["ranks_mean"][i], 3), fnum(ft["ranks_mean"][i], 3, md=False)),
                   both(fp(pt["p_holm"]), fp(pt["p_holm"], md=False)) if pt else "—"])
        wl = res["weightless_vs_a2de"]
        v, e, l = wl["wde"]
        t.add([both("weightless vs A2DE (Wilcoxon, 38)"), both(f"d̄ = {fnum(wl['d_mean'])}", f"$\\bar d={fnum(wl['d_mean'], md=False)}$"),
               f"V/E/D {v}/{e}/{l}", both(f"p = {fp(wl['wilcoxon']['p'])}", f"$p={fp(wl['wilcoxon']['p'], md=False)}$"), "", "", ""])
        fa, ft = res["acc"], res["T"]
        t.notes = [f"Friedman en acierto: χ²_F = {fnum(fa['chi2'], 3)} (p = {fp(fa['p_chi2'])}), F_F = {fnum(fa['FF'], 3)} "
                   f"(p = {fp(fa['p_FF'])}); en T: χ²_F = {fnum(ft['chi2'], 3)} (p = {fp(ft['p_chi2'])}), "
                   f"F_F = {fnum(ft['FF'], 3)} (p = {fp(ft['p_FF'])}). Post hoc de Holm frente a β = 1. En T, rango 1 = "
                   "menos submodelos. El post hoc se interpreta solo si Friedman rechaza H0."]
        self.tables.append(t)

    # ---- §4.5 bandas (RQ6) y Tabla F
    def bands(self):
        res = {}
        t = Table("tabla_F", "Tabla F. Comparaciones por banda (A: 30–99 atributos; B: 100–1.000)",
                  ["Comparación", "Banda", "m", "d̄", "p", "V/E/D", "p Mann–Whitney (A vs B)"], align="lcrrrcr")
        for rival in PAIRWISE_ORDER:
            base = self.with_a2de if rival == "S2" else self.all40
            per = {}
            for band in ("A", "B"):
                ds = [d for d in base if self.band[d] == band]
                d = self.vec(CONTROL, ds) - self.vec(rival, ds)
                per[band] = {"m": len(ds), "d": d, "d_mean": float(d.mean()), "wilcoxon": wilcoxon(d), "wde": wde(d)}
            mw = stats.mannwhitneyu(per["A"]["d"], per["B"]["d"], alternative="two-sided")
            res[rival] = {b: {k: v for k, v in per[b].items() if k != "d"} for b in per}
            res[rival]["mann_whitney_p"] = float(mw.pvalue)
            for i, band in enumerate(("A", "B")):
                it = per[band]
                v, e, l = it["wde"]
                t.add([f"BoostA2DE vs {self.name(rival)}" if i == 0 else "", band, str(it["m"]),
                       both(fnum(it["d_mean"]), fnum(it["d_mean"], md=False)),
                       both(fp(it["wilcoxon"]["p"]), fp(it["wilcoxon"]["p"], md=False)), f"{v}/{e}/{l}",
                       both(fp(mw.pvalue), fp(mw.pvalue, md=False)) if i == 0 else ""])
        ds = self.all40
        comp = np.array([self.obs["S4"][d].T / math.comb(self.obs["S4"][d].n, 2) for d in ds])
        n = np.array([self.obs["S4"][d].n for d in ds])
        sp = stats.spearmanr(n, comp)
        res["spearman_compresion_n"] = {"rho": float(sp.statistic), "p": float(sp.pvalue), "m": len(ds)}
        t.notes = ["Wilcoxon bilateral dentro de cada banda (exploratorio, sin ajuste). Mann–Whitney bilateral entre "
                   "las diferencias de las dos bandas. Relación entre compresión T/C(n,2) de BoostA2DE y n: "
                   f"ρ de Spearman = {fnum(sp.statistic, 3)} (p = {fp(sp.pvalue)}, 40 datasets)."]
        self.results["bandas"] = res
        self.tables.append(t)

    # ---- §6 Tabla E (anexo)
    def per_dataset(self):
        t = Table("tabla_E", "Tabla E. Resultados por dataset (anexo)",
                  ["Dataset", "banda", "n", "N", "C"] + [f"{self.name(s)} acc" for s in MAIN] + [f"{self.name(s)} T" for s in MAIN]
                  + [f"{self.name(s)} celdas" for s in MAIN], align="lc" + "r" * 15)
        for d in sorted(self.all40, key=lambda x: (self.band[x], self.meta[x]["n_features"], x)):
            m = self.meta[d]
            row = [both(f"`{d}`" + (" †" if any(self.obs[s][d].rep47 for s in MAIN if d in self.obs[s]) else ""),
                        d.replace("_", r"\_") + (r" $^\dagger$" if any(self.obs[s][d].rep47 for s in MAIN if d in self.obs[s]) else "")),
                   self.band[d], str(m["n_features"]), both(fbig(m["n_samples"]), fbig(m["n_samples"], md=False)), str(m["n_classes"])]
            for s in MAIN:
                o = self.obs[s].get(d)
                row.append(both(f"{fnum(o.acc)} ± {fnum(o.acc_std)}", f"{fnum(o.acc, md=False)} $\\pm$ {fnum(o.acc_std, md=False)}")
                           if o else "n/e")
            for s in MAIN:
                o = self.obs[s].get(d)
                row.append(both(fnum(o.T, 1), fnum(o.T, 1, md=False)) if o else "n/e")
            for s in MAIN:
                o = self.obs[s].get(d)
                row.append(both(fsci(o.cells), fsci(o.cells, md=False)) if o else
                           both(f"n/e ({NOT_EXECUTABLE_A2DE[d]})", f"n/e ({NOT_EXECUTABLE_A2DE[d]})"))
            t.add(row)
        t.notes = ["acc: media ± desviación típica de las 25 evaluaciones. T y celdas: medias por fold. n/e: A2DE no ejecutable "
                   "(memoria estimada entre paréntesis)."
                   + (" †: algún valor del dataset sale de una repetición rep-47 (enmienda 1)." if self.execution == "1" else "")]
        self.tables.append(t)

    # ---- §4.6 tiempos (RQ7, descriptivo)
    def times(self):
        t = Table("tabla_RQ7", "Tiempos medios por fold, series S1–S4 (RQ7, descriptivo"
                  + ("; provisional)" if self.execution == "1" else ")"),
                  ["Clasificador", "datasets", "entrenamiento (s): media", "mediana", "predicción (s): media", "mediana",
                   "razón de entrenamiento frente a BoostA2DE (mediana)"])
        res = {}
        for s in MAIN:
            ds = sorted(self.obs[s])
            tr, te = self.vec(s, ds, "train_time"), self.vec(s, ds, "test_time")
            ratio = [self.obs[s][d].train_time / self.obs["S4"][d].train_time for d in ds if self.obs["S4"][d].train_time > 0]
            res[s] = {"train_mean": float(tr.mean()), "train_median": float(np.median(tr)), "test_mean": float(te.mean()),
                      "test_median": float(np.median(te)), "ratio_train_vs_S4_median": float(np.median(ratio))}
            t.add([self.name(s), str(len(ds)), both(fnum(tr.mean(), 2), fnum(tr.mean(), 2, md=False)),
                   both(fnum(float(np.median(tr)), 2), fnum(float(np.median(tr)), 2, md=False)),
                   both(fnum(te.mean(), 3), fnum(te.mean(), 3, md=False)),
                   both(fnum(float(np.median(te)), 3), fnum(float(np.median(te)), 3, md=False)),
                   both(fnum(float(np.median(ratio)), 3), fnum(float(np.median(ratio)), 3, md=False))])
        if self.execution == "1":
            t.notes = ["Tiempos de la ejecución principal en n013 (también en los pares repetidos, enmienda 1, punto 2). "
                       "**No sirven para comparar modelos:** la predicción de BayesNet creaba hasta el 95 % de las CPUs "
                       "del nodo en hilos, lo que multiplicaba el entrenamiento del boosting por 2 a 6 y no afectaba a "
                       "AODE ni a A2DE (08 Cronología §4, punto 7; enmienda 2, motivo 2)."]
        else:
            t.notes = ["Tiempos de la segunda ejecución (enmienda 2, punto 3): n013 en exclusiva, compartido entre las "
                       "tareas concurrentes del propio experimento (hasta 40 procesos de 8 CPUs lógicas y una tarea de "
                       "A2DE del grupo H). `times_train` es solo `fit` y `times_test` solo `predict_proba`."]
        self.results["tiempos"] = res
        self.tables.append(t)

    # ---- §4.7 medidas complementarias
    def complementary(self):
        tot = sum(len(v) for v in self.obs.values())
        with_cm = sum(o.has_confusion for v in self.obs.values() for o in v.values())
        self.results["complementarias"] = {"observaciones": tot, "con_matrices": with_cm}
        if with_cm == tot:
            # Anexo, sin tests (§4.7): por clasificador, sobre los datasets comunes con A2DE y sobre los 40.
            t = Table("tabla_H", "Tabla H. Medidas complementarias de acierto, series S1–S4 (anexo, §4.7; sin tests)",
                      ["Clasificador", f"acc ({len(self.with_a2de)})", f"F1 macro ({len(self.with_a2de)})",
                       f"acierto balanceado ({len(self.with_a2de)})", "acc (40)", "F1 macro (40)", "acierto balanceado (40)"])
            res = {}
            for s in MAIN:
                row, res[s] = [self.name(s)], {}
                for label, ds in (("comunes", self.with_a2de), ("todos", self.all40)):
                    if any(d not in self.obs[s] for d in ds):
                        row += ["—"] * 3
                        continue
                    for attr in ("acc", "f1_macro", "bal_acc"):
                        v = float(self.vec(s, ds, attr).mean())
                        res[s][f"{attr}_{label}"] = v
                        row.append(both(fnum(v), fnum(v, md=False)))
                t.add(row)
            t.notes = ["Medias sobre los datasets de las medias de los 25 folds. F1 macro: media del F1 de las clases que "
                       "aparecen en el fold, como reales o como predichas. Acierto balanceado: media del recall de las "
                       "clases presentes en el fold de test. Los valores por dataset están en `datos.tsv`."]
            self.results["complementarias"]["por_clasificador"] = res
            self.tables.append(t)
            self.imbalanced_table()
            self.complementary_note = (
                f"F1 macro y acierto balanceado (§4.7) se calculan con las matrices de confusión por fold de las {tot} "
                "observaciones (Tabla H y `datos.tsv`); el acierto de cada matriz se comprueba contra `scores_test`. "
                "No se hacen tests sobre ellas. " + self.imbalanced_note)
            return
        self.complementary_note = (
            f"F1 macro y acierto balanceado (§4.7) **no se calculan**: solo {with_cm} de las {tot} observaciones "
            "tienen matrices de confusión por fold (las de `b_main`: grupo H y repeticiones rep-47); `b_grid` no las "
            f"guarda. Los datasets desbalanceados de la enmienda 3 (IR ≥ {IR_MIN:g}) son {len(self.imbalanced)}: "
            + ", ".join(f"`{d}`" for d in self.imbalanced) + ".")

    def imbalanced_table(self):
        """Enmienda 3: datasets con IR ≥ IR_MIN en las dos comparaciones confirmatorias, y cuáles se comentan."""
        t = Table("tabla_H2", f"Tabla H2. Datasets desbalanceados (IR ≥ {IR_MIN:g}): diferencia de {self.name(CONTROL)} con "
                  "cada rival en acierto, F1 macro y acierto balanceado (§4.7, enmienda 3; sin tests)",
                  ["Dataset", "C", "IR", "Rival", "Δ acc", "Δ F1 macro", "Δ acierto balanceado", "Se comenta"], align="lrrlrrrc")
        rows, commented = [], []
        for d in self.imbalanced:
            for rival in ("S2", "S3"):
                if d not in self.obs[rival] or d not in self.obs[CONTROL]:
                    continue
                c, r = self.obs[CONTROL][d], self.obs[rival][d]
                da, df, db = c.acc - r.acc, c.f1_macro - r.f1_macro, c.bal_acc - r.bal_acc
                flag = changes_reading(da, df) or changes_reading(da, db)
                if flag:
                    commented.append((d, rival))
                rows.append({"dataset": d, "rival": rival, "ir": self.ir[d], "d_acc": da, "d_f1_macro": df,
                             "d_acierto_balanceado": db, "se_comenta": flag})
                sg = lambda v, md=True: ("+" if v > 0 else "") + fnum(v, md=md)
                t.add([f"`{d}`", str(self.meta[d]["n_classes"]), both(fnum(self.ir[d], 1), fnum(self.ir[d], 1, md=False)),
                       self.name(rival), both(sg(da), sg(da, False)), both(sg(df), sg(df, False)),
                       both(sg(db), sg(db, False)), "sí" if flag else "no"])
        t.notes = [f"IR = n_max/n_min de las clases del dataset completo. Δ = {self.name(CONTROL)} − rival. Se comenta en el "
                   f"cuerpo si Δ F1 macro o Δ acierto balanceado tiene signo contrario a Δ acc y su valor absoluto supera δ = {fnum(DELTA, 2)}."]
        self.results["complementarias"]["desbalanceados"] = {"ir_min": IR_MIN, "datasets": list(self.imbalanced),
                                                             "comparaciones": rows}
        self.tables.append(t)
        lst = ", ".join(f"`{d}`" for d in self.imbalanced)
        if commented:
            what = "se comentan en el cuerpo " + "; ".join(f"`{d}` frente a {self.name(r)}" for d, r in commented)
        else:
            what = "en ninguno cambian la lectura del acierto"
        self.imbalanced_note = (f"Datasets desbalanceados (enmienda 3, IR ≥ {IR_MIN:g}): {len(self.imbalanced)} ({lst}); "
                                f"{what} (Tabla H2).")

    # ---- figuras
    def figures(self, outdir):
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        os.makedirs(outdir, exist_ok=True)
        colors = {"A": "#1f77b4", "B": "#d62728"}

        def save(fig, name):
            for ext in ("pdf", "png"):
                fig.savefig(os.path.join(outdir, f"{name}.{ext}"), bbox_inches="tight", dpi=150)
            plt.close(fig)
            self.figs[name] = f"figuras/{name}.png"

        # (1) dispersión de acierto
        fig, axes = plt.subplots(1, 2, figsize=(10, 4.8))
        for ax, rival in zip(axes, ("S2", "S3")):
            ds = self.with_a2de if rival == "S2" else self.all40
            for band in ("A", "B"):
                sub = [d for d in ds if self.band[d] == band]
                ax.scatter(self.vec(rival, sub), self.vec("S4", sub), s=22, c=colors[band], label=f"banda {band}", alpha=.85)
            lo = min(self.vec(rival, ds).min(), self.vec("S4", ds).min()) - .02
            ax.plot([lo, 1], [lo, 1], "k--", lw=.8)
            ax.set_xlabel(f"acierto {self.name(rival)}")
            ax.set_ylabel("acierto BoostA2DE")
            ax.set_title(f"BoostA2DE vs {self.name(rival)} ({len(ds)} datasets)")
            ax.legend(loc="lower right")
            ax.set_aspect("equal")
        save(fig, "fig1_dispersion")

        # (2) diagrama CD
        fr = self.results["friedman"]["k4_38"]
        self._cd_diagram(plt, [self.name(s) for s in fr["series"]], fr["ranks_mean"], fr["cd"],
                         f"Rangos medios, 4 clasificadores, 38 datasets (CD = {fr['cd']:.3f})")
        save(plt.gcf(), "fig2_cd")

        # (3) compresión frente a n
        fig, ax = plt.subplots(figsize=(6.4, 4.4))
        for band in ("A", "B"):
            sub = [d for d in self.all40 if self.band[d] == band]
            n = [self.obs["S4"][d].n for d in sub]
            comp = [self.obs["S4"][d].T / math.comb(self.obs["S4"][d].n, 2) for d in sub]
            ax.scatter(n, comp, c=colors[band], s=24, label=f"banda {band}")
        for d in NOT_EXECUTABLE_A2DE:
            o = self.obs["S4"][d]
            ax.annotate(f"{d} (A2DE n/e)", (o.n, o.T / math.comb(o.n, 2)), fontsize=7, xytext=(4, 4), textcoords="offset points")
        ax.set_xscale("log"); ax.set_yscale("log")
        ax.set_xlabel("n (atributos)"); ax.set_ylabel("T / C(n,2)")
        ax.set_title("Compresión de BoostA2DE frente a n")
        ax.legend()
        save(fig, "fig3_compresion")

        # (4) celdas por clasificador y dataset
        fig, ax = plt.subplots(figsize=(11, 4.6))
        order = sorted(self.all40, key=lambda x: self.meta[x]["n_features"])
        for s, mk in zip(MAIN, ("o", "s", "^", "D")):
            xs = [i for i, d in enumerate(order) if d in self.obs[s]]
            ax.scatter(xs, [self.obs[s][order[i]].cells for i in xs], marker=mk, s=18, label=self.name(s))
        ax.set_yscale("log")
        ax.set_xticks(range(len(order)))
        ax.set_xticklabels(order, rotation=90, fontsize=7)
        ax.set_ylabel("celdas (media por fold)")
        ax.set_title("Tamaño en celdas por clasificador y dataset (ordenados por n)")
        ax.legend()
        save(fig, "fig4_celdas")

        # (5) posterior en el símplex, BoostA2DE vs A2DE
        fig = self.posterior_rq1.plot_simplex(names=("A2DE", "BoostA2DE"))
        pb = self.results["pares"]["S2"]["bayes"]
        fig.suptitle(f"BoostA2DE vs A2DE: P(peor) = {pb['p_peor']:.3f}, P(equiv) = {pb['p_equiv']:.3f}, "
                     f"P(mejor) = {pb['p_mejor']:.3f}", fontsize=9)
        save(fig, "fig5_simplex")

    @staticmethod
    def _cd_diagram(plt, names, ranks, cd, title):
        """Diagrama de diferencias críticas al estilo de Demšar (2006)."""
        k = len(names)
        order = np.argsort(ranks)
        fig, ax = plt.subplots(figsize=(7, 1.2 + 0.32 * k))
        ax.set_xlim(1 - .3, k + .3)
        ax.set_ylim(0, 1.12)
        ax.axis("off")
        y0 = .78
        ax.hlines(y0, 1, k, color="k", lw=1)
        for r in range(1, k + 1):
            ax.vlines(r, y0, y0 + .04, color="k", lw=1)
            ax.text(r, y0 + .06, str(r), ha="center", va="bottom", fontsize=9)
        ax.hlines(y0 + .2, 1, 1 + cd, color="k", lw=1.5)
        ax.vlines([1, 1 + cd], y0 + .18, y0 + .22, color="k", lw=1.5)
        ax.text(1 + cd / 2, y0 + .23, f"CD = {cd:.3f}", ha="center", va="bottom", fontsize=8)
        half = (k + 1) // 2
        step = .7 / max(half, 1)
        for pos, idx in enumerate(order):
            r = ranks[idx]
            left = pos < half
            yy = y0 - step * (pos + 1 if left else k - pos)
            xx = .75 if left else k + .25
            ax.plot([r, r, xx], [y0, yy, yy], color="k", lw=.8)
            ax.text(xx + (-.03 if left else .03), yy, f"{names[idx]} ({r:.2f})", ha="right" if left else "left",
                    va="center", fontsize=8)
        # grupos sin diferencia significativa (Nemenyi)
        sr = np.sort(ranks)
        groups = []
        for i in range(k):
            j = i
            while j + 1 < k and sr[j + 1] - sr[i] <= cd:
                j += 1
            if j > i and not any(g[0] <= i and j <= g[1] for g in groups):
                groups.append((i, j))
        for gi, (i, j) in enumerate(groups):
            yy = y0 - .05 - .04 * gi
            ax.hlines(yy, sr[i] - .03, sr[j] + .03, color="k", lw=3)
        ax.set_title(title, fontsize=9, pad=14)

    # ---- salida
    def run(self, outdir):
        self.pairwise()
        self.global_comparison()
        self.summary()
        self.clc_analysis()
        self.ablation()
        self.bands()
        self.per_dataset()
        self.times()
        self.complementary()
        self.results["validez"] = validity_checks(self.obs, self.meta)
        self.figures(os.path.join(outdir, "figuras"))


def write_outputs(an, obs, manifest, outdir, args):
    os.makedirs(os.path.join(outdir, "tablas"), exist_ok=True)
    tabs = {t.name: t for t in an.tables}
    order = [n for n in ("tabla_A", "tabla_B", "tabla_C", "tabla_D", "tabla_F", "tabla_G", "tabla_RQ7", "tabla_H", "tabla_H2", "tabla_E")
             if n in tabs]
    for t in an.tables:
        with open(os.path.join(outdir, "tablas", f"{t.name}.tex"), "w") as fh:
            fh.write(t.latex())
    with open(os.path.join(outdir, "entrada.tsv"), "w") as fh:
        fh.write("json\tsha256\tmodelo\tresultados\tusados\torigen\ttitulo\n")
        for row in manifest:
            fh.write("\t".join(str(x) for x in row) + "\n")
    with open(os.path.join(outdir, "datos.tsv"), "w") as fh:
        fh.write("serie\tclasificador\tdataset\tbanda\tn\tN\tC\tacc\tacc_std\tT\tceldas\ttrain_time\ttest_time\tf1_macro\tacierto_balanceado\tIR\trep47\tjson\tjson_tiempos\n")
        for s in SERIES:
            for d in sorted(obs[s]):
                o = obs[s][d]
                fh.write(f"{s}\t{SERIES[s][2]}\t{d}\t{an.band[d]}\t{o.n}\t{o.N}\t{o.C}\t{o.acc:.10f}\t{o.acc_std:.10f}\t"
                         f"{o.T:.4f}\t{o.cells:.1f}\t{o.train_time:.6f}\t{o.test_time:.6f}\t{o.f1_macro:.10f}\t{o.bal_acc:.10f}\t{an.ir[d]:.4f}\t"
                         f"{int(o.rep47)}\t{o.source}\t{o.time_source}\n")
    with open(os.path.join(outdir, "entrada.tsv"), "rb") as fh:
        manifest_hash = hashlib.sha256(fh.read()).hexdigest()
    now = dt.datetime.now().strftime("%Y-%m-%d %H:%M")
    reps = sum(o.rep47 for v in obs.values() for o in v.values())
    used_files = sum(1 for row in manifest if row[4] > 0)

    def default(o):
        if isinstance(o, (np.integer,)):
            return int(o)
        if isinstance(o, (np.floating,)):
            return float(o)
        if isinstance(o, tuple):
            return list(o)
        raise TypeError(type(o))
    with open(os.path.join(outdir, "resultados.json"), "w") as fh:
        json.dump({"generado": now, "ejecucion": an.execution, "entrada_sha256": manifest_hash, "parametros": {
            "delta": DELTA, "alpha": ALPHA_TEST, "empate": TIE, "redondeo_rangos": ROUND_RANK,
            "bayes_semilla": BAYES_SEED, "bayes_muestras": args.nsamples}, **an.results},
            fh, indent=1, ensure_ascii=False, default=default)

    md = [f"# Análisis estadístico BoostA2DE\n",
          f"> Generado por `analysis/stats.py` el {now} según [[P3 Análisis estadístico]] (congelado el 2026-10-31, "
          f"con las enmiendas 1 y 2). Entrada: {len(manifest)} JSON de `results/` (SHA-256 de la lista `entrada.tsv`: "
          f"`{manifest_hash[:16]}…`), de los que entran {used_files}. "
          + ("**Segunda ejecución (enmienda 2):** solo los JSON cuyo título empieza por `E2`; de ellos salen todas las "
             "medidas, tiempos incluidos. " if an.execution == "E2" else
             f"**Ejecución 1 (histórico, enmienda 1):** {reps} observaciones salen de repeticiones rep-47, que prevalecen "
             "sobre la ejecución principal; los JSON `E2` se ignoran. La enmienda 2 sustituye este análisis por el de la "
             "segunda ejecución. ")
          + "No editar a mano.\n",
          "## Comprobaciones de validez\n",
          *(["**Atención: hay observaciones sospechosas.** El script no las excluye: según la P3 §3.4, un fallo distinto "
              "de la memoria se repite y, si persiste, el dataset se excluye de las comparaciones que lo involucren y se "
              "documenta. Hasta decidirlo, los tests de este informe las incluyen tal cual.\n",
              "| Serie | Clasificador | Dataset | Tipo | acc | proporción de la clase | T | JSON |",
              "| --- | --- | --- | --- | ---: | ---: | ---: | --- |"]
            + [f"| {f['serie']} | {SERIES[f['serie']][2]} | `{f['dataset']}` | {f['tipo']} (clase `{f['clase']}`) | "
               f"{fnum(f['acc'])} | {fnum(f['proporcion'])} | {fnum(f['T'], 2)} | `{f['json']}` |" for f in an.results["validez"]]
            + [""] if an.results["validez"] else
            ["Ninguna observación es un predictor constante (acierto igual a la proporción de una clase en los 25 folds).\n"]),
          "## Decisiones de implementación\n",
          "- **Observación:** la media de las 25 evaluaciones por (clasificador, dataset), comprobada contra `score`. "
          "T = `nodes`/(n+1) (los cuatro motores cuentan n+1 nodos por submodelo; comprobado que AODE da T = n y A2DE "
          "T = C(n,2)); celdas = `depth`.",
          "- **Empates:** |d| < 10⁻⁴ cuenta como empate (E) y se pone a cero antes de Wilcoxon (`zero_method=\"wilcox\"`). "
          "En Friedman los aciertos se redondean a 4 decimales antes de ordenar, de modo que los iguales a cuatro "
          "decimales reciben el rango medio.",
          "- **Wilcoxon:** p exacto (distribución nula exacta) si m ≤ 50 y no hay empates en |d|; si no, aproximación "
          "normal con corrección por empates y sin corrección de continuidad. El método se fija en el script, no se deja "
          "al valor por defecto de SciPy, y el usado en cada contraste consta en `resultados.json`.",
          "- **Hodges–Lehmann:** mediana de los promedios de Walsh e IC al 95 % de Walsh con la distribución nula exacta "
          "de los rangos con signo, sobre las diferencias sin tratamiento de empates.",
          f"- **Bayesiano:** `baycomp.SignedRankTest` con ROPE ±0,01, {args.nsamples} muestras y semilla {BAYES_SEED}; "
          "las probabilidades son las de la región más probable en cada muestra (como en baycomp). "
          + an.hierarchical_note(args.jerarquico),
          "- **Friedman:** `scipy.stats.friedmanchisquare` (corrige por empates) e Iman–Davenport a partir de su χ². "
          "Post hoc con BoostA2DE como control, z = (R_i − R_c)/√(k(k+1)/6N) y Holm sobre las k − 1 comparaciones.",
          f"- **Medidas complementarias:** {an.complementary_note}",
          ""]
    for name in order:
        md.append(f"## {tabs[name].caption.split('.')[0]}\n")
        md.append(tabs[name].markdown())
    md.append("## Figuras\n")
    for name, path in an.figs.items():
        md.append(f"![{name}]({path})\n")
    with open(os.path.join(outdir, "informe.md"), "w") as fh:
        fh.write("\n".join(md))


def main(argv=None):
    here = os.path.dirname(os.path.abspath(__file__))
    root = os.path.dirname(here)
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--results", default=os.path.join(root, "results"))
    ap.add_argument("--datasets", default=os.path.join(root, "datasets"))
    ap.add_argument("--out", default=os.path.join(here, "out"))
    ap.add_argument("--nsamples", type=int, default=BAYES_NSAMPLES)
    ap.add_argument("--jerarquico", action="store_true", help="calcular la variante bayesiana jerárquica (pystan)")
    ap.add_argument("--ejecucion", choices=EXECUTIONS, default="E2",
                    help="E2: segunda ejecución (enmienda 2, por defecto); 1: ejecución principal con rep-47 (histórico)")
    args = ap.parse_args(argv)
    obs, manifest, meta = load(args.results, args.datasets, args.ejecucion)
    if not obs:
        raise SystemExit(f"no hay ningún JSON de la ejecución {args.ejecucion} en {args.results}")
    check_coverage(obs, meta)
    an = Analysis(obs, meta, args.nsamples, args.jerarquico, args.ejecucion)
    an.run(args.out)
    write_outputs(an, obs, manifest, args.out, args)
    print(f"informe en {os.path.join(args.out, 'informe.md')}", file=sys.stderr)


if __name__ == "__main__":
    main()
