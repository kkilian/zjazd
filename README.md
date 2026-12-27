# Zjazd: Stelvio

Gra w przeglądarce: zjazd rowerem szosowym z przełęczy Stelvio, widok z kierownicy, osobny hamulec przedni i tylny.

Graj: https://kkilian.github.io/zjazd/

Sterowanie: strzałki w bok pochylają, spacja to hamulec przedni, strzałka w dół tylny, Shift chowa się na prostej, strzałka w górę pedałuje, R zaczyna od nowa, M wycisza. Na telefonie lewy kciuk skręca, prawy hamuje. Działa też pad.

## Źródła

- Przebieg drogi: © autorzy OpenStreetMap, licencja ODbL, https://www.openstreetmap.org/copyright
- Wysokości: Terrain Tiles (Mapzen), AWS Open Data, https://registry.opendata.aws/terrain-tiles/
- Tekstury i niebo: Poly Haven, CC0
- Silnik: three.js, MIT. Czcionka: Barlow Condensed, OFL

## Budowanie

`npm install && npm run build` składa stronę do `docs/`. Teren i tekstury przygotowują skrypty w `tools/`.
