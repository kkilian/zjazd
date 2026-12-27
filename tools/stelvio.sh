#!/bin/sh
# Całe Stelvio 1:1 od pobrania danych do plików gry. Zatrzymuje się na pierwszym błędzie.
set -e; cd "$(dirname "$0")/.."; export TRASA=stelvio; P=.venv/bin/python; $P tools/pobierz_dem.py; $P tools/pobierz_bz.py; $P tools/os_stelvio.py | tail -1; $P tools/stelvio1.py; $P tools/kolor_stelvio.py; $P tools/eksport.py; node tools/buduj.mjs
