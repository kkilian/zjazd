#!/bin/sh
# Równica i Stelvio mają jechać dokładnie tak, jak w v1.5: wyniki testów i fizyka bit po bicie. Wzorce: build/ucieczka/wzorzec-w.
cd "$(dirname "$0")/.."; W=build/ucieczka/wzorzec-w; O=build/wyj/zgodnosc; mkdir -p $O; zle=0
for T in rownica stelvio; do for t in latwosc rywal hamulce fizyki; do TRASA=$T node tools/test_$t.mjs > $O/$t-$T.txt 2>&1; diff $W/$t-$T.txt $O/$t-$T.txt > /dev/null || { echo "ROZNICA: $t $T"; zle=1; }; done; done
[ $zle = 0 ] && echo "bez różnic"; node tools/test_bity.mjs
