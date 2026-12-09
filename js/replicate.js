/* Replicate page: table of contents and the tables built from the data. */
i18n.add({
    en: {
        'rep.header': 'How to replicate the study', 'rep.subtitle': 'From re-running the analysis in a few minutes to repeating the whole execution',
        'rep.toc.levels': 'Three levels', 'rep.toc.analysis': '1. Re-run the analysis', 'rep.toc.software': 'Software', 'rep.toc.data': 'Datasets',
        'rep.toc.subset': '2. Re-run some datasets', 'rep.toc.full': '3. The whole execution', 'rep.toc.web': 'This web',
        'rep.l1.title': '1. Re-run the analysis', 'rep.l1.text': 'From the published result files to every table and figure. Python only; minutes on a laptop.',
        'rep.l2.title': '2. Re-run some datasets', 'rep.l2.text': 'Build the software, download the data and repeat any classifier on any dataset. Fold-by-fold accuracy has to match.',
        'rep.l3.title': '3. The whole execution', 'rep.l3.text': 'The eight series over the 40 datasets with the driver script: 3.8 days on a node with 384 logical CPUs and 377 GiB.',
        'rep.f.path': 'Path', 'rep.f.what': 'What it is',
        'rep.f.results': 'The 40 result files of the second execution, as written by Platform',
        'rep.f.datasets': 'Metadata of the 40 datasets, provenance table and SHA-256 of the data files',
        'rep.f.samme': 'Twelve result files of the exploratory SAMME pilot, outside the analysis plan, read by posthoc.py',
        'rep.f.stats': 'The analysis script of the study, unmodified, the script of the post hoc tables and the pinned Python requirements',
        'rep.f.expected': 'Output of the analysis: report, tables in LaTeX, figures, datos.tsv, resultados.json, the list of input files with their SHA-256 and the post hoc tables (posthoc.md)',
        'rep.f.jobs': 'Driver of the second execution, lists of datasets of each batch, record of the launches and log of the job',
        'rep.f.scripts': 'Download of the datasets from OpenML, and comparison of new result files and of the output of the analysis with the published ones',
        'rep.f.docs': 'The frozen analysis plan with its amendments, and the provenance and licences of the datasets (in Spanish)',
        'rep.f.env': 'Configuration of Platform used in the execution',
        'rep.f.web': 'Generation and regression test of the data of this web',
        'rep.sw.component': 'Component', 'rep.sw.version': 'Version', 'rep.sw.role': 'Role', 'rep.sw.source': 'Source',
        'rep.sw.bayesnet': 'The four classifiers', 'rep.sw.platform': 'Runs the experiments: partitions, discretisation, measures, result files',
        'rep.sw.fimdlp': 'pkilog discretisation', 'rep.sw.folding': 'Stratified partitions', 'rep.sw.torch': 'Tensors', 'rep.sw.mpi': 'Distribution of the tasks (b_grid)',
        'rep.sw.gcc': 'Compiler (Conan profile gcc 14, gnu17, Release)', 'rep.sw.os': 'Operating system of the node', 'rep.sw.conan': 'Dependency manager and build',
        'rep.sw.py': 'Analysis', 'rep.sw.commit': 'commit', 'rep.sw.tag': 'tag', 'rep.sw.declared': 'Versions declared by the classifiers in the result files: {0}.',
        'rep.mem.group': 'A2DE group', 'rep.mem.datasets': 'Datasets', 'rep.mem.gb': 'Memory per task (GB, estimated)', 'rep.mem.how': 'How it was run',
        'rep.mem.L': '25 datasets', 'rep.mem.Lhow': 'with the light series, 40 processes', 'rep.mem.Mhow': '4 simultaneous processes', 'rep.mem.Hhow': 'one task at a time',
        'rep.mem.X': 'not executable', 'rep.mem.Xhow': 'not run: it does not fit in any available node', 'rep.mem.less': 'less than 6',
        'rep.la.launch': 'Launch', 'rep.la.series': 'Series', 'rep.la.what': 'Batch or dataset', 'rep.la.start': 'Start (UTC)', 'rep.la.dur': 'Duration', 'rep.la.n': 'Datasets',
        'rep.la.note': 'Duration recorded by Platform in each result file. Total of the 40 launches: {0} hours of wall time, overlapped in {1} days.',
        'rep.h': '{0} h', 'rep.min': '{0} min', 'rep.s': '{0} s'
    },
    es: {
        'rep.header': 'Cómo replicar el estudio', 'rep.subtitle': 'Desde rehacer el análisis en unos minutos hasta repetir la ejecución completa',
        'rep.toc.levels': 'Tres niveles', 'rep.toc.analysis': '1. Rehacer el análisis', 'rep.toc.software': 'Software', 'rep.toc.data': 'Datasets',
        'rep.toc.subset': '2. Repetir algunos datasets', 'rep.toc.full': '3. La ejecución completa', 'rep.toc.web': 'Esta web',
        'rep.l1.title': '1. Rehacer el análisis', 'rep.l1.text': 'De los ficheros de resultados publicados a todas las tablas y figuras. Solo Python; minutos en un portátil.',
        'rep.l2.title': '2. Repetir algunos datasets', 'rep.l2.text': 'Compilar el software, descargar los datos y repetir cualquier clasificador en cualquier dataset. El acierto fold a fold tiene que coincidir.',
        'rep.l3.title': '3. La ejecución completa', 'rep.l3.text': 'Las ocho series sobre los 40 datasets con el script conductor: 3,8 días en un nodo de 384 CPUs lógicas y 377 GiB.',
        'rep.f.path': 'Ruta', 'rep.f.what': 'Qué es',
        'rep.f.results': 'Los 40 ficheros de resultados de la segunda ejecución, tal como los escribió Platform',
        'rep.f.datasets': 'Metadatos de los 40 datasets, tabla de procedencia y SHA-256 de los ficheros de datos',
        'rep.f.samme': 'Doce ficheros de resultados del piloto exploratorio de SAMME, fuera del plan de análisis, que lee posthoc.py',
        'rep.f.stats': 'El script de análisis del estudio, sin modificar, el de las tablas post hoc y los requisitos de Python con versión fijada',
        'rep.f.expected': 'Salida del análisis: informe, tablas en LaTeX, figuras, datos.tsv, resultados.json, la lista de ficheros de entrada con su SHA-256 y las tablas post hoc (posthoc.md)',
        'rep.f.jobs': 'Conductor de la segunda ejecución, listas de datasets de cada lote, registro de los lanzamientos y log del trabajo',
        'rep.f.scripts': 'Descarga de los datasets desde OpenML, y comparación de ficheros de resultados nuevos y de la salida del análisis con los publicados',
        'rep.f.docs': 'El plan de análisis congelado con sus enmiendas, y la procedencia y licencias de los datasets',
        'rep.f.env': 'Configuración de Platform usada en la ejecución',
        'rep.f.web': 'Generación y test de regresión de los datos de esta web',
        'rep.sw.component': 'Componente', 'rep.sw.version': 'Versión', 'rep.sw.role': 'Función', 'rep.sw.source': 'Origen',
        'rep.sw.bayesnet': 'Los cuatro clasificadores', 'rep.sw.platform': 'Ejecuta los experimentos: particiones, discretización, medidas, ficheros de resultados',
        'rep.sw.fimdlp': 'Discretización pkilog', 'rep.sw.folding': 'Particiones estratificadas', 'rep.sw.torch': 'Tensores', 'rep.sw.mpi': 'Reparto de las tareas (b_grid)',
        'rep.sw.gcc': 'Compilador (perfil de Conan gcc 14, gnu17, Release)', 'rep.sw.os': 'Sistema operativo del nodo', 'rep.sw.conan': 'Gestor de dependencias y compilación',
        'rep.sw.py': 'Análisis', 'rep.sw.commit': 'commit', 'rep.sw.tag': 'etiqueta', 'rep.sw.declared': 'Versiones que declaran los clasificadores en los ficheros de resultados: {0}.',
        'rep.mem.group': 'Grupo de A2DE', 'rep.mem.datasets': 'Datasets', 'rep.mem.gb': 'Memoria por tarea (GB, estimada)', 'rep.mem.how': 'Cómo se ejecutó',
        'rep.mem.L': '25 datasets', 'rep.mem.Lhow': 'con las series ligeras, 40 procesos', 'rep.mem.Mhow': '4 procesos simultáneos', 'rep.mem.Hhow': 'una tarea cada vez',
        'rep.mem.X': 'no ejecutable', 'rep.mem.Xhow': 'no se ejecuta: no cabe en ningún nodo disponible', 'rep.mem.less': 'menos de 6',
        'rep.la.launch': 'Lanzamiento', 'rep.la.series': 'Serie', 'rep.la.what': 'Lote o dataset', 'rep.la.start': 'Inicio (UTC)', 'rep.la.dur': 'Duración', 'rep.la.n': 'Datasets',
        'rep.la.note': 'Duración registrada por Platform en cada fichero de resultados. Total de los 40 lanzamientos: {0} horas de reloj, solapadas en {1} días.',
        'rep.h': '{0} h', 'rep.min': '{0} min', 'rep.s': '{0} s'
    }
});

const RT = (k, ...a) => i18n.t(k, ...a);
const rtbl = (head, rows, cls = '') => `<table class="data-table ${cls}"><thead><tr>${head.map(h => `<th${h[1] ? ' class="num"' : ''}>${h[0]}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
const ext = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const H_GB = { scene: 70, 'mfeat-factors': 136, volkert: 84, philippine: 118, 'indian-pines': 172, 'cnae-9': 163, usps: 288, madelon: 329 };
const M_DATASETS = ['meta_stream_intervals', 'musk', 'bioresponse', 'gas-drift', 'madeline'];

function duration(s) {
    if (s >= 3600) return RT('rep.h', fmt(s / 3600, 1));
    if (s >= 60) return RT('rep.min', fmt(s / 60, 0));
    return RT('rep.s', fmt(s, 0));
}

function renderReplicate() {
    document.getElementById('rep-toc').innerHTML = ['levels', 'analysis', 'software', 'data', 'subset', 'full', 'web']
        .map(id => `<a href="#${id}">${RT('rep.toc.' + id)}</a>`).join('');

    document.getElementById('rep-files').innerHTML = rtbl([[RT('rep.f.path')], [RT('rep.f.what')]], [
        ['results/', 'results'], ['datasets/', 'datasets'], ['analysis_lib/stats.py, posthoc.py, requirements.txt', 'stats'], ['replication/expected/', 'expected'], ['replication/samme/', 'samme'],
        ['replication/jobs/', 'jobs'], ['replication/scripts/', 'scripts'], ['replication/docs/', 'docs'], ['replication/env.example', 'env'],
        ['generate_data.py, check_data.py', 'web']
    ].map(([p, k]) => `<tr><td><code>${p}</code></td><td>${RT('rep.f.' + k)}</td></tr>`), 'wrap');

    const gitea = 'https://gitea.rmontanana.es/rmontanana/';
    document.getElementById('rep-software').innerHTML = rtbl([[RT('rep.sw.component')], [RT('rep.sw.version')], [RT('rep.sw.role')], [RT('rep.sw.source')]], [
        ['BayesNet', '1.5.1', 'bayesnet', ext(gitea + 'BayesNet/releases/tag/v1.5.1', RT('rep.sw.tag') + ' v1.5.1')],
        ['Platform', '1.1.8', 'platform', ext(gitea + 'Platform/commit/948693d', RT('rep.sw.commit') + ' 948693d')],
        ['fimdlp', '3.0.1', 'fimdlp', ext('https://github.com/rmontanana/mdlp', 'github.com/rmontanana/mdlp')],
        ['folding', '2.0.0', 'folding', ext('https://github.com/rmontanana/Folding', 'github.com/rmontanana/Folding')],
        ['libtorch', '2.7.0', 'torch', 'pytorch.org'],
        ['Open MPI', '4.1.6', 'mpi', 'open-mpi.org'],
        ['GCC', '14.3.0', 'gcc', 'conda-forge'],
        ['Conan / CMake', '2.34.0 / 3.31.6', 'conan', ''],
        ['Rocky Linux', '8.9 (glibc 2.28)', 'os', ''],
        ['Python', '3.12 · NumPy 2.5.4 · SciPy 1.18.1 · baycomp 1.0.3 · Matplotlib 3.11.2', 'py', 'analysis_lib/requirements.txt']
    ].map(([c, v, k, src]) => `<tr><td><strong>${c}</strong></td><td>${v}</td><td>${RT('rep.sw.' + k)}</td><td>${src}</td></tr>`), 'wrap');

    const names = d => d.map(x => `<code>${x}</code>`).join(', ');
    const ne = AppData.obs.not_executable_a2de;
    const hOrder = Object.keys(H_GB).sort((a, b) => H_GB[a] - H_GB[b]);
    document.getElementById('rep-memory').innerHTML = rtbl([[RT('rep.mem.group')], [RT('rep.mem.datasets')], [RT('rep.mem.gb')], [RT('rep.mem.how')]], [
        `<tr><td><strong>L</strong></td><td>${RT('rep.mem.L')}</td><td>${RT('rep.mem.less')}</td><td>${RT('rep.mem.Lhow')}</td></tr>`,
        `<tr><td><strong>M</strong></td><td>${names(M_DATASETS)}</td><td>11–46</td><td>${RT('rep.mem.Mhow')}</td></tr>`,
        `<tr><td><strong>H</strong></td><td>${hOrder.map(d => `<code>${d}</code> (${H_GB[d]})`).join(', ')}</td><td>70–329</td><td>${RT('rep.mem.Hhow')}</td></tr>`,
        `<tr><td><strong>${RT('rep.mem.X')}</strong></td><td>${Object.keys(ne).map(d => `<code>${d}</code> (${ne[d]})`).join(', ')}</td><td>${fmtInt(3000)}–${fmtInt(10000)}</td><td>${RT('rep.mem.Xhow')}</td></tr>`
    ], 'wrap');

    const files = AppData.manifest.files.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    let total = 0;
    const rows = files.map(f => {
        const p = f.title.split('|').map(x => x.trim());
        total += f.duration;
        return `<tr><td><code>${p[2]}</code></td><td>${p[1]}</td><td><code>${f.model}</code></td><td>${f.date} ${f.time}</td>
            <td class="num">${f.used}</td><td class="num">${duration(f.duration)}</td></tr>`;
    });
    document.getElementById('rep-launches').innerHTML = rtbl([[RT('rep.la.launch')], [RT('rep.la.series')], ['Platform'],
        [RT('rep.la.start')], [RT('rep.la.n'), 1], [RT('rep.la.dur'), 1]], rows);
    document.getElementById('rep-launches-note').innerHTML = RT('rep.la.note', fmt(total / 3600, 1), fmt(3.8, 1));
    const v = AppData.manifest.environment.version;
    const p = document.getElementById('rep-declared') || document.getElementById('rep-software').insertAdjacentElement('afterend', Object.assign(document.createElement('p'), { id: 'rep-declared', className: 'table-note' }));
    p.innerHTML = RT('rep.sw.declared', v.join(', '));
}

document.addEventListener('DOMContentLoaded', () => {
    startPage(renderReplicate).then(() => { if (location.hash) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); } });
});
