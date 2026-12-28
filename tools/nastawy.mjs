// Próba innych nastaw wyścigu bez ruszania pliku: N='{dzien:-.05}' node --import ./tools/nastawy.mjs tools/test_wyscig.mjs 6
import { NAST } from '../src/wyscig.js'; Object.assign(NAST, (0, eval)('(' + (process.env.N || '{}') + ')'));
