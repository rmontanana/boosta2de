#!/bin/bash
#SBATCH --partition=cpu
#SBATCH --exclusive
#SBATCH -w n013
#SBATCH --ntasks=48
#SBATCH --cpus-per-task=8
#SBATCH --time=14-00:00:00
#SBATCH -J boosta2de2
#SBATCH --output=excl2-%j.txt
#SBATCH --error=excl2-%j.err
#
# Conductor de la SEGUNDA EJECUCIÓN de la experimentación BoostA2DE en el nodo
# exclusivo n013 (Enmienda 2 de la P3, docs/P3_analisis_estadistico.md): las
# ocho series S1–S8 completas con BayesNet 1.5.1 y Platform 1.1.8. Mismo
# diseño que jobs/exclusive.sh (ejecución principal, 2026-11-03 a 2026-11-07),
# que se conserva tal cual. Diferencias:
#
#   * Los títulos empiezan por «E2 |»: el análisis usa solo esos JSON.
#   * Registro propio (registro_e2.tsv) y logs en logs/e2/.
#   * S1 va entera con b_grid: el segfault de XA1DE en splice era BayesNet#47,
#     corregido en la 1.4.2 (la prueba de humo lo comprueba).
#   * La prueba de humo exige Platform 1.1.8 y BayesNet 1.5.1 y comprueba que
#     el tope de hilos de predicción sale de las CPUs del proceso.
#   * Los binarios de la 1.1.7 en adelante llevan grabadas sus rutas de
#     bibliotecas: ya no se antepone ~/lib a LD_LIBRARY_PATH.
#
#   cd jobs && sbatch exclusive2.sh            (todo: humo, grupo H y series ligeras)
#   cd jobs && sbatch exclusive2.sh --no-smoke (sin la prueba de humo)
#   cd jobs && sbatch -w <nodo libre> --ntasks=<CPUs/8> exclusive2.sh --smoke-only
#                                              (ensayo de la prueba de humo en otro nodo)
#
# Un único trabajo --exclusive se queda con el nodo entero (48 tareas × 8 CPUs
# lógicas = 384) y dentro de la asignación ejecuta dos bucles en paralelo:
#
#   * Grupo H de A2DE (un dataset cada vez, `b_main --save`, 8 hilos), en el
#     orden de lotes/a2de-H.txt: de más a menos memoria libre (scene primero),
#     usps y madelon los últimos, cuando las series ligeras ya han terminado.
#   * Series ligeras con `mpirun -np 40 b_grid experiment`, por lotes y en
#     ROTACIÓN: lote k de S1, S3, S4 y A2DE-L antes del lote k+1, de modo que
#     los cuatro modelos de cada dataset se miden con pocas horas de
#     diferencia y con el mismo vecino del grupo H (P2 §7). Después A2DE-M
#     (4 ranks) y la ablación S5–S8.
#
# CPU: desde BayesNet 1.5.1 la predicción abre como mucho 0,95 × las CPUs de
# la máscara de afinidad del proceso (antes, 0,95 × las del nodo: 364 en n013,
# lo que inflaba los tiempos del boosting). Cada tarea usa 8 CPUs lógicas: el
# proceso del grupo H va con `taskset` a las 8 CPUs lógicas de los 4 últimos
# núcleos y los ranks de mpirun se atan a 8 hwthreads cada uno
# (--map-by slot:PE=8 --bind-to hwthread), así que el tope es 7 hilos.
#
# Memoria: Slurm no la reserva (CR_CPU), así que la reparte este script. Cada
# lanzamiento declara su necesidad en GB (peor caso de la tabla de
# [[06 Memoria de A2DE]]) y solo arranca si MemAvailable, descontando lo que
# acaba de arrancar y aún no es residente, deja además RESERVE_GB libres. La
# comprobación y la anotación se hacen bajo flock para que los dos bucles no
# se cuelen a la vez.
#
# Registro: registro_e2.tsv (una línea por evento inicio/fin de cada lanzamiento:
# trabajo, nodo, serie, lote, ranks, hilos, hiperparámetros, dataset activo
# del grupo H y JSON producido). El --title de cada lanzamiento lleva la misma
# información para que quede dentro del propio JSON de resultados.
#
# Reanudación: si el trabajo muere y se vuelve a enviar, los lanzamientos con
# «fin rc=0» en registro_e2.tsv se saltan. Un b_grid a medias no deja JSON, así
# que se repite entero (por eso los lotes son de horas, no de días).

set -u

PROJECT_DIR=/home/rmontanana/experiments/boosta2de
BIN=$HOME/bin
JOBDIR="${SLURM_SUBMIT_DIR:-$PWD}"
LOTES="$JOBDIR/lotes"
LOGDIR="$JOBDIR/logs/e2"
REG="$JOBDIR/registro_e2.tsv"
STATE="$JOBDIR/.estado-e2-${SLURM_JOB_ID:-local}"
PLATFORM_VERSION=1.1.8
BAYESNET_VERSION=1.5.1
THREADS="${SLURM_CPUS_PER_TASK:-8}"
RANKS_LIGHT=40
RANKS_M=4
RESERVE_GB=30          # margen que siempre queda libre (SO, caché, manager); el nodo tiene swap y si se agota, pagina
RAMP_S=180             # tiempo en que un lanzamiento recién arrancado cuenta como «pendiente»
POLL_S=300             # espera entre comprobaciones cuando no cabe nada
NODE=$(hostname -s)
JOB="${SLURM_JOB_ID:-local}"
SMOKE=1; SMOKE_ONLY=0
[ "${1:-}" = "--no-smoke" ] && SMOKE=0
[ "${1:-}" = "--smoke-only" ] && SMOKE_ONLY=1

# sbatch desde ssh no trae el entorno interactivo: PATH y bibliotecas a mano.
MPI_HOME=/opt/openmpi-4.1.6
export PATH="$HOME/bin:$MPI_HOME/bin:$PATH"
export LD_LIBRARY_PATH="$MPI_HOME/lib${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
unset PYCLASSIFIERS_PYTHON BOOST_ROOT BAYESNET_MAX_THREADS
GIT=$HOME/micromamba/envs/cpp/bin/git; [ -x "$GIT" ] || GIT=git

mkdir -p "$LOGDIR" "$STATE"
# Slurm pone TMPDIR en un directorio que no existe en el nodo (/scratch/jobs/<id>):
# los temporales van al directorio de estado y Open MPI a /tmp.
[ -d "${TMPDIR:-/nonexistent}" ] || export TMPDIR=/tmp
: > "$STATE/recent"
echo ninguno > "$STATE/h_active"
export OMP_NUM_THREADS="$THREADS" MKL_NUM_THREADS="$THREADS"
cd "$PROJECT_DIR" || exit 1

# CPUs lógicas de los 4 últimos núcleos físicos para el proceso del grupo H;
# los ranks de mpirun se reparten desde el principio y no llegan a ellas.
H_CPUS=$(lscpu -p=CPU,CORE | grep -v '^#' | sort -t, -k2,2n -k1,1n | tail -n "$THREADS" | cut -d, -f1 | paste -sd,)
# y las de los 4 núcleos anteriores para un b_main de las series ligeras (ranks=1 fuera del grupo H)
L1_CPUS=$(lscpu -p=CPU,CORE | grep -v '^#' | sort -t, -k2,2n -k1,1n | tail -n $(( 2 * THREADS )) | head -n "$THREADS" | cut -d, -f1 | paste -sd,)
MPI_BIND=(--use-hwthread-cpus --map-by "slot:PE=$THREADS" --bind-to hwthread --report-bindings)

# Necesidad de memoria del grupo H por dataset (GB, [[06 Memoria de A2DE]] §3, +5 %).
# madelon: 329 GB estimados; con el nodo vacío MemAvailable es ~364 GB, así que con
# 346 + 30 de reserva nunca entraba (2026-11-06 06:27, trabajo 230549 parado tras usps).
# Se declara lo estimado + proceso y se intenta, como dice 06 §4: si no cabe, se registra.
declare -A H_NEED=([usps]=303 [scene]=74 [mfeat-factors]=143 [volkert]=88 [philippine]=124
                   [indian-pines]=181 [cnae-9]=171 [madelon]=332)

# Cola de series ligeras: clave|serie|modelo|lote|ranks|GB|hiperparámetros
# GB por lanzamiento (peor caso con 40 ranks, [[06 Memoria de A2DE]] §3 y §4.1 y lo
# medido el 2026-11-03 en el trabajo 230517: XBA2DE llegó a 3,4 GB por rank en el
# lote 2 y, con usps residente, el nodo se puso a paginar):
#   XA1DE/XBAODE < 0,3 GB por rank → 40; XBA2DE hasta 3,5 GB por rank → 140;
#   A2DE-L: lote 1 (semeion 5,4 GB) 150, lote 2 (mfeat-karhunen 3,4) 100, lote 3 (jannis 3,1) 95;
#   A2DE-M: 4 ranks × 46 GB → 190.
declare -A L_NEED=([1]=150 [2]=100 [3]=95)
xba2de_need() { echo 140; }
LIGHT=()
for k in 1 2 3 4; do
    LIGHT+=("S1-$k|S1 AODE|XA1DE|light-$k|$RANKS_LIGHT|40|{}")
    LIGHT+=("S3-$k|S3 BoostAODE|XBAODE|light-$k|$RANKS_LIGHT|40|{}")
    LIGHT+=("S4-$k|S4 BoostA2DE|XBA2DE|light-$k|$RANKS_LIGHT|$(xba2de_need $k)|{}")
    [ "$k" -le 3 ] && LIGHT+=("S2L-$k|S2 A2DE grupo L|XA2DE|a2de-L-$k|$RANKS_LIGHT|${L_NEED[$k]}|{}")
done
LIGHT+=("S2M|S2 A2DE grupo M|XA2DE|a2de-M|$RANKS_M|190|{}")
for k in 1 2 3 4; do
    n=$(xba2de_need $k)
    LIGHT+=("S5-$k|S5 BoostA2DE beta=0|XBA2DE|light-$k|$RANKS_LIGHT|$n|{\"beta\": 0}")
    LIGHT+=("S6-$k|S6 BoostA2DE beta=5|XBA2DE|light-$k|$RANKS_LIGHT|$n|{\"beta\": 5}")
    LIGHT+=("S7-$k|S7 BoostA2DE order=rand|XBA2DE|light-$k|$RANKS_LIGHT|$n|{\"order\": \"rand\"}")
    LIGHT+=("S8-$k|S8 BoostA2DE weightless|XBA2DE|light-$k|$RANKS_LIGHT|$n|{\"weightless\": true}")
done

# --- utilidades --------------------------------------------------------------
now() { date '+%F %T'; }
log() { echo "$(now) [$1] ${*:2}"; }

if [ ! -f "$REG" ]; then
    printf 'evento\tfecha\ttrabajo\tnodo\tclave\tserie\tmodelo\tlote\tranks\thilos\thiperparametros\tH_activo\trc\tjson\n' > "$REG"
fi
registra() {   # evento clave serie modelo lote ranks hiper rc json
    printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' \
        "$1" "$(now)" "$JOB" "$NODE" "$2" "$3" "$4" "$5" "$6" "$THREADS" "$7" "$(cat "$STATE/h_active")" "$8" "$9" >> "$REG"
}
hecho() {   # ¿la clave ya tiene un fin con rc=0 en el registro?
    awk -F'\t' -v k="$1" '$1=="fin" && $5==k && $13=="0" {f=1} END{exit !f}' "$REG"
}
mem_avail_gb() { awk '/MemAvailable/{printf "%d", $2/1e6}' /proc/meminfo; }
pending_gb() {   # GB de lanzamientos de hace menos de RAMP_S segundos (aún no residentes)
    local t=$(date +%s)
    awk -v t="$t" -v r="$RAMP_S" '$1 > t-r {s+=$2} END{printf "%d", s}' "$STATE/recent"
}
# reserva <clave> <GB>: bajo flock, comprueba que cabe y lo anota como pendiente.
reserva() {
    (
        flock 9
        local avail pend
        avail=$(mem_avail_gb); pend=$(pending_gb)
        if [ $(( avail - pend - $2 )) -ge "$RESERVE_GB" ]; then
            echo "$(date +%s) $2 $1" >> "$STATE/recent"
            exit 0
        fi
        exit 1
    ) 9> "$STATE/lock"
}
nuevos_json() {   # ficheros de results/ que no estaban en la lista $1, del modelo $2 y no reclamados ya en el registro
    ls results/*.json 2>/dev/null | grep -vxF -f "$1" | xargs -n1 basename 2>/dev/null \
        | { if [ -n "${2:-}" ]; then grep -F "_${2}_"; else cat; fi; } \
        | grep -vxF -f <(awk -F'\t' '$1=="fin"{split($14,a,/[, #]/); for(i in a) if(a[i]!="") print a[i]}' "$REG") \
        | paste -sd, -
}

# ejecuta <clave> <serie> <modelo> <lote|dataset> <ranks> <GB> <hiper>
# ranks=1 → b_main sobre un dataset (grupo H); ranks>1 → mpirun b_grid sobre un lote.
ejecuta() {
    local key=$1 serie=$2 model=$3 lote=$4 ranks=$5 need=$6 hyper=$7
    local title log before rc json
    title="E2 | $serie | $key | $NODE exclusivo trabajo $JOB | $ranks ranks x $THREADS hilos | H activo: $(cat "$STATE/h_active")"
    log="$LOGDIR/$key-$JOB.txt"
    before=$(mktemp -p "$STATE"); ls results/*.json > "$before" 2>/dev/null
    registra inicio "$key" "$serie" "$model" "$lote" "$ranks" "$hyper" "" ""
    log "$key" "inicio: $title (log $log)"
    if [ "$ranks" -eq 1 ]; then
        cpus=$H_CPUS; [ "${key:0:3}" = S2H ] || cpus=$L1_CPUS
        taskset -c "$cpus" "$BIN/b_main" -m "$model" --discretize --discretize-algo pkilog --stratified \
            --no-train-score --save --hyperparameters "$hyper" -d "$lote" --title "$title" > "$log" 2>&1
        rc=$?
    else
        mpirun -np "$ranks" "${MPI_BIND[@]}" -x OMP_NUM_THREADS -x MKL_NUM_THREADS \
            "$BIN/b_grid" experiment -m "$model" --discretize --discretize-algo pkilog --stratified \
            --no-train-score --save --hyperparameters "$hyper" --datasets-file "$LOTES/$lote.txt" \
            --title "$title" > "$log" 2>&1
        rc=$?
    fi
    json=$(nuevos_json "$before" "$model"); rm -f "$before"
    [ "$rc" -eq 0 ] && [ -z "$json" ] && { log "$key" "AVISO: rc=0 pero no hay JSON nuevo"; rc=98; }
    registra fin "$key" "$serie" "$model" "$lote" "$ranks" "$hyper" "$rc" "$json"
    log "$key" "fin rc=$rc json=${json:-ninguno}"
    return "$rc"
}

# --- cabecera ----------------------------------------------------------------
echo "=== Trabajo $JOB en $NODE, $(now): $(nproc) CPUs lógicas, $THREADS hilos por proceso ==="
grep -E 'MemTotal|MemAvailable' /proc/meminfo
echo "Platform: $("$BIN/b_main" --version 2>&1 | head -1); repositorio $("$GIT" -C "$PROJECT_DIR" log --oneline -1 2>/dev/null || echo '?'); $(mpirun --version 2>&1 | head -1)"
echo "Lanzamientos ya hechos (se saltan): $(awk -F'\t' '$1=="fin" && $13=="0"{printf "%s ", $5}' "$REG")"
echo

# --- prueba de humo ----------------------------------------------------------
# Las versiones se comprueban siempre, con o sin prueba de humo.
pv=$("$BIN/b_main" --version 2>&1 | head -1)
[ "$pv" = "$PLATFORM_VERSION" ] || { log humo "FALLO: b_main es Platform «$pv», no $PLATFORM_VERSION"; exit 1; }
if [ "$SMOKE" -eq 1 ]; then
    humo_before=$(mktemp -p "$STATE"); ls results/*.json > "$humo_before" 2>/dev/null
    log humo "b_main TAN (versión de BayesNet) y XBAODE (hilos) en steel-plates-fault, 1 seed, guardados en $STATE/humo-version"
    mkdir -p "$STATE/humo-version"
    taskset -c "$L1_CPUS" "$BIN/b_main" -m TAN --discretize --discretize-algo pkilog --stratified --no-train-score \
        --seeds 42 -d steel-plates-fault --save --folder "$STATE/humo-version/" --title humo > "$LOGDIR/humo-version-$JOB.txt" 2>&1 \
        || { log humo "FALLO b_main TAN (rc=$?), ver $LOGDIR/humo-version-$JOB.txt"; exit 1; }
    bv=$(grep -ho '"version": *"[^"]*"' "$STATE"/humo-version/results_*_TAN_*.json | head -1 | cut -d'"' -f4)
    [ "$bv" = "$BAYESNET_VERSION" ] || { log humo "FALLO: BayesNet es «$bv», no $BAYESNET_VERSION"; exit 1; }
    # Con 8 CPUs lógicas XBAODE no pasa de unos 17 hilos vivos (medido el 2026-11-28);
    # con el tope antiguo (0,95 × CPUs del nodo) pasaba de 60.
    taskset -c "$L1_CPUS" "$BIN/b_main" -m XBAODE --discretize --discretize-algo pkilog --stratified --no-train-score \
        --seeds 42 -d steel-plates-fault --save --folder "$STATE/humo-version/" --title humo >> "$LOGDIR/humo-version-$JOB.txt" 2>&1 &
    hp=$!; hmax=0
    while kill -0 "$hp" 2>/dev/null; do
        ht=$(awk '/^Threads:/{print $2}' "/proc/$hp/status" 2>/dev/null)
        [ -n "$ht" ] && [ "$ht" -gt "$hmax" ] && hmax=$ht
        sleep 0.02
    done
    wait "$hp" || { log humo "FALLO b_main XBAODE (rc=$?), ver $LOGDIR/humo-version-$JOB.txt"; exit 1; }
    log humo "Platform $pv, BayesNet $bv; XBAODE atado a $THREADS CPUs: máximo de $hmax hilos vivos"
    [ "$hmax" -le $(( 4 * THREADS )) ] || { log humo "FALLO: $hmax hilos con $THREADS CPUs: el tope de hilos no sale de la afinidad del proceso"; exit 1; }
    log humo "b_main XA2DE steel-plates-fault, 1 seed (sin guardar)"
    "$BIN/b_main" -m XA2DE --discretize --discretize-algo pkilog --stratified --no-train-score \
        --seeds 42 -d steel-plates-fault --title humo > "$LOGDIR/humo-main-$JOB.txt" 2>&1 \
        || { log humo "FALLO b_main (rc=$?), ver $LOGDIR/humo-main-$JOB.txt"; exit 1; }
    log humo "CPUs del grupo H (taskset): $H_CPUS → $(taskset -c "$H_CPUS" grep Cpus_allowed_list /proc/self/status)"
    log humo "CPUs de los ranks: $(mpirun -np 2 "${MPI_BIND[@]}" bash -c 'echo "rank $OMPI_COMM_WORLD_RANK: $(grep Cpus_allowed_list /proc/self/status)"' 2>/dev/null | paste -sd';' -)"
    nb=$(mpirun -np 2 "${MPI_BIND[@]}" bash -c 'grep Cpus_allowed_list /proc/self/status' 2>/dev/null | sort -u | wc -l)
    [ "$nb" -eq 2 ] || { log humo "FALLO: los ranks no quedan atados a CPUs distintas (nb=$nb)"; exit 1; }
    log humo "mpirun -np 4 b_grid XA1DE qsar-biodeg + steel-plates-fault + splice, 1 seed (sin guardar)"
    mpirun -np 4 "${MPI_BIND[@]}" -x OMP_NUM_THREADS -x MKL_NUM_THREADS \
        "$BIN/b_grid" experiment -m XA1DE --discretize --discretize-algo pkilog --stratified \
        --no-train-score --seeds 42 --datasets qsar-biodeg steel-plates-fault splice --title humo \
        > "$LOGDIR/humo-grid-$JOB.txt" 2>&1 \
        || { log humo "FALLO mpirun/b_grid (rc=$?), ver $LOGDIR/humo-grid-$JOB.txt"; exit 1; }
    # b_grid guarda siempre un JSON aunque no se pida: los de la prueba de humo no son resultados.
    mkdir -p "$JOBDIR/old/humo"
    for f in $(nuevos_json "$humo_before" | tr , ' '); do mv "results/$f" "$JOBDIR/old/humo/"; done
    rm -f "$humo_before"
    log humo "OK (JSON de la prueba apartados en $JOBDIR/old/humo)"
    echo
fi

[ "$SMOKE_ONLY" -eq 1 ] && { log humo "solo la prueba de humo: fin"; exit 0; }

# --- parada limpia -----------------------------------------------------------
HPID=""
trap 'log fin "señal recibida: parando"; [ -n "$HPID" ] && kill "$HPID" 2>/dev/null; pkill -P $$ 2>/dev/null; exit 143' TERM INT

# --- bucle del grupo H (segundo plano) ---------------------------------------
(
    trap 'pkill -P $BASHPID 2>/dev/null; exit 143' TERM
    declare -A h_reintentado=()
    while read -r ds; do
        [ -z "$ds" ] || [ "${ds:0:1}" = "#" ] && continue
        key="S2H-$ds"
        hecho "$key" && { log "$key" "ya hecho, se salta"; continue; }
        need=${H_NEED[$ds]:-346}
        until reserva "$key" "$need"; do
            echo "$(now) [espera] $key necesita $need GB: disponibles $(mem_avail_gb), pendientes $(pending_gb)" >> "$LOGDIR/esperas.txt"
            sleep "$POLL_S"
        done
        echo "$ds" > "$STATE/h_active"
        if ! ejecuta "$key" "S2 A2DE grupo H" XA2DE "$ds" 1 "$need" "{}" && [ "$ds" != madelon ] && [ -z "${h_reintentado[$ds]:-}" ]; then
            h_reintentado[$ds]=1; log "$key" "falló: se reintenta una vez"
            echo "$ds" > "$STATE/h_active"
            until reserva "$key" "$need"; do sleep "$POLL_S"; done
            ejecuta "$key" "S2 A2DE grupo H" XA2DE "$ds" 1 "$need" "{}"
        fi
        echo ninguno > "$STATE/h_active"
    done < "$LOTES/a2de-H.txt"
    log H "grupo H terminado"
) &
HPID=$!

# --- bucle de series ligeras -------------------------------------------------
pendientes=()
declare -A reintentado=()
for item in "${LIGHT[@]}"; do
    key=${item%%|*}
    hecho "$key" && { log "$key" "ya hecho, se salta"; continue; }
    pendientes+=("$item")
done
while [ "${#pendientes[@]}" -gt 0 ]; do
    lanzado=0
    for i in "${!pendientes[@]}"; do
        IFS='|' read -r key serie model lote ranks need hyper <<< "${pendientes[$i]}"
        if reserva "$key" "$need"; then
            item=${pendientes[$i]}
            unset 'pendientes[i]'; pendientes=("${pendientes[@]}")
            if ! ejecuta "$key" "$serie" "$model" "$lote" "$ranks" "$need" "$hyper"; then
                # Un fallo (p. ej. segfault esporádico de un rank al arrancar, S1-3 el
                # 2026-11-03) se reintenta una vez, al final de la cola.
                if [ -z "${reintentado[$key]:-}" ]; then
                    reintentado[$key]=1; pendientes+=("$item")
                    log "$key" "falló: se reintentará al final de la cola"
                else
                    log "$key" "falló por segunda vez: se deja para un envío posterior"
                fi
            fi
            lanzado=1
            break        # vuelve a empezar por el principio: respeta la rotación
        fi
    done
    if [ "$lanzado" -eq 0 ]; then
        echo "$(now) [espera] ninguno de los ${#pendientes[@]} lanzamientos ligeros cabe (primero ${pendientes[0]%%|*}): disponibles $(mem_avail_gb) GB, pendientes $(pending_gb), H activo $(cat "$STATE/h_active")" >> "$LOGDIR/esperas.txt"
        sleep "$POLL_S"
    fi
done
log ligeras "series ligeras terminadas; esperando al grupo H"
wait "$HPID"

echo
echo "=== Fin del trabajo $JOB, $(now) ==="
awk -F'\t' '$1=="fin"{printf "%-10s rc=%-3s %s\n", $5, $13, $14}' "$REG"
