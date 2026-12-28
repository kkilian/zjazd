#!/bin/sh
# Pierwsze uruchomienie na nowym komputerze: sh tools/nowy-mac.sh [ścieżka do zjazd-paczka.tar]
set -e; cd "$(dirname "$0")/.."; P="${1:-$HOME/Desktop/zjazd-paczka.tar}"
command -v node >/dev/null || { echo "Brakuje Node.js: brew install node"; exit 1; }; command -v ffmpeg >/dev/null || echo "Brakuje ffmpeg (potrzebny do dźwięku): brew install ffmpeg"
[ -d "/Applications/Google Chrome.app" ] || echo "Brakuje Google Chrome (testy)"; [ -s "$HOME/.elevenlabs-key" ] || echo "Brakuje klucza ~/.elevenlabs-key (tylko do nagrywania głosów, przenieś osobno)"
[ -d build/gra ] || tar -xf "$P"; npm install --no-audit --no-fund
[ -x .venv/bin/python ] || { python3 -m venv .venv; .venv/bin/python -m pip install -q -r build/wymagania.txt; }
mkdir -p build/wyj/glowny; WYJ="$PWD/build/wyj/glowny" node tools/buduj.mjs
node tools/spojne.mjs . || true
echo "Liczę próbne wyścigi (ok. 2 min)"; node tools/test_wyscig.mjs > build/w-nowy.txt 2>&1 && echo "Reguły wyścigu: w porządku" || { echo "UWAGA: test wyścigu nie przeszedł, patrz build/w-nowy.txt"; tail -5 build/w-nowy.txt; }
echo "Gotowe. Dalej: przeczytaj build/START-TUTAJ.md"
