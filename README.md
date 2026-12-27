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

## Modele

Wszystkie na CC BY 4.0, uproszczone i przeskalowane: [Cow](https://sketchfab.com/3d-models/99d333e3b4e4470a8d7d38436489c001) (Josué Boisvert), [cow](https://sketchfab.com/3d-models/dfa314a5b6bb4ec6b3fdbdc2ab59cbad) (rocket95), [Cow Skin](https://sketchfab.com/3d-models/f79f2bc987f94c9ead02a36844e7c48b) (GSCreations), [Cow NPC](https://sketchfab.com/3d-models/2ca1db4e890e4b24a68624597e7d2fc8) (Owlish Media), [Goat](https://sketchfab.com/3d-models/2624ac2ce2364930ba2d5f70eb7aa1ea) (hendrikReyneke), [Sheep](https://sketchfab.com/3d-models/67abff7459f34afca11e3effab62c761) (hendrikReyneke), [Blue Sedan | Stylized Low Poly](https://sketchfab.com/3d-models/a4c46087374a4a3e979092512f92c057) (R3indeer), [Vehicle](https://sketchfab.com/3d-models/33657ac0e044493daf495d45424ead7a) (thcyrax), [Laz 695](https://sketchfab.com/3d-models/ddfd0b9846c24a058874521e9d170bcb) (Alt). Dłoń: WebXR Input Profiles (MIT). Dźwięki: ElevenLabs.

## Trasy

- Równica, Ustroń (domyślna): las i budynki z OpenStreetMap, punkty pomiaru, porównanie z rekordem, ślad ostatniej jazdy. Wyniki zostają w przeglądarce.
- Stelvio: `?trasa=stelvio`.

Model jelenia: [Deer](https://sketchfab.com/3d-models/01f33919650c421e91666908db8c421e), aeonfitzgerald, CC BY 4.0, zmniejszony i obrócony.
