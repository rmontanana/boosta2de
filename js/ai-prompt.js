/* AI Query page: builds a prompt with the data of the study, to paste into an AI assistant. */
i18n.add({
    en: {
        'ai.header': 'AI Query', 'ai.subtitle': 'Build a prompt with the data of the study and paste it into the assistant you prefer',
        'ai.detail': 'Level of detail', 'ai.basic': 'Basic', 'ai.basicDesc': 'Design and the summary tables with every test',
        'ai.detailed': 'Detailed', 'ai.detailedDesc': 'Adds the four classifiers by dataset: accuracy, sub-models and cells',
        'ai.complete': 'Complete', 'ai.completeDesc': 'Adds the ablation by dataset, macro F1, balanced accuracy and times',
        'ai.format': 'Format of the tables by dataset', 'ai.fmtText': 'Text', 'ai.question': 'Your question',
        'ai.questionPh': 'Write your question, or pick one of the suggestions...',
        'ai.info': 'Nothing is sent anywhere: the prompt is built in your browser and you copy it. The numbers are the ones of the tables of this site.',
        'ai.prompt': 'Prompt', 'ai.copy': 'Copy', 'ai.copied': 'Copied', 'ai.tokens': '≈ {0} tokens',
        'ai.q1': 'Does BoostA2DE match the accuracy of A2DE? Answer RQ1 using the tests of the plan.',
        'ai.q2': 'Is the second superparent worth its cost over BoostAODE? Discuss accuracy against size in cells.',
        'ai.q3': 'What does the ablation say about the pair-selection criterion and the boosting weights?',
        'ai.q4': 'On which datasets does BoostA2DE lose against each rival, and what do they have in common?',
        'ai.q5': 'Write a results paragraph for a paper, with the caveats that the design requires.'
    },
    es: {
        'ai.header': 'Consulta IA', 'ai.subtitle': 'Construye un prompt con los datos del estudio y pégalo en el asistente que prefieras',
        'ai.detail': 'Nivel de detalle', 'ai.basic': 'Básico', 'ai.basicDesc': 'El diseño y las tablas resumen con todos los tests',
        'ai.detailed': 'Detallado', 'ai.detailedDesc': 'Añade los cuatro clasificadores por dataset: acierto, submodelos y celdas',
        'ai.complete': 'Completo', 'ai.completeDesc': 'Añade la ablación por dataset, F1 macro, acierto balanceado y tiempos',
        'ai.format': 'Formato de las tablas por dataset', 'ai.fmtText': 'Texto', 'ai.question': 'Tu pregunta',
        'ai.questionPh': 'Escribe tu pregunta o elige una de las sugerencias...',
        'ai.info': 'No se envía nada a ningún sitio: el prompt se construye en tu navegador y lo copias tú. Los números son los de las tablas de este sitio.',
        'ai.prompt': 'Prompt', 'ai.copy': 'Copiar', 'ai.copied': 'Copiado', 'ai.tokens': '≈ {0} tokens',
        'ai.q1': '¿Iguala BoostA2DE el acierto de A2DE? Responde a RQ1 con los tests del plan.',
        'ai.q2': '¿Compensa el segundo superpadre su coste frente a BoostAODE? Discute el acierto frente al tamaño en celdas.',
        'ai.q3': '¿Qué dice la ablación sobre el criterio de selección de pares y los pesos del boosting?',
        'ai.q4': '¿En qué datasets pierde BoostA2DE frente a cada rival y qué tienen en común?',
        'ai.q5': 'Redacta un párrafo de resultados para un artículo, con las cautelas que exige el diseño.'
    }
});

const aiState = { detail: 'detailed', format: 'text', question: '' };
const es = () => i18n.getLang() === 'es';
const L = (en, sp) => (es() ? sp : en);
const r4 = v => (v === null || v === undefined ? '' : Number(v).toFixed(4));
const rp = p => (p === null || p === undefined ? '' : p < 1e-4 ? p.toExponential(2) : p.toFixed(4));
const sName = s => (s < 'S5' ? SERIES[s].name : 'BoostA2DE ' + SERIES[s].name);

/** rows (array of arrays, first is the header) as a Markdown table, CSV or JSON. */
function emit(rows, format = 'text') {
    if (format === 'csv') return '```csv\n' + rows.map(r => r.join(',')).join('\n') + '\n```';
    if (format === 'json') {
        const [head, ...body] = rows;
        return '```json\n' + JSON.stringify(body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] === '' ? null : isNaN(r[i]) ? r[i] : Number(r[i])])))) + '\n```';
    }
    const [head, ...body] = rows;
    return [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...body.map(r => `| ${r.join(' | ')} |`)].join('\n');
}

function contextSection() {
    return L(
`# BoostA2DE experimental study

You are given the design and the results of an experimental study. Answer the question at the end using only these data; say so when the data do not support a conclusion.

## Design
- Four Bayesian network classifiers: AODE (n one-superparent sub-models, uniform vote), A2DE (C(n,2) two-superparent sub-models, uniform vote), BoostAODE (boosting selects T <= n one-superparent sub-models) and BoostA2DE, the proposed method (boosting selects T <= C(n,2) two-superparent sub-models). Default hyperparameters, no tuning.
- 40 OpenML datasets, 20 per band of dimensionality: A (30-99 attributes) and B (100-1000). A2DE cannot be run on har and isolet (about 3 TB and 10 TB of memory): comparisons with A2DE use 38 datasets.
- Stratified 5-fold cross-validation repeated with 5 seeds; same partitions for every classifier. The observation of a (classifier, dataset) is the mean of the 25 evaluations; the dataset is the unit of every test.
- Numeric attributes discretised with equal-frequency intervals (max(3, floor(ln N)) intervals), fitted on the training fold only.
- Measures: accuracy (main); T = number of sub-models; T/T_max with T_max = n (one superparent) or C(n,2) (two); cells = entries of the probability tables (size comparable across orders); CLC_alpha = alpha*accuracy + (1-alpha)*(1 - T/T_max).
- The analysis plan was frozen before the execution: two-sided Wilcoxon signed-rank tests at 0.05 with Holm correction over the three paired comparisons; a non-inferiority test against A2DE with margin 0.01; Bayesian signed-rank test with ROPE +-0.01 (reading threshold 0.95); Friedman with Iman-Davenport and Holm post hoc with BoostA2DE as control. Confirmatory comparisons: against A2DE (RQ1) and against BoostAODE (RQ2). Bands and times are exploratory or descriptive.
- Times were measured on one node shared by the concurrent tasks of the experiment: comparable between models, not times on an idle machine.`,
`# Estudio experimental de BoostA2DE

Se te dan el diseño y los resultados de un estudio experimental. Responde a la pregunta del final usando solo estos datos; di cuándo los datos no sostienen una conclusión.

## Diseño
- Cuatro clasificadores de redes bayesianas: AODE (n submodelos de un superpadre, voto uniforme), A2DE (C(n,2) submodelos de dos superpadres, voto uniforme), BoostAODE (el boosting elige T <= n submodelos de un superpadre) y BoostA2DE, el método propuesto (el boosting elige T <= C(n,2) submodelos de dos superpadres). Hiperparámetros por defecto, sin ajuste.
- 40 datasets de OpenML, 20 por banda de dimensionalidad: A (30-99 atributos) y B (100-1000). A2DE no se puede ejecutar en har ni en isolet (unos 3 TB y 10 TB de memoria): las comparaciones con A2DE usan 38 datasets.
- Validación cruzada estratificada de 5 particiones repetida con 5 semillas; mismas particiones para todos los clasificadores. La observación de un par (clasificador, dataset) es la media de las 25 evaluaciones; el dataset es la unidad de todos los tests.
- Atributos numéricos discretizados en intervalos de igual frecuencia (max(3, floor(ln N)) intervalos), ajustados solo en el fold de entrenamiento.
- Medidas: acierto (principal); T = número de submodelos; T/T_max con T_max = n (un superpadre) o C(n,2) (dos); celdas = entradas de las tablas de probabilidad (tamaño comparable entre órdenes); CLC_alfa = alfa*acierto + (1-alfa)*(1 - T/T_max).
- El plan de análisis se congeló antes de la ejecución: tests bilaterales de Wilcoxon de rangos con signo al 0,05 con corrección de Holm sobre las tres comparaciones pareadas; un test de no inferioridad frente a A2DE con margen 0,01; test bayesiano de rangos con signo con ROPE +-0,01 (umbral de lectura 0,95); Friedman con Iman-Davenport y post hoc de Holm con BoostA2DE como control. Comparaciones confirmatorias: frente a A2DE (RQ1) y frente a BoostAODE (RQ2). Bandas y tiempos son exploratorios o descriptivos.
- Los tiempos se midieron en un nodo compartido por las tareas concurrentes del experimento: comparables entre modelos, no tiempos en máquina vacía.`);
}

function summarySections() {
    const a = AppData.analysis, out = [];
    out.push('## ' + L('Summary by classifier', 'Resumen por clasificador'));
    out.push(emit([['classifier', 'acc_38', 'acc_40', 'mean_rank_38', 'mean_T', 'mean_cells', 'T_over_Tmax', 'train_s_median', 'test_s_median'],
        ...AppData.obs.main.map(s => { const r = a.resumen[s], t = a.tiempos[s];
            return [SERIES[s].name, r4(r.acc38), r4(r.acc40), r.rank38.toFixed(3), r.T_mean.toFixed(1), r.cells_mean.toExponential(2), r4(r.T_rel), t.train_median.toFixed(3), t.test_median.toFixed(3)]; })]));
    out.push('## ' + L('Paired comparisons in accuracy (d = BoostA2DE - rival)', 'Comparaciones pareadas en acierto (d = BoostA2DE - rival)'));
    out.push(emit([['rival', 'RQ', 'm', 'mean_d', 'HL', 'CI95_low', 'CI95_high', 'wins', 'ties', 'losses', 'W', 'p', 'p_holm', 'r', 'P_better', 'P_equiv', 'P_worse'],
        ...AppData.obs.pairwise_order.map(s => { const p = a.pares[s];
            return [SERIES[s].name, p.rq, p.m, r4(p.d_mean), r4(p.hl), r4(p.ci[0]), r4(p.ci[1]), ...p.wde, p.wilcoxon.W, rp(p.wilcoxon.p), rp(p.wilcoxon.p_holm), p.r.toFixed(3),
                p.bayes.p_mejor.toFixed(3), p.bayes.p_equiv.toFixed(3), p.bayes.p_peor.toFixed(3)]; })]));
    const ni = a.pares.S2.no_inferioridad;
    out.push(L(`Non-inferiority against A2DE (one-sided Wilcoxon on d + 0.01, m = ${ni.m}): W = ${ni.W}, p = ${rp(ni.p)}.`,
        `No inferioridad frente a A2DE (Wilcoxon unilateral sobre d + 0,01, m = ${ni.m}): W = ${ni.W}, p = ${rp(ni.p)}.`));
    out.push('## ' + L('CLC_alpha: BoostA2DE against A2DE (38 datasets)', 'CLC_alfa: BoostA2DE frente a A2DE (38 datasets)'));
    out.push(emit([['alpha', 'mean_d', 'wins', 'ties', 'losses', 'p'], ...ALPHAS.map(al => [al, r4(a.clc[al].d_mean), ...a.clc[al].wde, rp(a.clc[al].wilcoxon.p)])]));
    const be = Object.entries(a.clc.break_even).filter(x => x[1] !== null).map(([d, v]) => `${d} ${r4(v)}`).join(', ');
    out.push(L(`Break-even alpha (datasets where A2DE is more accurate): ${be}.`, `Alfa de equilibrio (datasets donde A2DE acierta más): ${be}.`));
    out.push('## Friedman');
    ['k4_38', 'k3_40', 'k4_40_sensibilidad'].forEach(k => { const f = a.friedman[k];
        out.push(`${k}: N = ${f.N}, k = ${f.k}, chi2 = ${f.chi2.toFixed(3)} (p = ${rp(f.p_chi2)}), F_F = ${f.FF.toFixed(3)} (p = ${rp(f.p_FF)})`);
        out.push(emit([['classifier', 'mean_rank', 'z', 'p', 'p_holm'], ...f.series.map((s, i) => { const ph = f.posthoc[s];
            return [SERIES[s].name, f.ranks_mean[i].toFixed(3), ph ? ph.z.toFixed(3) : 'control', ph ? rp(ph.p) : '', ph ? rp(ph.p_holm) : '']; })])); });
    out.push('## ' + L('Bands (exploratory)', 'Bandas (exploratorio)'));
    out.push(emit([['rival', 'band', 'm', 'mean_d', 'wins', 'ties', 'losses', 'p', 'mann_whitney_p_A_vs_B'],
        ...AppData.obs.pairwise_order.flatMap(s => ['A', 'B'].map(b => { const x = a.bandas[s][b];
            return [SERIES[s].name, b, x.m, r4(x.d_mean), ...x.wde, rp(x.wilcoxon.p), rp(a.bandas[s].mann_whitney_p)]; }))]));
    const sp = a.bandas.spearman_compresion_n;
    out.push(L(`Spearman correlation between T/C(n,2) of BoostA2DE and n: rho = ${sp.rho.toFixed(3)} (p = ${rp(sp.p)}).`,
        `Correlación de Spearman entre T/C(n,2) de BoostA2DE y n: rho = ${sp.rho.toFixed(3)} (p = ${rp(sp.p)}).`));
    const ab = a.ablacion, mean = (s, k) => AppData.names().reduce((x, d) => x + AppData.get(s, d)[k], 0) / 40;
    out.push('## ' + L('Ablation of BoostA2DE (40 datasets; control: beta = 1)', 'Ablación de BoostA2DE (40 datasets; control: beta = 1)'));
    out.push(L('beta weighs the joint term of the pair-selection score (0: marginal relevances only; 1: joint relevance, default; 5: mostly synergy). order=rand tries the pairs at random. weightless removes the AdaBoost weights (uniform instance weights and votes).',
        'beta pondera el término conjunto de la puntuación de pares (0: solo relevancias marginales; 1: relevancia conjunta, por defecto; 5: sobre todo sinergia). order=rand prueba los pares al azar. weightless quita los pesos de AdaBoost (pesos de instancia y votos uniformes).'));
    out.push(emit([['variant', 'mean_acc', 'rank_acc', 'p_holm_acc', 'mean_T', 'rank_T', 'p_holm_T'], ...ab.acc.series.map((s, i) =>
        [s === 'S4' ? 'beta=1 (control)' : SERIES[s].name.replace(/ /g, ''), r4(mean(s, 'acc')), ab.acc.ranks_mean[i].toFixed(3), ab.acc.posthoc[s] ? rp(ab.acc.posthoc[s].p_holm) : '',
            mean(s, 'T').toFixed(1), ab.T.ranks_mean[i].toFixed(3), ab.T.posthoc[s] ? rp(ab.T.posthoc[s].p_holm) : ''])]));
    const w = ab.weightless_vs_a2de;
    out.push(`Friedman acc: F_F = ${ab.acc.FF.toFixed(3)} (p = ${rp(ab.acc.p_FF)}); T: F_F = ${ab.T.FF.toFixed(3)} (p = ${rp(ab.T.p_FF)}). ` +
        L(`weightless against A2DE (38): mean d = ${r4(w.d_mean)}, W/T/L ${w.wde.join('/')}, p = ${rp(w.wilcoxon.p)}.`, `weightless frente a A2DE (38): d media = ${r4(w.d_mean)}, V/E/D ${w.wde.join('/')}, p = ${rp(w.wilcoxon.p)}.`));
    return out;
}

function datasetSections(complete) {
    const out = [], main = AppData.obs.main, names = AppData.names();
    const v = (s, d, k, f) => { const o = AppData.get(s, d); return o ? f(o[k]) : ''; };
    const short = { S1: 'AODE', S2: 'A2DE', S3: 'BoostAODE', S4: 'BoostA2DE' };
    out.push('## ' + L('By dataset (mean of 25 evaluations; empty = A2DE not executable)', 'Por dataset (media de 25 evaluaciones; vacío = A2DE no ejecutable)'));
    out.push(emit([['dataset', 'band', 'n', 'N', 'C', 'IR', ...main.map(s => 'acc_' + short[s]), ...main.map(s => 'T_' + short[s]), ...main.map(s => 'cells_' + short[s])],
        ...names.map(d => { const x = AppData.datasets[d];
            return [d, x.band, x.n, x.N, x.C, x.ir.toFixed(1), ...main.map(s => v(s, d, 'acc', r4)), ...main.map(s => v(s, d, 'T', t => t.toFixed(1))), ...main.map(s => v(s, d, 'cells', c => c.toExponential(2)))]; })], aiState.format));
    if (!complete) return out;
    out.push('## ' + L('Complementary measures and times by dataset', 'Medidas complementarias y tiempos por dataset'));
    out.push(emit([['dataset', ...main.map(s => 'f1_' + short[s]), ...main.map(s => 'balacc_' + short[s]), ...main.map(s => 'train_s_' + short[s]), ...main.map(s => 'test_s_' + short[s])],
        ...names.map(d => [d, ...main.map(s => v(s, d, 'f1', r4)), ...main.map(s => v(s, d, 'bal', r4)), ...main.map(s => v(s, d, 'train', t => t.toFixed(3))), ...main.map(s => v(s, d, 'test', t => t.toFixed(3)))])], aiState.format));
    const abl = AppData.obs.ablation, lab = { S4: 'beta1', S5: 'beta0', S6: 'beta5', S7: 'rand', S8: 'weightless' };
    out.push('## ' + L('Ablation by dataset', 'Ablación por dataset'));
    out.push(emit([['dataset', ...abl.map(s => 'acc_' + lab[s]), ...abl.map(s => 'T_' + lab[s])],
        ...names.map(d => [d, ...abl.map(s => v(s, d, 'acc', r4)), ...abl.map(s => v(s, d, 'T', t => t.toFixed(1)))])], aiState.format));
    return out;
}

function buildPrompt() {
    const parts = [contextSection(), ...summarySections()];
    if (aiState.detail !== 'basic') parts.push(...datasetSections(aiState.detail === 'complete'));
    parts.push('## ' + L('Question', 'Pregunta'));
    parts.push(aiState.question || L('[write your question here]', '[escribe aquí tu pregunta]'));
    return parts.join('\n\n');
}

function renderAI() {
    document.getElementById('ai-chips').innerHTML = [1, 2, 3, 4, 5].map(i => `<button data-q="${i}">${i18n.t('ai.q' + i)}</button>`).join('');
    document.querySelectorAll('#ai-chips button').forEach(b => b.addEventListener('click', () => {
        aiState.question = i18n.t('ai.q' + b.dataset.q);
        document.getElementById('ai-question').value = aiState.question;
        renderAI();
    }));
    const prompt = buildPrompt();
    document.getElementById('ai-output').value = prompt;
    document.getElementById('ai-tokens').textContent = i18n.t('ai.tokens', fmtInt(Math.round(prompt.length / 3.6 / 100) * 100));
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[name="detail"]').forEach(r => r.addEventListener('change', e => { aiState.detail = e.target.value; renderAI(); }));
    document.querySelectorAll('input[name="format"]').forEach(r => r.addEventListener('change', e => { aiState.format = e.target.value; renderAI(); }));
    document.getElementById('ai-question').addEventListener('input', e => { aiState.question = e.target.value.trim(); document.getElementById('ai-output').value = buildPrompt(); });
    document.getElementById('ai-copy').addEventListener('click', async e => {
        const text = document.getElementById('ai-output').value;
        try { await navigator.clipboard.writeText(text); } catch (err) { document.getElementById('ai-output').select(); document.execCommand('copy'); }
        e.target.textContent = i18n.t('ai.copied');
        setTimeout(() => { e.target.textContent = i18n.t('ai.copy'); }, 1500);
    });
    startPage(renderAI);
});
