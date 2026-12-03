/* Ablation page: the five configurations of BoostA2DE (series S4–S8). */
i18n.add({
    en: {
        'abl.header': 'Ablation study', 'abl.subtitle': 'Which components make BoostA2DE work?',
        'abl.intro.title': 'What the study isolates',
        'abl.stat.acc': 'Friedman test on accuracy (Iman–Davenport p)', 'abl.stat.T': 'Friedman test on the number of sub-models (p)',
        'abl.stat.best': 'best mean rank in accuracy: {0}', 'abl.stat.weightless': 'wins / ties / losses of weightless against A2DE (38)',
        'abl.cfg.title': 'The five configurations',
        'abl.cfg.S4': 'Default configuration and control of the study: pairs ranked by marginal plus joint relevance, boosting with weights.',
        'abl.cfg.S5': 'Pairs ranked only by the sum of the weighted mutual information of each attribute with the class.',
        'abl.cfg.S6': 'Pairs ranked giving five times more weight to the joint relevance of the pair.',
        'abl.cfg.S7': 'Pairs tried in random order: the ranking by mutual information is not used.',
        'abl.cfg.S8': 'No AdaBoost step: uniform instance weights and uniform vote. The stopping rule is kept.',
        'abl.control': 'control',
        'abl.table.title': 'Means, Friedman ranks and Holm post hoc against the control', 'abl.table.badge': 'Table G',
        'abl.col.variant': 'Variant', 'abl.col.acc': 'acc', 'abl.col.rankAcc': 'rank (acc)', 'abl.col.pAcc': 'Holm p (acc)',
        'abl.col.T': 'mean T', 'abl.col.rankT': 'rank (T)', 'abl.col.pT': 'Holm p (T)', 'abl.col.Trel': 'T / C(n,2)',
        'abl.friedman': 'Friedman on accuracy: χ²<sub>F</sub> = {0} (p = {1}), F<sub>F</sub> = {2} (p = {3}); on T: χ²<sub>F</sub> = {4} (p = {5}), F<sub>F</sub> = {6} (p = {7}). Holm post hoc against β = 1 over the four comparisons. In T, rank 1 = fewest sub-models. The post hoc is read only if Friedman rejects H<sub>0</sub>.',
        'abl.weightless': '<strong>weightless against A2DE</strong> (38 datasets, two-sided Wilcoxon): mean d = {0}, W/T/L {1}, W = {2}, p = {3}; Hodges–Lehmann {4} [{5}; {6}].',
        'abl.chart.ranks': 'Mean Friedman rank', 'abl.chart.ranksDesc': 'Mean rank of each configuration over the 40 datasets, in accuracy (1 = most accurate) and in number of sub-models (1 = fewest). Lower is better in both.',
        'abl.chart.means': 'Mean accuracy and mean number of sub-models', 'abl.chart.meansDesc': 'Means over the 40 datasets. Accuracy on the left axis, sub-models on the right axis.',
        'abl.chart.diff': 'Difference with the control, by dataset',
        'abl.chart.diffDesc': 'Variant − control (β = 1) on each dataset, ordered by the difference. In accuracy, bars above zero are datasets where the variant is more accurate; in sub-models, bars below zero are datasets where it uses fewer.',
        'abl.axis.rank': 'mean rank', 'abl.axis.acc': 'accuracy', 'abl.axis.T': 'sub-models (T)', 'abl.axis.dacc': 'Δ accuracy', 'abl.axis.dT': 'Δ sub-models',
        'abl.m.acc': 'Accuracy', 'abl.m.T': 'Sub-models (T)', 'abl.m.T_rel': 'T / C(n,2)', 'abl.m.cells': 'Cells', 'abl.m.train': 'Training time (s)',
        'abl.ds.title': 'The five configurations by dataset',
        'abl.ds.note': 'Mean of the 25 evaluations. Best value of each row in bold (highest accuracy; fewest sub-models, cells or seconds).'
    },
    es: {
        'abl.header': 'Estudio de ablación', 'abl.subtitle': '¿Qué componentes hacen funcionar a BoostA2DE?',
        'abl.intro.title': 'Qué aísla el estudio',
        'abl.stat.acc': 'Test de Friedman en acierto (p de Iman–Davenport)', 'abl.stat.T': 'Test de Friedman en número de submodelos (p)',
        'abl.stat.best': 'mejor rango medio en acierto: {0}', 'abl.stat.weightless': 'victorias / empates / derrotas de weightless frente a A2DE (38)',
        'abl.cfg.title': 'Las cinco configuraciones',
        'abl.cfg.S4': 'Configuración por defecto y control del estudio: pares ordenados por relevancia marginal más conjunta, boosting con pesos.',
        'abl.cfg.S5': 'Pares ordenados solo por la suma de la información mutua ponderada de cada atributo con la clase.',
        'abl.cfg.S6': 'Pares ordenados dando cinco veces más peso a la relevancia conjunta del par.',
        'abl.cfg.S7': 'Pares probados en orden aleatorio: no se usa la ordenación por información mutua.',
        'abl.cfg.S8': 'Sin paso de AdaBoost: pesos de instancia uniformes y voto uniforme. Se mantiene la regla de parada.',
        'abl.control': 'control',
        'abl.table.title': 'Medias, rangos de Friedman y post hoc de Holm frente al control', 'abl.table.badge': 'Tabla G',
        'abl.col.variant': 'Variante', 'abl.col.acc': 'acc', 'abl.col.rankAcc': 'rango (acc)', 'abl.col.pAcc': 'p Holm (acc)',
        'abl.col.T': 'T medio', 'abl.col.rankT': 'rango (T)', 'abl.col.pT': 'p Holm (T)', 'abl.col.Trel': 'T / C(n,2)',
        'abl.friedman': 'Friedman en acierto: χ²<sub>F</sub> = {0} (p = {1}), F<sub>F</sub> = {2} (p = {3}); en T: χ²<sub>F</sub> = {4} (p = {5}), F<sub>F</sub> = {6} (p = {7}). Post hoc de Holm frente a β = 1 sobre las cuatro comparaciones. En T, rango 1 = menos submodelos. El post hoc se interpreta solo si Friedman rechaza H<sub>0</sub>.',
        'abl.weightless': '<strong>weightless frente a A2DE</strong> (38 datasets, Wilcoxon bilateral): d media = {0}, V/E/D {1}, W = {2}, p = {3}; Hodges–Lehmann {4} [{5}; {6}].',
        'abl.chart.ranks': 'Rango medio de Friedman', 'abl.chart.ranksDesc': 'Rango medio de cada configuración sobre los 40 datasets, en acierto (1 = la que más acierta) y en número de submodelos (1 = la que menos usa). En los dos, menos es mejor.',
        'abl.chart.means': 'Acierto medio y número medio de submodelos', 'abl.chart.meansDesc': 'Medias sobre los 40 datasets. Acierto en el eje izquierdo, submodelos en el derecho.',
        'abl.chart.diff': 'Diferencia con el control, por dataset',
        'abl.chart.diffDesc': 'Variante − control (β = 1) en cada dataset, ordenado por la diferencia. En acierto, las barras por encima de cero son datasets donde la variante acierta más; en submodelos, las barras por debajo de cero son datasets donde usa menos.',
        'abl.axis.rank': 'rango medio', 'abl.axis.acc': 'acierto', 'abl.axis.T': 'submodelos (T)', 'abl.axis.dacc': 'Δ acierto', 'abl.axis.dT': 'Δ submodelos',
        'abl.m.acc': 'Acierto', 'abl.m.T': 'Submodelos (T)', 'abl.m.T_rel': 'T / C(n,2)', 'abl.m.cells': 'Celdas', 'abl.m.train': 'Tiempo de entrenamiento (s)',
        'abl.ds.title': 'Las cinco configuraciones por dataset',
        'abl.ds.note': 'Media de las 25 evaluaciones. El mejor valor de cada fila, en negrita (mayor acierto; menos submodelos, celdas o segundos).'
    }
});

const ABL = { S4: 'β = 1', S5: 'β = 0', S6: 'β = 5', S7: 'order = rand', S8: 'weightless' };
const ABL_HYPER = { S4: '{}', S5: '{"beta": 0}', S6: '{"beta": 5}', S7: '{"order": "rand"}', S8: '{"weightless": true}' };
const ABL_METRICS = { acc: ['max', v => fmt(v)], T: ['min', v => fmt(v, 1)], T_rel: ['min', v => fmt(v, 4)], cells: ['min', v => fmtBig(v)], train: ['min', v => fmtTime(v)] };
const ablState = { variant: 'S8', diffMetric: 'acc', metric: 'acc', band: 'all' };
const AT = (k, ...a) => i18n.t(k, ...a);
const ablChip = s => `<span class="clf clf--${s}">${ABL[s]}</span>`;
const mean = arr => arr.reduce((x, y) => x + y, 0) / arr.length;
const ablMean = (s, key) => mean(AppData.names().map(d => AppData.get(s, d)[key]));

function renderAblStats() {
    const a = AppData.analysis.ablacion;
    const best = a.acc.series[a.acc.ranks_mean.indexOf(Math.min(...a.acc.ranks_mean))];
    const card = (value, label, cls = '') => `<div class="stat-card ${cls}"><div class="stat-card-content">
        <div class="stat-card-value">${value}</div><div class="stat-card-label">${label}</div></div></div>`;
    document.getElementById('abl-stats').innerHTML =
        card(fmtP(a.acc.p_FF), AT('abl.stat.acc')) + card(fmtP(a.T.p_FF), AT('abl.stat.T'), 'stat-card--secondary') +
        card(fmt(Math.min(...a.acc.ranks_mean), 3), AT('abl.stat.best', ABL[best]), 'stat-card--success') +
        card(wtl(a.weightless_vs_a2de.wde), AT('abl.stat.weightless'), 'stat-card--warning');
}

function renderAblConfigs() {
    document.getElementById('abl-configs').innerHTML = AppData.obs.ablation.map(s =>
        `<div class="cfg-card clf--${s}"><h4>${ABL[s]}${s === 'S4' ? ` <span class="badge badge-accent">${AT('abl.control')}</span>` : ''}</h4>
            <code>${s} · ${ABL_HYPER[s]}</code><p>${AT('abl.cfg.' + s)}</p></div>`).join('');
}

function renderAblTable() {
    const a = AppData.analysis.ablacion;
    const th = (l, num = true) => `<th${num ? ' class="num"' : ''}>${l}</th>`;
    const body = a.acc.series.map((s, i) => {
        const pa = a.acc.posthoc[s], pt = a.T.posthoc[s];
        const p = x => x ? `<td class="num">${fmtP(x.p_holm)} ${sigBadge(x.p_holm)}</td>` : '<td class="num">—</td>';
        return `<tr><td>${ablChip(s)}${s === 'S4' ? ` <em class="text-muted">(${AT('abl.control')})</em>` : ''}</td>
            <td class="num">${fmt(ablMean(s, 'acc'))}</td><td class="num">${fmt(a.acc.ranks_mean[i], 3)}</td>${p(pa)}
            <td class="num">${fmt(ablMean(s, 'T'), 1)}</td><td class="num">${fmt(ablMean(s, 'T_rel'), 4)}</td><td class="num">${fmt(a.T.ranks_mean[i], 3)}</td>${p(pt)}</tr>`;
    }).join('');
    document.getElementById('abl-table').innerHTML = `<table class="data-table"><thead><tr>${th(AT('abl.col.variant'), false)}${th(AT('abl.col.acc'))}
        ${th(AT('abl.col.rankAcc'))}${th(AT('abl.col.pAcc'))}${th(AT('abl.col.T'))}${th(AT('abl.col.Trel'))}${th(AT('abl.col.rankT'))}${th(AT('abl.col.pT'))}</tr></thead><tbody>${body}</tbody></table>`;
    document.getElementById('abl-friedman').innerHTML = AT('abl.friedman', fmt(a.acc.chi2, 3), fmtP(a.acc.p_chi2), fmt(a.acc.FF, 3), fmtP(a.acc.p_FF),
        fmt(a.T.chi2, 3), fmtP(a.T.p_chi2), fmt(a.T.FF, 3), fmtP(a.T.p_FF));
    const w = a.weightless_vs_a2de;
    document.getElementById('abl-weightless').innerHTML = AT('abl.weightless', fmtSigned(w.d_mean), wtl(w.wde), fmt(w.wilcoxon.W, 1), fmtP(w.wilcoxon.p),
        fmtSigned(w.hl[0]), fmtSigned(w.hl[1]), fmtSigned(w.hl[2]));
}

function renderAblCharts() {
    const a = AppData.analysis.ablacion;
    const series = a.acc.series;
    const labels = series.map(s => ABL[s]);
    const colors = series.map(s => seriesColor(s === 'S4' ? 'S4' : s));
    const c = Charts.theme();
    Charts.draw('abl-chart-ranks', {
        type: 'bar',
        data: { labels, datasets: [
            { label: AT('abl.axis.acc'), data: a.acc.ranks_mean, backgroundColor: colors.map(x => hexToRgba(x, 0.85)) },
            { label: AT('abl.axis.T'), data: a.T.ranks_mean, backgroundColor: colors.map(x => hexToRgba(x, 0.35)), borderColor: colors, borderWidth: 1 }
        ] },
        options: Charts.options('', AT('abl.axis.rank'), { scales: { y: { min: 1, max: 5 } },
            plugins: { legend: { labels: { generateLabels: () => [
                { text: AT('abl.axis.acc'), fillStyle: hexToRgba(c.muted, 0.85), strokeStyle: c.muted, fontColor: c.text },
                { text: AT('abl.axis.T'), fillStyle: hexToRgba(c.muted, 0.3), strokeStyle: c.muted, fontColor: c.text }] } } } })
    });
    const accs = series.map(s => ablMean(s, 'acc'));
    Charts.draw('abl-chart-means', {
        data: { labels, datasets: [
            { type: 'bar', label: AT('abl.axis.acc'), data: accs, backgroundColor: colors.map(x => hexToRgba(x, 0.8)), yAxisID: 'y' },
            { type: 'line', label: AT('abl.axis.T'), data: series.map(s => ablMean(s, 'T')), borderColor: c.text, backgroundColor: c.text, pointRadius: 5, yAxisID: 'y2' }
        ] },
        options: Charts.options('', AT('abl.axis.acc'), { scales: {
            y: { min: Math.floor(Math.min(...accs) * 50) / 50 - 0.02, max: Math.ceil(Math.max(...accs) * 50) / 50 + 0.01 },
            y2: { position: 'right', title: { display: true, text: AT('abl.axis.T'), color: c.muted }, ticks: { color: c.muted }, grid: { drawOnChartArea: false }, beginAtZero: true } } })
    });
    const key = ablState.diffMetric;
    const rows = AppData.names().map(d => ({ d, v: AppData.get(ablState.variant, d)[key] - AppData.get('S4', d)[key] })).sort((x, y) => y.v - x.v);
    const good = v => (key === 'acc' ? v >= 0 : v <= 0);
    Charts.draw('abl-chart-diff', {
        type: 'bar',
        data: { labels: rows.map(r => r.d), datasets: [{ label: `${ABL[ablState.variant]} − β = 1`, data: rows.map(r => r.v),
            backgroundColor: rows.map(r => hexToRgba(good(r.v) ? c.success : c.error, 0.75)) }] },
        options: Charts.options('', AT(key === 'acc' ? 'abl.axis.dacc' : 'abl.axis.dT'), { plugins: { legend: { display: false } },
            scales: { x: { ticks: { maxRotation: 70, minRotation: 70, font: { size: 10 } } } } })
    });
}

function ablRows() {
    const series = AppData.obs.ablation;
    return AppData.names(ablState.band).map(d => ({ d, ds: AppData.datasets[d], vals: series.map(s => AppData.get(s, d)[ablState.metric]) }));
}

function renderAblDatasets() {
    const series = AppData.obs.ablation;
    const [best, f] = ABL_METRICS[ablState.metric];
    const body = ablRows().map(r => {
        const b = best === 'max' ? Math.max(...r.vals) : Math.min(...r.vals);
        return `<tr><td><code>${r.d}</code></td><td>${r.ds.band}</td><td class="num">${fmtInt(r.ds.n)}</td><td class="num">${fmtInt(r.ds.pairs)}</td>` +
            r.vals.map(v => `<td class="num${Math.abs(v - b) < 1e-12 ? ' best' : ''}">${f(v)}</td>`).join('') + '</tr>';
    }).join('');
    document.getElementById('abl-datasets').innerHTML = `<table class="data-table"><thead><tr><th>${AT('common.dataset')}</th><th>${AT('common.band')}</th>
        <th class="num">n</th><th class="num">C(n,2)</th>${series.map(s => `<th class="num">${ablChip(s)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>`;
}

function renderAblation() {
    const opt = (v, label, sel) => `<option value="${v}"${v === sel ? ' selected' : ''}>${label}</option>`;
    document.getElementById('abl-variant').innerHTML = ['S5', 'S6', 'S7', 'S8'].map(s => opt(s, ABL[s], ablState.variant)).join('');
    document.getElementById('abl-diff-metric').innerHTML = ['acc', 'T'].map(k => opt(k, AT('abl.m.' + k), ablState.diffMetric)).join('');
    document.getElementById('abl-metric').innerHTML = Object.keys(ABL_METRICS).map(k => opt(k, AT('abl.m.' + k), ablState.metric)).join('');
    renderAblStats();
    renderAblConfigs();
    renderAblTable();
    renderAblCharts();
    renderAblDatasets();
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('abl-variant').addEventListener('change', e => { ablState.variant = e.target.value; renderAblCharts(); });
    document.getElementById('abl-diff-metric').addEventListener('change', e => { ablState.diffMetric = e.target.value; renderAblCharts(); });
    document.getElementById('abl-metric').addEventListener('change', e => { ablState.metric = e.target.value; renderAblDatasets(); });
    document.querySelectorAll('input[name="band"]').forEach(r => r.addEventListener('change', e => { ablState.band = e.target.value; renderAblDatasets(); }));
    document.querySelectorAll('[data-png]').forEach(b => b.addEventListener('click', () =>
        downloadCanvas(document.getElementById(b.dataset.png), `boosta2de_${b.dataset.png}.png`)));
    document.getElementById('abl-export').addEventListener('click', () => {
        const rows = [['dataset', 'band', 'n', 'pairs', ...AppData.obs.ablation.map(s => ABL[s])]];
        ablRows().forEach(r => rows.push([r.d, r.ds.band, r.ds.n, r.ds.pairs, ...r.vals]));
        downloadCSV(rows, `boosta2de_ablation_${ablState.metric}.csv`);
    });
    startPage(renderAblation);
});
