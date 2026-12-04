/**
 * Internationalization (EN/ES).
 *
 * Short UI strings live in dictionaries registered with i18n.add() (one block
 * per page script) and are applied to elements with data-i18n, data-i18n-html,
 * data-i18n-placeholder and data-i18n-title. Long prose is written twice in
 * the HTML, in elements with class "l-en" and "l-es"; CSS shows the one that
 * matches <html lang>.
 */
const i18n = (() => {
    const translations = { en: {}, es: {} };
    let currentLang = localStorage.getItem('lang') || 'en';

    function add(dict) {
        Object.assign(translations.en, dict.en || {});
        Object.assign(translations.es, dict.es || {});
    }

    function t(key, ...args) {
        const val = translations[currentLang][key] || translations.en[key] || key;
        if (args.length === 0) return val;
        return val.replace(/\{(\d+)\}/g, (_, i) => args[i] !== undefined ? args[i] : `{${i}}`);
    }

    function getLang() { return currentLang; }

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
        document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
        document.documentElement.lang = currentLang;
        document.querySelectorAll('.btn-lang-opt').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === currentLang);
        });
    }

    function setLang(lang) {
        if (currentLang === lang) return;
        currentLang = lang;
        localStorage.setItem('lang', lang);
        applyTranslations();
        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
    }

    /** Fixed decimals with the decimal mark of the language. */
    function num(n, decimals = 4) {
        if (n === null || n === undefined || Number.isNaN(n)) return '—';
        const str = Number(n).toFixed(decimals);
        return currentLang === 'es' ? str.replace('.', ',') : str;
    }

    /** Integer with thousands separators. */
    function int(n) {
        if (n === null || n === undefined || Number.isNaN(n)) return '—';
        const s = Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, currentLang === 'es' ? '.' : ',');
        return s;
    }

    function init() {
        document.querySelectorAll('.btn-lang-opt').forEach(btn => {
            btn.addEventListener('click', () => setLang(btn.dataset.lang));
        });
        applyTranslations();
    }

    document.documentElement.lang = currentLang;
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return { add, t, getLang, setLang, applyTranslations, num, int };
})();

function applyTranslations() { i18n.applyTranslations(); }

i18n.add({
    en: {
        'nav.home': 'Home', 'nav.design': 'Design', 'nav.results': 'Results', 'nav.charts': 'Charts',
        'nav.ablation': 'Ablation', 'nav.answers': 'Answers', 'nav.replicate': 'Replicate', 'nav.ai': 'AI Query',
        'nav.themeTitle': 'Toggle theme',
        'common.loading': 'Loading data...', 'common.error': 'The data could not be loaded.',
        'common.search': 'Search dataset...', 'common.exportCSV': 'Export CSV', 'common.downloadPNG': 'Download PNG',
        'common.all': 'All', 'common.bandA': 'Band A', 'common.bandB': 'Band B',
        'common.dataset': 'Dataset', 'common.band': 'Band', 'common.classifier': 'Classifier',
        'common.accuracy': 'Accuracy', 'common.yes': 'yes', 'common.no': 'no', 'common.ne': 'n/e',
        'common.neTitle': 'A2DE is not executable on this dataset (estimated memory: {0})',
        'common.wtl': 'W/T/L', 'common.sig': 'sig.', 'common.ns': 'NS',
        'footer.text': 'BoostA2DE experimental study — 40 datasets, 5 folds × 5 seeds — second execution, December 2026',
        'footer.credits': 'Credits', 'footer.creditsTitle': 'About and credits',
        'credits.title': 'About & Credits', 'credits.authors': 'Authors', 'credits.affiliation': 'University of Castilla-La Mancha',
        'credits.data': 'Data', 'credits.dataText': 'Datasets of the experiment, published on Zenodo:',
        'credits.software': 'Software', 'credits.web': 'This web',
        'credits.webText': 'HTML, CSS and vanilla JavaScript; charts with Chart.js. The statistics are computed in Python (NumPy, SciPy, baycomp) by the analysis script of the experiment.',
        'credits.ai': 'AI assistance', 'credits.aiText': 'Built with Claude Code (Anthropic).',
        'credits.design': 'Colour theme inspired by Cosmic Night, tweakcn.com.',
        'credits.licence': 'Code under the MIT licence.'
    },
    es: {
        'nav.home': 'Inicio', 'nav.design': 'Diseño', 'nav.results': 'Resultados', 'nav.charts': 'Gráficos',
        'nav.ablation': 'Ablación', 'nav.answers': 'Respuestas', 'nav.replicate': 'Replicar', 'nav.ai': 'Consulta IA',
        'nav.themeTitle': 'Cambiar tema',
        'common.loading': 'Cargando datos...', 'common.error': 'No se han podido cargar los datos.',
        'common.search': 'Buscar dataset...', 'common.exportCSV': 'Exportar CSV', 'common.downloadPNG': 'Descargar PNG',
        'common.all': 'Todos', 'common.bandA': 'Banda A', 'common.bandB': 'Banda B',
        'common.dataset': 'Dataset', 'common.band': 'Banda', 'common.classifier': 'Clasificador',
        'common.accuracy': 'Acierto', 'common.yes': 'sí', 'common.no': 'no', 'common.ne': 'n/e',
        'common.neTitle': 'A2DE no es ejecutable en este dataset (memoria estimada: {0})',
        'common.wtl': 'V/E/D', 'common.sig': 'sig.', 'common.ns': 'NS',
        'footer.text': 'Estudio experimental de BoostA2DE — 40 datasets, 5 folds × 5 semillas — segunda ejecución, diciembre de 2026',
        'footer.credits': 'Créditos', 'footer.creditsTitle': 'Acerca de y créditos',
        'credits.title': 'Acerca de y créditos', 'credits.authors': 'Autores', 'credits.affiliation': 'Universidad de Castilla-La Mancha',
        'credits.data': 'Datos', 'credits.dataText': 'Datasets del experimento, publicados en Zenodo:',
        'credits.software': 'Software', 'credits.web': 'Esta web',
        'credits.webText': 'HTML, CSS y JavaScript sin framework; gráficos con Chart.js. Los estadísticos se calculan en Python (NumPy, SciPy, baycomp) con el script de análisis del experimento.',
        'credits.ai': 'Asistencia de IA', 'credits.aiText': 'Construida con Claude Code (Anthropic).',
        'credits.design': 'Tema de color inspirado en Cosmic Night, de tweakcn.com.',
        'credits.licence': 'Código bajo licencia MIT.'
    }
});
