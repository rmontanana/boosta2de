/**
 * Page shell shared by every page: navbar, footer, loading overlay and the
 * credits modal. Each page declares itself with <body data-page="...">.
 * Loaded after theme.js and i18n.js and before the page script.
 */
(function () {
    'use strict';

    const svg = (inner, size = 18) =>
        `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

    const PAGES = [
        ['home', 'index.html', '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>'],
        ['design', 'design.html', '<path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>'],
        ['results', 'results.html', '<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect>'],
        ['charts', 'charts.html', '<line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>'],
        ['ablation', 'ablation.html', '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>'],
        ['answers', 'answers.html', '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'],
        ['replicate', 'replicate.html', '<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>'],
        ['ai', 'ai-prompt.html', '<circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line>']
    ];
    const page = document.body.dataset.page || 'home';

    const navbar = `
    <nav class="navbar">
        <div class="navbar-inner">
            <a href="index.html" class="navbar-logo">
                ${svg('<circle cx="6" cy="6" r="2.5"></circle><circle cx="18" cy="6" r="2.5"></circle><circle cx="12" cy="18" r="2.5"></circle><line x1="7.5" y1="8" x2="11" y2="16"></line><line x1="16.5" y1="8" x2="13" y2="16"></line><line x1="8.5" y1="6" x2="15.5" y2="6"></line>', 28)}
                <span>BoostA2DE</span>
            </a>
            <div class="navbar-nav">
                ${PAGES.map(([id, href, icon]) => `<a href="${href}" class="nav-link${id === page ? ' active' : ''}">${svg(icon)}<span data-i18n="nav.${id}"></span></a>`).join('')}
            </div>
            <div class="navbar-actions">
                <button class="theme-toggle" onclick="toggleTheme()" data-i18n-title="nav.themeTitle" aria-label="Toggle theme">
                    <svg id="icon-sun" class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                    <svg id="icon-moon" class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                </button>
                <div class="lang-toggle">
                    <button class="btn-lang-opt" data-lang="es">ES</button>
                    <span class="lang-divider"></span>
                    <button class="btn-lang-opt" data-lang="en">EN</button>
                </div>
            </div>
        </div>
    </nav>`;

    const footer = `
    <footer class="footer">
        <div class="footer-inner">
            <p data-i18n="footer.text"></p>
            <button class="btn-credits" data-i18n-title="footer.creditsTitle" aria-label="Credits">
                ${svg('<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>', 16)}
            </button>
        </div>
    </footer>
    <div class="loading-overlay" id="loading-overlay">
        <div class="spinner spinner-lg"></div>
        <div class="loading-text" data-i18n="common.loading"></div>
    </div>`;

    const AUTHORS = [
        ['Ricardo Montañana Gómez', '0000-0003-3242-5452'],
        ['Jose Gámez', '0000-0003-1188-1117'],
        ['Jose M. Puerta', '0000-0002-9164-5191']
    ];
    const SOFTWARE = [
        ['BayesNet 1.5.1', 'https://github.com/rmontanana/bayesnet'],
        ['Platform 1.1.8', 'https://github.com/rmontanana/Platform'],
        ['fimdlp', 'https://github.com/rmontanana/mdlp'],
        ['baycomp', 'https://github.com/janezd/baycomp'],
        ['SciPy', 'https://scipy.org/'],
        ['Chart.js', 'https://www.chartjs.org/']
    ];
    const credits = `
    <div class="modal-overlay" id="credits-modal">
        <div class="modal modal--credits">
            <div class="modal-header">
                <h3 data-i18n="credits.title"></h3>
                <button class="modal-close" aria-label="Close" id="credits-modal-close">${svg('<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>')}</button>
            </div>
            <div class="modal-body">
                <div class="credits-section">
                    <h4 class="credits-section-title"><span data-i18n="credits.authors"></span></h4>
                    <div class="contributors-list">
                        ${AUTHORS.map(([name, orcid]) => `<div class="contributor-item"><div class="contributor-info">
                            <span class="contributor-name">${name}</span>
                            <span class="contributor-desc"><span data-i18n="credits.affiliation"></span> · <a class="design-link" href="https://orcid.org/${orcid}" target="_blank" rel="noopener">ORCID ${orcid}</a></span>
                        </div></div>`).join('')}
                    </div>
                </div>
                <div class="credits-section">
                    <h4 class="credits-section-title"><span data-i18n="credits.data"></span></h4>
                    <p class="credits-text"><span data-i18n="credits.dataText"></span>
                        <a class="design-link" href="https://doi.org/10.5281/zenodo.24691391" target="_blank" rel="noopener">10.5281/zenodo.24691391</a></p>
                </div>
                <div class="credits-section">
                    <h4 class="credits-section-title"><span data-i18n="credits.software"></span></h4>
                    <div class="libraries-list">
                        ${SOFTWARE.map(([name, url]) => `<a href="${url}" class="library-item" target="_blank" rel="noopener"><span class="library-name">${name}</span></a>`).join('')}
                    </div>
                </div>
                <div class="credits-section">
                    <h4 class="credits-section-title"><span data-i18n="credits.web"></span></h4>
                    <p class="credits-text" data-i18n="credits.webText"></p>
                    <p class="credits-text"><span data-i18n="credits.aiText"></span> <span data-i18n="credits.design"></span> <span data-i18n="credits.licence"></span></p>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('afterbegin', navbar);
    document.body.insertAdjacentHTML('beforeend', footer + credits);

    const modal = document.getElementById('credits-modal');
    const close = () => { modal.classList.remove('active'); document.body.style.overflow = ''; };
    document.querySelectorAll('.btn-credits').forEach(btn => btn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }));
    document.getElementById('credits-modal-close').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('active')) close(); });
})();
