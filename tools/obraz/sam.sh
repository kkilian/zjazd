#!/bin/sh
# sam.sh <polecenie…>: pomiar czasu klatki, gdy żadna z kolejek nic nie rysuje. Bierze trzy zamki po kolei; gdy któryś jest zajęty dłużej niż 100 s, puszcza wszystkie i próbuje od nowa.
cd "$(dirname "$0")/../.." || exit 1
n=0; while [ $n -lt 8 ]; do n=$((n+1)); lockf -k -t 900 build/.kolejka lockf -k -t 100 build/.kolejka-g lockf -k -t 100 build/.kolejka-py "$@"; k=$?; [ $k -ne 75 ] && exit $k; sleep 15; done; exit 75
