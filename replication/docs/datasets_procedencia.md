# Procedencia y licencias de los 40 datasets

Comprobado el 2026-11-30 contra la API pública de OpenML (`/api/v1/json/data/<id>`) y regenerando los 40 CSV con `scripts/download_boosta2de.py`.

## Resumen

- Los 40 datasets proceden de OpenML y siguen activos allí. El identificador fija la versión.
- Licencia declarada en OpenML: Public en 35, CC0 en 3, CC BY 4.0 en 1, Unknown en 1. «Public» es la etiqueta por defecto de OpenML: indica que los datos son públicos, pero no es una licencia verificada.
- Casos que hay que resolver antes de redistribuir: `otto` (licencia «Unknown», datos de una competición de Kaggle) y `bioresponse` (también de una competición de Kaggle, aunque OpenML diga «Public»). `naticusdroid` es CC BY 4.0 y exige atribución.
- Reproducibilidad: 28 de los 40 CSV regenerados hoy son idénticos byte a byte a los del experimento (`datasets/SHA256SUMS`). Los otros 12 tienen los mismos valores y difieren solo en cómo se escriben los números (véase abajo).

## `otto` y `bioresponse`: reglas de las competiciones de Kaggle

Leídas el 2026-11-30 en las páginas de reglas de cada competición (hace falta sesión iniciada en Kaggle).

- **`otto`** ([Otto Group Product Classification Challenge](https://www.kaggle.com/competitions/otto-group-product-classification-challenge/rules), 2015). El apartado «Intellectual Property – Data» lo prohíbe expresamente: los participantes usan los datos «solely for the purpose and duration of the Competition» y se comprometen a «not to transmit, duplicate, publish, redistribute or otherwise provide or make available the Data to any party not participating in the Competition»; además, participar no concede «a license […] under, or any right of ownership in, any of the Data». **No se puede incluir en un paquete público.**
- **`bioresponse`** ([Predicting a Biological Response](https://www.kaggle.com/competitions/bioresponse/rules), Boehringer Ingelheim, 2012). Las reglas solo dicen que no se permite compartir datos en privado fuera de los equipos y remiten a unos términos modificados (documento «BIPI-Kaggle Modified Terms and Conditions 02.21.12»). En ese documento no hay ninguna cláusula sobre el uso o la redistribución de los datos de la competición, ni tampoco ninguna licencia sobre ellos. **Sin licencia expresa, tampoco conviene redistribuirlo.**

Para los dos, el paquete público lleva el identificador de OpenML, el script de descarga y el SHA-256 del CSV del experimento, de modo que cualquiera lo reconstruya y lo compruebe. `bioresponse` se regenera idéntico byte a byte; `otto` es uno de los 12 con distinto formato numérico (véase abajo).

## Datasets con origen en UCI: licencia confirmada

Comprobado el 2026-11-30 en la página de cada dataset del UCI Machine Learning Repository, que declara la licencia y da un DOI para citarlo. Los 28 datasets de origen UCI están bajo **Creative Commons Attribution 4.0 International (CC BY 4.0)**: se pueden redistribuir y transformar citando la fuente. La correspondencia entre el dataset de OpenML y el de UCI es nuestra, hecha por nombre y contenido; OpenML no la da de forma explícita en todos los casos.

| Dataset | UCI | Nombre en UCI | Licencia en UCI | DOI | Nota |
|---|---:|---|---|---|---|
| `cardiotocography` | [193](https://archive.ics.uci.edu/dataset/193) | Cardiotocography | CC BY 4.0 | [10.24432/C51S4N](https://doi.org/10.24432/C51S4N) |  |
| `cnae-9` | [233](https://archive.ics.uci.edu/dataset/233) | CNAE-9 | CC BY 4.0 | [10.24432/C51G7P](https://doi.org/10.24432/C51G7P) |  |
| `connect-4` | [26](https://archive.ics.uci.edu/dataset/26) | Connect-4 | CC BY 4.0 | [10.24432/C59P43](https://doi.org/10.24432/C59P43) |  |
| `dna` | [69](https://archive.ics.uci.edu/dataset/69) | Molecular Biology (Splice-junction Gene Sequences) | CC BY 4.0 | [10.24432/C5M888](https://doi.org/10.24432/C5M888) | versión Statlog, binarizada (180 variables), derivada de este dataset |
| `dota2` | [367](https://archive.ics.uci.edu/dataset/367) | Dota2 Games Results | CC BY 4.0 | [10.24432/C5W593](https://doi.org/10.24432/C5W593) |  |
| `first-order-theorem-proving` | [249](https://archive.ics.uci.edu/dataset/249) | First-order theorem proving | CC BY 4.0 | [10.24432/C5RC9X](https://doi.org/10.24432/C5RC9X) |  |
| `gas-drift` | [224](https://archive.ics.uci.edu/dataset/224) | Gas Sensor Array Drift Dataset | CC BY 4.0 | [10.24432/C5RP6W](https://doi.org/10.24432/C5RP6W) |  |
| `gesture-phase` | [302](https://archive.ics.uci.edu/dataset/302) | Gesture Phase Segmentation | CC BY 4.0 | [10.24432/C5Z32C](https://doi.org/10.24432/C5Z32C) | ficheros *processed* |
| `har` | [240](https://archive.ics.uci.edu/dataset/240) | Human Activity Recognition Using Smartphones | CC BY 4.0 | [10.24432/C54S4K](https://doi.org/10.24432/C54S4K) |  |
| `hill-valley` | [166](https://archive.ics.uci.edu/dataset/166) | Hill-Valley | CC BY 4.0 | [10.24432/C5JC8P](https://doi.org/10.24432/C5JC8P) |  |
| `isolet` | [54](https://archive.ics.uci.edu/dataset/54) | ISOLET | CC BY 4.0 | [10.24432/C51G69](https://doi.org/10.24432/C51G69) |  |
| `kr-vs-kp` | [22](https://archive.ics.uci.edu/dataset/22) | Chess (King-Rook vs. King-Pawn) | CC BY 4.0 | [10.24432/C5DK5C](https://doi.org/10.24432/C5DK5C) |  |
| `madelon` | [171](https://archive.ics.uci.edu/dataset/171) | Madelon | CC BY 4.0 | [10.24432/C5602H](https://doi.org/10.24432/C5602H) |  |
| `mfeat-factors` | [72](https://archive.ics.uci.edu/dataset/72) | Multiple Features | CC BY 4.0 | [10.24432/C5HC70](https://doi.org/10.24432/C5HC70) | subconjunto *factors* |
| `mfeat-karhunen` | [72](https://archive.ics.uci.edu/dataset/72) | Multiple Features | CC BY 4.0 | [10.24432/C5HC70](https://doi.org/10.24432/C5HC70) | subconjunto *Karhunen* |
| `miniboone` | [199](https://archive.ics.uci.edu/dataset/199) | MiniBooNE particle identification | CC BY 4.0 | [10.24432/C5QC87](https://doi.org/10.24432/C5QC87) | OpenML declara CC0 |
| `musk` | [75](https://archive.ics.uci.edu/dataset/75) | Musk (Version 2) | CC BY 4.0 | [10.24432/C51608](https://doi.org/10.24432/C51608) |  |
| `naticusdroid` | [722](https://archive.ics.uci.edu/dataset/722) | NATICUSdroid (Android Permissions) | CC BY 4.0 | [10.24432/C5FS64](https://doi.org/10.24432/C5FS64) | versión de TabArena; OpenML también declara CC BY 4.0 |
| `nomao` | [227](https://archive.ics.uci.edu/dataset/227) | Nomao | CC BY 4.0 | [10.24432/C53G79](https://doi.org/10.24432/C53G79) |  |
| `optdigits` | [80](https://archive.ics.uci.edu/dataset/80) | Optical Recognition of Handwritten Digits | CC BY 4.0 | [10.24432/C50P49](https://doi.org/10.24432/C50P49) |  |
| `phishing-websites` | [327](https://archive.ics.uci.edu/dataset/327) | Phishing Websites | CC BY 4.0 | [10.24432/C51W2X](https://doi.org/10.24432/C51W2X) |  |
| `qsar-biodeg` | [254](https://archive.ics.uci.edu/dataset/254) | QSAR biodegradation | CC BY 4.0 | [10.24432/C5H60M](https://doi.org/10.24432/C5H60M) |  |
| `satimage` | [146](https://archive.ics.uci.edu/dataset/146) | Statlog (Landsat Satellite) | CC BY 4.0 | [10.24432/C55887](https://doi.org/10.24432/C55887) |  |
| `semeion` | [178](https://archive.ics.uci.edu/dataset/178) | Semeion Handwritten Digit | CC BY 4.0 | [10.24432/C5SC8V](https://doi.org/10.24432/C5SC8V) |  |
| `spambase` | [94](https://archive.ics.uci.edu/dataset/94) | Spambase | CC BY 4.0 | [10.24432/C53G6X](https://doi.org/10.24432/C53G6X) |  |
| `splice` | [69](https://archive.ics.uci.edu/dataset/69) | Molecular Biology (Splice-junction Gene Sequences) | CC BY 4.0 | [10.24432/C5M888](https://doi.org/10.24432/C5M888) |  |
| `steel-plates-fault` | [198](https://archive.ics.uci.edu/dataset/198) | Steel Plates Faults | CC BY 4.0 | [10.24432/C5J88N](https://doi.org/10.24432/C5J88N) | en OpenML, versión de dos clases |
| `waveform-5000` | [108](https://archive.ics.uci.edu/dataset/108) | Waveform Database Generator (Version 2) | CC BY 4.0 | [10.24432/C56014](https://doi.org/10.24432/C56014) | versión con 40 variables (19 de ruido) |

Quedan fuera de esta comprobación los 12 que no vienen de UCI: `indian-pines` y `usps` (CC0 en OpenML), `otto` y `bioresponse` (Kaggle, véase arriba), los cinco del AutoML Challenge de ChaLearn (`jannis`, `jasmine`, `madeline`, `philippine`, `volkert`), `scene` (Mulan), `texture` (proyecto ELENA, vía KEEL) y `meta_stream_intervals` (sin origen declarado).

## Los 8 restantes: ninguna licencia expresa

Investigados el 2026-11-30 en sus fuentes originales. En ninguno hay una licencia que permita redistribuir, y tampoco una prohibición expresa.

- **`jannis`, `jasmine`, `madeline`, `philippine`, `volkert`** (ChaLearn AutoML Challenge 2015-2016). La página de datos de ChaLearn no tiene licencia ni condiciones. Las reglas generales de ChaLearn dicen que los datos están «freely available to the participants […] under license terms provided with the data», pero los ficheros no traen ninguna. El capítulo de Guyon et al. (2019) dice que los materiales «have been made publicly available», que es disponibilidad y no licencia. Según su apéndice, `madeline` deriva de Madelon (CC BY 4.0 en UCI, pero es otra variante) y `jannis` del benchmark SAIAPR TC-12 («free of charge and without any copyright restrictions», dicho del benchmark original).
- **`scene`** (Mulan; Boutell et al., 2004). Las páginas de Mulan no declaran licencia ni condiciones.
- **`texture`** (proyecto ELENA, vía KEEL). ELENA lo ofrece «to be used for tests and benchmarks of machine-learning classification algorithms» por FTP anónimo; KEEL solo pide que se le cite. Ninguna licencia.
- **`meta_stream_intervals`** (OpenML 279). Sin descripción ni origen. Por contenido y fecha encaja con el metadataset de van Rijn et al., «Algorithm Selection on Data Streams» (2014), que dice hacerlo «publicly available» sin licencia; la atribución es una inferencia.

**Decisión para el paquete:** se redistribuyen solo los 30 con licencia expresa (28 CC BY 4.0 y 2 CC0). Los otros 10 (estos 8, `otto` y `bioresponse`) van con metadatos, SHA-256 y `zenodo/fetch_not_included.py`, que los reconstruye desde OpenML byte a byte (comprobado para los 10).

## Transformación respecto a OpenML

La que hace `scripts/download_boosta2de.py`, y ninguna más:

1. Las variables se escriben en el orden de OpenML; las categóricas como texto y las numéricas como números.
2. La clase pasa a la última columna y se llama `target` (la columna «Clase en OpenML» de la tabla da su nombre original).
3. No se admite ningún valor perdido; no se imputa ni se elimina nada.
4. No hay selección de instancias ni de variables, ni discretización: la discretización la hace Platform en cada *fold*.

## Los 12 CSV que no coinciden byte a byte

`cnae-9`, `indian-pines`, `isolet`, `madelon`, `meta_stream_intervals`, `mfeat-factors`, `miniboone`, `musk`, `optdigits`, `otto`, `semeion` y `spambase` se descargaron en agosto de 2026 con una versión anterior del script, que escribía los valores enteros sin decimales (`0` en vez de `0.0`). Comparados celda a celda con los regenerados: misma forma, misma cabecera, misma clase y diferencia numérica máxima 0 (en `miniboone`, 1,1e-13, por la escritura de los decimales). El paquete público debe contener los CSV del experimento, no los regenerados, para que los SHA-256 coincidan.

## Tabla

| Dataset | OpenML | Nombre en OpenML | Versión | Licencia en OpenML | Origen | Clase en OpenML | CSV regenerado |
|---|---:|---|---:|---|---|---|---|
| `bioresponse` | [45019](https://www.openml.org/d/45019) | Bioresponse | 3 | Public | Kaggle, competición «Predicting a Biological Response» (Boehringer Ingelheim, 2011); versión del *tabular benchmark* de Grinsztajn et al. | target | idéntico |
| `cardiotocography` | [1466](https://www.openml.org/d/1466) | cardiotocography | 1 | Public | UCI | Class | idéntico |
| `cnae-9` | [1468](https://www.openml.org/d/1468) | cnae-9 | 1 | Public | UCI | Class | solo formato |
| `connect-4` | [40668](https://www.openml.org/d/40668) | connect-4 | 2 | Public | UCI | class | idéntico |
| `dna` | [40670](https://www.openml.org/d/40670) | dna | 1 | Public | UCI | class | idéntico |
| `dota2` | [45563](https://www.openml.org/d/45563) | Dota2-Games-Results-Data-Set | 1 | Public | UCI, Dota2 Games Results | Team_won | idéntico |
| `first-order-theorem-proving` | [1475](https://www.openml.org/d/1475) | first-order-theorem-proving | 1 | Public | UCI | Class | idéntico |
| `gas-drift` | [1476](https://www.openml.org/d/1476) | gas-drift | 1 | Public | UCI | Class | idéntico |
| `gesture-phase` | [4538](https://www.openml.org/d/4538) | GesturePhaseSegmentationProcessed | 1 | Public | UCI | Phase | idéntico |
| `har` | [1478](https://www.openml.org/d/1478) | har | 1 | Public | UCI | Class | idéntico |
| `hill-valley` | [1479](https://www.openml.org/d/1479) | hill-valley | 1 | Public | UCI | Class | idéntico |
| `indian-pines` | [41972](https://www.openml.org/d/41972) | Indian_pines | 1 | CC0 | Purdue University Research Repository | Class | solo formato |
| `isolet` | [300](https://www.openml.org/d/300) | isolet | 1 | Public | UCI | class | solo formato |
| `jannis` | [41168](https://www.openml.org/d/41168) | jannis | 1 | Public | ChaLearn AutoML Challenge | class | idéntico |
| `jasmine` | [41143](https://www.openml.org/d/41143) | jasmine | 1 | Public | ChaLearn AutoML Challenge | class | idéntico |
| `kr-vs-kp` | [3](https://www.openml.org/d/3) | kr-vs-kp | 1 | Public | UCI | class | idéntico |
| `madeline` | [41144](https://www.openml.org/d/41144) | madeline | 1 | Public | ChaLearn AutoML Challenge | class | idéntico |
| `madelon` | [1485](https://www.openml.org/d/1485) | madelon | 1 | Public | UCI | Class | solo formato |
| `meta_stream_intervals` | [279](https://www.openml.org/d/279) | meta_stream_intervals.arff | 1 | Public | no consta en OpenML | class | solo formato |
| `mfeat-factors` | [12](https://www.openml.org/d/12) | mfeat-factors | 1 | Public | UCI | class | solo formato |
| `mfeat-karhunen` | [16](https://www.openml.org/d/16) | mfeat-karhunen | 1 | Public | UCI | class | idéntico |
| `miniboone` | [41150](https://www.openml.org/d/41150) | MiniBooNE | 1 | CC0 | UCI, MiniBooNE particle identification | signal | solo formato |
| `musk` | [1116](https://www.openml.org/d/1116) | musk | 1 | Public | UCI, Musk (Version 2) | class | solo formato |
| `naticusdroid` | [46969](https://www.openml.org/d/46969) | NATICUSdroid | 3 | CC BY 4.0 | UCI (doi:10.24432/C5FS64), versión de TabArena | Malware | idéntico |
| `nomao` | [1486](https://www.openml.org/d/1486) | nomao | 1 | Public | UCI | Class | idéntico |
| `optdigits` | [28](https://www.openml.org/d/28) | optdigits | 1 | Public | UCI | class | solo formato |
| `otto` | [45548](https://www.openml.org/d/45548) | Otto-Group-Product-Classification-Challenge | 1 | Unknown | Kaggle, competición «Otto Group Product Classification Challenge» | target | solo formato |
| `philippine` | [41145](https://www.openml.org/d/41145) | philippine | 1 | Public | ChaLearn AutoML Challenge | class | idéntico |
| `phishing-websites` | [4534](https://www.openml.org/d/4534) | PhishingWebsites | 1 | Public | UCI | Result | idéntico |
| `qsar-biodeg` | [1494](https://www.openml.org/d/1494) | qsar-biodeg | 1 | Public | UCI | Class | idéntico |
| `satimage` | [182](https://www.openml.org/d/182) | satimage | 1 | Public | UCI | class | idéntico |
| `scene` | [312](https://www.openml.org/d/312) | scene | 1 | Public | Mulan (Boutell et al., 2004) | Urban | idéntico |
| `semeion` | [1501](https://www.openml.org/d/1501) | semeion | 1 | Public | UCI | Class | solo formato |
| `spambase` | [44](https://www.openml.org/d/44) | spambase | 1 | Public | UCI | class | solo formato |
| `splice` | [46](https://www.openml.org/d/46) | splice | 1 | Public | UCI | Class | idéntico |
| `steel-plates-fault` | [1504](https://www.openml.org/d/1504) | steel-plates-fault | 1 | Public | UCI | Class | idéntico |
| `texture` | [40499](https://www.openml.org/d/40499) | texture | 1 | Public | Proyecto ELENA (INPG-LTIRF, Grenoble), vía KEEL | Class | idéntico |
| `usps` | [41082](https://www.openml.org/d/41082) | USPS | 2 | CC0 | *The Elements of Statistical Learning* (Stanford) | int0 | idéntico |
| `volkert` | [41166](https://www.openml.org/d/41166) | volkert | 1 | Public | ChaLearn AutoML Challenge | class | idéntico |
| `waveform-5000` | [60](https://www.openml.org/d/60) | waveform-5000 | 1 | Public | UCI | class | idéntico |

«Origen» es el que declara OpenML en la descripción o en la URL original del dataset; «UCI» sin más detalle indica el UCI Machine Learning Repository, cuya licencia está confirmada dataset a dataset en la sección anterior.
