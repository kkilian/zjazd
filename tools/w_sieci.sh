#!/bin/sh
# Czeka, aż strona w sieci się przestawi, i porównuje każdy opublikowany plik z docs/. sh tools/w_sieci.sh
cd "$(dirname "$0")/.."; U=https://kkilian.github.io/zjazd; suma() { if command -v md5 >/dev/null; then md5 -q "$1"; else md5sum "$1" | cut -d' ' -f1; fi; }; T=$(mktemp -d); L=$(suma docs/index.html)
i=0; while [ $i -lt 20 ]; do curl -s --max-time 15 "$U/index.html?x=$i$$" -o "$T/i"; [ "$(suma "$T/i")" = "$L" ] && break; i=$((i+1)); sleep 5; done
(cd docs && find . -type f ! -name '.*' | sed 's|^\./||') > "$T/lista"; export T U
xargs -P 8 -I{} sh -c 'n=$(printf %s "$1" | tr / _); curl -s --connect-timeout 8 --max-time 45 --retry 2 "$U/$1?x=$$" -o "$T/$n"; cmp -s "$T/$n" "docs/$1" && echo OK || echo "RÓŻNE $1"' _ {} < "$T/lista" > "$T/w"; echo "zgodne: $(grep -c '^OK' "$T/w") z $(wc -l < "$T/lista" | tr -d ' ')"; grep RÓŻNE "$T/w"; rm -rf "$T"
