#!/bin/sh
# Cała Ucieczka od pobrania danych do plików gry. Zjazd bierze gotowy ze Stelvio, więc najpierw musi przejść tools/stelvio.sh. Zatrzymuje się na pierwszym błędzie.
set -e; cd "$(dirname "$0")/.."; export TRASA=ucieczka; P=.venv/bin/python
[ -f build/teren/teren.npz ] || { echo "najpierw tools/stelvio.sh"; exit 1; }
O=dane/osm/ucieczka-otoczenie.json; K='46.525,10.430,46.540,10.462' # budynki, mury, place i słupy na przełęczy
[ -s $O ] || curl -sSf -A terrain-fetch/1.0 -o $O --data-urlencode "data=[out:json][timeout:90];(wr[building]($K);way[\"building:part\"]($K);nw[barrier]($K);nw[highway]($K);way[amenity=parking]($K);way[\"area:highway\"]($K);way[place=square]($K);way[tunnel]($K);way[bridge]($K);nwr[shop]($K);nwr[tourism]($K);nw[power]($K);nw[aerialway]($K);way[natural=water]($K);way[landuse]($K);nw[man_made]($K);nwr[historic]($K);way[leisure]($K););out geom;" https://overpass-api.de/api/interpreter
$P tools/pobierz_dem.py; $P tools/pobierz_ch.py; $P tools/pobierz_bz.py; $P tools/os_ucieczka.py; $P tools/ucieczka1.py; $P tools/kolor_stelvio.py; $P tools/szczegol.py; $P tools/eksport.py; $P tools/sprawdz_ucieczka.py; $P tools/sprawdz_droge.py teren-ucieczka.dat 0 1517; node tools/buduj.mjs
