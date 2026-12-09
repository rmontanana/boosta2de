# Análisis post hoc de la discusión (segunda ejecución)

Generado por `posthoc.py` a partir de `datos.tsv`, de `results/` y de los JSON del piloto SAMME. **No forma parte del plan congelado (P3)**: son cálculos hechos después de ver los resultados. Wilcoxon bilateral con el tratamiento de empates de la P3 §2; las p no llevan ajuste por multiplicidad y solo orientan la discusión. d = primero − segundo, por dataset.

## 1. RQ2: BoostA2DE frente a BoostAODE sin los datasets afectados por el umbral de AdaBoost.M1

| Datasets | m | d̄ | mediana | V/E/D | p | Hodges–Lehmann [IC 95 %] |
| --- | ---: | ---: | ---: | :---: | ---: | :---: |
| Todos | 40 | +0,0126 | +0,0026 | 21/2/17 | 0,2150 | +0,0036 [-0,0023; +0,0136] |
| Sin `volkert`, `first-order-theorem-proving` | 38 | +0,0063 | +0,0012 | 19/2/17 | 0,4507 | +0,0018 [-0,0038; +0,0090] |
| Sin `volkert`, `first-order-theorem-proving`, `meta_stream_intervals` | 37 | +0,0039 | +0,0001 | 18/2/17 | 0,6215 | +0,0012 [-0,0047; +0,0071] |

T de BoostAODE en esos datasets: `volkert` 1,0, `first-order-theorem-proving` 2,2, `meta_stream_intervals` 10,1.

## 2. Los mismos datasets en el piloto SAMME

Acierto medio de los 25 folds. M1 es el algoritmo publicado (el de la experimentación); SAMME, el del piloto exploratorio (umbral 1 − 1/K). Δ = BoostA2DE − BoostAODE con la misma variante en los dos modelos.

| Dataset | K | BoostAODE M1 | BoostA2DE M1 | Δ M1 | BoostAODE SAMME | BoostA2DE SAMME | Δ SAMME |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `volkert` | 10 | 0,4402 | 0,5858 | +0,1456 | 0,5819 | 0,6023 | +0,0204 |
| `first-order-theorem-proving` | 6 | 0,4596 | 0,5758 | +0,1162 | 0,5572 | 0,5694 | +0,0122 |
| `meta_stream_intervals` | 11 | 0,8778 | 0,9743 | +0,0965 | 0,9531 | 0,9726 | +0,0194 |

El acierto M1 del piloto coincide con el de la segunda ejecución en los seis casos (comprobado).

## 3. H5: A2DE como referencia (38 datasets)

| Frente a A2DE | m | d̄ | mediana | V/E/D | p | Hodges–Lehmann [IC 95 %] |
| --- | ---: | ---: | ---: | :---: | ---: | :---: |
| AODE | 38 | +0,0027 | +0,0054 | 25/1/12 | 0,2077 | +0,0051 [-0,0029; +0,0121] |
| BoostAODE | 38 | +0,0091 | +0,0118 | 28/0/10 | 0,0263 | +0,0122 [+0,0026; +0,0217] |
| BoostA2DE β=1 | 38 | +0,0235 | +0,0157 | 31/0/7 | 0,0004 | +0,0197 [+0,0076; +0,0318] |
| BoostA2DE β=5 | 38 | +0,0199 | +0,0234 | 28/0/10 | 0,0014 | +0,0208 [+0,0090; +0,0327] |
| BoostA2DE weightless | 38 | +0,0177 | +0,0092 | 24/0/14 | 0,0100 | +0,0119 [+0,0027; +0,0230] |
| BoostA2DE β=0 | 38 | +0,0130 | +0,0091 | 24/0/14 | 0,0136 | +0,0134 [+0,0024; +0,0230] |
| BoostA2DE order=rand | 38 | +0,0031 | +0,0079 | 25/0/13 | 0,1612 | +0,0082 [-0,0028; +0,0178] |

De estas filas, la P3 solo prevé BoostA2DE β=1 (RQ1) y `weightless` (§4.4); las demás son post hoc.

## 4. Datasets donde A2DE no es ejecutable

| Dataset | n | C | AODE | BoostAODE | BoostA2DE | T BoostAODE | T BoostA2DE | C(n,2) | celdas BoostA2DE / AODE | entrenamiento BoostA2DE (min/fold) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `har` | 561 | 6 | 0,9594 | 0,9758 | 0,9794 | 74,6 | 90,3 | 157.080 | 1,46 | 42,1 |
| `isolet` | 617 | 26 | 0,9152 | 0,9055 | 0,8544 | 97,4 | 97,6 | 190.036 | 1,14 | 76,9 |

## 5. Recall por clase en los tres pares desbalanceados que se comentan (enmienda 3)

Suma de las matrices de confusión de los 25 folds. Clases ordenadas de más a menos frecuente. «pred.» es la fracción de instancias que el modelo asigna a la clase. La selección de los pares es la del plan (Tabla H2); el desglose por clase es descriptivo.

### `volkert`: BoostA2DE frente a A2DE

| Clase | frecuencia | recall A2DE | recall BoostA2DE | Δ recall | pred. A2DE | pred. BoostA2DE |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 7 | 0,220 | 0,884 | 0,911 | +0,027 | 0,240 | 0,246 |
| 2 | 0,198 | 0,623 | 0,743 | +0,121 | 0,214 | 0,271 |
| 5 | 0,161 | 0,326 | 0,501 | +0,175 | 0,103 | 0,175 |
| 0 | 0,127 | 0,250 | 0,309 | +0,059 | 0,069 | 0,089 |
| 9 | 0,106 | 0,658 | 0,625 | -0,033 | 0,138 | 0,113 |
| 4 | 0,060 | 0,360 | 0,356 | -0,003 | 0,055 | 0,042 |
| 3 | 0,050 | 0,250 | 0,176 | -0,074 | 0,042 | 0,019 |
| 1 | 0,030 | 0,458 | 0,203 | -0,256 | 0,048 | 0,011 |
| 6 | 0,025 | 0,387 | 0,247 | -0,140 | 0,026 | 0,011 |
| 8 | 0,023 | 0,675 | 0,437 | -0,238 | 0,064 | 0,023 |

A2DE: acierto 0,5446, F1 macro 0,4479, acierto balanceado 0,4871, T = 16110,0. BoostA2DE: acierto 0,5858, F1 macro 0,4685, acierto balanceado 0,4509, T = 79,6.

### `jannis`: BoostA2DE frente a BoostAODE

| Clase | frecuencia | recall BoostAODE | recall BoostA2DE | Δ recall | pred. BoostAODE | pred. BoostA2DE |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 3 | 0,460 | 0,766 | 0,778 | +0,012 | 0,461 | 0,470 |
| 1 | 0,344 | 0,528 | 0,622 | +0,094 | 0,312 | 0,383 |
| 2 | 0,176 | 0,691 | 0,538 | -0,153 | 0,219 | 0,141 |
| 0 | 0,020 | 0,088 | 0,012 | -0,076 | 0,009 | 0,005 |

BoostAODE: acierto 0,6574, F1 macro 0,5146, acierto balanceado 0,5182, T = 11,7. BoostA2DE: acierto 0,6669, F1 macro 0,4934, acierto balanceado 0,4876, T = 46,8.

### `scene`: BoostA2DE frente a BoostAODE

| Clase | frecuencia | recall BoostAODE | recall BoostA2DE | Δ recall | pred. BoostAODE | pred. BoostA2DE |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0,821 | 0,978 | 0,844 | -0,134 | 0,882 | 0,719 |
| 1 | 0,179 | 0,558 | 0,856 | +0,298 | 0,118 | 0,281 |

BoostAODE: acierto 0,9031, F1 macro 0,8065, acierto balanceado 0,7683, T = 26,1. BoostA2DE: acierto 0,8463, F1 macro 0,7847, acierto balanceado 0,8502, T = 8,7.

## 6. Carga del nodo en cada lanzamiento de S1–S4 (condiciones de la medida de tiempos, RQ7)

Del registro de la segunda ejecución y de los tiempos por fold de cada JSON. «Tareas simultáneas» es la suma de los tiempos de entrenamiento y predicción de todos los folds del lanzamiento dividida por su duración: el número medio de folds del propio lanzamiento que se ejecutaban a la vez. «Grupo H» es el dataset de A2DE que corría en paralelo, un fold cada vez, al empezar y al terminar.

| Lanzamiento | Modelo | Procesos MPI | Datasets | Inicio | Duración (min) | Tareas simultáneas | Fold más largo (min) | Grupo H |
| --- | --- | ---: | ---: | --- | ---: | ---: | ---: | --- |
| S1-1 | AODE | 40 | 10 | 11-29 15:46 | 0,1 | 5,4 | 0,0 | ninguno → scene |
| S3-1 | BoostAODE | 40 | 10 | 11-29 15:46 | 2,9 | 24,8 | 1,9 | scene |
| S4-1 | BoostA2DE | 40 | 10 | 11-29 15:49 | 14,8 | 26,9 | 9,4 | scene |
| S2L-1 | A2DE grupo L | 40 | 9 | 11-29 16:03 | 19,9 | 28,1 | 17,1 | scene |
| S1-2 | AODE | 40 | 10 | 11-29 16:23 | 0,8 | 20,4 | 0,7 | scene |
| S3-2 | BoostAODE | 40 | 10 | 11-29 16:24 | 8,2 | 17,9 | 8,0 | scene |
| S2H-scene | A2DE grupo H | 1 | 1 | 11-29 15:46 | 158,3 | 1,0 | 8,9 | scene |
| S2H-mfeat-factors | A2DE grupo H | 1 | 1 | 11-29 18:24 | 76,5 | 1,0 | 3,2 | mfeat-factors |
| S4-2 | BoostA2DE | 40 | 10 | 11-29 16:32 | 229,1 | 10,2 | 228,8 | scene → volkert |
| S2L-2 | A2DE grupo L | 40 | 8 | 11-29 20:21 | 14,2 | 27,5 | 8,5 | volkert |
| S1-3 | AODE | 40 | 10 | 11-29 20:36 | 0,6 | 20,1 | 0,4 | volkert |
| S3-3 | BoostAODE | 40 | 10 | 11-29 20:36 | 2,1 | 17,7 | 1,3 | volkert |
| S4-3 | BoostA2DE | 40 | 10 | 11-29 20:38 | 87,4 | 21,7 | 64,7 | volkert |
| S2L-3 | A2DE grupo L | 40 | 8 | 11-29 22:06 | 4,5 | 32,0 | 2,3 | volkert |
| S1-4 | AODE | 40 | 10 | 11-29 22:10 | 0,2 | 14,3 | 0,1 | volkert |
| S3-4 | BoostAODE | 40 | 10 | 11-29 22:10 | 2,7 | 11,1 | 2,1 | volkert |
| S4-4 | BoostA2DE | 40 | 10 | 11-29 22:13 | 19,0 | 18,4 | 14,9 | volkert |
| S2M | A2DE grupo M | 4 | 5 | 11-29 22:32 | 317,6 | 2,9 | 22,5 | volkert |
| S2H-volkert | A2DE grupo H | 1 | 1 | 11-29 19:40 | 1015,0 | 1,0 | 44,8 | volkert |
| S2H-philippine | A2DE grupo H | 1 | 1 | 11-30 12:35 | 428,1 | 1,0 | 17,8 | philippine |
| S2H-indian-pines | A2DE grupo H | 1 | 1 | 11-30 19:43 | 318,2 | 1,0 | 13,1 | indian-pines |
| S2H-cnae-9 | A2DE grupo H | 1 | 1 | 12-01 01:02 | 1343,2 | 1,0 | 55,0 | cnae-9 |
| S2H-usps | A2DE grupo H | 1 | 1 | 12-01 23:25 | 910,4 | 1,0 | 37,5 | usps |
| S2H-madelon | A2DE grupo H | 1 | 1 | 12-02 14:35 | 1235,4 | 1,0 | 50,2 | madelon |

Todo el registro: 40 lanzamientos, trabajo(s) de Slurm 270549 en n013, del 2026-11-29 15:46:04 al 2026-12-03 11:11:10; lanzamientos con código de salida distinto de 0: 0.

Razón de tiempos entre BoostA2DE y A2DE según la carga con que se midió A2DE (grupo L: 40 procesos, como BoostA2DE; grupo M: 4 procesos; grupo H: un fold cada vez):

| A2DE medido en | datasets | entrenamiento BoostA2DE / A2DE, mediana | mínimo | máximo | BoostA2DE más rápido en | predicción A2DE / BoostA2DE, mediana |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| grupo L | 25 | 1,88 | 0,11 | 36,03 | 9 | 16,3 |
| grupo M | 5 | 0,46 | 0,16 | 1,53 | 4 | 842,0 |
| grupo H | 8 | 0,27 | 0,02 | 1,10 | 7 | 1641,4 |
| grupos M y H | 13 | 0,32 | 0,02 | 1,53 | 11 | 842,0 |
| todos | 38 | 0,85 | 0,02 | 36,03 | 20 | 48,5 |
