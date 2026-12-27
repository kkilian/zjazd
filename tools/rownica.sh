#!/bin/sh
# Cała Równica 1:1 od zaznaczonych punktów do plików gry. Zatrzymuje się na pierwszym błędzie.
set -e; cd "$(dirname "$0")/.."; P=.venv/bin/python; $P tools/mapa_trasy.py; $P tools/teren1.py | grep -v przebieg; $P tools/las1.py | tail -4; TRASA=rownica $P tools/eksport.py; node tools/buduj.mjs
