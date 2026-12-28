#!/bin/sh
# Paczka na drugi komputer: to, czego nie ma w repozytorium, a bez czego nie da się budować i sprawdzać. Bez kluczy i bez cudzych filmów z dane/wzor.
set -e; cd "$(dirname "$0")/.."; W="${1:-$HOME/Desktop/zjazd-paczka.tar}"
.venv/bin/python -c "import importlib.metadata as m; print('\n'.join(sorted(f'{d.name}=={d.version}' for d in m.distributions() if d.name!='pip')))" > build/wymagania.txt
tar -cf "$W" --exclude 'build/wyj' --exclude 'build/migawka' --exclude 'build/pub' --exclude 'build/y' --exclude 'build/karta' --exclude 'build/obraz' --exclude 'build/teren-rownica' --exclude 'build/dzwiek/*.wav' --exclude 'dane/gugik' --exclude '*.pyc' --exclude 'build/*.jpg' --exclude 'build/*.png' --exclude 'dane/wzor/*.mp3' --exclude 'dane/wzor/obraz/*.mp4' build dane
ls -la "$W" | awk '{printf "%.1f GB %s\n", $5/1e9, $9}'
