/* Home page: key figures, the four classifiers, research questions and links. */
i18n.add({
    en: {
        'home.btnResults': 'See the results', 'home.btnDesign': 'Experimental design', 'home.btnReplicate': 'How to replicate',
        'home.statDatasets': 'datasets, {0} evaluations', 'home.statAcc': 'mean accuracy of BoostA2DE (40 datasets)',
        'home.statCompression': 'of the sub-models of A2DE used by BoostA2DE (mean)',
        'home.statWTL': 'wins / ties / losses against A2DE (38 datasets)',
        'home.clfTitle': 'The four classifiers',
        'home.colSub': 'Sub-models', 'home.colSel': 'Selection', 'home.colAcc40': 'Accuracy (40)', 'home.colAcc38': 'Accuracy (38)',
        'home.colRank': 'Mean rank (38)', 'home.colT': 'Mean T', 'home.colRel': 'T / T_max',
        'home.selAll': 'all, uniform vote', 'home.selBoost': 'boosting, weighted vote',
        'home.subS1': 'n SPODE', 'home.subS2': 'C(n,2) SP2DE', 'home.subS3': 'T ≤ n SPODE', 'home.subS4': 'T ≤ C(n,2) SP2DE',
        'home.clfNote': 'Accuracy: mean over the datasets of the mean of the 25 evaluations. A2DE cannot be run on <code>har</code> and <code>isolet</code> (about 3 TB and 10 TB of memory), so the comparisons that include it use 38 datasets. Rank 1 is the best accuracy. T is the number of sub-models in the final ensemble; T_max is n for the one-superparent models and C(n,2) for the two-superparent ones.',
        'home.rqTitle': 'Research questions',
        'home.rqNote': 'The questions, the hypotheses and the statistical procedure were fixed and frozen on 2026-10-31, before any result was seen. See <a class="design-link" href="design.html#analysis">the analysis plan</a>.',
        'home.kind.conf': 'confirmatory', 'home.kind.sec': 'secondary', 'home.kind.abl': 'ablation', 'home.kind.exp': 'exploratory', 'home.kind.desc': 'descriptive',
        'home.rq1': 'Does BoostA2DE match the accuracy of A2DE with a fraction of its sub-models?',
        'home.rq2': 'Does the second superparent add accuracy over BoostAODE, and at what cost in size?',
        'home.rq3': 'How does BoostA2DE compare with AODE?',
        'home.rq4': 'Are there differences among the four classifiers as a whole?',
        'home.rq5': 'What do the pair-selection criterion and the boosting weights contribute?',
        'home.rq6': 'Where does BoostA2DE pay off: medium or high dimensionality?',
        'home.rq7': 'What is its computational cost?',
        'home.exploreTitle': 'Explore',
        'home.link.design': 'The method, the datasets, the validation protocol, the measures and the frozen analysis plan with its amendments.',
        'home.link.results': 'Summary by classifier, paired comparisons, CLC, Friedman tests, bands, times and the full table by dataset and by fold.',
        'home.link.charts': 'Scatter plots, critical-difference diagram, compression, model size, CLC profiles, Bayesian posteriors and times.',
        'home.link.ablation': 'Five configurations of BoostA2DE: the pair-selection criterion (β), random order and boosting without weights.',
        'home.link.answers': 'The answer to each of the seven research questions, with its evidence, its limits and what was observed post hoc.',
        'home.link.replicate': 'Software versions, datasets with checksums, commands for every series, resources needed and the expected output.',
        'home.link.ai': 'Build a prompt with the data of the study to ask an AI assistant about it.',
        'home.dataTitle': 'Data and code. '
    },
    es: {
        'home.btnResults': 'Ver los resultados', 'home.btnDesign': 'Diseño experimental', 'home.btnReplicate': 'Cómo replicarlo',
        'home.statDatasets': 'datasets, {0} evaluaciones', 'home.statAcc': 'acierto medio de BoostA2DE (40 datasets)',
        'home.statCompression': 'de los submodelos de A2DE usa BoostA2DE (media)',
        'home.statWTL': 'victorias / empates / derrotas frente a A2DE (38 datasets)',
        'home.clfTitle': 'Los cuatro clasificadores',
        'home.colSub': 'Submodelos', 'home.colSel': 'Selección', 'home.colAcc40': 'Acierto (40)', 'home.colAcc38': 'Acierto (38)',
        'home.colRank': 'Rango medio (38)', 'home.colT': 'T medio', 'home.colRel': 'T / T_max',
        'home.selAll': 'todos, voto uniforme', 'home.selBoost': 'boosting, voto ponderado',
        'home.subS1': 'n SPODE', 'home.subS2': 'C(n,2) SP2DE', 'home.subS3': 'T ≤ n SPODE', 'home.subS4': 'T ≤ C(n,2) SP2DE',
        'home.clfNote': 'Acierto: media sobre los datasets de la media de las 25 evaluaciones. A2DE no se puede ejecutar en <code>har</code> ni en <code>isolet</code> (unos 3 TB y 10 TB de memoria), así que las comparaciones que lo incluyen usan 38 datasets. El rango 1 es el mejor acierto. T es el número de submodelos del ensemble final; T_max es n en los modelos de un superpadre y C(n,2) en los de dos.',
        'home.rqTitle': 'Preguntas de investigación',
        'home.rqNote': 'Las preguntas, las hipótesis y el procedimiento estadístico se fijaron y congelaron el 2026-10-31, antes de ver ningún resultado. Véase <a class="design-link" href="design.html#analysis">el plan de análisis</a>.',
        'home.kind.conf': 'confirmatoria', 'home.kind.sec': 'secundaria', 'home.kind.abl': 'ablación', 'home.kind.exp': 'exploratoria', 'home.kind.desc': 'descriptiva',
        'home.rq1': '¿Iguala BoostA2DE el acierto de A2DE con una fracción de sus submodelos?',
        'home.rq2': '¿Aporta el segundo superpadre acierto sobre BoostAODE y a qué coste de tamaño?',
        'home.rq3': '¿Cómo se sitúa BoostA2DE frente a AODE?',
        'home.rq4': '¿Hay diferencias entre los cuatro clasificadores en conjunto?',
        'home.rq5': '¿Qué aportan el criterio de selección de pares y los pesos del boosting?',
        'home.rq6': '¿Dónde compensa BoostA2DE: dimensionalidad media o alta?',
        'home.rq7': '¿Cuál es su coste computacional?',
        'home.exploreTitle': 'Explorar',
        'home.link.design': 'El método, los datasets, el protocolo de validación, las medidas y el plan de análisis congelado con sus enmiendas.',
        'home.link.results': 'Resumen por clasificador, comparaciones pareadas, CLC, tests de Friedman, bandas, tiempos y la tabla completa por dataset y por fold.',
        'home.link.charts': 'Dispersión, diagrama de diferencia crítica, compresión, tamaño del modelo, perfiles de CLC, posteriores bayesianas y tiempos.',
        'home.link.ablation': 'Cinco configuraciones de BoostA2DE: el criterio de selección de pares (β), el orden aleatorio y el boosting sin pesos.',
        'home.link.answers': 'La respuesta a cada una de las siete preguntas de investigación, con su evidencia, sus límites y lo observado post hoc.',
        'home.link.replicate': 'Versiones del software, datasets con sumas de comprobación, órdenes de cada serie, recursos necesarios y salida esperada.',
        'home.link.ai': 'Construye un prompt con los datos del estudio para preguntar a un asistente de IA.',
        'home.dataTitle': 'Datos y código. '
    }
});

const RQS = [['RQ1', 'conf'], ['RQ2', 'conf'], ['RQ3', 'sec'], ['RQ4', 'sec'], ['RQ5', 'abl'], ['RQ6', 'exp'], ['RQ7', 'desc']]
    .map(([id, kind]) => [id, kind, 'answers.html#' + id.toLowerCase()]);
const RQ_BADGE = { conf: 'badge-accent', sec: 'badge-info', abl: 'badge-warning', exp: 'badge-neutral', desc: 'badge-neutral' };

function renderHome() {
    const a = AppData.analysis;
    const t = i18n.t;
    const evals = Object.values(AppData.obs.series).reduce((n, s) => n + 25 * Object.keys(s.datasets).length, 0);
    const card = (value, label, cls = '') => `<div class="stat-card ${cls}"><div class="stat-card-content">
        <div class="stat-card-value">${value}</div><div class="stat-card-label">${label}</div></div></div>`;
    document.getElementById('home-stats').innerHTML =
        card(Object.keys(AppData.datasets).length, t('home.statDatasets', fmtInt(evals))) +
        card(fmt(a.resumen.S4.acc40), t('home.statAcc'), 'stat-card--secondary') +
        card(fmt(100 * a.resumen.S4.T_rel, 1) + ' %', t('home.statCompression'), 'stat-card--success') +
        card(wtl(a.pares.S2.wde), t('home.statWTL'), 'stat-card--warning');

    const rows = AppData.obs.main.map(s => {
        const r = a.resumen[s];
        return `<tr><td><span class="clf clf--${s}">${SERIES[s].name}</span></td>
            <td>${t('home.sub' + s)}</td><td>${t(s === 'S1' || s === 'S2' ? 'home.selAll' : 'home.selBoost')}</td>
            <td class="num">${r.acc40 === null || r.acc40 === undefined ? '—' : fmt(r.acc40)}</td><td class="num">${fmt(r.acc38)}</td>
            <td class="num">${fmt(r.rank38, 3)}</td><td class="num">${fmt(r.T_mean, 1)}</td><td class="num">${fmt(r.T_rel, 4)}</td></tr>`;
    }).join('');
    document.getElementById('home-classifiers').innerHTML = `<table class="data-table"><thead><tr>
        <th>${t('common.classifier')}</th><th>${t('home.colSub')}</th><th>${t('home.colSel')}</th>
        <th class="num">${t('home.colAcc40')}</th><th class="num">${t('home.colAcc38')}</th><th class="num">${t('home.colRank')}</th>
        <th class="num">${t('home.colT')}</th><th class="num">${t('home.colRel')}</th></tr></thead><tbody>${rows}</tbody></table>`;

    document.getElementById('home-rqs').innerHTML = RQS.map(([id, kind, href]) =>
        `<a class="rq-card link-card" href="${href}"><span class="rq-id">${id}</span>
            <span class="badge ${RQ_BADGE[kind]} rq-kind">${t('home.kind.' + kind)}</span>
            <p>${t('home.' + id.toLowerCase())}</p></a>`).join('');

    document.getElementById('home-links').innerHTML =
        [['design', 'design.html'], ['results', 'results.html'], ['charts', 'charts.html'], ['ablation', 'ablation.html'],
            ['answers', 'answers.html'], ['replicate', 'replicate.html'], ['ai', 'ai-prompt.html']]
            .map(([id, href]) => `<a class="link-card" href="${href}"><h3>${t('nav.' + id)}</h3><p>${t('home.link.' + id)}</p></a>`).join('');
}

document.addEventListener('DOMContentLoaded', () => startPage(renderHome));
