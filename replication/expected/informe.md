# Análisis estadístico BoostA2DE

> Generado por `analysis/stats.py` el 2026-12-03 12:15 según [[P3 Análisis estadístico]] (congelado el 2026-10-31, con las enmiendas 1 y 2). Entrada: 123 JSON de `results/` (SHA-256 de la lista `entrada.tsv`: `cb925d8f0aac8d95…`), de los que entran 40. **Segunda ejecución (enmienda 2):** solo los JSON cuyo título empieza por `E2`; de ellos salen todas las medidas, tiempos incluidos. No editar a mano.

## Comprobaciones de validez

Ninguna observación es un predictor constante (acierto igual a la proporción de una clase en los 25 folds).

## Decisiones de implementación

- **Observación:** la media de las 25 evaluaciones por (clasificador, dataset), comprobada contra `score`. T = `nodes`/(n+1) (los cuatro motores cuentan n+1 nodos por submodelo; comprobado que AODE da T = n y A2DE T = C(n,2)); celdas = `depth`.
- **Empates:** |d| < 10⁻⁴ cuenta como empate (E) y se pone a cero antes de Wilcoxon (`zero_method="wilcox"`). En Friedman los aciertos se redondean a 4 decimales antes de ordenar, de modo que los iguales a cuatro decimales reciben el rango medio.
- **Wilcoxon:** p exacto (distribución nula exacta) si m ≤ 50 y no hay empates en |d|; si no, aproximación normal con corrección por empates y sin corrección de continuidad. El método se fija en el script, no se deja al valor por defecto de SciPy, y el usado en cada contraste consta en `resultados.json`.
- **Hodges–Lehmann:** mediana de los promedios de Walsh e IC al 95 % de Walsh con la distribución nula exacta de los rangos con signo, sobre las diferencias sin tratamiento de empates.
- **Bayesiano:** `baycomp.SignedRankTest` con ROPE ±0,01, 50000 muestras y semilla 20261031; las probabilidades son las de la región más probable en cada muestra (como en baycomp). La variante jerárquica (opcional) no se ha pedido en esta ejecución (`--jerarquico`).
- **Friedman:** `scipy.stats.friedmanchisquare` (corrige por empates) e Iman–Davenport a partir de su χ². Post hoc con BoostA2DE como control, z = (R_i − R_c)/√(k(k+1)/6N) y Holm sobre las k − 1 comparaciones.
- **Medidas complementarias:** F1 macro y acierto balanceado (§4.7) se calculan con las matrices de confusión por fold de las 318 observaciones (Tabla H y `datos.tsv`); el acierto de cada matriz se comprueba contra `scores_test`. No se hacen tests sobre ellas. Datasets desbalanceados (enmienda 3, IR ≥ 4): 10 (`meta_stream_intervals`, `indian-pines`, `jannis`, `cardiotocography`, `volkert`, `otto`, `connect-4`, `musk`, `first-order-theorem-proving`, `scene`); se comentan en el cuerpo `jannis` frente a BoostAODE; `volkert` frente a A2DE; `scene` frente a BoostAODE (Tabla H2).

## Tabla A

**Tabla A. Resumen por clasificador**

| Clasificador | acc (38) | acc (40) | rango medio (38) | T̄ | celdas | T/T_max |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AODE | 0,8271 | 0,8326 | 2,618 | 172,9 | 2,29e+07 | 1,0000 |
| A2DE | 0,8244 | — | 3,224 | 24411,5 | 4,98e+09 | 1,0000 |
| BoostAODE | 0,8335 | 0,8388 | 2,237 | 35,4 | 3,70e+06 | 0,3720 |
| BoostA2DE | 0,8480 | 0,8514 | 1,921 | 48,6 | 3,41e+07 | 0,0267 |

acc: media de las medias por dataset. T̄, celdas y T/T_max sobre los datasets con resultado (38 en A2DE, 40 en el resto); T_max = n en los modelos de un superpadre y C(n,2) en los de pares. T y celdas son medias por fold; las celdas son las de Platform (`depth`, BayesNet ≥ 1.4.1).

## Tabla B

**Tabla B. Comparaciones pareadas en acierto (BoostA2DE frente a cada rival)**

| Comparación | m | d̄ | HL [IC 95 %] | V/E/D | W | p | p Holm | r | P(mejor/equiv/peor) |
| --- | ---: | ---: | --- | :---: | ---: | ---: | ---: | ---: | --- |
| BoostA2DE vs A2DE | 38 | 0,0235 | 0,0197 [0,0076; 0,0318] | 31/0/7 | 136,0 | 0,0004 | 0,0012 | 0,633 | 0,999 / 0,001 / 0,000 |
| BoostA2DE vs BoostAODE | 40 | 0,0126 | 0,0036 [-0,0023; 0,0136] | 21/2/17 | 284,0 | 0,2150 | 0,2150 | 0,233 | 0,252 / 0,741 / 0,007 |
| BoostA2DE vs AODE | 40 | 0,0188 | 0,0166 [0,0032; 0,0328] | 26/1/13 | 223,0 | 0,0190 | 0,0379 | 0,428 | 0,992 / 0,001 / 0,007 |
| No inferioridad vs A2DE (δ = 0,01) | 38 |  |  |  | 658,0 | 3,62e-06 (unilat.) | — |  |  |

d = acierto de BoostA2DE − acierto del rival, por dataset (media de las 25 evaluaciones). V/E/D desde BoostA2DE, empate si |d| < 10⁻⁴. W = min(R⁺, R⁻) del Wilcoxon bilateral (empates excluidos); en la no inferioridad, W = R⁺ de d + δ. HL: estimador de Hodges–Lehmann con IC de Walsh al 95 %. r: correlación rango-biserial pareada. p Holm: familia de las tres comparaciones. Bayesiano: test de rangos con signo con ROPE ±0,01 (50000 muestras, semilla 20261031). A2DE no es ejecutable en har e isolet (m = 38).
Lectura bayesiana (§4.1.5): vs A2DE: superior en la práctica; vs BoostAODE: no pierde acierto; vs AODE: superior en la práctica.

## Tabla C

**Tabla C. CLC_α, BoostA2DE frente a A2DE (38 datasets)**

| α | W | p | sig. | V/E/D | d̄ |
| ---: | ---: | ---: | :---: | :---: | ---: |
| 0,5 | 0,0 | 7,28e-12 | sí | 38/0/0 | 0,4978 |
| 0,6 | 0,0 | 7,28e-12 | sí | 38/0/0 | 0,4029 |
| 0,7 | 0,0 | 7,28e-12 | sí | 38/0/0 | 0,3081 |
| 0,8 | 0,0 | 7,28e-12 | sí | 38/0/0 | 0,2132 |
| 0,9 | 0,0 | 7,28e-12 | sí | 38/0/0 | 0,1184 |
| 1,0 | 136,0 | 0,0004 | sí | 31/0/7 | 0,0235 |

CLC_α = α·acc + (1 − α)·(1 − T/C(n,2)); A2DE tiene T = C(n,2) y simplicidad 0. Wilcoxon bilateral por α, sin ajuste (perfil); la conclusión formal se toma en α = 0,5 y α = 1,0 (= RQ1).
α de break-even: 7 de 38 datasets lo tienen (A2DE acierta más); mediana 0,9689, mínimo 0,9553, máximo 0,9948. Por dataset: `mfeat-karhunen` 0,9553, `mfeat-factors` 0,9634, `dota2` 0,9688, `waveform-5000` 0,9689, `scene` 0,9716, `usps` 0,9912, `cnae-9` 0,9948; en los demás no hay break-even.

## Tabla D

**Tabla D. Friedman (Iman–Davenport) y post hoc de Holm con BoostA2DE como control**

| Bloque | Clasificador | rango medio | z | p | p Holm |
| --- | --- | ---: | ---: | ---: | ---: |
| **k = 4, 38 datasets (con A2DE)** |  |  |  |  |  |
| χ²_F = 21,538 (p = 8,14e-05); F_F = 8,619 con (3, 111) gl (p = 3,42e-05) |  |  |  |  |  |
|  | AODE | 2,618 | 2,355 | 0,0185 | 0,0371 |
|  | A2DE | 3,224 | 4,398 | 1,09e-05 | 3,27e-05 |
|  | BoostAODE | 2,237 | 1,066 | 0,2863 | 0,2863 |
|  | BoostA2DE | 1,921 | control |  |  |
| **k = 3, 40 datasets (sin A2DE)** |  |  |  |  |  |
| χ²_F = 5,550 (p = 0,0623); F_F = 2,907 con (2, 78) gl (p = 0,0606) |  |  |  |  |  |
|  | AODE | 2,275 | 2,348 | 0,0189 | 0,0378 |
|  | BoostAODE | 1,975 | 1,006 | 0,3143 | 0,3143 |
|  | BoostA2DE | 1,750 | control |  |  |
| **k = 4, 40 datasets, A2DE con el peor rango donde no es ejecutable (sensibilidad)** |  |  |  |  |  |
| χ²_F = 23,888 (p = 2,64e-05); F_F = 9,693 con (3, 117) gl (p = 9,18e-06) |  |  |  |  |  |
|  | AODE | 2,587 | 2,295 | 0,0217 | 0,0435 |
|  | A2DE | 3,263 | 4,633 | 3,60e-06 | 1,08e-05 |
|  | BoostAODE | 2,225 | 1,039 | 0,2987 | 0,2987 |
|  | BoostA2DE | 1,925 | control |  |  |

Rango 1 = mejor acierto; aciertos iguales a cuatro decimales empatan y reciben el rango medio. χ²_F de SciPy (con corrección por empates) en los dos bloques principales; en el de sensibilidad, fórmula de Demšar sobre los rangos con imputación. El post hoc se interpreta solo si Friedman rechaza H0 (§4.2.2). Diferencia crítica de Nemenyi (solo para la figura 2): 0,761 (k = 4, N = 38) y 0,524 (k = 3, N = 40).

## Tabla F

**Tabla F. Comparaciones por banda (A: 30–99 atributos; B: 100–1.000)**

| Comparación | Banda | m | d̄ | p | V/E/D | p Mann–Whitney (A vs B) |
| --- | :---: | ---: | ---: | ---: | :---: | ---: |
| BoostA2DE vs A2DE | A | 20 | 0,0210 | 0,0037 | 18/0/2 | 1,0000 |
|  | B | 18 | 0,0264 | 0,0342 | 13/0/5 |  |
| BoostA2DE vs BoostAODE | A | 20 | 0,0144 | 0,1336 | 12/1/7 | 0,4094 |
|  | B | 20 | 0,0107 | 0,7381 | 9/1/10 |  |
| BoostA2DE vs AODE | A | 20 | 0,0222 | 0,0230 | 14/1/5 | 0,6168 |
|  | B | 20 | 0,0155 | 0,2774 | 12/0/8 |  |

Wilcoxon bilateral dentro de cada banda (exploratorio, sin ajuste). Mann–Whitney bilateral entre las diferencias de las dos bandas. Relación entre compresión T/C(n,2) de BoostA2DE y n: ρ de Spearman = -0,947 (p = 2,51e-20, 40 datasets).

## Tabla G

**Tabla G. Ablación de BoostA2DE (40 datasets)**

| Variante | acc | rango (acc) | p Holm (acc) | T̄ | rango (T) | p Holm (T) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| β = 1 (control) | 0,8514 | 2,562 | — | 48,6 | 2,712 | — |
| β=0 | 0,8416 | 3,138 | 0,2078 | 45,3 | 2,750 | 1,0000 |
| β=5 | 0,8473 | 2,538 | 0,9436 | 54,3 | 3,300 | 0,2897 |
| order=rand | 0,8316 | 3,325 | 0,0931 | 51,0 | 2,850 | 1,0000 |
| weightless | 0,8452 | 3,438 | 0,0533 | 57,0 | 3,388 | 0,2250 |
| weightless vs A2DE (Wilcoxon, 38) | d̄ = 0,0177 | V/E/D 24/0/14 | p = 0,0100 |  |  |  |

Friedman en acierto: χ²_F = 11,627 (p = 0,0203), F_F = 3,056 (p = 0,0185); en T: χ²_F = 6,533 (p = 0,1627), F_F = 1,660 (p = 0,1620). Post hoc de Holm frente a β = 1. En T, rango 1 = menos submodelos. El post hoc se interpreta solo si Friedman rechaza H0.

## Tiempos medios por fold, series S1–S4 (RQ7, descriptivo)

**Tiempos medios por fold, series S1–S4 (RQ7, descriptivo)**

| Clasificador | datasets | entrenamiento (s): media | mediana | predicción (s): media | mediana | razón de entrenamiento frente a BoostA2DE (mediana) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AODE | 40 | 1,30 | 0,11 | 0,685 | 0,053 | 0,003 |
| A2DE | 38 | 323,85 | 77,77 | 149,989 | 26,955 | 1,198 |
| BoostAODE | 40 | 16,25 | 1,63 | 0,948 | 0,136 | 0,106 |
| BoostA2DE | 40 | 297,41 | 27,84 | 1,431 | 0,173 | 1,000 |

Tiempos de la segunda ejecución (enmienda 2, punto 3): n013 en exclusiva, compartido entre las tareas concurrentes del propio experimento (hasta 40 procesos de 8 CPUs lógicas y una tarea de A2DE del grupo H). `times_train` es solo `fit` y `times_test` solo `predict_proba`.

## Tabla H

**Tabla H. Medidas complementarias de acierto, series S1–S4 (anexo, §4.7; sin tests)**

| Clasificador | acc (38) | F1 macro (38) | acierto balanceado (38) | acc (40) | F1 macro (40) | acierto balanceado (40) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AODE | 0,8271 | 0,8037 | 0,8121 | 0,8326 | 0,8104 | 0,8184 |
| A2DE | 0,8244 | 0,7950 | 0,7991 | — | — | — |
| BoostAODE | 0,8335 | 0,8061 | 0,8099 | 0,8388 | 0,8128 | 0,8165 |
| BoostA2DE | 0,8480 | 0,8217 | 0,8214 | 0,8514 | 0,8265 | 0,8262 |

Medias sobre los datasets de las medias de los 25 folds. F1 macro: media del F1 de las clases que aparecen en el fold, como reales o como predichas. Acierto balanceado: media del recall de las clases presentes en el fold de test. Los valores por dataset están en `datos.tsv`.

## Tabla H2

**Tabla H2. Datasets desbalanceados (IR ≥ 4): diferencia de BoostA2DE con cada rival en acierto, F1 macro y acierto balanceado (§4.7, enmienda 3; sin tests)**

| Dataset | C | IR | Rival | Δ acc | Δ F1 macro | Δ acierto balanceado | Se comenta |
| --- | ---: | ---: | --- | ---: | ---: | ---: | :---: |
| `meta_stream_intervals` | 11 | 315,4 | A2DE | +0,0411 | +0,0818 | +0,0517 | no |
| `meta_stream_intervals` | 11 | 315,4 | BoostAODE | +0,0965 | +0,1436 | +0,0258 | no |
| `indian-pines` | 8 | 202,5 | A2DE | +0,0572 | +0,0667 | +0,0600 | no |
| `indian-pines` | 8 | 202,5 | BoostAODE | +0,0434 | +0,0948 | +0,0882 | no |
| `jannis` | 4 | 22,8 | A2DE | +0,0325 | +0,0274 | +0,0087 | no |
| `jannis` | 4 | 22,8 | BoostAODE | +0,0095 | -0,0211 | -0,0307 | sí |
| `cardiotocography` | 10 | 10,9 | A2DE | +0,0069 | +0,0083 | +0,0083 | no |
| `cardiotocography` | 10 | 10,9 | BoostAODE | +0,0027 | +0,0029 | +0,0008 | no |
| `volkert` | 10 | 9,4 | A2DE | +0,0412 | +0,0206 | -0,0362 | sí |
| `volkert` | 10 | 9,4 | BoostAODE | +0,1456 | +0,0879 | +0,0167 | no |
| `otto` | 9 | 8,4 | A2DE | +0,0245 | +0,0181 | +0,0128 | no |
| `otto` | 9 | 8,4 | BoostAODE | +0,0136 | +0,0148 | +0,0112 | no |
| `connect-4` | 3 | 6,9 | A2DE | +0,0364 | +0,0757 | +0,0691 | no |
| `connect-4` | 3 | 6,9 | BoostAODE | +0,0197 | +0,0395 | +0,0351 | no |
| `musk` | 2 | 5,5 | A2DE | +0,0500 | +0,0915 | +0,0706 | no |
| `musk` | 2 | 5,5 | BoostAODE | +0,0057 | +0,0110 | +0,0131 | no |
| `first-order-theorem-proving` | 6 | 5,3 | A2DE | +0,0178 | +0,0038 | -0,0078 | no |
| `first-order-theorem-proving` | 6 | 5,3 | BoostAODE | +0,1162 | +0,0858 | +0,0620 | no |
| `scene` | 2 | 4,6 | A2DE | -0,0293 | -0,0258 | +0,0009 | no |
| `scene` | 2 | 4,6 | BoostAODE | -0,0568 | -0,0218 | +0,0819 | sí |

IR = n_max/n_min de las clases del dataset completo. Δ = BoostA2DE − rival. Se comenta en el cuerpo si Δ F1 macro o Δ acierto balanceado tiene signo contrario a Δ acc y su valor absoluto supera δ = 0,01.

## Tabla E

**Tabla E. Resultados por dataset (anexo)**

| Dataset | banda | n | N | C | AODE acc | A2DE acc | BoostAODE acc | BoostA2DE acc | AODE T | A2DE T | BoostAODE T | BoostA2DE T | AODE celdas | A2DE celdas | BoostAODE celdas | BoostA2DE celdas |
| --- | :---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `phishing-websites` | A | 30 | 11.055 | 2 | 0,9328 ± 0,0054 | 0,9367 ± 0,0049 | 0,9472 ± 0,0041 | 0,9607 ± 0,0052 | 30,0 | 435,0 | 27,0 | 72,7 | 9,12e+03 | 2,92e+05 | 8,29e+03 | 5,96e+04 |
| `gesture-phase` | A | 32 | 9.873 | 5 | 0,5438 ± 0,0117 | 0,6150 ± 0,0098 | 0,5451 ± 0,0088 | 0,6227 ± 0,0192 | 32,0 | 496,0 | 23,5 | 103,3 | 3,19e+05 | 3,83e+07 | 2,34e+05 | 7,98e+06 |
| `steel-plates-fault` | A | 33 | 1.941 | 2 | 0,9113 ± 0,0145 | 0,8752 ± 0,0163 | 0,9847 ± 0,0070 | 0,9925 ± 0,0043 | 33,0 | 528,0 | 19,3 | 15,5 | 6,62e+04 | 5,70e+06 | 3,56e+04 | 4,83e+04 |
| `cardiotocography` | A | 35 | 2.126 | 10 | 0,9940 ± 0,0037 | 0,9872 ± 0,0051 | 0,9913 ± 0,0057 | 0,9941 ± 0,0038 | 35,0 | 595,0 | 14,6 | 15,8 | 2,63e+05 | 2,01e+07 | 1,07e+05 | 3,68e+05 |
| `kr-vs-kp` | A | 36 | 3.196 | 2 | 0,9134 ± 0,0149 | 0,9126 ± 0,0139 | 0,9847 ± 0,0053 | 0,9939 ± 0,0026 | 36,0 | 630,0 | 24,6 | 33,8 | 1,06e+04 | 3,69e+05 | 7,28e+03 | 2,05e+04 |
| `satimage` | A | 36 | 6.430 | 6 | 0,8767 ± 0,0091 | 0,8968 ± 0,0083 | 0,8960 ± 0,0087 | 0,8984 ± 0,0072 | 36,0 | 630,0 | 35,4 | 63,6 | 4,86e+05 | 6,61e+07 | 4,78e+05 | 6,67e+06 |
| `texture` | A | 40 | 5.500 | 11 | 0,9595 ± 0,0064 | 0,9585 ± 0,0058 | 0,9635 ± 0,0050 | 0,9636 ± 0,0047 | 40,0 | 780,0 | 30,5 | 35,0 | 1,10e+06 | 1,68e+08 | 8,40e+05 | 7,53e+06 |
| `waveform-5000` | A | 40 | 5.000 | 3 | 0,8412 ± 0,0120 | 0,8202 ± 0,0106 | 0,8316 ± 0,0117 | 0,7911 ± 0,0117 | 40,0 | 780,0 | 21,3 | 70,2 | 3,01e+05 | 4,57e+07 | 1,60e+05 | 4,12e+06 |
| `qsar-biodeg` | A | 41 | 1.055 | 2 | 0,8474 ± 0,0244 | 0,8468 ± 0,0253 | 0,8625 ± 0,0243 | 0,8525 ± 0,0244 | 41,0 | 820,0 | 31,5 | 19,5 | 5,28e+04 | 4,10e+06 | 4,23e+04 | 1,85e+05 |
| `connect-4` | A | 42 | 67.557 | 3 | 0,7576 ± 0,0028 | 0,7440 ± 0,0030 | 0,7607 ± 0,0027 | 0,7804 ± 0,0026 | 42,0 | 861,0 | 14,7 | 14,0 | 4,70e+04 | 2,83e+06 | 1,64e+04 | 4,60e+04 |
| `miniboone` | A | 50 | 130.064 | 2 | 0,8838 ± 0,0018 | 0,9010 ± 0,0025 | 0,9339 ± 0,0017 | 0,9310 ± 0,0017 | 50,0 | 1225,0 | 48,4 | 80,7 | 5,83e+05 | 1,53e+08 | 5,64e+05 | 1,02e+07 |
| `first-order-theorem-proving` | A | 51 | 6.118 | 6 | 0,4856 ± 0,0179 | 0,5580 ± 0,0122 | 0,4596 ± 0,0255 | 0,5758 ± 0,0111 | 51,0 | 1275,0 | 2,2 | 22,7 | 7,21e+05 | 1,21e+08 | 3,62e+04 | 2,91e+06 |
| `jannis` | A | 54 | 83.733 | 4 | 0,6105 ± 0,0030 | 0,6345 ± 0,0035 | 0,6574 ± 0,0031 | 0,6669 ± 0,0036 | 54,0 | 1431,0 | 11,7 | 46,8 | 1,38e+06 | 3,93e+08 | 2,97e+05 | 1,29e+07 |
| `spambase` | A | 57 | 4.601 | 2 | 0,9384 ± 0,0077 | 0,9134 ± 0,0098 | 0,9452 ± 0,0083 | 0,9430 ± 0,0093 | 57,0 | 1596,0 | 32,0 | 40,9 | 6,72e+04 | 5,95e+06 | 4,29e+04 | 4,12e+05 |
| `splice` | A | 60 | 3.190 | 3 | 0,9641 ± 0,0074 | 0,9482 ± 0,0078 | 0,9639 ± 0,0065 | 0,9618 ± 0,0062 | 60,0 | 1770,0 | 20,4 | 40,9 | 2,44e+05 | 3,39e+07 | 8,47e+04 | 8,49e+05 |
| `mfeat-karhunen` | A | 64 | 2.000 | 10 | 0,9439 ± 0,0097 | 0,9411 ± 0,0082 | 0,9149 ± 0,0132 | 0,8949 ± 0,0187 | 64,0 | 2016,0 | 20,0 | 25,2 | 1,98e+06 | 4,30e+08 | 6,18e+05 | 5,38e+06 |
| `optdigits` | A | 64 | 5.620 | 10 | 0,9637 ± 0,0056 | 0,9495 ± 0,0066 | 0,9641 ± 0,0063 | 0,9567 ± 0,0068 | 64,0 | 2016,0 | 48,9 | 77,3 | 1,08e+06 | 1,73e+08 | 9,40e+05 | 1,25e+07 |
| `meta_stream_intervals` | A | 74 | 45.164 | 11 | 0,9438 ± 0,0030 | 0,9332 ± 0,0025 | 0,8778 ± 0,0056 | 0,9743 ± 0,0015 | 74,0 | 2701,0 | 10,1 | 43,2 | 4,49e+06 | 1,40e+09 | 6,91e+05 | 2,82e+07 |
| `naticusdroid` | A | 86 | 7.491 | 2 | 0,9301 ± 0,0073 | 0,9252 ± 0,0085 | 0,9334 ± 0,0084 | 0,9383 ± 0,0084 | 86,0 | 3655,0 | 18,0 | 49,0 | 5,90e+04 | 4,98e+06 | 1,23e+04 | 6,67e+04 |
| `otto` | A | 93 | 61.878 | 9 | 0,7192 ± 0,0039 | 0,6866 ± 0,0047 | 0,6976 ± 0,0053 | 0,7111 ± 0,0049 | 93,0 | 4278,0 | 13,5 | 9,9 | 5,55e+05 | 6,76e+07 | 1,11e+05 | 2,97e+05 |
| `hill-valley` | B | 100 | 1.212 | 2 | 0,5099 ± 0,0263 | 0,5454 ± 0,0285 | 0,5264 ± 0,0335 | 0,5484 ± 0,0288 | 100,0 | 4950,0 | 33,7 | 22,8 | 7,14e+05 | 2,10e+08 | 2,41e+05 | 9,67e+05 |
| `dota2` | B | 116 | 102.944 | 2 | 0,5991 ± 0,0034 | 0,5991 ± 0,0033 | 0,5841 ± 0,0066 | 0,5671 ± 0,0100 | 116,0 | 6670,0 | 49,4 | 40,0 | 3,05e+05 | 5,77e+07 | 1,46e+05 | 1,62e+06 |
| `nomao` | B | 118 | 34.465 | 2 | 0,9361 ± 0,0023 | 0,9309 ± 0,0022 | 0,9630 ± 0,0026 | 0,9631 ± 0,0023 | 118,0 | 6903,0 | 89,2 | 104,7 | 4,98e+05 | 1,22e+08 | 4,16e+05 | 5,11e+06 |
| `gas-drift` | B | 128 | 13.910 | 6 | 0,9788 ± 0,0028 | 0,9849 ± 0,0028 | 0,9901 ± 0,0022 | 0,9862 ± 0,0033 | 128,0 | 8128,0 | 56,7 | 40,2 | 7,91e+06 | 4,48e+09 | 3,50e+06 | 2,22e+07 |
| `jasmine` | B | 144 | 2.984 | 2 | 0,7893 ± 0,0114 | 0,7592 ± 0,0119 | 0,7910 ± 0,0139 | 0,7962 ± 0,0130 | 144,0 | 10296,0 | 40,9 | 54,8 | 2,12e+05 | 3,40e+07 | 7,14e+04 | 8,68e+05 |
| `musk` | B | 167 | 6.598 | 2 | 0,9329 ± 0,0059 | 0,9480 ± 0,0062 | 0,9924 ± 0,0035 | 0,9981 ± 0,0014 | 167,0 | 13861,0 | 34,2 | 14,6 | 3,94e+06 | 2,72e+09 | 9,99e+05 | 2,84e+07 |
| `dna` | B | 180 | 3.186 | 3 | 0,9514 ± 0,0085 | 0,9439 ± 0,0091 | 0,9506 ± 0,0083 | 0,9493 ± 0,0087 | 180,0 | 16110,0 | 26,9 | 27,5 | 3,88e+05 | 6,93e+07 | 5,81e+04 | 1,18e+05 |
| `volkert` | B | 180 | 58.310 | 10 | 0,5292 ± 0,0032 | 0,5446 ± 0,0036 | 0,4402 ± 0,0049 | 0,5858 ± 0,0049 | 180,0 | 16110,0 | 1,0 | 79,6 | 1,65e+07 | 1,04e+10 | 1,28e+05 | 9,60e+07 |
| `mfeat-factors` | B | 216 | 2.000 | 10 | 0,9548 ± 0,0109 | 0,9600 ± 0,0093 | 0,9401 ± 0,0085 | 0,9221 ± 0,0153 | 216,0 | 23220,0 | 34,4 | 42,8 | 2,27e+07 | 1,70e+10 | 3,62e+06 | 3,14e+07 |
| `indian-pines` | B | 220 | 9.144 | 8 | 0,8070 ± 0,0089 | 0,8415 ± 0,0068 | 0,8553 ± 0,0090 | 0,8987 ± 0,0081 | 220,0 | 24090,0 | 80,9 | 102,0 | 2,47e+07 | 2,15e+10 | 9,07e+06 | 9,11e+07 |
| `semeion` | B | 256 | 1.593 | 10 | 0,9355 ± 0,0116 | 0,9064 ± 0,0153 | 0,9153 ± 0,0180 | 0,9097 ± 0,0177 | 256,0 | 32640,0 | 38,0 | 38,7 | 2,62e+06 | 6,67e+08 | 3,89e+05 | 7,91e+05 |
| `usps` | B | 256 | 9.298 | 10 | 0,9414 ± 0,0047 | 0,9193 ± 0,0051 | 0,9316 ± 0,0083 | 0,9104 ± 0,0058 | 256,0 | 32640,0 | 75,5 | 70,0 | 3,74e+07 | 3,59e+10 | 1,13e+07 | 8,34e+07 |
| `madeline` | B | 259 | 3.140 | 2 | 0,6827 ± 0,0179 | 0,6292 ± 0,0162 | 0,6791 ± 0,0312 | 0,7606 ± 0,0323 | 259,0 | 33411,0 | 27,8 | 53,2 | 6,45e+06 | 5,76e+09 | 6,97e+05 | 9,32e+06 |
| `scene` | B | 299 | 2.407 | 2 | 0,8898 ± 0,0108 | 0,8755 ± 0,0139 | 0,9031 ± 0,0105 | 0,8463 ± 0,0401 | 299,0 | 44551,0 | 26,1 | 8,7 | 8,53e+06 | 8,76e+09 | 6,79e+05 | 7,03e+05 |
| `philippine` | B | 308 | 5.832 | 2 | 0,7089 ± 0,0110 | 0,6988 ± 0,0104 | 0,7292 ± 0,0124 | 0,7357 ± 0,0158 | 308,0 | 47278,0 | 58,3 | 25,8 | 1,20e+07 | 1,47e+10 | 2,28e+06 | 8,06e+06 |
| `bioresponse` | B | 419 | 3.434 | 2 | 0,7408 ± 0,0191 | 0,6988 ± 0,0141 | 0,7680 ± 0,0162 | 0,7556 ± 0,0145 | 419,0 | 87571,0 | 76,0 | 61,4 | 4,13e+06 | 2,96e+09 | 1,22e+06 | 7,67e+06 |
| `madelon` | B | 500 | 2.600 | 2 | 0,6292 ± 0,0187 | 0,6122 ± 0,0179 | 0,6556 ± 0,0297 | 0,7448 ± 0,0235 | 500,0 | 124750,0 | 11,1 | 75,0 | 2,38e+07 | 4,10e+10 | 5,37e+05 | 2,53e+07 |
| `har` | B | 561 | 10.299 | 6 | 0,9594 ± 0,0045 | n/e | 0,9758 ± 0,0042 | 0,9794 ± 0,0052 | 561,0 | n/e | 74,6 | 90,3 | 1,50e+08 | n/e (≈3 TB) | 2,01e+07 | 2,19e+08 |
| `isolet` | B | 617 | 7.797 | 26 | 0,9152 ± 0,0064 | n/e | 0,9055 ± 0,0112 | 0,8544 ± 0,0213 | 617,0 | n/e | 97,4 | 97,6 | 5,55e+08 | n/e (≈10 TB) | 8,67e+07 | 6,32e+08 |
| `cnae-9` | B | 856 | 1.080 | 9 | 0,9515 ± 0,0125 | 0,9459 ± 0,0117 | 0,9420 ± 0,0138 | 0,9407 ± 0,0144 | 856,0 | 365940,0 | 15,0 | 12,6 | 2,40e+07 | 1,95e+10 | 4,54e+05 | 8,29e+05 |

acc: media ± desviación típica de las 25 evaluaciones. T y celdas: medias por fold. n/e: A2DE no ejecutable (memoria estimada entre paréntesis).

## Figuras

![fig1_dispersion](figuras/fig1_dispersion.png)

![fig2_cd](figuras/fig2_cd.png)

![fig3_compresion](figuras/fig3_compresion.png)

![fig4_celdas](figuras/fig4_celdas.png)

![fig5_simplex](figuras/fig5_simplex.png)
