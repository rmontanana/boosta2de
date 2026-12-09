# BoostA2DE

Web site of the experimental study of **BoostA2DE**, a boosted ensemble of
two-superparent Bayesian network classifiers (SP2DE), compared with AODE, A2DE
and BoostAODE over 40 datasets.

**Site:** https://rmontanana.github.io/boosta2de/ ·
**Datasets:** [doi:10.5281/zenodo.24691391](https://doi.org/10.5281/zenodo.24691391)

The repository is self-contained: besides the site it holds the raw result
files of the experiment, the analysis script, the job scripts and the expected
output, so the study can be checked and replicated from here.

## Pages

| Page | Content |
|---|---|
| `index.html` | What BoostA2DE is, key figures, research questions |
| `design.html` | Method, questions and hypotheses, datasets, validation protocol, measures, series, frozen analysis plan and its amendments |
| `results.html` | Summary by classifier, paired comparisons (Wilcoxon, Holm, Hodges–Lehmann, non-inferiority, Bayesian), CLC, Friedman, bands, times, complementary measures; table by dataset and by fold with CSV export |
| `charts.html` | Nine charts (accuracy scatter and differences, critical-difference diagram, compression, model size, CLC, Bayesian posterior, times) with PNG export |
| `ablation.html` | The five configurations of BoostA2DE: pair-selection criterion (β), random order, boosting without weights |
| `answers.html` | Answers to the seven research questions, read with the rules of the frozen plan; post hoc observations kept apart |
| `replicate.html` | Replication at three levels: re-run the analysis, re-run some datasets, repeat the whole execution |
| `ai-prompt.html` | Builds a prompt with the data of the study to ask an AI assistant |

English and Spanish, light and dark themes. Static HTML, CSS and vanilla
JavaScript, with Chart.js from a CDN; no build step. GitHub Pages serves the
`main` branch from the root.

## Structure

```
index.html, design.html, results.html, charts.html, ablation.html, answers.html, replicate.html, ai-prompt.html
css/            theme.css, layout.css, components.css (shared look), site.css (this site)
js/             theme.js, i18n.js, shell.js (navbar, footer, credits), data.js (loading and helpers),
                chart-common.js and one script per page
data/           the four JSON files the pages load (generated; do not edit)
results/        the 40 result files of the second execution, as written by Platform
datasets/       metadata of the 40 datasets, provenance.csv, SHA256SUMS
analysis_lib/   stats.py, the analysis script of the experiment (unmodified copy), posthoc.py (post hoc tables of the Answers page) and the requirements
replication/    expected/ (output of the analysis and of posthoc.py), samme/ (12 result files of the exploratory SAMME pilot, read by posthoc.py), jobs/ (driver, batches, record, log),
                scripts/ (dataset download, comparison of results), docs/ (frozen analysis plan, dataset provenance), env.example
generate_data.py   results/ + datasets/ -> data/, calling the functions of analysis_lib/stats.py
check_data.py      regenerates data/ and compares it (byte for byte, or value by value with tolerance); compares it with replication/expected/
```

## Data pipeline

Every number on the site is computed by `analysis_lib/stats.py`, the script
that produced the written report, so the site cannot drift from it.

```bash
python3.12 -m venv .venv
.venv/bin/pip install -r analysis_lib/requirements.txt
.venv/bin/python generate_data.py     # writes data/*.json
.venv/bin/python check_data.py        # exit code 0: data/ is reproducible and matches the report
python3 -m http.server 8000           # http://localhost:8000
```

Run `check_data.py` after touching `generate_data.py`, `analysis_lib/`,
`results/` or `datasets/`. `analysis_lib/stats.py` is a copy: change it in the
repository of the experiment and copy it again.

## Software of the experiment

BayesNet 1.5.1 and Platform 1.1.8 (C++), by Ricardo Montañana Gómez. See
`replicate.html` for versions, sources and commands.

## Authors

Ricardo Montañana Gómez, Jose Gámez and Jose M. Puerta — University of
Castilla-La Mancha.

## Licence

Code under the MIT licence. Each dataset keeps the licence of its source
(`datasets/provenance.csv`).
