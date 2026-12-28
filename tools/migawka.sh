#!/bin/sh
# Migawka do publikacji: kopia źródeł z tej chwili, zbudowana osobno, żeby niedokończone pliki innych nie weszły do sieci.
set -e; cd "$HOME/zjazd"; M=build/migawka/zjazd; rm -rf "$M/src" "$M/tools" "$M/docs" "$M/build"; mkdir -p "$M/build"; cp -Rc src tools README.md .gitignore "$M/"; rm -rf "$M"/tools/__pycache__; cp -Rc docs "$M/docs"; cp -Rc build/gra "$M/build/gra"; ln -sfn "$HOME/zjazd/node_modules" "$M/node_modules"
[ -n "$LATA" ] && (cd "$M" && sh -c "$LATA"); cd "$M" && HOME="$HOME/zjazd/build/migawka" node tools/buduj.mjs
