/* Design page: table of contents and the tables built from the data. */
i18n.add({
    en: {
        'des.header': 'Experimental design', 'des.subtitle': 'What was compared, on which data, how it was measured and how it was decided to analyse it',
        'des.toc.method': 'The method', 'des.toc.questions': 'Questions and hypotheses', 'des.toc.datasets': 'Datasets',
        'des.toc.protocol': 'Preprocessing and validation', 'des.toc.measures': 'Measures', 'des.toc.series': 'Execution series',
        'des.toc.analysis': 'Analysis plan', 'des.toc.execution': 'Execution',
        'des.rq.q': 'Question', 'des.rq.comp': 'Comparison', 'des.rq.ds': 'Datasets', 'des.rq.kind': 'Character',
        'des.rq.c1': 'BoostA2DE vs A2DE', 'des.rq.c2': 'BoostA2DE vs BoostAODE', 'des.rq.c3': 'BoostA2DE vs AODE', 'des.rq.c4': 'the four; the three without A2DE',
        'des.rq.c5': 'BoostA2DE with β ∈ {0, 1, 5}, order=rand and weightless', 'des.rq.c6': 'RQ1–RQ3 by band A / B', 'des.rq.c7': 'the four',
        'des.col.n': 'n', 'des.col.N': 'N', 'des.col.C': 'C', 'des.col.pairs': 'C(n,2)', 'des.col.ir': 'IR', 'des.col.openml': 'OpenML id',
        'des.col.source': 'Source', 'des.col.licence': 'Licence', 'des.col.zenodo': 'In Zenodo', 'des.none': 'none stated',
        'des.ds.note': 'n: attributes; N: instances; C: classes; C(n,2): number of pairs of attributes, the sub-models of A2DE; IR: imbalance ratio n<sub>max</sub>/n<sub>min</sub> (in bold when IR ≥ 4). «In Zenodo: no» are the datasets whose source grants no licence to redistribute; they are rebuilt from OpenML.',
        'des.m.measure': 'Measure', 'des.m.def': 'Definition', 'des.m.use': 'Use',
        'des.m.acc': 'Accuracy', 'des.m.accDef': 'fraction of test instances classified correctly', 'des.m.accUse': 'main measure',
        'des.m.T': 'Sub-models T', 'des.m.TDef': 'SPODE or SP2DE in the final ensemble', 'des.m.TUse': 'size',
        'des.m.rel': 'Compression', 'des.m.relDef': 'T/n (one superparent) or T/C(n,2) (two superparents)', 'des.m.relUse': 'size relative to the full model of the same order',
        'des.m.cells': 'Cells', 'des.m.cellsDef': 'entries of the probability tables of the model, with the cardinalities of the fold', 'des.m.cellsUse': 'size comparable across orders',
        'des.m.clc': 'CLC<sub>α</sub>', 'des.m.clcDef': 'α · accuracy + (1 − α) · (1 − T/T<sub>max</sub>)', 'des.m.clcUse': 'accuracy–size trade-off within each order',
        'des.m.comp': 'Macro F1, balanced accuracy', 'des.m.compDef': 'from the confusion matrix of each fold', 'des.m.compUse': 'complement on the imbalanced datasets',
        'des.m.time': 'Times', 'des.m.timeDef': 'seconds of training (fit) and of prediction per fold', 'des.m.timeUse': 'computational cost, described',
        'des.s.series': 'Series', 'des.s.model': 'Model in Platform', 'des.s.hyper': 'Hyperparameters', 'des.s.ds': 'Datasets', 'des.s.role': 'Role',
        'des.s.default': 'default', 'des.s.main': 'main comparison', 'des.s.abl': 'ablation (RQ5)'
    },
    es: {
        'des.header': 'Diseño experimental', 'des.subtitle': 'Qué se comparó, con qué datos, cómo se midió y cómo se decidió analizarlo',
        'des.toc.method': 'El método', 'des.toc.questions': 'Preguntas e hipótesis', 'des.toc.datasets': 'Datasets',
        'des.toc.protocol': 'Preprocesado y validación', 'des.toc.measures': 'Medidas', 'des.toc.series': 'Series de ejecución',
        'des.toc.analysis': 'Plan de análisis', 'des.toc.execution': 'Ejecución',
        'des.rq.q': 'Pregunta', 'des.rq.comp': 'Comparación', 'des.rq.ds': 'Datasets', 'des.rq.kind': 'Carácter',
        'des.rq.c1': 'BoostA2DE vs A2DE', 'des.rq.c2': 'BoostA2DE vs BoostAODE', 'des.rq.c3': 'BoostA2DE vs AODE', 'des.rq.c4': 'los cuatro; los tres sin A2DE',
        'des.rq.c5': 'BoostA2DE con β ∈ {0, 1, 5}, order=rand y weightless', 'des.rq.c6': 'RQ1–RQ3 por banda A / B', 'des.rq.c7': 'los cuatro',
        'des.col.n': 'n', 'des.col.N': 'N', 'des.col.C': 'C', 'des.col.pairs': 'C(n,2)', 'des.col.ir': 'IR', 'des.col.openml': 'id de OpenML',
        'des.col.source': 'Origen', 'des.col.licence': 'Licencia', 'des.col.zenodo': 'En Zenodo', 'des.none': 'no consta',
        'des.ds.note': 'n: atributos; N: instancias; C: clases; C(n,2): número de pares de atributos, los submodelos de A2DE; IR: razón de desbalance n<sub>max</sub>/n<sub>min</sub> (en negrita si IR ≥ 4). «En Zenodo: no» son los datasets cuyo origen no concede licencia para redistribuirlos; se reconstruyen desde OpenML.',
        'des.m.measure': 'Medida', 'des.m.def': 'Definición', 'des.m.use': 'Uso',
        'des.m.acc': 'Acierto', 'des.m.accDef': 'fracción de instancias de test bien clasificadas', 'des.m.accUse': 'medida principal',
        'des.m.T': 'Submodelos T', 'des.m.TDef': 'SPODE o SP2DE en el ensemble final', 'des.m.TUse': 'tamaño',
        'des.m.rel': 'Compresión', 'des.m.relDef': 'T/n (un superpadre) o T/C(n,2) (dos superpadres)', 'des.m.relUse': 'tamaño relativo al modelo completo del mismo orden',
        'des.m.cells': 'Celdas', 'des.m.cellsDef': 'entradas de las tablas de probabilidad del modelo, con las cardinalidades del fold', 'des.m.cellsUse': 'tamaño comparable entre órdenes',
        'des.m.clc': 'CLC<sub>α</sub>', 'des.m.clcDef': 'α · acierto + (1 − α) · (1 − T/T<sub>max</sub>)', 'des.m.clcUse': 'compromiso entre acierto y tamaño dentro de cada orden',
        'des.m.comp': 'F1 macro, acierto balanceado', 'des.m.compDef': 'a partir de la matriz de confusión de cada fold', 'des.m.compUse': 'complemento en los datasets desbalanceados',
        'des.m.time': 'Tiempos', 'des.m.timeDef': 'segundos de entrenamiento (fit) y de predicción por fold', 'des.m.timeUse': 'coste computacional, descrito',
        'des.s.series': 'Serie', 'des.s.model': 'Modelo en Platform', 'des.s.hyper': 'Hiperparámetros', 'des.s.ds': 'Datasets', 'des.s.role': 'Papel',
        'des.s.default': 'por defecto', 'des.s.main': 'comparación principal', 'des.s.abl': 'ablación (RQ5)'
    }
});

const desState = { band: 'all' };
const DT = (k, ...a) => i18n.t(k, ...a);
const DES_RQ = [['RQ1', 'conf', '38'], ['RQ2', 'conf', '40'], ['RQ3', 'sec', '40'], ['RQ4', 'sec', '38; 40'], ['RQ5', 'abl', '40'], ['RQ6', 'exp', '20 + 20'], ['RQ7', 'desc', '40']];
const tbl = (head, rows, cls = '') => `<table class="data-table ${cls}"><thead><tr>${head.map(h => `<th${h[1] ? ' class="num"' : ''}>${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;

function licenceLabel(l) { return l === 'none' ? DT('des.none') : l; }

function renderDesignDatasets() {
    const rows = AppData.names(desState.band).map(d => {
        const x = AppData.datasets[d];
        return `<tr><td><code>${d}</code></td><td>${x.band}</td><td class="num">${fmtInt(x.n)}</td><td class="num">${fmtInt(x.N)}</td><td class="num">${x.C}</td>
            <td class="num">${fmtInt(x.pairs)}</td><td class="num${x.imbalanced ? ' best' : ''}">${fmt(x.ir, 1)}</td>
            <td class="num"><a href="https://www.openml.org/d/${x.openml_id}" target="_blank" rel="noopener">${x.openml_id}</a></td>
            <td>${licenceLabel(x.licence)}</td><td>${x.included ? DT('common.yes') : `<span class="badge badge-warning">${DT('common.no')}</span>`}</td></tr>`;
    });
    document.getElementById('des-datasets').innerHTML = tbl([[DT('common.dataset')], [DT('common.band')], [DT('des.col.n'), 1], [DT('des.col.N'), 1],
        [DT('des.col.C'), 1], [DT('des.col.pairs'), 1], [DT('des.col.ir'), 1], [DT('des.col.openml'), 1], [DT('des.col.licence')], [DT('des.col.zenodo')]], rows);
}

function renderDesign() {
    document.getElementById('des-toc').innerHTML = ['method', 'questions', 'datasets', 'protocol', 'measures', 'series', 'analysis', 'execution']
        .map(id => `<a href="#${id}">${DT('des.toc.' + id)}</a>`).join('');
    const kinds = { conf: 'badge-accent', sec: 'badge-info', abl: 'badge-warning', exp: 'badge-neutral', desc: 'badge-neutral' };
    const rqText = { en: ['Does BoostA2DE match the accuracy of A2DE with a fraction of its sub-models?', 'Does the second superparent add accuracy over BoostAODE, and at what cost in size?',
        'How does BoostA2DE compare with AODE?', 'Are there differences among the four classifiers as a whole?', 'What do the pair-selection criterion and the boosting weights contribute?',
        'Where does BoostA2DE pay off?', 'What is its computational cost?'],
    es: ['¿Iguala BoostA2DE el acierto de A2DE con una fracción de sus submodelos?', '¿Aporta el segundo superpadre acierto sobre BoostAODE y a qué coste de tamaño?',
        '¿Cómo se sitúa BoostA2DE frente a AODE?', '¿Hay diferencias entre los cuatro clasificadores en conjunto?', '¿Qué aportan el criterio de selección de pares y los pesos del boosting?',
        '¿Dónde compensa BoostA2DE?', '¿Cuál es su coste computacional?'] }[i18n.getLang()];
    const kindText = { en: { conf: 'confirmatory', sec: 'secondary', abl: 'ablation', exp: 'exploratory', desc: 'descriptive' },
        es: { conf: 'confirmatoria', sec: 'secundaria', abl: 'ablación', exp: 'exploratoria', desc: 'descriptiva' } }[i18n.getLang()];
    document.getElementById('des-rqs').innerHTML = tbl([['RQ'], [DT('des.rq.q')], [DT('des.rq.comp')], [DT('des.rq.ds')], [DT('des.rq.kind')]],
        DES_RQ.map(([id, kind, ds], i) => `<tr><td><strong>${id}</strong></td><td>${rqText[i]}</td><td>${DT('des.rq.c' + (i + 1))}</td><td>${ds}</td>
            <td><span class="badge ${kinds[kind]}">${kindText[kind]}</span></td></tr>`), 'wrap');
    renderDesignDatasets();
    document.getElementById('des-measures').innerHTML = tbl([[DT('des.m.measure')], [DT('des.m.def')], [DT('des.m.use')]],
        ['acc', 'T', 'rel', 'cells', 'clc', 'comp', 'time'].map(k => `<tr><td><strong>${DT('des.m.' + k)}</strong></td><td>${DT('des.m.' + k + 'Def')}</td><td>${DT('des.m.' + k + 'Use')}</td></tr>`), 'wrap');
    const S = AppData.obs.series;
    document.getElementById('des-series').innerHTML = tbl([[DT('des.s.series')], [DT('common.classifier')], [DT('des.s.model')], [DT('des.s.hyper')], [DT('des.s.ds'), 1], [DT('des.s.role')]],
        Object.keys(S).map(s => `<tr><td><strong>${s}</strong></td><td><span class="clf clf--${s}">${s < 'S5' ? SERIES[s].name : 'BoostA2DE, ' + SERIES[s].name}</span></td>
            <td><code>${S[s].model}</code></td><td>${Object.keys(S[s].hyper).length ? '<code>' + escapeHtml(JSON.stringify(S[s].hyper)) + '</code>' : DT('des.s.default')}</td>
            <td class="num">${Object.keys(S[s].datasets).length}</td><td>${DT(s < 'S5' ? 'des.s.main' : 'des.s.abl')}${s === 'S4' ? ' · ' + DT('des.s.abl').replace(/ \(.*/, '') + ' (control)' : ''}</td></tr>`));
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('input[name="band"]').forEach(r => r.addEventListener('change', e => { desState.band = e.target.value; renderDesignDatasets(); }));
    document.getElementById('des-export').addEventListener('click', () => {
        const rows = [['dataset', 'band', 'n', 'N', 'C', 'pairs', 'IR', 'openml_id', 'openml_name', 'openml_version', 'source', 'source_url', 'licence', 'in_zenodo', 'sha256_csv', 'citation']];
        AppData.names(desState.band).forEach(d => { const x = AppData.datasets[d];
            rows.push([d, x.band, x.n, x.N, x.C, x.pairs, x.ir, x.openml_id, x.openml_name, x.openml_version, x.source, x.source_url, x.licence, x.included ? 'yes' : 'no', x.sha256_csv, x.citation]); });
        downloadCSV(rows, 'boosta2de_datasets.csv');
    });
    startPage(renderDesign).then(() => { if (location.hash) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); } });
});
