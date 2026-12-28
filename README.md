# Etap

Gra w przeglądarce: oglądasz królewski etap jak w telewizji i w dowolnej chwili wchodzisz w siodło kolarza z numerem 73, żeby pojechać go po swojemu. 207 km z Ponte di Legno przez Gavię, Mortirolo i Stelvio. Jedzie się trzy decydujące kawałki: zwężenie na Gavii w peletonie 150 kolarzy, najstromszy las Mortirolo z grupą faworytów oraz końcówkę Stelvio z 4,4 km zjazdu do mety. Nudne kilometry są przewijane, a decyzje i nogi przechodzą z jednej przełęczy na następną. Drogi i góry są z pomiarów, wyścig jest wymyślony.

Graj: https://kkilian.github.io/zjazd/

Sterowanie: spacja wchodzi w siodło, T wraca do transmisji. Przytrzymana strzałka w górę to tempo, szybkie stukanie w nią daje więcej mocy, Shift to atak, strzałki w bok skręt, E wzywa kolegę z drużyny. Na zjeździe spacja hamuje przodem, strzałka w dół tyłem, Shift to pozycja. Przytrzymane Q pokazuje całą grupę z góry. Po mecie można obejrzeć powtórkę. R od nowa, M cisza. Na telefonie lewy kciuk skręca, prawy pedałuje i hamuje. Działa też pad.

## Źródła

- Przebieg drogi: © autorzy OpenStreetMap, licencja ODbL, https://www.openstreetmap.org/copyright
- Wysokości: Terrain Tiles (Mapzen), AWS Open Data, https://registry.opendata.aws/terrain-tiles/
- Zjazd, rzeźba: Digital Terrain Model i Digital Surface Model 2,5 m z lidaru, Provincia autonoma di Bolzano – Alto Adige, CC0 1.0, https://geonetwork1.civis.bz.it
- Zjazd, kolory ziemi, szerokość drogi i murki: ortofoto 2023 co 20 cm, © Provincia autonoma di Bolzano – Alto Adige, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), przerobione: zmniejszone, zdjęta droga i cienie, wyrównana jasność
- Podjazd od Bormio i przełęcz: swissALTI3D (rzeźba co 0,5 m, 2023), swissSURFACE3D (dachy i mury co 0,5 m, 2021) i SWISSIMAGE (zdjęcie co 10 cm, 2025), przerobione. Źródło: © swisstopo, https://www.swisstopo.admin.ch
- Mapa etapu: [Sentinel-2 cloudless 2016](https://s2maps.eu), EOX IT Services GmbH, CC BY 4.0, zawiera zmienione dane Copernicus Sentinel; przebieg etapu wyznaczony przez OSRM na danych OpenStreetMap
- Gavia i Mortirolo, rzeźba: [TINITALY 1.1](https://tinitaly.pi.ingv.it), INGV, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), Tarquini i in. 2023, doi 10.13127/tinitaly/1.1, przerobione: droga, skarpy i rowy wymodelowane od nowa
- Gavia i Mortirolo, kolory ziemi: zawiera zmienione dane Copernicus Sentinel-2, szczegół dorysowany
- Tekstury, drzewa i niebo: Poly Haven, CC0
- Kibice: postacie i animacje z [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), © 2020 Microsoft, MIT, przerobione (uproszczone, wspólny atlas); treść licencji w `docs/m/kibice-LICENCJA.txt`
- Sylwetka kolarza: MakeHuman, CC0 1.0; rower, kask i strój własne
- Dźwięki i głosy: ElevenLabs. Zawodnicy, drużyny, stacja i komentatorzy są wymyśleni
- Silnik: three.js, MIT. Czcionka: Barlow Condensed, OFL

## Budowanie

`npm install && npm run build` składa stronę do `docs/`. Teren i tekstury przygotowują skrypty w `tools/`: całą trasę odtwarza `tools/stelvio.sh` i po nim `tools/ucieczka.sh`. Komentarz nagrywa `tools/komentarz.mjs`, głos dyrektora `tools/radio.mjs`. Wcześniejsze trasy (Równica, samo Stelvio) są w historii repozytorium do wersji 2.1.

## Dokładność drogi

Lidar co pół metra obejmuje w Południowym Tyrolu tylko okolice miejscowości, więc na tej drodze najdokładniejszy otwarty pomiar rzeźby ma oczko 2,5 m. Oś i szerokość asfaltu pochodzą ze zdjęcia co 20 cm. Do mety stoi 911 bloków murka: większość odczytana ze zdjęcia pojedynczo, reszta, tam gdzie cień był za słaby, dostawiona w tym samym rytmie. Mury oporowe od strony zbocza stoją według OpenStreetMap i tam, gdzie zbocze jest prawie pionowe. Poza granicą prowincji (na zachód i południe od przełęczy) rzeźba pochodzi z Terrain Tiles.
