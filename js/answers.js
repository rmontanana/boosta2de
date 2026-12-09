/* Answers page: table of contents, summary table and the table of times. */
i18n.add({
    en: {
        'ans.header': 'Answers to the research questions',
        'ans.subtitle': 'What the second execution says about each question, read with the rules fixed before seeing the results',
        'ans.toc.summary': 'Summary', 'ans.toc.overall': 'Taken together',
        'ans.col.answer': 'Answer', 'ans.col.kind': 'Character',
        'ans.q1': 'Does BoostA2DE match the accuracy of A2DE with a fraction of its sub-models?',
        'ans.q2': 'Does the second superparent add accuracy over BoostAODE, and at what cost in size?',
        'ans.q3': 'How does BoostA2DE compare with AODE?',
        'ans.q4': 'Are there differences among the four classifiers as a whole?',
        'ans.q5': 'What do the pair-selection criterion and the boosting weights contribute?',
        'ans.q6': 'Where does BoostA2DE pay off: medium or high dimensionality?',
        'ans.q7': 'What is its computational cost?',
        'ans.a1': 'Yes. BoostA2DE is not inferior to A2DE and is in fact more accurate, with 2.7 % of its sub-models. H1, H2 and H4 hold.',
        'ans.a2': 'There is no evidence that the second superparent adds accuracy over BoostAODE. It does not lose accuracy, and the model has about 9 times more cells. H3 does not hold.',
        'ans.a3': 'BoostA2DE is more accurate than AODE.',
        'ans.a4': 'With the four models there are differences, and BoostA2DE separates from A2DE and from AODE, not from BoostAODE. Without A2DE the global test does not reject.',
        'ans.a5': 'No variant differs from the default configuration after Holm. Without weights the ensemble does not fall below A2DE: the second part of H5 does not hold.',
        'ans.a6': 'There is no evidence that the advantage differs between bands. Compression does grow with the number of attributes.',
        'ans.a7': 'BoostA2DE takes about 9 times as long to train as BoostAODE and predicts about 50 times faster than A2DE. Against A2DE, training is slower where the model of A2DE is small (1.9 times, 25 datasets) and faster where it is large (0.32 times, 13 datasets).',
        'ans.kind.conf': 'confirmatory', 'ans.kind.sec': 'secondary', 'ans.kind.abl': 'ablation', 'ans.kind.exp': 'exploratory', 'ans.kind.desc': 'descriptive',
        'ans.t.train': 'Training (s)', 'ans.t.pred': 'Prediction (s)', 'ans.t.median': 'median', 'ans.t.mean': 'mean',
        'ans.t.a2de': 'A2DE (38 datasets)'
    },
    es: {
        'ans.header': 'Respuestas a las preguntas de investigación',
        'ans.subtitle': 'Qué dice la segunda ejecución sobre cada pregunta, leído con las reglas fijadas antes de ver los resultados',
        'ans.toc.summary': 'Resumen', 'ans.toc.overall': 'En conjunto',
        'ans.col.answer': 'Respuesta', 'ans.col.kind': 'Carácter',
        'ans.q1': '¿Iguala BoostA2DE el acierto de A2DE con una fracción de sus submodelos?',
        'ans.q2': '¿Aporta el segundo superpadre acierto sobre BoostAODE y a qué coste de tamaño?',
        'ans.q3': '¿Cómo se sitúa BoostA2DE frente a AODE?',
        'ans.q4': '¿Hay diferencias entre los cuatro clasificadores en conjunto?',
        'ans.q5': '¿Qué aportan el criterio de selección de pares y los pesos del boosting?',
        'ans.q6': '¿Dónde compensa BoostA2DE: dimensionalidad media o alta?',
        'ans.q7': '¿Cuál es su coste computacional?',
        'ans.a1': 'Sí. BoostA2DE no es inferior a A2DE y de hecho acierta más, con el 2,7 % de sus submodelos. H1, H2 y H4 se cumplen.',
        'ans.a2': 'No hay evidencia de que el segundo superpadre aporte acierto sobre BoostAODE. No lo pierde, y el modelo tiene unas 9 veces más celdas. H3 no se cumple.',
        'ans.a3': 'BoostA2DE supera a AODE en acierto.',
        'ans.a4': 'Con los cuatro modelos hay diferencias, y BoostA2DE se separa de A2DE y de AODE, no de BoostAODE. Sin A2DE el test global no rechaza.',
        'ans.a5': 'Ninguna variante difiere de la configuración por defecto tras Holm. Sin pesos, el ensemble no cae por debajo de A2DE: la segunda parte de H5 no se cumple.',
        'ans.a6': 'No hay evidencia de que la ventaja difiera entre bandas. La compresión sí crece con el número de atributos.',
        'ans.a7': 'BoostA2DE tarda en entrenar unas 9 veces lo que BoostAODE y predice unas 50 veces más rápido que A2DE. Frente a A2DE, el entrenamiento es más lento donde el modelo de A2DE es pequeño (1,9 veces, 25 datasets) y más rápido donde es grande (0,32 veces, 13 datasets).',
        'ans.kind.conf': 'confirmatoria', 'ans.kind.sec': 'secundaria', 'ans.kind.abl': 'ablación', 'ans.kind.exp': 'exploratoria', 'ans.kind.desc': 'descriptiva',
        'ans.t.train': 'Entrenamiento (s)', 'ans.t.pred': 'Predicción (s)', 'ans.t.median': 'mediana', 'ans.t.mean': 'media',
        'ans.t.a2de': 'A2DE (38 datasets)'
    }
});

const ANS_KIND = ['conf', 'conf', 'sec', 'sec', 'abl', 'exp', 'desc'];
const ANS_BADGE = { conf: 'badge-accent', sec: 'badge-info', abl: 'badge-warning', exp: 'badge-neutral', desc: 'badge-neutral' };
/* Seconds per fold: [series, training median, training mean, prediction median, prediction mean] */
const ANS_TIMES = [['S1', 0.11, 1.30, 0.05, 0.68], ['S2', 77.8, 323.9, 27.0, 150.0], ['S3', 1.6, 16.2, 0.14, 0.95], ['S4', 27.8, 297.4, 0.17, 1.43]];

function renderAnswers() {
    const t = i18n.t;
    document.getElementById('ans-toc').innerHTML = `<a href="#summary">${t('ans.toc.summary')}</a>` +
        ANS_KIND.map((_, i) => `<a href="#rq${i + 1}">RQ${i + 1}</a>`).join('') + `<a href="#overall">${t('ans.toc.overall')}</a>`;
    document.getElementById('ans-summary').innerHTML = `<table class="data-table wrap"><thead><tr><th>RQ</th><th>${t('ans.col.answer')}</th>
        <th>${t('ans.col.kind')}</th></tr></thead><tbody>${ANS_KIND.map((k, i) => `<tr><td><a href="#rq${i + 1}"><strong>RQ${i + 1}</strong></a></td>
        <td>${t('ans.a' + (i + 1))}</td><td><span class="badge ${ANS_BADGE[k]}">${t('ans.kind.' + k)}</span></td></tr>`).join('')}</tbody></table>`;
    const dec = v => (v >= 10 ? 1 : 2);
    const grp = k => `<th class="num" colspan="2" style="text-align:center">${t('ans.t.' + k)}</th>`;
    const sub = `<th class="num">${t('ans.t.median')}</th><th class="num">${t('ans.t.mean')}</th>`;
    document.getElementById('ans-times').innerHTML = `<table class="data-table"><thead>
        <tr><th rowspan="2">${t('common.classifier')}</th>${grp('train')}${grp('pred')}</tr><tr>${sub}${sub}</tr></thead><tbody>
        ${ANS_TIMES.map(([s, ...v]) => `<tr><td><span class="clf clf--${s}">${s === 'S2' ? t('ans.t.a2de') : SERIES[s].name}</span></td>
        ${v.map(x => `<td class="num">${fmt(x, dec(x))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

document.addEventListener('DOMContentLoaded', () => {
    startPage(renderAnswers).then(() => { if (location.hash) { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); } });
});
