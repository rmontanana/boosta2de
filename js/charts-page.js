/* Charts page: one chart at a time, chosen from the selector. */
i18n.add({
    en: {
        'ch.header': 'Charts', 'ch.subtitle': 'The results of the four classifiers, drawn from the same data as the tables',
        'ch.scatter': 'Accuracy by dataset', 'ch.cd': 'Critical difference', 'ch.diff': 'Accuracy difference', 'ch.compression': 'Compression',
        'ch.cells': 'Model size', 'ch.clc': 'CLC profile', 'ch.wins': 'Wins by α', 'ch.bayes': 'Bayesian posterior', 'ch.times': 'Times',
        'ch.scatter.title': 'Accuracy of BoostA2DE against {0}, by dataset',
        'ch.scatter.desc': 'Each point is a dataset (mean of the 25 evaluations). Points above the diagonal are datasets where BoostA2DE is more accurate. Colour: band of the dataset.',
        'ch.cd.title': 'Critical-difference diagram ({0})',
        'ch.cd.desc': 'Mean Friedman ranks in accuracy (1 = best). Classifiers joined by a bar are not significantly different according to the Nemenyi test at 0.05 (critical difference {0}). The diagram is descriptive; the tests of the study are the Holm post hoc with BoostA2DE as control (Results page).',
        'ch.cd.k4_38': 'four classifiers, 38 datasets', 'ch.cd.k3_40': 'three classifiers, 40 datasets',
        'ch.diff.title': 'Accuracy of BoostA2DE − accuracy of {0}, by dataset',
        'ch.diff.desc': 'Difference of the means of the 25 evaluations on each dataset, ordered. Green: BoostA2DE is more accurate; red: the rival is.',
        'ch.compression.title': 'Fraction of the sub-models used, against the number of attributes',
        'ch.compression.desc': 'T/T_max of the two boosted models on each dataset: T/n for BoostAODE and T/C(n,2) for BoostA2DE. Logarithmic axes. AODE and A2DE use all of them (T/T_max = 1). Spearman correlation between the compression of BoostA2DE and n: ρ = {0}.',
        'ch.cells.title': 'Model size in cells, by dataset',
        'ch.cells.desc': 'Number of entries of the probability tables of the model (mean per fold), the size measure that is comparable between one-superparent and two-superparent models. Datasets ordered by number of attributes; logarithmic axis. A2DE has no point on har and isolet, where it cannot be run.',
        'ch.clc.title': 'Mean CLC_α against α',
        'ch.clc.desc': 'CLC_α = α·accuracy + (1 − α)·(1 − T/T_max), mean over the datasets with a result for the four classifiers (38). At α = 1 it is the accuracy. The comparison fixed in the analysis plan is BoostA2DE against A2DE; CLC is comparable within the same order.',
        'ch.wins.title': 'Wins, ties and losses of BoostA2DE against A2DE in CLC_α',
        'ch.wins.desc': 'Number of datasets (of 38) where BoostA2DE has the higher, equal or lower CLC_α than A2DE, for each α.',
        'ch.bayes.title': 'Bayesian signed-rank test: BoostA2DE against each rival',
        'ch.bayes.desc': 'Posterior probability that BoostA2DE is practically better, equivalent (difference within the ROPE of ±0.01) or worse than each rival.',
        'ch.times.title': '{0} time per fold, by dataset',
        'ch.times.desc': 'Mean seconds per fold on each dataset, against the number of attributes. Logarithmic axes. Times measured on one node shared by the concurrent tasks of the experiment: comparable between models, not times on an idle machine.',
        'ch.train': 'Training', 'ch.test': 'Prediction',
        'ch.axis.acc': 'accuracy of {0}', 'ch.axis.n': 'attributes (n)', 'ch.axis.frac': 'T / T_max', 'ch.axis.cells': 'cells', 'ch.axis.alpha': 'α',
        'ch.axis.clc': 'mean CLC_α', 'ch.axis.datasets': 'datasets', 'ch.axis.seconds': 'seconds per fold', 'ch.axis.prob': 'probability', 'ch.axis.dacc': 'Δ accuracy',
        'ch.wins.w': 'wins', 'ch.wins.t': 'ties', 'ch.wins.l': 'losses', 'ch.bayes.better': 'better', 'ch.bayes.rope': 'equivalent', 'ch.bayes.worse': 'worse',
        'ch.rank': 'mean rank'
    },
    es: {
        'ch.header': 'Gráficos', 'ch.subtitle': 'Los resultados de los cuatro clasificadores, dibujados con los mismos datos que las tablas',
        'ch.scatter': 'Acierto por dataset', 'ch.cd': 'Diferencia crítica', 'ch.diff': 'Diferencia de acierto', 'ch.compression': 'Compresión',
        'ch.cells': 'Tamaño del modelo', 'ch.clc': 'Perfil de CLC', 'ch.wins': 'Victorias por α', 'ch.bayes': 'Posterior bayesiana', 'ch.times': 'Tiempos',
        'ch.scatter.title': 'Acierto de BoostA2DE frente a {0}, por dataset',
        'ch.scatter.desc': 'Cada punto es un dataset (media de las 25 evaluaciones). Los puntos por encima de la diagonal son datasets donde BoostA2DE acierta más. Color: banda del dataset.',
        'ch.cd.title': 'Diagrama de diferencia crítica ({0})',
        'ch.cd.desc': 'Rangos medios de Friedman en acierto (1 = mejor). Los clasificadores unidos por una barra no son significativamente distintos según el test de Nemenyi al 0,05 (diferencia crítica {0}). El diagrama es descriptivo; los tests del estudio son el post hoc de Holm con BoostA2DE como control (página de resultados).',
        'ch.cd.k4_38': 'cuatro clasificadores, 38 datasets', 'ch.cd.k3_40': 'tres clasificadores, 40 datasets',
        'ch.diff.title': 'Acierto de BoostA2DE − acierto de {0}, por dataset',
        'ch.diff.desc': 'Diferencia de las medias de las 25 evaluaciones en cada dataset, ordenada. Verde: BoostA2DE acierta más; rojo: acierta más el rival.',
        'ch.compression.title': 'Fracción de los submodelos usada, frente al número de atributos',
        'ch.compression.desc': 'T/T_max de los dos modelos con boosting en cada dataset: T/n en BoostAODE y T/C(n,2) en BoostA2DE. Ejes logarítmicos. AODE y A2DE los usan todos (T/T_max = 1). Correlación de Spearman entre la compresión de BoostA2DE y n: ρ = {0}.',
        'ch.cells.title': 'Tamaño del modelo en celdas, por dataset',
        'ch.cells.desc': 'Número de entradas de las tablas de probabilidad del modelo (media por fold), la medida de tamaño comparable entre modelos de un superpadre y de dos. Datasets ordenados por número de atributos; eje logarítmico. A2DE no tiene punto en har ni en isolet, donde no se puede ejecutar.',
        'ch.clc.title': 'CLC_α medio frente a α',
        'ch.clc.desc': 'CLC_α = α·acierto + (1 − α)·(1 − T/T_max), media sobre los datasets con resultado de los cuatro clasificadores (38). En α = 1 es el acierto. La comparación fijada en el plan de análisis es BoostA2DE frente a A2DE; el CLC es comparable dentro del mismo orden.',
        'ch.wins.title': 'Victorias, empates y derrotas de BoostA2DE frente a A2DE en CLC_α',
        'ch.wins.desc': 'Número de datasets (de 38) en los que BoostA2DE tiene un CLC_α mayor, igual o menor que A2DE, para cada α.',
        'ch.bayes.title': 'Test bayesiano de rangos con signo: BoostA2DE frente a cada rival',
        'ch.bayes.desc': 'Probabilidad a posteriori de que BoostA2DE sea mejor en la práctica, equivalente (diferencia dentro del ROPE de ±0,01) o peor que cada rival.',
        'ch.times.title': 'Tiempo de {0} por fold, por dataset',
        'ch.times.desc': 'Segundos medios por fold en cada dataset, frente al número de atributos. Ejes logarítmicos. Tiempos medidos en un nodo compartido por las tareas concurrentes del experimento: comparables entre modelos, no tiempos en máquina vacía.',
        'ch.train': 'entrenamiento', 'ch.test': 'predicción',
        'ch.axis.acc': 'acierto de {0}', 'ch.axis.n': 'atributos (n)', 'ch.axis.frac': 'T / T_max', 'ch.axis.cells': 'celdas', 'ch.axis.alpha': 'α',
        'ch.axis.clc': 'CLC_α medio', 'ch.axis.datasets': 'datasets', 'ch.axis.seconds': 'segundos por fold', 'ch.axis.prob': 'probabilidad', 'ch.axis.dacc': 'Δ acierto',
        'ch.wins.w': 'victorias', 'ch.wins.t': 'empates', 'ch.wins.l': 'derrotas', 'ch.bayes.better': 'mejor', 'ch.bayes.rope': 'equivalente', 'ch.bayes.worse': 'peor',
        'ch.rank': 'rango medio'
    }
});

const CHARTS = ['scatter', 'diff', 'cd', 'compression', 'cells', 'clc', 'wins', 'bayes', 'times'];
const chState = { chart: 'scatter', rival: 'S2', block: 'k4_38', time: 'train' };
const CT = (k, ...a) => i18n.t(k, ...a);
const select = (id, options, value) =>
    `<select id="${id}">${options.map(([v, l]) => `<option value="${v}"${v === value ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
const rivalSelect = () => select('ctl-rival', ['S2', 'S3', 'S1'].map(s => [s, SERIES[s].name]), chState.rival);
const logTicks = { callback: v => (Math.log10(v) % 1 === 0 ? Number(v).toLocaleString(i18n.getLang() === 'es' ? 'es-ES' : 'en-US', { maximumFractionDigits: 6 }) : '') };

function setHeader(title, desc, controls = '') {
    document.getElementById('chart-title').textContent = title;
    document.getElementById('chart-desc').textContent = desc;
    document.getElementById('chart-controls').innerHTML = controls;
    const bind = (id, key) => { const el = document.getElementById(id); if (el) el.addEventListener('change', e => { chState[key] = e.target.value; renderChart(); }); };
    bind('ctl-rival', 'rival');
    bind('ctl-block', 'block');
    bind('ctl-time', 'time');
}

function useChartJs(on) {
    // the CD diagram is drawn by hand: the Chart.js instance has to go first
    if (!on) Charts.destroy('chart-canvas');
}

const DRAW = {
    scatter() {
        const rival = chState.rival;
        setHeader(CT('ch.scatter.title', SERIES[rival].name), CT('ch.scatter.desc'), rivalSelect());
        const c = Charts.theme();
        const pts = band => AppData.common([rival, 'S4'], band).map(d => ({ x: AppData.get(rival, d).acc, y: AppData.get('S4', d).acc, d }));
        const all = pts('all');
        const lo = Math.floor(Math.min(...all.map(p => Math.min(p.x, p.y))) * 20) / 20;
        Charts.draw('chart-canvas', {
            type: 'scatter',
            data: { datasets: [
                { label: CT('common.bandA'), data: pts('A'), backgroundColor: hexToRgba(seriesColor('S3'), 0.8), pointRadius: 6 },
                { label: CT('common.bandB'), data: pts('B'), backgroundColor: hexToRgba(seriesColor('S1'), 0.8), pointRadius: 6 },
                { type: 'line', label: 'y = x', data: [{ x: lo, y: lo }, { x: 1, y: 1 }], borderColor: c.muted, borderDash: [6, 4], pointRadius: 0, borderWidth: 1 }
            ] },
            options: Charts.options(CT('ch.axis.acc', SERIES[rival].name), CT('ch.axis.acc', 'BoostA2DE'), {
                scales: { x: { min: lo, max: 1 }, y: { min: lo, max: 1 } },
                plugins: { tooltip: { callbacks: { label: ctx => ctx.raw.d ? `${ctx.raw.d}: ${fmt(ctx.raw.x)} → ${fmt(ctx.raw.y)}` : '' } } } })
        });
    },

    diff() {
        const rival = chState.rival;
        setHeader(CT('ch.diff.title', SERIES[rival].name), CT('ch.diff.desc'), rivalSelect());
        const c = Charts.theme();
        const rows = AppData.common([rival, 'S4']).map(d => ({ d, v: AppData.get('S4', d).acc - AppData.get(rival, d).acc })).sort((a, b) => b.v - a.v);
        Charts.draw('chart-canvas', {
            type: 'bar',
            data: { labels: rows.map(r => r.d), datasets: [{ data: rows.map(r => r.v), backgroundColor: rows.map(r => hexToRgba(r.v >= 0 ? c.success : c.error, 0.75)) }] },
            options: Charts.options('', CT('ch.axis.dacc'), { plugins: { legend: { display: false } },
                scales: { x: { ticks: { maxRotation: 70, minRotation: 70, font: { size: 10 } } } } })
        });
    },

    cd() {
        const f = AppData.analysis.friedman[chState.block];
        setHeader(CT('ch.cd.title', CT('ch.cd.' + chState.block)), CT('ch.cd.desc', fmt(f.cd, 3)),
            select('ctl-block', ['k4_38', 'k3_40'].map(k => [k, CT('ch.cd.' + k)]), chState.block));
        useChartJs(false);
        drawCD(document.getElementById('chart-canvas'), f);
    },

    compression() {
        setHeader(CT('ch.compression.title'), CT('ch.compression.desc', fmt(AppData.analysis.bandas.spearman_compresion_n.rho, 3)));
        const pts = s => AppData.names().map(d => ({ x: AppData.datasets[d].n, y: AppData.get(s, d).T_rel, d }));
        Charts.draw('chart-canvas', {
            type: 'scatter',
            data: { datasets: ['S3', 'S4'].map(s => ({ label: SERIES[s].name, data: pts(s), backgroundColor: hexToRgba(seriesColor(s), 0.8), pointRadius: 6 })) },
            options: Charts.options(CT('ch.axis.n'), CT('ch.axis.frac'), {
                scales: { x: { type: 'logarithmic', ticks: logTicks }, y: { type: 'logarithmic', ticks: logTicks } },
                plugins: { tooltip: { callbacks: { label: ctx => `${ctx.raw.d} (n = ${ctx.raw.x}): ${fmt(ctx.raw.y, 4)}` } } } })
        });
    },

    cells() {
        setHeader(CT('ch.cells.title'), CT('ch.cells.desc'));
        const names = AppData.names();
        Charts.draw('chart-canvas', {
            type: 'line',
            data: { labels: names.map(d => `${d} (${AppData.datasets[d].n})`), datasets: AppData.obs.main.map(s => ({
                label: SERIES[s].name, data: names.map(d => { const o = AppData.get(s, d); return o ? o.cells : null; }),
                borderColor: seriesColor(s), backgroundColor: seriesColor(s), pointRadius: 3, borderWidth: 2, spanGaps: false })) },
            options: Charts.options('', CT('ch.axis.cells'), {
                scales: { y: { type: 'logarithmic', ticks: { callback: v => (Math.log10(v) % 1 === 0 ? '10^' + Math.log10(v) : '') } },
                    x: { ticks: { maxRotation: 70, minRotation: 70, font: { size: 10 } } } } })
        });
    },

    clc() {
        setHeader(CT('ch.clc.title'), CT('ch.clc.desc'));
        const common = AppData.common(AppData.obs.main);
        const mean = (s, al) => common.reduce((acc, d) => acc + clc(AppData.get(s, d), al), 0) / common.length;
        Charts.draw('chart-canvas', {
            type: 'line',
            data: { labels: ALPHAS.map(a => fmt(Number(a), 1)), datasets: AppData.obs.main.map(s => ({
                label: SERIES[s].name, data: ALPHAS.map(a => mean(s, Number(a))), borderColor: seriesColor(s), backgroundColor: seriesColor(s),
                borderWidth: s === 'S2' || s === 'S4' ? 3 : 1.5, borderDash: s === 'S2' || s === 'S4' ? [] : [5, 4], pointRadius: 4 })) },
            options: Charts.options(CT('ch.axis.alpha'), CT('ch.axis.clc'))
        });
    },

    wins() {
        setHeader(CT('ch.wins.title'), CT('ch.wins.desc'));
        const c = Charts.theme();
        const a = AppData.analysis.clc;
        const ds = (label, i, color) => ({ label, data: ALPHAS.map(al => a[al].wde[i]), backgroundColor: hexToRgba(color, 0.8) });
        Charts.draw('chart-canvas', {
            type: 'bar',
            data: { labels: ALPHAS.map(al => fmt(Number(al), 1)), datasets: [ds(CT('ch.wins.w'), 0, c.success), ds(CT('ch.wins.t'), 1, c.muted), ds(CT('ch.wins.l'), 2, c.error)] },
            options: Charts.options(CT('ch.axis.alpha'), CT('ch.axis.datasets'), { scales: { x: { stacked: true }, y: { stacked: true } } })
        });
    },

    bayes() {
        setHeader(CT('ch.bayes.title'), CT('ch.bayes.desc'));
        const c = Charts.theme();
        const order = AppData.obs.pairwise_order;
        const ds = (label, key, color) => ({ label, data: order.map(s => AppData.analysis.pares[s].bayes[key]), backgroundColor: hexToRgba(color, 0.8) });
        Charts.draw('chart-canvas', {
            type: 'bar',
            data: { labels: order.map(s => 'vs ' + SERIES[s].name), datasets: [ds(CT('ch.bayes.better'), 'p_mejor', c.success), ds(CT('ch.bayes.rope'), 'p_equiv', c.muted), ds(CT('ch.bayes.worse'), 'p_peor', c.error)] },
            options: Charts.options(CT('ch.axis.prob'), '', { indexAxis: 'y', scales: { x: { stacked: true, min: 0, max: 1 }, y: { stacked: true } } })
        });
    },

    times() {
        const key = chState.time;
        setHeader(CT('ch.times.title', CT('ch.' + key)), CT('ch.times.desc'),
            select('ctl-time', [['train', CT('ch.train')], ['test', CT('ch.test')]], key));
        Charts.draw('chart-canvas', {
            type: 'scatter',
            data: { datasets: AppData.obs.main.map(s => ({ label: SERIES[s].name, backgroundColor: hexToRgba(seriesColor(s), 0.8), pointRadius: 5,
                data: AppData.names().filter(d => AppData.get(s, d)).map(d => ({ x: AppData.datasets[d].n, y: AppData.get(s, d)[key], d })) })) },
            options: Charts.options(CT('ch.axis.n'), CT('ch.axis.seconds'), {
                scales: { x: { type: 'logarithmic', ticks: logTicks }, y: { type: 'logarithmic', ticks: logTicks } },
                plugins: { tooltip: { callbacks: { label: ctx => `${ctx.dataset.label} · ${ctx.raw.d}: ${fmtTime(ctx.raw.y)} s` } } } })
        });
    }
};

/* Critical-difference diagram (Demšar 2006), drawn on the canvas. */
function drawCD(canvas, f) {
    const box = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;
    const W = box.clientWidth, H = 300;
    canvas.width = W * dpr; canvas.height = H * dpr;
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const c = Charts.theme();
    const k = f.k, left = 180, right = W - 180, axisY = 90;
    const X = r => left + (r - 1) / (k - 1) * (right - left);
    ctx.font = '13px ' + cssVar('--font-family');
    ctx.strokeStyle = c.text; ctx.fillStyle = c.text; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(left, axisY); ctx.lineTo(right, axisY); ctx.stroke();
    ctx.textAlign = 'center';
    for (let r = 1; r <= k; r++) {
        ctx.beginPath(); ctx.moveTo(X(r), axisY - 8); ctx.lineTo(X(r), axisY); ctx.stroke();
        ctx.fillText(String(r), X(r), axisY - 14);
    }
    // CD bar
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(left, 34); ctx.lineTo(left + f.cd / (k - 1) * (right - left), 34); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillText(`CD = ${fmt(f.cd, 3)}`, left, 24);
    // classifiers, best on the left
    const items = f.series.map((s, i) => ({ s, r: f.ranks_mean[i] })).sort((a, b) => a.r - b.r);
    const half = Math.ceil(items.length / 2);
    items.forEach((it, i) => {
        const onLeft = i < half;
        const y = axisY + 60 + (onLeft ? i : items.length - 1 - i) * 34;
        const x = X(it.r), xe = onLeft ? left - 20 : right + 20;
        ctx.strokeStyle = seriesColor(it.s); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, axisY); ctx.lineTo(x, y); ctx.lineTo(xe, y); ctx.stroke();
        ctx.fillStyle = c.text; ctx.textAlign = onLeft ? 'right' : 'left';
        ctx.fillText(`${SERIES[it.s].name} (${fmt(it.r, 3)})`, onLeft ? xe - 6 : xe + 6, y + 4);
    });
    // groups that are not significantly different (maximal runs within CD)
    const groups = [];
    for (let i = 0; i < items.length; i++) {
        let j = i;
        while (j + 1 < items.length && items[j + 1].r - items[i].r <= f.cd) j++;
        if (j > i && !groups.some(g => g[0] <= i && g[1] >= j)) groups.push([i, j]);
    }
    ctx.strokeStyle = c.text; ctx.lineWidth = 5; ctx.lineCap = 'round';
    groups.forEach((g, n) => {
        const y = axisY + 14 + n * 10;
        ctx.beginPath(); ctx.moveTo(X(items[g[0]].r) - 6, y); ctx.lineTo(X(items[g[1]].r) + 6, y); ctx.stroke();
    });
    ctx.lineCap = 'butt';
}

function renderChart() {
    document.getElementById('chart-selector').innerHTML = CHARTS.map(id =>
        `<a href="#${id}" data-chart="${id}" class="${id === chState.chart ? 'active' : ''}">${CT('ch.' + id)}</a>`).join('');
    document.querySelectorAll('#chart-selector a').forEach(a => a.addEventListener('click', e => {
        e.preventDefault();
        chState.chart = a.dataset.chart;
        history.replaceState(null, '', '#' + chState.chart);
        renderChart();
    }));
    const canvas = document.getElementById('chart-canvas');
    canvas.style.width = ''; canvas.style.height = '';
    document.getElementById('chart-box').style.height = chState.chart === 'cd' ? '300px' : '';
    DRAW[chState.chart]();
}

document.addEventListener('DOMContentLoaded', () => {
    const h = location.hash.slice(1);
    if (CHARTS.includes(h)) chState.chart = h;
    document.getElementById('chart-png').addEventListener('click', () =>
        downloadCanvas(document.getElementById('chart-canvas'), `boosta2de_${chState.chart}.png`));
    window.addEventListener('resize', () => { if (chState.chart === 'cd') renderChart(); });
    startPage(renderChart);
});
