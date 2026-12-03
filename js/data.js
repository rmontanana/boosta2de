/**
 * Data loading and helpers shared by every page.
 *
 * AppData.analysis      data/analysis.json      statistics of the analysis (keys in Spanish, as in resultados.json)
 * AppData.obs           data/observations.json  one observation per (series, dataset) with the 25 fold scores
 * AppData.datasets      data/datasets.json      the 40 datasets
 * AppData.manifest      data/manifest.json      input files and software environment
 */
const AppData = {
    analysis: null, obs: null, datasets: null, manifest: null, loaded: false,

    async loadAll() {
        try {
            const get = name => fetch(`data/${name}.json`).then(r => {
                if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
                return r.json();
            });
            const [analysis, obs, datasets, manifest] = await Promise.all(
                ['analysis', 'observations', 'datasets', 'manifest'].map(get));
            Object.assign(this, { analysis, obs, datasets, manifest, loaded: true });
            return true;
        } catch (error) {
            console.error('Error loading data:', error);
            return false;
        }
    },

    /** Dataset names ordered by number of features (the order of datasets.json). */
    names(band = 'all') {
        return Object.keys(this.datasets)
            .sort((a, b) => this.datasets[a].n - this.datasets[b].n || a.localeCompare(b))
            .filter(d => band === 'all' || this.datasets[d].band === band);
    },

    /** Observation of a series on a dataset, or null (A2DE on har and isolet). */
    get(series, dataset) {
        return this.obs.series[series].datasets[dataset] || null;
    },

    /** Datasets on which every series of the list has a result. */
    common(seriesList, band = 'all') {
        return this.names(band).filter(d => seriesList.every(s => this.get(s, d)));
    }
};

/* Series: display names, colours (CSS variables of css/site.css) and short labels. */
const SERIES = {
    S1: { name: 'AODE', color: '--clf-aode' },
    S2: { name: 'A2DE', color: '--clf-a2de' },
    S3: { name: 'BoostAODE', color: '--clf-baode' },
    S4: { name: 'BoostA2DE', color: '--clf-ba2de' },
    S5: { name: 'β = 0', color: '--abl-beta0' },
    S6: { name: 'β = 5', color: '--abl-beta5' },
    S7: { name: 'order = rand', color: '--abl-rand' },
    S8: { name: 'weightless', color: '--abl-weightless' }
};
const ALPHAS = ['0.5', '0.6', '0.7', '0.8', '0.9', '1.0'];

function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
function seriesColor(s) { return cssVar(SERIES[s].color); }
function hexToRgba(hex, alpha) {
    const h = hex.replace('#', '');
    const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    return `rgba(${parseInt(v.slice(0, 2), 16)},${parseInt(v.slice(2, 4), 16)},${parseInt(v.slice(4, 6), 16)},${alpha})`;
}

/** CLC_α = α·acc + (1−α)·(1 − T/T_max) of an observation. */
function clc(o, alpha) { return alpha * o.acc + (1 - alpha) * (1 - o.T_rel); }

/* ---- formatting ---- */
function fmt(n, decimals = 4) { return i18n.num(n, decimals); }
function fmtInt(n) { return i18n.int(n); }
function fmtSigned(n, decimals = 4) {
    if (n === null || n === undefined || Number.isNaN(n)) return '—';
    return (n > 0 ? '+' : n < 0 ? '−' : '') + i18n.num(Math.abs(n), decimals);
}
function fmtP(p) {
    if (p === null || p === undefined) return '—';
    if (p < 0.0001) {
        const [m, e] = p.toExponential(2).split('e');
        return `${i18n.num(Number(m), 2)}·10<sup>${String(Number(e)).replace('-', '−')}</sup>`;
    }
    return i18n.num(p, 4);
}
function fmtBig(n) {
    if (n === null || n === undefined) return '—';
    if (n < 1e4) return i18n.num(n, 0);
    const e = Math.floor(Math.log10(n));
    return `${i18n.num(n / Math.pow(10, e), 2)}·10<sup>${e}</sup>`;
}
function fmtTime(s) {
    if (s === null || s === undefined) return '—';
    return s < 10 ? i18n.num(s, 3) : s < 100 ? i18n.num(s, 2) : i18n.num(s, 1);
}
function sigBadge(p, level = 0.05) {
    if (p === null || p === undefined) return '<span class="badge badge-neutral">—</span>';
    if (p < 0.001) return '<span class="badge badge-significance sig-3">★★★</span>';
    if (p < 0.01) return '<span class="badge badge-significance sig-2">★★</span>';
    if (p < level) return '<span class="badge badge-significance sig-1">★</span>';
    return `<span class="badge badge-significance sig-ns">${i18n.t('common.ns')}</span>`;
}
function diffClass(d, eps = 1e-4) {
    if (d === null || d === undefined) return 'cell-neutral';
    return d >= eps ? 'cell-positive' : d <= -eps ? 'cell-negative' : 'cell-neutral';
}
function wtl(v) { return `${v[0]} / ${v[1]} / ${v[2]}`; }
function wtlBar(v) {
    const total = v[0] + v[1] + v[2];
    const seg = (n, cls) => n ? `<div class="progress-segment progress-segment--${cls}" style="width:${100 * n / total}%"></div>` : '';
    return `<div class="progress-bar progress-bar--sm">${seg(v[0], 'win')}${seg(v[1], 'tie')}${seg(v[2], 'loss')}</div>`;
}
function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---- CSV and PNG export ---- */
function downloadCSV(rows, filename) {
    const cell = v => {
        const s = v === null || v === undefined ? '' : String(v);
        return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const blob = new Blob(['﻿' + rows.map(r => r.map(cell).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(a.href);
}
function downloadCanvas(canvas, filename) {
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = cssVar('--bg-card') || '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(canvas, 0, 0);
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = filename;
    a.click();
}

/* ---- loading overlay and page start ---- */
function showLoading() { const el = document.getElementById('loading-overlay'); if (el) el.classList.add('active'); }
function hideLoading() { const el = document.getElementById('loading-overlay'); if (el) el.classList.remove('active'); }

/**
 * Loads the data and calls render() now and on every language or theme change.
 */
async function startPage(render) {
    showLoading();
    const ok = await AppData.loadAll();
    hideLoading();
    if (!ok) {
        const main = document.getElementById('main-content');
        if (main) main.insertAdjacentHTML('afterbegin', `<div class="card"><div class="card-body text-error" data-i18n="common.error">${i18n.t('common.error')}</div></div>`);
        return;
    }
    render();
    document.addEventListener('langchange', render);
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
}
