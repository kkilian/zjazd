# Zjazd: Równica i Stelvio

Gra w przeglądarce: zjazd rowerem szosowym prawdziwą drogą, widok z kierownicy, osobny hamulec przedni i tylny. Trasę wybiera się na ekranie startowym.

Graj: https://kkilian.github.io/zjazd/

Sterowanie: strzałki w bok pochylają, spacja to hamulec przedni, strzałka w dół tylny, Shift chowa się na prostej, strzałka w górę pedałuje, R zaczyna od nowa, M wycisza. Na telefonie lewy kciuk skręca, prawy hamuje. Działa też pad.

## Źródła

- Przebieg drogi: © autorzy OpenStreetMap, licencja ODbL, https://www.openstreetmap.org/copyright
- Wysokości: Terrain Tiles (Mapzen), AWS Open Data, https://registry.opendata.aws/terrain-tiles/
- Stelvio, rzeźba: Digital Terrain Model i Digital Surface Model 2,5 m z lidaru, Provincia autonoma di Bolzano – Alto Adige, CC0 1.0, https://geonetwork1.civis.bz.it
- Stelvio, kolory ziemi, szerokość drogi i murki: ortofoto 2023 co 20 cm, © Provincia autonoma di Bolzano – Alto Adige, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), przerobione: zmniejszone, zdjęta droga i cienie, wyrównana jasność
- Ucieczka, podjazd od Bormio i przełęcz: swissALTI3D (rzeźba co 0,5 m, 2023), swissSURFACE3D (dachy i mury co 0,5 m, 2021) i SWISSIMAGE (zdjęcie co 10 cm, 2025), przerobione. Źródło: © swisstopo, https://www.swisstopo.admin.ch
- Równica: teren, drzewa i zdjęcia lotnicze z danych GUGiK, https://www.geoportal.gov.pl
- Tekstury i niebo: Poly Haven, CC0
- Kibice: postacie i animacje z [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), © 2020 Microsoft, MIT, przerobione (uproszczone, wspólny atlas); treść licencji w `docs/m/kibice-LICENCJA.txt`
- Sylwetka kolarza: MakeHuman, CC0 1.0; rower, kask i strój własne
- Silnik: three.js, MIT. Czcionka: Barlow Condensed, OFL

## Budowanie

`npm install && npm run build` składa stronę do `docs/`. Teren i tekstury przygotowują skrypty w `tools/`: całe trasy odtwarzają `tools/rownica.sh`, `tools/stelvio.sh` i po nim `tools/ucieczka.sh`. Głos dyrektora nagrywa `tools/radio.mjs`.

## Modele

Wszystkie na CC BY 4.0, uproszczone i przeskalowane: [Cow](https://sketchfab.com/3d-models/99d333e3b4e4470a8d7d38436489c001) (Josué Boisvert), [cow](https://sketchfab.com/3d-models/dfa314a5b6bb4ec6b3fdbdc2ab59cbad) (rocket95), [Cow Skin](https://sketchfab.com/3d-models/f79f2bc987f94c9ead02a36844e7c48b) (GSCreations), [Cow NPC](https://sketchfab.com/3d-models/2ca1db4e890e4b24a68624597e7d2fc8) (Owlish Media), [Goat](https://sketchfab.com/3d-models/2624ac2ce2364930ba2d5f70eb7aa1ea) (hendrikReyneke), [Sheep](https://sketchfab.com/3d-models/67abff7459f34afca11e3effab62c761) (hendrikReyneke), [Blue Sedan | Stylized Low Poly](https://sketchfab.com/3d-models/a4c46087374a4a3e979092512f92c057) (R3indeer), [Vehicle](https://sketchfab.com/3d-models/33657ac0e044493daf495d45424ead7a) (thcyrax), [Laz 695](https://sketchfab.com/3d-models/ddfd0b9846c24a058874521e9d170bcb) (Alt). Dłoń: WebXR Input Profiles (MIT). Dźwięki: ElevenLabs.

## Trasy

- Równica, Ustroń (domyślna): las i budynki z OpenStreetMap, punkty pomiaru, porównanie z rekordem, ślad ostatniej jazdy. Wyniki zostają w przeglądarce.
- Stelvio (`?trasa=stelvio`): górne 4,4 km strony trafojskiej, od 2751 do 2379 m, agrafki od 1 do 14 z 48.
- Ucieczka (`?trasa=ucieczka`): wyścig sześciu kolarzy z goniącym peletonem. Kilometr podjazdu na Stelvio od strony Bormio, premia górska na przełęczy i ten sam zjazd. Trzy typy kolarza do wyboru, pasek nóg.

### Dokładność Stelvio

Lidar co pół metra obejmuje w Południowym Tyrolu tylko okolice miejscowości, więc na tej drodze najdokładniejszy otwarty pomiar rzeźby ma oczko 2,5 m (na Równicy 1 m). Oś i szerokość asfaltu pochodzą ze zdjęcia co 20 cm. Do mety stoi 911 bloków murka: większość odczytana ze zdjęcia pojedynczo, reszta, tam gdzie cień był za słaby, dostawiona w tym samym rytmie. Mury oporowe od strony zbocza stoją według OpenStreetMap i tam, gdzie zbocze jest prawie pionowe. Poza granicą prowincji (na zachód i południe od przełęczy) rzeźba pochodzi z Terrain Tiles.

Model jelenia: [Deer](https://sketchfab.com/3d-models/01f33919650c421e91666908db8c421e), aeonfitzgerald, CC BY 4.0, zmniejszony i obrócony.
