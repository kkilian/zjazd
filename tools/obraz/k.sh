#!/bin/sh
# k.sh prefiks plansza kadr,kadr,…  buduje do build/wyj/O, robi kadry z tools/obraz/kadry.json i skleja je w build/obraz/<plansza>.jpg. BEZB=1: bez budowania.
cd "$(dirname "$0")/../.." || exit 1; export WYJ=$PWD/build/wyj/O CZEKAJ=${CZEKAJ:-5500}; mkdir -p build/obraz build/wyj
[ -n "$BEZB" ] || node tools/buduj.mjs || exit 1
W=${3:-start-siodlo,heli-start,moto-przod,tlum-siodlo2,tlum-heli,tv-podjazd,przel-parking,hotele-siodlo,dolina,agrafka-siodlo,meta-siodlo2,meta-heli2}
TYLKO=$W lockf -k -t 1500 build/.kolejka node tools/obraz/kadry.mjs ${KADRY:-tools/obraz/kadry.json} "$1" $4
.venv/bin/python tools/obraz/plansza.py "$2" ${KOL:-3} ${SZER:-640} $(echo $W | tr ',' '\n' | sed "s/^/$1-/")
