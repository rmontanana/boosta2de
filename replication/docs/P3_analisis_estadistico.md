---
tipo: método
proyecto: BoostA2DE
actualizado: 2026-10-31
estado: congelado 2026-10-31 — ver §9; cambios solo como enmiendas al final
fuente: 04 Valoración del diseño §3 y §8; paper_boostaode.pdf §4–5; Demšar 2006; Benavoli et al. 2017
---
# Plan de análisis estadístico

> Punto 1 del plan de acción de [[04 Valoración del diseño]]: preguntas de investigación, hipótesis y procedimiento estadístico fijados **antes** de ver los resultados. Una vez aprobado, este documento se congela (fecha y, si se quiere, *hash* del fichero) y los resultados se analizan exactamente así; cualquier análisis que no esté aquí se presenta en el artículo como *post hoc*. Está escrito para pasar casi literalmente a las secciones «Diseño experimental» y «Resultados» del artículo.

## 1. Preguntas de investigación e hipótesis

Las comparaciones **confirmatorias** son las de BoostA2DE con los dos modelos de los que desciende: A2DE (mismo orden, sin selección) y BoostAODE (misma selección, orden inferior). El resto son **exploratorias** o descriptivas y se declaran como tales.

| RQ      | Pregunta                                                                       | Comparación                                      | Datasets                         | Medida                                      | Carácter                 |
| ------- | ------------------------------------------------------------------------------ | ------------------------------------------------ | -------------------------------- | ------------------------------------------- | ------------------------ |
| **RQ1** | ¿Iguala BoostA2DE el acierto de A2DE con una fracción de sus submodelos?       | BoostA2DE vs A2DE                                | 38 (37)                          | acierto; $T$, celdas, $\mathrm{CLC}_\alpha$ | confirmatoria            |
| **RQ2** | ¿Aporta el segundo superpadre acierto sobre BoostAODE y a qué coste de tamaño? | BoostA2DE vs BoostAODE                           | 40                               | acierto; celdas                             | confirmatoria            |
| RQ3     | ¿Cómo se sitúa BoostA2DE frente a AODE?                                        | BoostA2DE vs AODE                                | 40                               | acierto; celdas                             | secundaria               |
| RQ4     | ¿Hay diferencias entre los cuatro clasificadores en conjunto?                  | los cuatro                                       | 38 (37); los tres sin A2DE en 40 | acierto, rangos                             | secundaria               |
| RQ5 | ¿Qué aportan el criterio de selección de pares y los pesos del boosting? | BoostA2DE con $\beta\in\{0,1,5\}$, `order=rand` y `weightless=true` | 40 | acierto; $T$ | ablación (decidida 2026-10-31) |
| RQ6     | ¿Dónde compensa BoostA2DE?                                                     | RQ1–RQ3 por banda A / B                          | 20 + 20 (20 + 18 con A2DE)       | diferencias por dataset                     | exploratoria             |
| RQ7     | ¿Cuál es su coste computacional?                                               | los cuatro                                       | 40                               | tiempos de entrenamiento y predicción de las series S1–S4 | descriptiva              |

Hipótesis sustantivas, en el orden del artículo:

- **H1 (tamaño).** BoostA2DE usa una fracción pequeña de los $\binom{n}{2}$ SP2DE de A2DE y, en consecuencia, de su memoria; la compresión crece con $n$. Se cuantifica; no requiere test (la diferencia es de órdenes de magnitud y en `har` e `isolet` A2DE no es ejecutable).
- **H2 (acierto frente a A2DE).** BoostA2DE **no es inferior** a A2DE en acierto: la mediana de las diferencias por dataset no es menor que $-\delta$ con $\delta=0{,}01$ (un punto de acierto). Se contrasta con un test de no inferioridad (§4.1). Que además sea superior es una hipótesis secundaria (test bilateral).
- **H3 (acierto frente a BoostAODE).** BoostA2DE es superior a BoostAODE en acierto (test bilateral; dirección esperada positiva). Si no lo es, la conclusión relevante es que el coste adicional en tamaño no se justifica, y el artículo debe decirlo.
- **H4 (trade-off).** BoostA2DE domina a A2DE en $\mathrm{CLC}_\alpha$ para todo $\alpha<1$, como BoostAODE a AODE.
- **H5 (criterio de pares y pesos).** La relevancia conjunta ($\beta=1$) no es peor que la suma marginal ($\beta=0$) ni que la sinergia ($\beta=5$) ni que la selección aleatoria; si el azar iguala a los tres, la selección por información mutua es prescindible, como ocurrió en BoostAODE. Los pesos del boosting son, en cambio, el componente crítico: sin ellos (`weightless=true`) el acierto cae por debajo de A2DE, como cayó BoostAODE por debajo de AODE en CAEPIA.

## 2. Unidad de análisis y medidas

- **Unidad experimental: el dataset.** Para cada par (clasificador, dataset) la observación es la media de las 25 evaluaciones (5 semillas × 5 *folds*). Los *folds* no son observaciones independientes y no se usan como tales en ningún test (evita la pseudorreplicación). La desviación típica de las 25 evaluaciones se reporta como medida de estabilidad.
- **Comparación pareada.** Dos clasificadores comparados sobre el mismo dataset han visto exactamente las mismas particiones, por lo que la diferencia por dataset $d_s=\text{acc}_A(s)-\text{acc}_B(s)$ es una diferencia pareada en sentido estricto.
- **Medida principal: acierto** en test. Medidas secundarias: $T$ (número de submodelos), tamaño en celdas, $\mathrm{CLC}_\alpha$, F1 macro, tiempos; definiciones en [[P2 Diseño experimental]] §5.
- **Empates.** Dos clasificadores empatan en un dataset si $|d_s|<10^{-4}$ (iguales a cuatro decimales). Los empates se excluyen del test de Wilcoxon (variante estándar de [@wilcoxon1945]; `zero_method="wilcox"` en SciPy) y se cuentan en la columna E de las tablas V/E/D.
- **Nivel de significación** $\alpha_{\text{test}}=0{,}05$ en todos los contrastes. Se reportan los $p$-valores exactos (o el ajustado, cuando lo hay), no solo la decisión.

## 3. Tratamiento de los datasets donde A2DE no es ejecutable

A2DE no cabe en memoria en `har` (≈3 TB) ni en `isolet` (≈10 TB), y `madelon` (≈329 GB) está al límite. Reglas fijadas de antemano:

1. **Acierto y $\mathrm{CLC}_\alpha$ (RQ1, RQ4 con cuatro modelos).** Se usan solo los datasets donde A2DE tiene resultado: 38, o 37 si `madelon` no termina. Se dice en el texto y en el pie de cada tabla.
2. **Tamaño (H1).** `har` e `isolet` cuentan como datasets en los que A2DE no es ejecutable y BoostA2DE sí; se reportan con compresión «∞» y memoria estimada de A2DE (3 y 10 TB), no se imputan en ningún test.
3. **Análisis de sensibilidad (RQ4).** Se repite el test de Friedman sobre los 40 datasets asignando a A2DE el peor rango en los que no es ejecutable, declarado como sensibilidad: si la conclusión no cambia, se menciona en una línea; si cambia, se discute.
4. Un **fallo distinto de la memoria** (excepción, tiempo) en cualquier modelo y dataset se repite; si persiste, el dataset se excluye de las comparaciones que lo involucren y se documenta. No se imputan aciertos.

## 4. Procedimientos

### 4.1 Comparaciones pareadas (RQ1, RQ2, RQ3)

Para cada comparación BoostA2DE vs $B$ sobre los $m$ datasets disponibles, con diferencias $d_s$:

1. **Descriptivo:** acierto medio de cada modelo, diferencia media $\bar d$, mediana, V/E/D, y por dataset las medias y desviaciones típicas de las 25 evaluaciones (tabla completa en el anexo del artículo; en el cuerpo, el resumen).
2. **Test bilateral de Wilcoxon de rangos con signo** [@wilcoxon1945; @demsar2006]: $H_0$: la distribución de $d_s$ es simétrica en torno a 0. Se reporta $W$ (el menor de $R^+$, $R^-$), $p$ y la decisión.
3. **Test de no inferioridad (solo RQ1, H2):** Wilcoxon **unilateral** sobre $d_s+\delta$, $\delta=0{,}01$: $H_0$: $\text{med}(d_s)\le-\delta$ frente a $H_1$: $\text{med}(d_s)>-\delta$. Rechazar $H_0$ es afirmar con nivel 0,05 que BoostA2DE no pierde más de un punto de acierto en mediana. Un resultado «no significativo» del test bilateral **no** demuestra igualdad; este test sí da una afirmación positiva. El margen $\delta=0{,}01$ se fija aquí, antes de los datos; es del orden de la diferencia AODE–BoostAODE observada en CAEPIA (0,7 puntos).
4. **Tamaño del efecto:** estimador de Hodges–Lehmann de la mediana de las diferencias con intervalo de confianza al 95 % [@hodges1963] y correlación rango-biserial pareada $r=(R^+-R^-)/(R^++R^-)$ [@kerby2014].
5. **Análisis bayesiano (decidido 2026-10-31; complementa, no sustituye, a los puntos 2 y 3):** test de rangos con signo bayesiano [@benavoli2017bayesian] sobre las mismas diferencias $d_s$, con *a priori* de proceso de Dirichlet poco informativa y **región de equivalencia práctica** (ROPE) $[-\delta,\,\delta]=[-0{,}01,\,0{,}01]$, la misma $\delta$ del test de no inferioridad. De la posterior se obtienen tres probabilidades que suman uno: $P(\text{peor})$, probabilidad de que BoostA2DE pierda más de un punto frente a $B$; $P(\text{equiv})$, de que la diferencia esté dentro de la ROPE; y $P(\text{mejor})$. Se calcula para las tres comparaciones pareadas (RQ1–RQ3) y se reporta en la Tabla B; para RQ1 se añade el gráfico de la posterior en el símplex (Figura 5).

   **Regla de lectura, fijada de antemano:** si $P(\text{equiv})+P(\text{mejor})\ge0{,}95$ se afirma que BoostA2DE no pierde acierto frente a $B$ (H2 en positivo); si $P(\text{mejor})\ge0{,}95$ o $P(\text{peor})\ge0{,}95$ se afirma superioridad o inferioridad práctica; en cualquier otro caso el resultado se declara **no concluyente** y se reportan las tres probabilidades sin más interpretación. Qué aporta sobre Wilcoxon: responde a la pregunta de equivalencia, da magnitudes y no solo decisiones, y con 27 datasets expresa la incertidumbre que queda en lugar de un «no significativo» ambiguo.

   **Variante jerárquica (opcional):** el modelo jerárquico del mismo artículo usa las 25 evaluaciones de cada dataset en lugar de su media y corrige la correlación entre *folds* de la validación cruzada (`baycomp.two_on_multiple` con `hierarchical=True`). Se calcula y, si sus tres probabilidades coinciden con las del test de rangos con signo, se cita en una línea; si difieren, se discute. No se reemplaza con él el análisis principal, menos conocido por los revisores.

**Corrección por multiplicidad.** Las tres comparaciones pareadas en acierto forman una familia (BoostA2DE frente a cada uno de los otros tres); los $p$-valores bilaterales se ajustan con Holm [@holm1979] dentro de la familia. El test de no inferioridad de RQ1 es un contraste único y preespecificado y no se ajusta. Las comparaciones en tamaño ($T$, celdas) no necesitan test: la diferencia es de órdenes de magnitud y se cuantifica.

### 4.2 Comparación global (RQ4)

Siguiendo [@demsar2006] y [@garcia2008extension]:

1. **Test de Friedman** sobre los rangos medios de los $k$ clasificadores en los $m$ datasets [@friedman1937], con el estadístico corregido de Iman–Davenport $F_F$ [@iman1980]. Se hacen dos: $k=4$ sobre los 38 (37) datasets con A2DE, y $k=3$ (sin A2DE) sobre los 40.
2. Si se rechaza $H_0$, **post hoc con BoostA2DE como control** y ajuste de Holm [@holm1979] sobre las $k-1$ comparaciones (más potente que Nemenyi para todas-contra-todas, que no es la pregunta). Se reportan los rangos medios, $z$, $p$ y $p$ ajustado.
3. **Figura:** diagrama de diferencias críticas (CD, Nemenyi [@nemenyi1963]) con los rangos medios, como visualización; las conclusiones se extraen del paso 2.
4. Cautela que debe constar: los *post hoc* basados en rangos medios dependen del conjunto de clasificadores incluido [@benavoli2016posthoc]; por eso las conclusiones principales descansan en las comparaciones pareadas de §4.1, y el análisis global es un complemento.

### 4.3 $\mathrm{CLC}_\alpha$ y break-even (H4, dentro de RQ1)

Como en [@montanana2026boostaode]: $\mathrm{CLC}_\alpha=\alpha\cdot\text{acc}+(1-\alpha)\cdot(1-T/\binom{n}{2})$ para $\alpha\in\{0{,}5;\,0{,}6;\,0{,}7;\,0{,}8;\,0{,}9;\,1{,}0\}$, Wilcoxon bilateral BoostA2DE vs A2DE por cada $\alpha$ (37–38 datasets), tabla con $W$, $p$, V/E/D, y $\alpha$ de *break-even* por dataset:

$$
\alpha_{\text{be}}=\frac{\text{simp}_{\text{B2DE}}}{\text{simp}_{\text{B2DE}}+\text{acc}_{\text{A2DE}}-\text{acc}_{\text{B2DE}}}\quad\text{si } \text{acc}_{\text{A2DE}}>\text{acc}_{\text{B2DE}};\ \text{sin break-even en otro caso.}
$$

Los seis $p$-valores de la rejilla de $\alpha$ se presentan como **perfil**, sin ajuste, y la conclusión formal se toma en $\alpha=0{,}5$ y $\alpha=1{,}0$ (este último es RQ1). $\mathrm{CLC}_\alpha$ **no** se usa entre órdenes distintos (BoostA2DE vs BoostAODE), porque el denominador de la simplicidad es $\binom{n}{2}$ en uno y $n$ en otro; entre órdenes el tamaño se compara en celdas.

### 4.4 Ablación del criterio de pares y de los pesos (RQ5) — decidida 2026-10-31

Cinco variantes de BoostA2DE sobre los 40 datasets: $\beta=1$ (principal), $\beta=0$, $\beta=5$, `order=rand` (con $\beta$ irrelevante) y `weightless=true` (sin pesos de instancias ni de voto: $\alpha_t=1$ y pesos uniformes, con lo que el *ranking* de pares es estático; replica la ablación de pesos de CAEPIA). Friedman sobre las cinco variantes ($k=5$, $m=40$) y post hoc de Holm con $\beta=1$ como control, en acierto y en $T$; además, Wilcoxon pareado de la variante `weightless` frente a A2DE (38 datasets) para comprobar si, como en CAEPIA, sin pesos el ensemble comprimido cae por debajo del modelo completo. Lectura esperada: si ninguna variante de criterio difiere significativamente, la ordenación es secundaria y la compresión la produce la convergencia; si $\beta=5$ gana en `madelon` y pierde en el resto, la sinergia es un criterio de nicho; si `weightless` pierde frente a las demás, los pesos son lo que convierte la compresión en una ventaja sin coste. Coste: cuatro series de BoostA2DE, el modelo más barato (≤ 3 GB por tarea), nada en el nodo exclusivo.

> **Software:** el bloqueante de `weightless` en `XBA2DE` quedó resuelto el 2026-10-31 en BayesNet 1.4.1 (ver [[P2 Diseño experimental]] §8).

### 4.5 Análisis por bandas (RQ6, exploratorio)

Para RQ1–RQ3, Wilcoxon bilateral dentro de cada banda (A: 20 datasets; B: 20, 18 con A2DE) y, para contrastar si la ventaja **difiere** entre bandas, test de Mann–Whitney sobre las diferencias $d_s$ de la banda A frente a las de la banda B. Con 18–20 datasets por banda solo se detectan efectos medios o grandes (§5); los resultados se presentan con intervalos de confianza y sin pretensión confirmatoria. Se añade la relación entre compresión ($T/\binom{n}{2}$) y $n$ (figura y correlación de Spearman), que en CAEPIA fue el hallazgo más claro.

### 4.6 Coste computacional (RQ7, descriptivo)

Tiempos de entrenamiento y predicción por dataset de las series principales S1–S4, que desde el 2026-10-31 se ejecutan todas en el mismo nodo (`n013`) y son por tanto comparables entre modelos: medias de las 25 evaluaciones, razón entre modelos y relación con $n$ y $N$. Se declara en el artículo que las medidas se tomaron con el nodo compartido entre tareas concurrentes del propio experimento (hasta ~40 procesos y una tarea de A2DE del grupo H), es decir, en condiciones de carga iguales para todos los modelos pero no en máquina vacía. La serie de tiempos S9 queda eliminada.

### 4.7 Medidas complementarias de acierto

F1 macro y acierto balanceado se calculan a partir de las matrices de confusión por *fold* para los cuatro modelos y se reportan en el anexo; en el cuerpo solo se comentan si en los tres datasets desbalanceados (`taiwanese-bankruptcy`, `sylva-prior`, `ozone-8hr`) cambian la lectura del acierto. No se hacen tests sobre ellas.

## 5. Potencia y tamaño del efecto esperado

Con $m$ datasets y un efecto estandarizado $d=\bar d/s_d$ (media de las diferencias sobre su desviación típica), la potencia aproximada del test pareado bilateral a $\alpha=0{,}05$ (aproximación $t$ pareada; Wilcoxon tiene una eficiencia relativa de 0,955 respecto a ella bajo normalidad y mayor con colas pesadas):

| $m$ | $d=0{,}25$ | $d=0{,}5$ | $d=0{,}6$ | $d=0{,}8$ |
|---:|---:|---:|---:|---:|
| 20 (una banda) | 0,19 | 0,56 | 0,72 | 0,92 |
| 27 (selección de 30, con A2DE) | 0,24 | 0,71 | 0,85 | 0,98 |
| 30 (selección de 30) | 0,26 | 0,75 | 0,89 | 0,99 |
| 37 (con A2DE) | 0,32 | 0,84 | 0,94 | 1,00 |
| **40** | 0,34 | 0,87 | 0,96 | 1,00 |

Referencia empírica: en CAEPIA la diferencia media BoostAODE–AODE fue de 0,0071 con 22/1/17 y $p=0{,}19$ sobre 40 datasets, es decir, un efecto estandarizado pequeño ($d\approx0{,}2$–$0{,}3$). Consecuencias que el diseño asume y el artículo debe reconocer:

- Una diferencia de acierto de ese orden entre BoostA2DE y A2DE (RQ1) **no** será significativa ni con 38 datasets. Por eso H2 se formula como **no inferioridad** y se acompaña del análisis bayesiano: la pregunta científica es «¿se pierde acierto al comprimir?», y esa se puede responder.
- Para RQ2 (frente a BoostAODE) la ventaja de modelar interacciones, si existe, debería ser mayor donde hay interacciones (`madelon`, `optdigits`, `usps`, `mfeat-*`) y nula en el resto; se espera un efecto heterogéneo, que se analiza también por dataset.
- Las comparaciones por banda (20) detectan con fiabilidad solo efectos de $d\ge0{,}6$; son exploratorias.
- Aumentar la potencia exige más datasets, no más semillas: las 25 evaluaciones reducen la varianza *dentro* de cada dataset, que no es la que limita el test. Por eso el 2026-10-31 el conjunto pasó de 30 a 40 datasets ([[05 Datasets]] §5): para un efecto medio la potencia sube de 0,71 a 0,84 en la comparación con A2DE y de 0,75 a 0,87 en las demás.

## 6. Plantillas de tablas y figuras del artículo

**Tabla A (resumen).** Por clasificador: acierto medio sobre los 38 datasets comunes y sobre los 40 (sin A2DE), rango medio (Friedman), $T$ medio, celdas medias, compresión media.

| Clasificador | acc (38) | acc (40) | rango medio (38) | $\bar T$ | celdas | $T/T_{\max}$ |
|---|---:|---:|---:|---:|---:|---:|
| AODE | | | | | | 1 |
| A2DE | | — | | | | 1 |
| BoostAODE | | | | | | |
| BoostA2DE | | | | | | |

**Tabla B (comparaciones pareadas en acierto).**

| Comparación | $m$ | $\bar d$ | mediana [IC 95 %] | V/E/D | $W$ | $p$ | $p_{\text{Holm}}$ | $r$ | $P(\text{mejor}/\text{equiv}/\text{peor})$ |
|---|---:|---:|---|---|---:|---:|---:|---:|---|
| BoostA2DE vs A2DE | 38 | | | | | | | | |
| BoostA2DE vs BoostAODE | 40 | | | | | | | | |
| BoostA2DE vs AODE | 40 | | | | | | | | |
| No inferioridad vs A2DE ($\delta=0{,}01$) | 38 | | | | | $p_{\text{unilat}}$ | — | | |

**Tabla C ($\mathrm{CLC}_\alpha$, BoostA2DE vs A2DE).** Como la Tabla 3 de CAEPIA: filas $\alpha\in\{0{,}5,\dots,1{,}0\}$, columnas $W$, $p$, sig., V/E/D, $\bar d$.

**Tabla D (Friedman y post hoc).** Dos bloques (38 con A2DE; 40 sin A2DE): $\chi^2_F$, $F_F$, $p$; por clasificador rango medio, $z$, $p$, $p_{\text{Holm}}$ frente al control.

**Tabla E (por dataset, anexo).** Para cada dataset: $n$, $N$, $C$, y para cada clasificador acierto medio ± desviación típica, $T$; celdas; en A2DE «n/e» donde no es ejecutable.

**Tabla F (bandas).** Como la Tabla 4 de CAEPIA: por banda y comparación, $m$, $\bar d$, $p$, V/E/D; más el $p$ de Mann–Whitney entre bandas.

**Tabla G (ablación).** Cinco variantes de BoostA2DE: acierto medio, rango medio, $T$ medio, $p_{\text{Holm}}$ frente a $\beta=1$; fila adicional con Wilcoxon de `weightless` frente a A2DE.

**Figuras.** (1) Dispersión acierto BoostA2DE vs A2DE y vs BoostAODE por dataset, diagonal, puntos por banda. (2) Diagrama CD de los cuatro clasificadores. (3) Compresión $T/\binom{n}{2}$ frente a $n$ en escala logarítmica, con A2DE no ejecutable marcado. (4) Memoria en celdas por clasificador y dataset, escala logarítmica. (5) Posterior del test bayesiano BoostA2DE vs A2DE en el símplex (vértices: peor, equivalentes, mejor), con las tres probabilidades.

## 7. Implementación del análisis

Un único script reproducible, `analysis/stats.py`, que lea los JSON de resultados de Platform (uno por clasificador y serie) y genere las tablas en Markdown/LaTeX y las figuras. Decisiones:

- **SciPy** [@virtanen2020scipy] para Wilcoxon (`wilcoxon`, `zero_method="wilcox"`, `alternative` según el caso), Friedman (`friedmanchisquare`) y Mann–Whitney; Iman–Davenport y Holm implementados en el script (son dos fórmulas); Hodges–Lehmann e IC por el método de Walsh; **baycomp** (de los autores de [@benavoli2017bayesian]) para el test de rangos con signo bayesiano (`two_on_multiple(x, y, rope=0.01)`), su gráfico en el símplex y la variante jerárquica; semilla fija en el muestreo de la posterior para que las probabilidades sean reproducibles.
- No se usa `b_best --friedman` para los análisis con A2DE: Platform no gestiona modelos sin resultado en algún dataset (lanza excepción o rankea con −1). `b_best` sigue sirviendo para las hojas de resultados. Si se prefiere hacerlo todo en Platform, hay que corregir `Statistics` para datasets ausentes y añadir tests (hoy no tiene ninguno).
- El script calcula el tamaño en celdas a partir de las cardinalidades por *fold* (que hay que guardar; ver [[02 Necesidad de recursos]] y [[04 Valoración del diseño]] §7) y F1 macro a partir de las matrices de confusión.
- Entrada congelada: lista de ficheros JSON con su *hash*; salida: tablas y figuras con fecha. Se publica junto al artículo.

## 8. Decisiones que este documento deja tomadas

1. Comparaciones confirmatorias: RQ1 (vs A2DE) y RQ2 (vs BoostAODE); el resto secundarias o exploratorias.
2. Unidad: dataset; observación: media de 25 evaluaciones; tests pareados.
3. H2 como no inferioridad con $\delta=0{,}01$, más test bilateral y análisis bayesiano con ROPE $\pm0{,}01$ en las tres comparaciones pareadas, con la regla de lectura de §4.1 (umbral 0,95) y figura en el símplex para RQ1 (decidido 2026-10-31).
4. Familia de tres comparaciones pareadas en acierto ajustada con Holm.
5. Friedman + Iman–Davenport + Holm con BoostA2DE como control; dos conjuntos (38/37 y 40); sensibilidad con peor rango imputado.
6. A2DE no ejecutable: excluido en acierto, contado en tamaño, nunca imputado en acierto.
7. $\mathrm{CLC}_\alpha$ solo dentro del mismo orden; entre órdenes, celdas.
8. Empates a $10^{-4}$; $\alpha_{\text{test}}=0{,}05$; $p$-valores exactos reportados.
9. Bandas exploratorias; ablación con cinco variantes (S5–S8) como se describe en §4.4; tiempos de las series S1–S4 en el mismo nodo (sin serie S9).

**Decidido el 2026-10-31:** series de ablación S5–S8 incluida `weightless=true`; margen $\delta=0{,}01$; análisis bayesiano incluido; toda la experimentación en el mismo nodo, con lo que la serie de tiempos S9 desaparece; conjunto de 40 datasets (20 + 20, bandas 30–99 y 100–1.000) seleccionado con los criterios de [[P2 Diseño experimental]] §2, con A2DE ejecutable en 38. **Congelado el 2026-10-31** (§9).

## 9. Congelación del plan

**Qué es.** La congelación es el momento en que este plan queda cerrado por escrito antes de que exista ningún resultado de acierto, de modo que no se pueda sospechar que los tests se eligieron a la vista de los datos. No cambia el contenido del plan; cambia su estatus.

**Qué supone.**

1. **Un momento concreto.** Antes de lanzar la primera serie definitiva (S1–S4). Las ejecuciones de calibración de memoria y tiempo no cuentan: miden recursos, no acierto, y no se usan en ningún test.
2. **Una marca verificable.** La fecha en la cabecera de este documento (`estado: congelado YYYY-MM-DD`) y un *commit* con el fichero en el repositorio del experimento; opcionalmente, el *hash* SHA-256 del fichero en el propio commit o un registro público (OSF). Para un artículo de conferencia basta fecha y commit.
3. **Una regla de cambio.** Desde la congelación, cualquier análisis que no esté aquí se presenta en el artículo como exploratorio o *post hoc*. Si hay que modificar el plan (por ejemplo, `madelon` no cabe y RQ1 pasa de 38 a 37 datasets), se añade una **enmienda** al final de este documento con fecha, motivo y qué cambia; no se reescribe lo congelado.
4. **Una frase en el artículo.** En la sección de diseño experimental: «el plan de análisis se fijó por escrito antes de la ejecución y está disponible en el repositorio». Refuerza la lectura en positivo de la no inferioridad.

**Condición recomendada para congelar.** Tener resueltos los dos bloqueantes de software que afectan a las medidas del plan: el tamaño en celdas y `weightless` en `XBA2DE`. **Ambos resueltos el 2026-10-31 en BayesNet 1.4.1 (2026-10-31, commits `6828a4a` y `b32a036`, etiqueta `v1.4.1`)**: `getNumberOfStates()` es el tamaño en celdas en los cuatro motores y `XBA2DE` implementa `weightless`. Ese mismo día quedaron publicados `bayesnet/1.4.1` y `pyclassifiers/1.0.5` en Cimmeria (arm64 y x86) y Platform actualizada a ambos (commit `2c78599`), de modo que las medidas del plan son exactamente las que calculará el software que se ejecute.

**Estado:** congelado el 2026-10-31, antes de lanzar ninguna serie definitiva (no existe ningún resultado de acierto de S1–S8). Marca verificable: esta cabecera y la copia de registro `docs/P3_analisis_estadistico.md` en el repositorio del experimento, cuyo commit lleva el SHA-256 del fichero. Desde ahora este documento no se reescribe: los cambios van en «Enmiendas posteriores a la congelación».

## Enmiendas posteriores a la congelación

### Enmienda 1 (2026-11-07): repeticiones por el defecto BayesNet#47

**Motivo.** Con la ejecución principal ya terminada (S1–S8, 2026-11-03 a 2026-11-07, BayesNet 1.4.1) se encontró un defecto de BayesNet ([#47](https://gitea.rmontanana.es/rmontanana/BayesNet/issues/47), [[11 Incidencia segfault b_grid XA1DE splice]]). Los cuatro motores dimensionaban sus tablas con el máximo de entrenamiento e ignoraban el mapa de estados, así que un valor de un atributo no visto en entrenamiento se leía fuera de rango al predecir. Ese comportamiento es indefinido. Una auditoría de los folds reales identificó **42 pares (dataset, serie)** afectados: `splice`, `jasmine` y `kr-vs-kp` en S1–S8, y `cnae-9`, `optdigits` y `qsar-biodeg` en S3–S8. Se repitieron con BayesNet 1.4.2, que corrige el defecto. Los otros pares no cambian con la corrección: no tienen ningún fold afectado.

**Qué cambia.**

1. **Regla de precedencia.** Un JSON de `results/` cuyo título empieza por `rep-47` **prevalece** sobre cualquier otro para su dataset y serie, en todas las medidas del modelo: acierto, tamaño en celdas, $T$, F1 macro y $\mathrm{CLC}_\alpha$. Los JSON de lote de la ejecución principal no se tocan, y el análisis aplica la regla al leerlos. Los datos de entrada siguen siendo 40 datasets por serie (38 en S2), con los mismos seeds, folds, discretización e hiperparámetros: ningún test, margen ni regla de decisión cambia.
2. **Tiempos (RQ7, §4.6).** Las repeticiones corrieron con `b_main` en la partición compartida, en cuatro nodos distintos (n006, n007, n012 y n013) y sin la carga concurrente de la ejecución principal, así que sus tiempos **no son comparables** con los del resto. Para esos 42 pares, RQ7 usa los tiempos de la ejecución principal (BayesNet 1.4.1, n013). La corrección solo cambia el tamaño de algunas tablas en los atributos afectados y el recorrido del *boosting* en las instancias afectadas, no el coste asintótico. Se declara en el artículo junto a la frase de §9.
3. **Software.** La ejecución que se analiza es BayesNet 1.4.1 + Platform 1.1.2 en la ejecución principal y BayesNet 1.4.2 + Platform 1.1.3 en las 42 repeticiones ([[P2 Diseño experimental]] §6). Los datasets no afectados dan resultados idénticos con ambas versiones (comprobado en una muestra).

**Lo que no es.** No es un análisis *post hoc*: qué pares se repetían se decidió con un criterio objetivo (que el defecto se dé en algún fold), fijado y aplicado antes de conocer el acierto de ninguna repetición. Se repitió todo par afectado, sin excepción, y ningún par no afectado. La comparación entre el acierto antes y después (Δ medio −0,014 puntos, máximo |Δ| 0,444) se publica como información de la corrección en [[13 Tablero de repeticiones BayesNet 47]] y no entra en ningún test.

### Enmienda 2 (2026-11-29): segunda ejecución completa de S1–S8

> Aprobada por Ricardo el 2026-11-29, antes de lanzar ninguna serie de la segunda ejecución. Copia de registro en `docs/P3_analisis_estadistico.md` del repositorio del experimento.

**Motivo.** Después de la ejecución principal (2026-11-03 a 2026-11-07) y de la Enmienda 1 se encontraron tres defectos del software que afectan a medidas de este plan. Ninguno tiene que ver con el acierto de un modelo frente a otro.

1. **Predictor constante y $T$ inflado en el *boosting*** ([BayesNet#48](https://gitea.rmontanana.es/rmontanana/BayesNet/issues/48), [[14 Incidencia predictor constante en boosting]]). Los cuatro ensembles con *boosting* añadían el submodelo que AdaBoost rechaza. Si era el primero, las probabilidades eran NaN y se predecía siempre la clase 0: `volkert` en S3 y S7 (25 de 25 folds) y `first-order-theorem-proving` en S3 (5 de 25). Si no era el primero, el acierto no cambiaba, pero el submodelo contaba en $T$ y en las celdas: hasta un 43,6 % de más en `first-order-theorem-proving` S3. En los resultados de `b_grid` no hay notas por fold, así que no se puede saber en cuántos pares de S3–S7 ocurre.
2. **Tiempos del *boosting* inflados por los hilos de predicción** ([[08 Cronología y plan de trabajo]] §4, punto 7). BayesNet creaba hasta el 95 % de las CPUs del nodo en hilos por cada predicción, sin mirar las CPUs del proceso. Medido el 2026-11-28 con un proceso de 8 CPUs lógicas: el entrenamiento por fold de BoostAODE tarda de 3,2 a 5,7 veces más cuando el nodo tiene 384 CPUs, el de BoostA2DE de 1,8 a 3,3 veces, y el de AODE y A2DE no cambia. Los tiempos de la ejecución principal no sirven para comparar modelos (RQ7).
3. **Matrices de confusión no guardadas.** `b_grid` no las guardaba: solo 50 de 318 observaciones las tienen, y sin ellas no se pueden calcular F1 macro ni el acierto balanceado de §4.7.

Los tres están corregidos: el primero en BayesNet 1.4.3, el segundo en BayesNet 1.5.1 y el tercero en Platform 1.1.4. La corrección de BayesNet#47 (Enmienda 1) está en todas ellas.

**Qué cambia.**

1. **Se repite la ejecución completa.** Las ocho series S1–S8 se vuelven a ejecutar con BayesNet 1.5.1 y Platform 1.1.8 sobre los mismos 40 datasets (38 en S2), con las mismas semillas, los mismos *folds*, la misma discretización y los mismos hiperparámetros que en [[P2 Diseño experimental]] §8. Es la **segunda ejecución**, y es la única que se analiza.
2. **Regla de precedencia.** Los JSON de la segunda ejecución llevan un título que empieza por `E2`. Para cada dataset y serie, el análisis usa **solo** el JSON `E2`, en todas las medidas: acierto, tamaño en celdas, $T$, $\mathrm{CLC}_\alpha$, F1 macro, acierto balanceado y tiempos. Los JSON de la ejecución principal y los `rep-47` se conservan en el repositorio y no entran en ningún test. Esta regla sustituye a la regla de precedencia de la Enmienda 1.
3. **Tiempos (RQ7, §4.6).** Salen de la segunda ejecución, también para los 42 pares de la Enmienda 1, cuyo punto 2 queda sin efecto. Las condiciones son las de §4.6: nodo `n013` en exclusiva, compartido solo entre las tareas concurrentes del propio experimento (hasta 40 procesos de 8 CPUs lógicas y una tarea de A2DE del grupo H). Platform 1.1.8 cronometra solo `fit` en `times_train` y solo `predict_proba` en `times_test`; en la ejecución principal incluían además la partición de los datos y el cálculo de las medidas. Los tiempos de la segunda ejecución no se comparan con los de la primera.
4. **F1 macro y acierto balanceado (§4.7).** Se calculan con las matrices de confusión de la segunda ejecución, que las guarda para todos los modelos y *folds*.
5. **Software.** La ejecución que se analiza es BayesNet 1.5.1 + Platform 1.1.8, con las versiones de [[16 Clúster WareWulf]] §4.1. Con los hiperparámetros por defecto, BayesNet 1.5.1 da los mismos modelos que la 1.4.3: `adaboost = "M1"` y `weight_update = "BoostAODE"`, el algoritmo publicado. El piloto de SAMME ([[15 Tablero piloto SAMME]]) fue exploratorio y no cambia ninguna serie.
6. **Lo que la corrección de BayesNet#48 cambia en los modelos.** Un primer submodelo rechazado se conserva con significancia 1, y un rechazado posterior no se añade. Con el umbral de AdaBoost.M1 ($\varepsilon_t<0{,}5$), en `volkert` S3 y S7 el ensemble queda en un único submodelo: es el comportamiento del algoritmo publicado en un problema de 10 clases, y se reporta así.
7. **Comportamiento conocido que no se corrige** ([BayesNet#49](https://gitea.rmontanana.es/rmontanana/BayesNet/issues/49)). Con bisección, un rechazo dentro de un paquete de submodelos no detiene el entrenamiento: el siguiente submodelo aceptado del paquete lo continúa. Corregirlo cambiaría las predicciones del BoostAODE publicado. Se describe en el artículo como parte del algoritmo.

**Lo que no cambia.** Las preguntas, las hipótesis, las unidades de análisis, los tests, el margen $\delta=0{,}01$, la ROPE, la corrección por multiplicidad, el tratamiento de los datasets donde A2DE no es ejecutable (§3) y las reglas de lectura. Si en la segunda ejecución falla un par por un motivo distinto de la memoria, se aplica §3, punto 4.

**Lo que hay que declarar.** Esta enmienda se escribe **después de haber visto resultados de acierto de la ejecución principal**: el primer análisis, del 2026-11-08 sobre 83 JSON, es el que destapó el predictor constante de `volkert`. La garantía de la congelación (§9) no cubre por tanto la decisión de repetir. Lo que la sostiene es lo siguiente:

- La decisión se toma por defectos del software que se describen arriba y que se pueden comprobar en el código y en las medidas publicadas, no por el signo ni por el tamaño de ninguna diferencia entre modelos.
- Se repite **todo**, sin elegir pares ni series, y la segunda ejecución sustituye a la primera entera. No se combina lo mejor de cada una.
- El plan de análisis no cambia en nada de lo que decide una conclusión.
- La ejecución principal y las repeticiones `rep-47` quedan en el repositorio. La diferencia de acierto entre la primera y la segunda ejecución, por dataset y serie, se publica como información de la corrección y no entra en ningún test.

En el artículo, la frase de §9 pasa a decir que el plan de análisis se fijó por escrito antes de la ejecución, y que la ejecución se repitió completa tras corregir tres defectos del software, con el plan intacto.

### Enmienda 3 (2026-11-29): datasets desbalanceados de §4.7

**Motivo.** §4.7 dice que F1 macro y el acierto balanceado solo se comentan en el cuerpo del artículo si cambian la lectura del acierto en tres datasets desbalanceados: `taiwanese-bankruptcy`, `sylva-prior` y `ozone-8hr`. Ninguno de los tres está en la selección final de 40 datasets: quedaron fuera por el criterio de [[P2 Diseño experimental]] §3 (clase mayoritaria no superior a 0,90). La regla apunta a datasets que no se ejecutan, y hay que decir a cuáles se aplica.

**Qué cambia.** Solo la lista de datasets de §4.7 y la definición de «cambiar la lectura».

1. **Criterio de desbalance.** Un dataset es desbalanceado si su razón de desbalance $\mathrm{IR}=n_{\max}/n_{\min}$ es mayor o igual que 4, donde $n_{\max}$ y $n_{\min}$ son los tamaños de la clase más frecuente y de la menos frecuente en el dataset completo. El criterio solo usa la distribución de la clase; no usa ningún resultado de ningún modelo.
2. **Lista que resulta.** Diez datasets: `meta_stream_intervals` (IR 315,4), `indian-pines` (202,5), `jannis` (22,8), `cardiotocography` (10,9), `volkert` (9,4), `otto` (8,4), `connect-4` (6,9), `musk` (5,5), `first-order-theorem-proving` (5,3) y `scene` (4,6). El siguiente es `gesture-phase`, con IR 3,0: cualquier umbral mayor que 3,0 y no mayor que 4,6 da la misma lista. `musk` y `scene` son los dos que P2 §3 ya señalaba por su clase mayoritaria por encima de 0,8.
3. **Cuándo se comentan en el cuerpo.** En las dos comparaciones confirmatorias (BoostA2DE frente a A2DE y BoostA2DE frente a BoostAODE), se comenta un dataset de la lista si la diferencia entre los dos modelos en F1 macro o en acierto balanceado tiene signo contrario a la diferencia en acierto y su valor absoluto supera el margen $\delta=0{,}01$ del plan. Si no ocurre en ninguno, el cuerpo lo dice en una frase y remite al anexo.

**Lo que no cambia.** F1 macro y acierto balanceado siguen siendo medidas complementarias: se calculan para los cuatro modelos en los 40 datasets, se reportan en el anexo y no se hacen tests sobre ellas. No cambian las preguntas, las hipótesis, las medidas principales (acierto y $\mathrm{CLC}_\alpha$), los tests ni las reglas de lectura. La Enmienda 2 sigue vigente entera.

**Lo que hay que declarar.** Esta enmienda se escribe después de haber visto los resultados de acierto de la ejecución principal y antes de que exista ningún resultado de la segunda ejecución, que es la única que se analiza. De la ejecución principal solo 50 de 318 observaciones tenían matriz de confusión, y con ellas no se calcularon F1 macro ni acierto balanceado. Dos datasets de la lista, `volkert` y `first-order-theorem-proving`, son los del predictor constante de la Enmienda 2: entran por su distribución de clases, no por ese defecto.
