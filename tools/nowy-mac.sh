#!/bin/sh
# Pierwsze uruchomienie na nowym komputerze: sh tools/nowy-mac.sh [ścieżka do zjazd-paczka.tar]
set -e; cd "$(dirname "$0")/.."; P="$1"; [ -n "$P" ] || for p in "$HOME/Downloads" "$HOME/Desktop" "$HOME"; do [ -f "$p/zjazd-paczka.tar" ] && P="$p/zjazd-paczka.tar"; done
# commity dalej pod adresem noreply, a nie pod danymi z ustawień tego komputera
git config user.name "$(git log -1 --format=%an)"; git config user.email "$(git log -1 --format=%ae)"
command -v node >/dev/null || { echo "Brakuje Node.js: brew install node"; exit 1; }; command -v ffmpeg >/dev/null || echo "Brakuje ffmpeg (potrzebny do dźwięku): brew install ffmpeg"
[ -d "/Applications/Google Chrome.app" ] || echo "Brakuje Google Chrome (testy)"; [ -s "$HOME/.elevenlabs-key" ] || echo "Brakuje klucza ~/.elevenlabs-key (tylko do nagrywania głosów, przenieś osobno)"
[ -d build/gra ] || { [ -f "$P" ] || { echo "Nie widzę zjazd-paczka.tar w Pobranych, na Biurku ani w katalogu domowym"; exit 1; }; tar -xf "$P"; }; npm install --no-audit --no-fund
mkdir -p build/wyj/glowny; WYJ="$PWD/build/wyj/glowny" node tools/buduj.mjs
node tools/spojne.mjs . || true
echo "Liczę próbne wyścigi (ok. minuty)"; node tools/test_wyscig.mjs 2 > build/w-nowy.txt 2>&1 && { echo "Reguły wyścigu: w porządku"; [ "$(sed -E 's/ 0\.[0-9]{4}( |$)/ /' build/w-stary.txt)" = "$(sed -E 's/ 0\.[0-9]{4}( |$)/ /' build/w-nowy.txt)" ] && echo "Wyniki co do cyfry jak na starym komputerze" || echo "Wyniki trochę inne niż na starym komputerze (inna wersja Node), porównaj build/w-stary.txt i build/w-nowy.txt"; } || { echo "UWAGA: test wyścigu nie przeszedł, patrz build/w-nowy.txt"; tail -5 build/w-nowy.txt; }
# Python jest potrzebny tylko do terenu, modeli i arkuszy zdjęć, gra zbuduje się bez niego
if ! [ -x .venv/bin/python ]; then
  for py in python3.13 python3.12 python3.14 python3; do
    command -v $py >/dev/null || continue; rm -rf .venv
    if $py -m venv .venv >/dev/null 2>&1 && .venv/bin/python -m pip install -q -r build/wymagania.txt; then echo "Python gotowy ($py)"; break; fi; rm -rf .venv
  done
  [ -x .venv/bin/python ] || echo "Python się nie ustawił: brew install python@3.13 i jeszcze raz sh tools/nowy-mac.sh (gra działa bez niego)"
fi
echo "Gotowe. Dalej: przeczytaj build/START-TUTAJ.md"
