#!/bin/sh
# buduje zawsze do build/wyj/O; samo `node tools/buduj.mjs` bez WYJ pisze do docs/, czyli do strony w sieci
cd "$(dirname "$0")/../.." || exit 1; WYJ=$PWD/build/wyj/O exec node tools/buduj.mjs
