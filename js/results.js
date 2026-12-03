/* Results page: the tables of the analysis report and the table by dataset. */
i18n.add({
    en: {
        'res.header': 'Experimental results',
        'res.subtitle': 'AODE, A2DE, BoostAODE and BoostA2DE over 40 datasets — second execution, analysed as fixed in the frozen plan',
        'res.nav.summary': 'Summary', 'res.nav.pairwise': 'Paired comparisons', 'res.nav.clc': 'CLC', 'res.nav.friedman': 'Friedman',
        'res.nav.bands': 'Bands', 'res.nav.times': 'Times', 'res.nav.complementary': 'Complementary measures', 'res.nav.datasets': 'By dataset',
        'res.summary.title': 'Summary by classifier', 'res.summary.badge': 'Table A',
        'res.col.acc38': 'acc (38)', 'res.col.acc40': 'acc (40)', 'res.col.rank38': 'mean rank (38)', 'res.col.T': 'mean T',
        'res.col.cells': 'cells', 'res.col.Trel': 'T / T_max', 'res.col.datasets': 'datasets',
        'res.summary.note': 'acc: mean over the datasets of the per-dataset means. Mean T, cells and T/T_max over the datasets with a result (38 for A2DE, 40 for the rest); T_max = n for the one-superparent models and C(n,2) for the two-superparent ones. T and cells are means per fold; cells is the number of entries of the probability tables of the model, the size measure that is comparable across orders.',
        'res.pair.title': 'Paired comparisons in accuracy: BoostA2DE against each rival',
        'res.col.comparison': 'Comparison', 'res.col.m': 'm', 'res.col.dmean': 'mean d', 'res.col.hl': 'HL [95 % CI]', 'res.col.W': 'W',
        'res.col.p': 'p', 'res.col.pholm': 'Holm p', 'res.col.r': 'r',
        'res.pair.vs': 'BoostA2DE vs {0}', 'res.pair.noninf': 'Non-inferiority vs A2DE (δ = 0.01)', 'res.pair.onesided': 'one-sided',
        'res.pair.note': 'd = accuracy of BoostA2DE − accuracy of the rival, per dataset (mean of the 25 evaluations). W/T/L from the side of BoostA2DE; a tie is |d| &lt; 10<sup>−4</sup>. W = min(R<sup>+</sup>, R<sup>−</sup>) of the two-sided Wilcoxon signed-rank test (ties excluded; exact p); in the non-inferiority test, W = R<sup>+</sup> of d + δ. HL: Hodges–Lehmann estimator with the 95 % Walsh confidence interval. r: matched-pairs rank-biserial correlation. Holm p: family of the three comparisons. A2DE is not executable on <code>har</code> and <code>isolet</code> (m = 38).',
        'res.pair.bayesTitle': 'Bayesian signed-rank test (ROPE ±0.01)',
        'res.col.pbetter': 'P(better)', 'res.col.pequiv': 'P(equivalent)', 'res.col.pworse': 'P(worse)', 'res.col.posterior': 'Posterior', 'res.col.reading': 'Reading',
        'res.pair.bayesNote': 'Probability that BoostA2DE is practically better, practically equivalent (difference within ±0.01) or practically worse than the rival; {0} posterior samples, fixed seed. Reading rule fixed in the plan, with threshold 0.95: P(better) ≥ 0.95, superior in practice; P(worse) ≥ 0.95, inferior in practice; P(equivalent) + P(better) ≥ 0.95, does not lose accuracy; otherwise, inconclusive.',
        'res.reading.superior en la práctica': 'superior in practice', 'res.reading.inferior en la práctica': 'inferior in practice',
        'res.reading.no pierde acierto': 'does not lose accuracy', 'res.reading.no concluyente': 'inconclusive',
        'res.clc.title': 'CLC_α: BoostA2DE against A2DE (38 datasets)',
        'res.clc.note': 'CLC_α = α·acc + (1 − α)·(1 − T/C(n,2)); A2DE has T = C(n,2) and simplicity 0. Two-sided Wilcoxon for each α, unadjusted (profile); the formal conclusion is taken at α = 0.5 and at α = 1.0 (which is the accuracy comparison).',
        'res.clc.breakeven': 'Break-even α (the α above which A2DE has the higher CLC): {0} of {1} datasets have one, those where A2DE is more accurate; median {2}, minimum {3}, maximum {4}. By dataset: {5}. On the rest there is no break-even.',
        'res.fried.title': 'Friedman test (Iman–Davenport) and Holm post hoc with BoostA2DE as control',
        'res.fried.k4_38': 'k = 4, 38 datasets (with A2DE)', 'res.fried.k3_40': 'k = 3, 40 datasets (without A2DE)',
        'res.fried.k4_40_sensibilidad': 'k = 4, 40 datasets, A2DE with the worst rank where it is not executable (sensitivity)',
        'res.col.rank': 'mean rank', 'res.col.z': 'z', 'res.fried.control': 'control', 'res.fried.df': 'with ({0}, {1}) d.f.',
        'res.fried.cd': 'Nemenyi critical difference: {0}',
        'res.fried.note': 'Rank 1 = best accuracy; accuracies equal to four decimals tie and get the mean rank. The post hoc is read only if Friedman rejects H<sub>0</sub>. The critical difference is used only for the diagram of the Charts page.',
        'res.bands.title': 'Comparisons by band (A: 30–99 attributes; B: 100–1,000)',
        'res.col.mw': 'Mann–Whitney p (A vs B)',
        'res.bands.note': 'Two-sided Wilcoxon within each band (exploratory, unadjusted). Two-sided Mann–Whitney between the differences of the two bands. Relation between the compression T/C(n,2) of BoostA2DE and n: Spearman ρ = {0} (p = {1}, {2} datasets).',
        'res.times.title': 'Mean times per fold, series S1–S4',
        'res.col.trainMean': 'training (s): mean', 'res.col.median': 'median', 'res.col.testMean': 'prediction (s): mean',
        'res.col.ratio': 'training ratio vs BoostA2DE (median)',
        'res.times.note': 'Times of the second execution: one node used exclusively, shared among the concurrent tasks of the experiment itself (up to 40 processes of 8 logical CPUs and one A2DE task of the high-memory group). They are comparable between models under the same load, not times on an idle machine. Training is <code>fit</code> only and prediction is <code>predict_proba</code> only.',
        'res.comp.title': 'Complementary accuracy measures', 'res.comp.badge': 'annex, no tests',
        'res.col.f1': 'macro F1', 'res.col.bal': 'balanced accuracy',
        'res.comp.note': 'Means over the datasets of the means of the 25 folds, computed from the confusion matrix of every fold. Macro F1: mean of the F1 of the classes that appear in the fold, as true or as predicted. Balanced accuracy: mean recall of the classes present in the test fold. No tests are run on them.',
        'res.imb.title': 'Imbalanced datasets (IR ≥ 4): difference of BoostA2DE with A2DE and BoostAODE',
        'res.col.rival': 'Rival', 'res.col.dacc': 'Δ acc', 'res.col.df1': 'Δ macro F1', 'res.col.dbal': 'Δ balanced acc.', 'res.col.flag': 'Changes the reading',
        'res.imb.note': 'IR = n<sub>max</sub>/n<sub>min</sub> of the classes of the whole dataset. Δ = BoostA2DE − rival. A pair is flagged when Δ macro F1 or Δ balanced accuracy has the opposite sign to Δ acc and its absolute value exceeds δ = 0.01 (criterion fixed in amendment 3, before the results).',
        'res.ds.title': 'Results by dataset', 'res.ds.tabSummary': 'By dataset', 'res.ds.tabFolds': 'By fold', 'res.ds.metric': 'Measure',
        'res.m.acc': 'Accuracy', 'res.m.f1': 'Macro F1', 'res.m.bal': 'Balanced accuracy', 'res.m.T': 'Sub-models (T)', 'res.m.T_rel': 'T / T_max',
        'res.m.cells': 'Cells', 'res.m.train': 'Training time (s)', 'res.m.test': 'Prediction time (s)', 'res.m.clc': 'CLC α = {0}',
        'res.col.n': 'n', 'res.col.N': 'N', 'res.col.C': 'C', 'res.col.delta': 'Δ vs {0}', 'res.col.seed': 'Seed', 'res.col.fold': 'Fold',
        'res.ds.note': 'Mean of the 25 evaluations (5 folds × 5 seeds); in accuracy, ± the standard deviation of the 25. n: attributes, N: instances, C: classes. Best value of each row in bold. n/e: A2DE is not executable. Δ = BoostA2DE − rival. CLC is comparable within the same order (AODE with BoostAODE, A2DE with BoostA2DE).',
        'res.ds.foldsNote': 'Accuracy on the test fold. The partitions are the same for every classifier (same seed, same folding), so the comparison is paired by fold. The export contains every classifier, ablation variants included.',
        'res.page': '{0}–{1} of {2}', 'res.prev': 'Previous', 'res.next': 'Next'
    },
    es: {
        'res.header': 'Resultados experimentales',
        'res.subtitle': 'AODE, A2DE, BoostAODE y BoostA2DE sobre 40 datasets — segunda ejecución, analizada como fija el plan congelado',
        'res.nav.summary': 'Resumen', 'res.nav.pairwise': 'Comparaciones pareadas', 'res.nav.clc': 'CLC', 'res.nav.friedman': 'Friedman',
        'res.nav.bands': 'Bandas', 'res.nav.times': 'Tiempos', 'res.nav.complementary': 'Medidas complementarias', 'res.nav.datasets': 'Por dataset',
        'res.summary.title': 'Resumen por clasificador', 'res.summary.badge': 'Tabla A',
        'res.col.acc38': 'acc (38)', 'res.col.acc40': 'acc (40)', 'res.col.rank38': 'rango medio (38)', 'res.col.T': 'T medio',
        'res.col.cells': 'celdas', 'res.col.Trel': 'T / T_max', 'res.col.datasets': 'datasets',
        'res.summary.note': 'acc: media sobre los datasets de las medias por dataset. T medio, celdas y T/T_max sobre los datasets con resultado (38 en A2DE, 40 en el resto); T_max = n en los modelos de un superpadre y C(n,2) en los de dos. T y celdas son medias por fold; las celdas son el número de entradas de las tablas de probabilidad del modelo, la medida de tamaño comparable entre órdenes.',
        'res.pair.title': 'Comparaciones pareadas en acierto: BoostA2DE frente a cada rival',
        'res.col.comparison': 'Comparación', 'res.col.m': 'm', 'res.col.dmean': 'd media', 'res.col.hl': 'HL [IC 95 %]', 'res.col.W': 'W',
        'res.col.p': 'p', 'res.col.pholm': 'p Holm', 'res.col.r': 'r',
        'res.pair.vs': 'BoostA2DE vs {0}', 'res.pair.noninf': 'No inferioridad vs A2DE (δ = 0,01)', 'res.pair.onesided': 'unilateral',
        'res.pair.note': 'd = acierto de BoostA2DE − acierto del rival, por dataset (media de las 25 evaluaciones). V/E/D desde BoostA2DE; empate si |d| &lt; 10<sup>−4</sup>. W = min(R<sup>+</sup>, R<sup>−</sup>) del test bilateral de Wilcoxon de rangos con signo (empates excluidos; p exacto); en la no inferioridad, W = R<sup>+</sup> de d + δ. HL: estimador de Hodges–Lehmann con el intervalo de confianza de Walsh al 95 %. r: correlación rango-biserial pareada. p Holm: familia de las tres comparaciones. A2DE no es ejecutable en <code>har</code> ni en <code>isolet</code> (m = 38).',
        'res.pair.bayesTitle': 'Test bayesiano de rangos con signo (ROPE ±0,01)',
        'res.col.pbetter': 'P(mejor)', 'res.col.pequiv': 'P(equivalente)', 'res.col.pworse': 'P(peor)', 'res.col.posterior': 'Posterior', 'res.col.reading': 'Lectura',
        'res.pair.bayesNote': 'Probabilidad de que BoostA2DE sea mejor en la práctica, equivalente en la práctica (diferencia dentro de ±0,01) o peor en la práctica que el rival; {0} muestras de la posterior, semilla fija. Regla de lectura fijada en el plan, con umbral 0,95: P(mejor) ≥ 0,95, superior en la práctica; P(peor) ≥ 0,95, inferior en la práctica; P(equivalente) + P(mejor) ≥ 0,95, no pierde acierto; en otro caso, no concluyente.',
        'res.reading.superior en la práctica': 'superior en la práctica', 'res.reading.inferior en la práctica': 'inferior en la práctica',
        'res.reading.no pierde acierto': 'no pierde acierto', 'res.reading.no concluyente': 'no concluyente',
        'res.clc.title': 'CLC_α: BoostA2DE frente a A2DE (38 datasets)',
        'res.clc.note': 'CLC_α = α·acc + (1 − α)·(1 − T/C(n,2)); A2DE tiene T = C(n,2) y simplicidad 0. Wilcoxon bilateral por α, sin ajuste (perfil); la conclusión formal se toma en α = 0,5 y en α = 1,0 (que es la comparación de acierto).',
        'res.clc.breakeven': 'α de equilibrio (el α a partir del cual A2DE tiene el CLC más alto): lo tienen {0} de {1} datasets, aquellos en los que A2DE acierta más; mediana {2}, mínimo {3}, máximo {4}. Por dataset: {5}. En los demás no hay punto de equilibrio.',
        'res.fried.title': 'Test de Friedman (Iman–Davenport) y post hoc de Holm con BoostA2DE como control',
        'res.fried.k4_38': 'k = 4, 38 datasets (con A2DE)', 'res.fried.k3_40': 'k = 3, 40 datasets (sin A2DE)',
        'res.fried.k4_40_sensibilidad': 'k = 4, 40 datasets, A2DE con el peor rango donde no es ejecutable (sensibilidad)',
        'res.col.rank': 'rango medio', 'res.col.z': 'z', 'res.fried.control': 'control', 'res.fried.df': 'con ({0}, {1}) g.l.',
        'res.fried.cd': 'Diferencia crítica de Nemenyi: {0}',
        'res.fried.note': 'Rango 1 = mejor acierto; los aciertos iguales a cuatro decimales empatan y reciben el rango medio. El post hoc se interpreta solo si Friedman rechaza H<sub>0</sub>. La diferencia crítica se usa solo para el diagrama de la página de gráficos.',
        'res.bands.title': 'Comparaciones por banda (A: 30–99 atributos; B: 100–1.000)',
        'res.col.mw': 'p Mann–Whitney (A vs B)',
        'res.bands.note': 'Wilcoxon bilateral dentro de cada banda (exploratorio, sin ajuste). Mann–Whitney bilateral entre las diferencias de las dos bandas. Relación entre la compresión T/C(n,2) de BoostA2DE y n: ρ de Spearman = {0} (p = {1}, {2} datasets).',
        'res.times.title': 'Tiempos medios por fold, series S1–S4',
        'res.col.trainMean': 'entrenamiento (s): media', 'res.col.median': 'mediana', 'res.col.testMean': 'predicción (s): media',
        'res.col.ratio': 'razón de entrenamiento vs BoostA2DE (mediana)',
        'res.times.note': 'Tiempos de la segunda ejecución: un nodo en exclusiva, compartido entre las tareas concurrentes del propio experimento (hasta 40 procesos de 8 CPUs lógicas y una tarea de A2DE del grupo de más memoria). Son comparables entre modelos en igualdad de carga, no tiempos en máquina vacía. El entrenamiento es solo <code>fit</code> y la predicción solo <code>predict_proba</code>.',
        'res.comp.title': 'Medidas complementarias de acierto', 'res.comp.badge': 'anexo, sin tests',
        'res.col.f1': 'F1 macro', 'res.col.bal': 'acierto balanceado',
        'res.comp.note': 'Medias sobre los datasets de las medias de los 25 folds, calculadas con la matriz de confusión de cada fold. F1 macro: media del F1 de las clases que aparecen en el fold, como reales o como predichas. Acierto balanceado: media del recall de las clases presentes en el fold de test. No se hacen tests sobre ellas.',
        'res.imb.title': 'Datasets desbalanceados (IR ≥ 4): diferencia de BoostA2DE con A2DE y BoostAODE',
        'res.col.rival': 'Rival', 'res.col.dacc': 'Δ acc', 'res.col.df1': 'Δ F1 macro', 'res.col.dbal': 'Δ acierto bal.', 'res.col.flag': 'Cambia la lectura',
        'res.imb.note': 'IR = n<sub>max</sub>/n<sub>min</sub> de las clases del dataset completo. Δ = BoostA2DE − rival. Un par se señala cuando Δ F1 macro o Δ acierto balanceado tiene signo contrario a Δ acc y su valor absoluto supera δ = 0,01 (criterio fijado en la enmienda 3, antes de los resultados).',
        'res.ds.title': 'Resultados por dataset', 'res.ds.tabSummary': 'Por dataset', 'res.ds.tabFolds': 'Por fold', 'res.ds.metric': 'Medida',
        'res.m.acc': 'Acierto', 'res.m.f1': 'F1 macro', 'res.m.bal': 'Acierto balanceado', 'res.m.T': 'Submodelos (T)', 'res.m.T_rel': 'T / T_max',
        'res.m.cells': 'Celdas', 'res.m.train': 'Tiempo de entrenamiento (s)', 'res.m.test': 'Tiempo de predicción (s)', 'res.m.clc': 'CLC α = {0}',
        'res.col.n': 'n', 'res.col.N': 'N', 'res.col.C': 'C', 'res.col.delta': 'Δ vs {0}', 'res.col.seed': 'Semilla', 'res.col.fold': 'Fold',
        'res.ds.note': 'Media de las 25 evaluaciones (5 folds × 5 semillas); en acierto, ± la desviación típica de las 25. n: atributos, N: instancias, C: clases. El mejor valor de cada fila, en negrita. n/e: A2DE no es ejecutable. Δ = BoostA2DE − rival. El CLC es comparable dentro del mismo orden (AODE con BoostAODE, A2DE con BoostA2DE).',
        'res.ds.foldsNote': 'Acierto en el fold de test. Las particiones son las mismas para todos los clasificadores (misma semilla, misma partición), así que la comparación es pareada por fold. La exportación contiene todos los clasificadores, incluidas las variantes de la ablación.',
        'res.page': '{0}–{1} de {2}', 'res.prev': 'Anterior', 'res.next': 'Siguiente'
    }
});

const state = { tab: 'summary', metric: 'acc', series: 'S4', band: 'all', search: '', sort: 'n', dir: 1, page: 1, pageSize: 50 };
const T = (k, ...a) => i18n.t(k, ...a);
const chip = s => `<span class="clf clf--${s}">${SERIES[s].name}</span>`;
const th = (label, num = true) => `<th${num ? ' class="num"' : ''}>${label}</th>`;
const td = (v, cls = 'num') => `<td class="${cls}">${v}</td>`;
const table = (head, body) => `<table class="data-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;

/* --------------------------------------------------------------------------
   Tables of the report
   -------------------------------------------------------------------------- */
function renderSummary() {
    const a = AppData.analysis;
    const body = AppData.obs.main.map(s => {
        const r = a.resumen[s];
        return `<tr><td>${chip(s)}</td>${td(fmt(r.acc38))}${td(r.acc40 == null ? '—' : fmt(r.acc40))}${td(fmt(r.rank38, 3))}
            ${td(fmt(r.T_mean, 1))}${td(fmtBig(r.cells_mean))}${td(fmt(r.T_rel, 4))}${td(r.datasets)}</tr>`;
    }).join('');
    document.getElementById('tbl-summary').innerHTML = table(
        th(T('common.classifier'), false) + ['acc38', 'acc40', 'rank38', 'T', 'cells', 'Trel', 'datasets'].map(k => th(T('res.col.' + k))).join(''), body);
}

function renderPairwise() {
    const a = AppData.analysis;
    let body = AppData.obs.pairwise_order.map(s => {
        const p = a.pares[s];
        return `<tr><td>${T('res.pair.vs', chip(s))} <span class="badge badge-neutral">${p.rq}</span></td>${td(p.m)}${td(fmtSigned(p.d_mean), 'num ' + diffClass(p.d_mean))}
            ${td(`${fmtSigned(p.hl)} [${fmtSigned(p.ci[0])}; ${fmtSigned(p.ci[1])}]`)}
            <td class="num">${wtl(p.wde)}${wtlBar(p.wde)}</td>${td(fmt(p.wilcoxon.W, 1))}${td(fmtP(p.wilcoxon.p))}
            ${td(fmtP(p.wilcoxon.p_holm))}<td>${sigBadge(p.wilcoxon.p_holm)}</td>${td(fmt(p.r, 3))}</tr>`;
    }).join('');
    const ni = a.pares.S2.no_inferioridad;
    body += `<tr><td>${T('res.pair.noninf')}</td>${td(ni.m)}<td></td><td></td><td></td>${td(fmt(ni.W, 1))}
        ${td(fmtP(ni.p) + ' (' + T('res.pair.onesided') + ')')}<td class="num">—</td><td>${sigBadge(ni.p)}</td><td></td></tr>`;
    document.getElementById('tbl-pairwise').innerHTML = table(
        th(T('res.col.comparison'), false) + th(T('res.col.m')) + th(T('res.col.dmean')) + th(T('res.col.hl')) + th(T('common.wtl')) +
        th(T('res.col.W')) + th(T('res.col.p')) + th(T('res.col.pholm')) + th(T('common.sig'), false) + th(T('res.col.r')), body);

    const bayes = AppData.obs.pairwise_order.map(s => {
        const b = a.pares[s].bayes;
        return `<tr><td>${T('res.pair.vs', chip(s))}</td>${td(fmt(b.p_mejor, 3))}${td(fmt(b.p_equiv, 3))}${td(fmt(b.p_peor, 3))}
            <td><div class="prob-bar"><div class="p-better" style="width:${100 * b.p_mejor}%"></div><div class="p-rope" style="width:${100 * b.p_equiv}%"></div><div class="p-worse" style="width:${100 * b.p_peor}%"></div></div></td>
            <td>${T('res.reading.' + b.lectura)}</td></tr>`;
    }).join('');
    document.getElementById('tbl-bayes').innerHTML = table(
        th(T('res.col.comparison'), false) + th(T('res.col.pbetter')) + th(T('res.col.pequiv')) + th(T('res.col.pworse')) +
        th(T('res.col.posterior'), false) + th(T('res.col.reading'), false), bayes);
    document.querySelector('[data-i18n-html="res.pair.bayesNote"]').innerHTML =
        T('res.pair.bayesNote', fmtInt(a.parametros.bayes_muestras));
}

function renderCLC() {
    const a = AppData.analysis;
    const body = ALPHAS.map(al => {
        const c = a.clc[al];
        return `<tr>${td(fmt(Number(al), 1))}${td(fmtSigned(c.d_mean), 'num ' + diffClass(c.d_mean))}<td class="num">${wtl(c.wde)}${wtlBar(c.wde)}</td>
            ${td(fmt(c.wilcoxon.W, 1))}${td(fmtP(c.wilcoxon.p))}<td>${sigBadge(c.wilcoxon.p)}</td></tr>`;
    }).join('');
    document.getElementById('tbl-clc').innerHTML = table(
        th('α') + th(T('res.col.dmean')) + th(T('common.wtl')) + th(T('res.col.W')) + th(T('res.col.p')) + th(T('common.sig'), false), body);
    const be = Object.entries(a.clc.break_even).filter(([, v]) => v !== null).sort((x, y) => x[1] - y[1]);
    const vals = be.map(x => x[1]);
    const median = vals.length % 2 ? vals[(vals.length - 1) / 2] : (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2;
    document.getElementById('clc-breakeven').innerHTML = T('res.clc.breakeven', be.length, Object.keys(a.clc.break_even).length,
        fmt(median), fmt(vals[0]), fmt(vals[vals.length - 1]), be.map(([d, v]) => `<code>${d}</code> ${fmt(v)}`).join(', '));
}

function renderFriedman() {
    const a = AppData.analysis;
    document.getElementById('tbl-friedman').innerHTML = ['k4_38', 'k3_40', 'k4_40_sensibilidad'].map(key => {
        const f = a.friedman[key];
        const body = f.series.map((s, i) => {
            const ph = f.posthoc[s];
            return `<tr><td>${chip(s)}</td>${td(fmt(f.ranks_mean[i], 3))}` + (ph
                ? `${td(fmt(ph.z, 3))}${td(fmtP(ph.p))}${td(fmtP(ph.p_holm))}<td>${sigBadge(ph.p_holm)}</td>`
                : `<td class="num" colspan="4"><em>${T('res.fried.control')}</em></td>`) + '</tr>';
        }).join('');
        return `<h4 class="mt-md mb-sm">${T('res.fried.' + key)}</h4>
            <p class="stat-line">χ²<sub>F</sub> = <strong>${fmt(f.chi2, 3)}</strong> (p = ${fmtP(f.p_chi2)}) · F<sub>F</sub> = <strong>${fmt(f.FF, 3)}</strong>
                ${T('res.fried.df', f.df[0], f.df[1])} (p = ${fmtP(f.p_FF)}) ${sigBadge(f.p_FF)}${f.cd ? ' · ' + T('res.fried.cd', fmt(f.cd, 3)) : ''}</p>
            <div class="table-wrapper">${table(th(T('common.classifier'), false) + th(T('res.col.rank')) + th(T('res.col.z')) + th(T('res.col.p')) +
                th(T('res.col.pholm')) + th(T('common.sig'), false), body)}</div>`;
    }).join('');
}

function renderBands() {
    const a = AppData.analysis;
    const body = AppData.obs.pairwise_order.map(s => ['A', 'B'].map((b, i) => {
        const x = a.bandas[s][b];
        return `<tr>${i === 0 ? `<td rowspan="2">${T('res.pair.vs', chip(s))}</td>` : ''}<td>${b}</td>${td(x.m)}
            ${td(fmtSigned(x.d_mean), 'num ' + diffClass(x.d_mean))}<td class="num">${wtl(x.wde)}${wtlBar(x.wde)}</td>${td(fmtP(x.wilcoxon.p))}
            <td>${sigBadge(x.wilcoxon.p)}</td>${i === 0 ? `<td class="num" rowspan="2">${fmtP(a.bandas[s].mann_whitney_p)}</td>` : ''}</tr>`;
    }).join('')).join('');
    document.getElementById('tbl-bands').innerHTML = table(
        th(T('res.col.comparison'), false) + th(T('common.band'), false) + th(T('res.col.m')) + th(T('res.col.dmean')) +
        th(T('common.wtl')) + th(T('res.col.p')) + th(T('common.sig'), false) + th(T('res.col.mw')), body);
    const sp = a.bandas.spearman_compresion_n;
    document.getElementById('bands-note').innerHTML = T('res.bands.note', fmt(sp.rho, 3), fmtP(sp.p), sp.m);
}

function renderTimes() {
    const a = AppData.analysis;
    const body = AppData.obs.main.map(s => {
        const x = a.tiempos[s];
        return `<tr><td>${chip(s)}</td>${td(Object.keys(AppData.obs.series[s].datasets).length)}${td(fmtTime(x.train_mean))}${td(fmtTime(x.train_median))}
            ${td(fmtTime(x.test_mean))}${td(fmtTime(x.test_median))}${td(fmt(x.ratio_train_vs_S4_median, 3))}</tr>`;
    }).join('');
    document.getElementById('tbl-times').innerHTML = table(
        th(T('common.classifier'), false) + th(T('res.col.datasets')) + th(T('res.col.trainMean')) + th(T('res.col.median')) +
        th(T('res.col.testMean')) + th(T('res.col.median')) + th(T('res.col.ratio')), body);
}

function renderComplementary() {
    const c = AppData.analysis.complementarias;
    const body = AppData.obs.main.map(s => {
        const x = c.por_clasificador[s];
        const v = k => td(x[k] == null ? '—' : fmt(x[k]));
        return `<tr><td>${chip(s)}</td>${v('acc_comunes')}${v('f1_macro_comunes')}${v('bal_acc_comunes')}${v('acc_todos')}${v('f1_macro_todos')}${v('bal_acc_todos')}</tr>`;
    }).join('');
    document.getElementById('tbl-comp').innerHTML = table(th(T('common.classifier'), false) +
        ['acc', 'f1', 'bal'].map(k => th((k === 'acc' ? 'acc' : T('res.col.' + k)) + ' (38)')).join('') +
        ['acc', 'f1', 'bal'].map(k => th((k === 'acc' ? 'acc' : T('res.col.' + k)) + ' (40)')).join(''), body);
    const rows = c.desbalanceados.comparaciones.map(x => `<tr><td><code>${x.dataset}</code></td>${td(AppData.datasets[x.dataset].C)}${td(fmt(x.ir, 1))}
        <td>${chip(x.rival)}</td>${td(fmtSigned(x.d_acc), 'num ' + diffClass(x.d_acc))}${td(fmtSigned(x.d_f1_macro), 'num ' + diffClass(x.d_f1_macro))}
        ${td(fmtSigned(x.d_acierto_balanceado), 'num ' + diffClass(x.d_acierto_balanceado))}
        <td>${x.se_comenta ? `<span class="badge badge-warning">${T('common.yes')}</span>` : `<span class="badge badge-neutral">${T('common.no')}</span>`}</td></tr>`).join('');
    document.getElementById('tbl-imbalanced').innerHTML = table(th(T('common.dataset'), false) + th(T('res.col.C')) + th('IR') + th(T('res.col.rival'), false) +
        th(T('res.col.dacc')) + th(T('res.col.df1')) + th(T('res.col.dbal')) + th(T('res.col.flag'), false), rows);
}

/* --------------------------------------------------------------------------
   Table by dataset and by fold
   -------------------------------------------------------------------------- */
const METRICS = {
    acc: { fmt: v => fmt(v), best: 'max', delta: true },
    f1: { fmt: v => fmt(v), best: 'max', delta: true },
    bal: { fmt: v => fmt(v), best: 'max', delta: true },
    T: { fmt: v => fmt(v, 1), best: 'min' },
    T_rel: { fmt: v => fmt(v, 4), best: 'min' },
    cells: { fmt: v => fmtBig(v), best: 'min' },
    train: { fmt: v => fmtTime(v), best: 'min' },
    test: { fmt: v => fmtTime(v), best: 'min' }
};
ALPHAS.slice(0, 5).forEach(al => { METRICS['clc' + al] = { fmt: v => fmt(v), best: 'max', delta: true, alpha: Number(al) }; });

function metricValue(o, key) {
    if (!o) return null;
    const m = METRICS[key];
    return m.alpha !== undefined ? clc(o, m.alpha) : o[key];
}
function metricLabel(key) {
    return METRICS[key].alpha !== undefined ? T('res.m.clc', fmt(METRICS[key].alpha, 1)) : T('res.m.' + key);
}

function datasetRows() {
    const main = AppData.obs.main;
    let rows = AppData.names(state.band).filter(d => !state.search || d.toLowerCase().includes(state.search)).map(d => {
        const ds = AppData.datasets[d];
        const vals = {};
        main.forEach(s => { vals[s] = metricValue(AppData.get(s, d), state.metric); });
        return { d, band: ds.band, n: ds.n, N: ds.N, C: ds.C, vals };
    });
    const key = state.sort;
    const val = r => key in r ? r[key] : key.startsWith('d') ? delta(r, key.slice(1)) : r.vals[key];
    rows.sort((x, y) => {
        const a = val(x), b = val(y);
        if (a === null || a === undefined) return 1;
        if (b === null || b === undefined) return -1;
        return (typeof a === 'string' ? a.localeCompare(b) : a - b) * state.dir;
    });
    return rows;
}
function delta(r, rival) {
    return r.vals.S4 === null || r.vals[rival] === null ? null : r.vals.S4 - r.vals[rival];
}

function renderDatasetTable() {
    const main = AppData.obs.main;
    const m = METRICS[state.metric];
    const rows = datasetRows();
    const sortTh = (key, label, num = true) =>
        `<th data-sort="${key}" class="${num ? 'num ' : ''}${state.sort === key ? (state.dir > 0 ? 'sorted-asc' : 'sorted-desc') : ''}">${label}</th>`;
    const head = sortTh('d', T('common.dataset'), false) + sortTh('band', T('common.band'), false) + sortTh('n', T('res.col.n')) +
        sortTh('N', T('res.col.N')) + sortTh('C', T('res.col.C')) + main.map(s => sortTh(s, chip(s))).join('') +
        (m.delta ? AppData.obs.pairwise_order.map(s => sortTh('d' + s, T('res.col.delta', SERIES[s].name))).join('') : '');
    const body = rows.map(r => {
        const present = main.map(s => r.vals[s]).filter(v => v !== null);
        const best = m.best === 'max' ? Math.max(...present) : Math.min(...present);
        const cells = main.map(s => {
            const v = r.vals[s];
            if (v === null) {
                return `<td class="num ne" title="${T('common.neTitle', AppData.obs.not_executable_a2de[r.d] || '')}">${T('common.ne')}</td>`;
            }
            const o = AppData.get(s, r.d);
            const extra = state.metric === 'acc' ? ` <span class="text-muted">± ${fmt(o.std)}</span>` : '';
            return `<td class="num${Math.abs(v - best) < 1e-12 ? ' best' : ''}">${m.fmt(v)}${extra}</td>`;
        }).join('');
        const deltas = m.delta ? AppData.obs.pairwise_order.map(s => {
            const dv = delta(r, s);
            return td(dv === null ? '—' : fmtSigned(dv), 'num ' + diffClass(dv));
        }).join('') : '';
        return `<tr><td><code>${r.d}</code></td><td>${r.band}</td>${td(fmtInt(r.n))}${td(fmtInt(r.N))}${td(r.C)}${cells}${deltas}</tr>`;
    }).join('');
    document.getElementById('tbl-datasets').innerHTML = table(head, body);
    document.getElementById('ds-pagination').innerHTML = '';
    document.getElementById('ds-note').innerHTML = T('res.ds.note');
    document.querySelectorAll('#tbl-datasets th[data-sort]').forEach(el => el.addEventListener('click', () => {
        if (state.sort === el.dataset.sort) state.dir = -state.dir;
        else { state.sort = el.dataset.sort; state.dir = 1; }
        renderDatasetTable();
    }));
}

function foldRows(series) {
    const seeds = AppData.manifest.environment.seeds[0];
    const rows = [];
    AppData.names(state.band).filter(d => !state.search || d.toLowerCase().includes(state.search)).forEach(d => {
        const o = AppData.get(series, d);
        if (!o) return;
        o.scores.forEach((v, i) => rows.push({ d, seed: seeds[Math.floor(i / 5)], fold: i % 5 + 1, v }));
    });
    return rows;
}

function renderFoldTable() {
    const rows = foldRows(state.series);
    const pages = Math.max(1, Math.ceil(rows.length / state.pageSize));
    state.page = Math.min(state.page, pages);
    const from = (state.page - 1) * state.pageSize;
    const body = rows.slice(from, from + state.pageSize).map(r =>
        `<tr><td><code>${r.d}</code></td><td>${AppData.datasets[r.d].band}</td>${td(r.seed)}${td(r.fold)}${td(fmt(r.v, 6))}</tr>`).join('');
    document.getElementById('tbl-datasets').innerHTML = table(
        th(T('common.dataset'), false) + th(T('common.band'), false) + th(T('res.col.seed')) + th(T('res.col.fold')) + th(T('common.accuracy')), body);
    document.getElementById('ds-pagination').innerHTML = `<div class="pagination">
        <button class="pagination-btn" id="pg-prev" ${state.page <= 1 ? 'disabled' : ''}>${T('res.prev')}</button>
        <span class="text-secondary text-sm" style="padding:0 12px">${T('res.page', rows.length ? from + 1 : 0, Math.min(from + state.pageSize, rows.length), fmtInt(rows.length))}</span>
        <button class="pagination-btn" id="pg-next" ${state.page >= pages ? 'disabled' : ''}>${T('res.next')}</button></div>`;
    document.getElementById('pg-prev').addEventListener('click', () => { state.page--; renderFoldTable(); });
    document.getElementById('pg-next').addEventListener('click', () => { state.page++; renderFoldTable(); });
    document.getElementById('ds-note').innerHTML = T('res.ds.foldsNote');
}

function renderDatasets() {
    document.getElementById('ctl-metric').style.display = state.tab === 'summary' ? 'flex' : 'none';
    document.getElementById('ctl-series').style.display = state.tab === 'folds' ? 'flex' : 'none';
    document.getElementById('metric-select').innerHTML = Object.keys(METRICS).map(k =>
        `<option value="${k}"${k === state.metric ? ' selected' : ''}>${metricLabel(k)}</option>`).join('');
    document.getElementById('series-select').innerHTML = Object.keys(SERIES).map(s =>
        `<option value="${s}"${s === state.series ? ' selected' : ''}>${s < 'S5' ? SERIES[s].name : 'BoostA2DE ' + SERIES[s].name}</option>`).join('');
    if (state.tab === 'summary') renderDatasetTable(); else renderFoldTable();
}

function exportCSV() {
    if (state.tab === 'summary') {
        const main = AppData.obs.main;
        const rows = [['dataset', 'band', 'n', 'N', 'C', ...main.map(s => SERIES[s].name)]];
        datasetRows().forEach(r => rows.push([r.d, r.band, r.n, r.N, r.C, ...main.map(s => r.vals[s] === null ? '' : r.vals[s])]));
        downloadCSV(rows, `boosta2de_${state.metric}.csv`);
    } else {
        const rows = [['series', 'classifier', 'dataset', 'band', 'seed', 'fold', 'accuracy']];
        Object.keys(SERIES).forEach(s => foldRows(s).forEach(r =>
            rows.push([s, s < 'S5' ? SERIES[s].name : 'BoostA2DE ' + SERIES[s].name, r.d, AppData.datasets[r.d].band, r.seed, r.fold, r.v])));
        downloadCSV(rows, 'boosta2de_folds.csv');
    }
}

/* --------------------------------------------------------------------------
   Initialization
   -------------------------------------------------------------------------- */
function renderResults() {
    document.getElementById('res-subnav').innerHTML = ['summary', 'pairwise', 'clc', 'friedman', 'bands', 'times', 'complementary', 'datasets']
        .map(id => `<a href="#${id}">${T('res.nav.' + id)}</a>`).join('');
    renderSummary();
    renderPairwise();
    renderCLC();
    renderFriedman();
    renderBands();
    renderTimes();
    renderComplementary();
    renderDatasets();
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab-item').forEach(tab => tab.addEventListener('click', () => {
        document.querySelectorAll('.tab-item').forEach(x => x.classList.toggle('active', x === tab));
        state.tab = tab.dataset.tab;
        state.page = 1;
        renderDatasets();
    }));
    document.getElementById('metric-select').addEventListener('change', e => { state.metric = e.target.value; renderDatasets(); });
    document.getElementById('series-select').addEventListener('change', e => { state.series = e.target.value; state.page = 1; renderDatasets(); });
    document.querySelectorAll('input[name="band"]').forEach(r => r.addEventListener('change', e => { state.band = e.target.value; state.page = 1; renderDatasets(); }));
    let timer = null;
    document.getElementById('search-input').addEventListener('input', e => {
        clearTimeout(timer);
        timer = setTimeout(() => { state.search = e.target.value.toLowerCase().trim(); state.page = 1; renderDatasets(); }, 250);
    });
    document.getElementById('export-csv').addEventListener('click', exportCSV);
    startPage(renderResults).then(() => {
        if (location.hash) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
    });
});
