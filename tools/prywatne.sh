#!/bin/sh
# Kontrola przed commitem: żadnych imion, maili ani ścieżek z komputera, także w plikach binarnych. Bez trafień kończy się kodem 0.
cd "$(dirname "$0")/.."; export LC_ALL=C; W="$(id -un)|$(id -F 2>/dev/null | cut -d' ' -f1)|@gm""ail|/Use""rs/"
L=$(git grep -a --cached -ilE "$W" || true); [ -z "$L" ] && echo "prywatne: 0" || { echo "PRYWATNE DANE W:"; echo "$L"; exit 1; }
