#!/bin/sh
# przelecze.sh [gavia|mortirolo] ["kolor eksport"] : teren aktu 1 i 2 od nowa (surowe dane leżą w dane/). Gotowe pliki trafiają do build/gra wszystkie naraz, na końcu.
cd "$(dirname "$0")/.." || exit 1; W=build/przelecze; mkdir -p $W/t; I=${1:-gavia mortirolo}
for i in $I; do for k in ${2:-teren drzewa kolor eksport}; do CEL=$PWD/$W/t/ CEL_DAT=$PWD/$W/ lockf -k -t 1500 build/.kolejka-py .venv/bin/python tools/przelecz_$k.py $i || exit 1; done; done
for i in $I; do for f in t/$i-blisko.webp t/$i-szeroko.webp teren-$i.dat; do [ -f $W/$f ] && mv $W/$f build/gra/$f; done; done; ls -la build/gra/teren-*.dat
