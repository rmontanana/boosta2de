/* Helpers shared by the pages that draw with Chart.js. */
const Charts = {
    instances: {},

    theme() {
        return { text: cssVar('--text-primary'), muted: cssVar('--text-secondary'), grid: cssVar('--border-color'),
            card: cssVar('--bg-card'), success: cssVar('--color-success'), error: cssVar('--color-error'), accent: cssVar('--accent-primary') };
    },

    /** Base options: colours of the theme, axis titles, no animation. */
    options(xTitle, yTitle, extra = {}) {
        const c = this.theme();
        const axis = title => ({ title: { display: !!title, text: title, color: c.muted }, ticks: { color: c.muted }, grid: { color: hexToRgba(c.grid, 0.5) } });
        const base = {
            responsive: true, maintainAspectRatio: false, animation: false,
            plugins: { legend: { labels: { color: c.text, usePointStyle: true } }, tooltip: { backgroundColor: c.card, titleColor: c.text, bodyColor: c.text, borderColor: c.grid, borderWidth: 1 } },
            scales: { x: axis(xTitle), y: axis(yTitle) }
        };
        const merge = (a, b) => { Object.keys(b).forEach(k => { a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] ? merge(a[k], b[k]) : b[k]; }); return a; };
        return merge(base, extra);
    },

    /** Creates (or replaces) the chart of a canvas. */
    draw(canvasId, config) {
        if (this.instances[canvasId]) this.instances[canvasId].destroy();
        const canvas = document.getElementById(canvasId);
        if (!canvas) return null;
        this.instances[canvasId] = new Chart(canvas, config);
        return this.instances[canvasId];
    },

    destroy(canvasId) {
        if (this.instances[canvasId]) { this.instances[canvasId].destroy(); delete this.instances[canvasId]; }
    }
};
