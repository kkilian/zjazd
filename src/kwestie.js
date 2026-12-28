// Wszystko, co mówią komentatorzy: M to Marek (sprawozdawca), A to Andrzej (dawny kolarz). Grupa ma warianty, wariant to wymiana zdań, wiersz to jedna wypowiedź.
// „--” na końcu wiersza: druga osoba wchodzi w słowo. „/”: tu też wolno przerwać rozmowę, gdy coś się dzieje. [excited] i [shouting] to wskazówki dla głosu.
// Klucz nagrania: grupa i numer wariantu, np. otw_1. Zmiana tekstu to nowe nagranie (tools/komentarz.mjs). Warunki, kiedy co wolno powiedzieć, są w komentarz.js.

// życiorysy, wszędzie te same: Salcedo 31 lat, drugi w klasyfikacji górskiej, traci 8 punktów; Ocampo 23, pierwszy trzytygodniowy wyścig; Brandvold dawny narciarz, rok temu wygrał etap na zjeździe;
// Hoekstra 34, czasowiec, 84 kg; Lindner jedzie z licznika mocy; Sartori 36, ostatni sezon, stąd; Zaręba 25, spod Nowego Sącza, trzeci rok w drużynie, był już czwarty na etapie; Traguardo: dzika karta, osiem lat bez wygranego etapu

// --- rozmowy: płyną, dopóki nic się nie dzieje ---
export const ROZMOWY = {
  otw: [`
M: No i wracamy na trasę, siedemnasty etap, jesteśmy już praktycznie pod samą przełęczą, kilometr do premii górskiej na Stelvio. Z przodu siódemka, / za nimi, jakieś czterdzieści parę sekund, peleton, więc to się cały czas trzyma, ale, no, trzyma się na słowo honoru.
A: Na słowo honoru, dobrze powiedziane. Bo oni jeszcze współpracują, ale już tak, yy, już tak patrzą jeden na drugiego, popatrz.
M: Patrzą, patrzą. A za przełęczą cztery i pół kilometra w dół i meta, także, no, kto chce dzisiaj wygrać, ten musi być w tej siódemce.
A: Chyba że peleton dojdzie. Ale ja bym na to dzisiaj nie stawiał.`, `
M: Siedemnasty etap, sto sześćdziesiąt osiem kilometrów, i z tych stu sześćdziesięciu ośmiu zostało nam, yy, niewiele ponad pięć. Andrzej, no to teraz się zacznie.
A: No zacznie się, zacznie. Kilometr podjazdu i potem zjazd do mety, i ja mówię od rana, że to się rozstrzygnie na tym kilometrze.
M: Od rana mówiłeś, że na zjeździe.
A: [chuckles] No... na kilometrze i na zjeździe.
M: Siedmiu kolarzy z przodu, za nimi peleton, w którym też już wielu nie zostało. / I popatrzmy na tę czołówkę, bo tam jest Zaręba. Kuba Zaręba, cały czas tam jest.`, `
M: Dobrze, jesteśmy z powrotem, i to w dobrym momencie, bo do szczytu kilometr, a ta ucieczka, która, przypomnijmy, jedzie od rana, cały czas jest z przodu.
A: Jedzie, jedzie. Było ich dwudziestu, jest siedmiu.
M: I jest tam Zaręba, jest jego kolega z drużyny, Sartori, są obaj górale, Salcedo i Ocampo, no i reszta za chwilę. Andrzej, ile oni teraz jadą, tak na oko?
A: Pod górę? No, siedemnaście, osiemnaście na godzinę. To niby nic, ale na tej wysokości, po tylu godzinach, to... yy, spróbuj tak przejechać sto metrów.`],
  sklad: [`
M: To może, póki jest spokojnie, powiedzmy jeszcze raz, kogo tu mamy. Salcedo, Hiszpan, góral, wiadomo. Ocampo, Kolumbijczyk, dwadzieścia trzy lata, pierwszy raz jedzie trzytygodniowy wyścig.
A: I jedzie go tak, jakby jechał dziesiąty.
M: Lindner, Austriak, ten zawsze gdzieś tam jest i zawsze, no, równo. Dalej Brandvold z Norwegii i Hoekstra, Holender, czyli dwóch, którzy tutaj--
A: Którzy tutaj cierpią.
M: Cierpią, ale jak przejadą górę z tą grupą, no to na zjeździe będzie zupełnie inna rozmowa.
A: Zupełnie inna. Ja bym się ich bał.
M: No i dwóch z Traguardo. Sartori, który dziś pracuje, i Zaręba, na którego pracuje.`, `
M: Siedmiu ich jest. Liczymy. Salcedo, Ocampo, Lindner--
A: Hoekstra.
M: Hoekstra, Brandvold, no i dwie koszulki Traguardo, czyli Zaręba i Sartori. I tylko oni mają tu dwóch, Andrzej.
A: I to jest, yy, to jest ogromna sprawa, jeżeli się to dobrze rozegra. Bo reszta każdy sam. A Zaręba ma kogoś, kto mu może te swoje ostatnie siły, no, oddać po prostu.
M: Sartori ma trzydzieści sześć lat, to jego ostatni sezon.
A: I on jest stąd, z doliny, zaraz tu z dołu. No lepszego przewodnika to Zaręba nie mógł sobie wymarzyć.`],
  zar: [`
M: Trzeba parę słów o Zarębie, bo może nie wszyscy z państwa, yy, kojarzą. Kuba Zaręba, dwadzieścia pięć lat, spod Nowego Sącza, trzeci sezon w Traguardo.
A: Ja go pamiętam, jak miał, nie wiem, szesnaście, siedemnaście lat, przyjeżdżał na wyścigi z tatą, takim starym busem, i już wtedy pod górę jechał, no, jechał inaczej niż reszta.
M: A na zjeździe?
A: A na zjeździe się bał. Sam mi to kiedyś powiedział.
M: To dzisiaj się dowiemy, czy mu przeszło.`, `
A: Wiesz, co mi się podoba u Zaręby? Że on się nie zagotował. W pierwszym tygodniu był w ucieczce, był czwarty na etapie, wszyscy już go tam, no, chwalili, a on następnego dnia normalnie wiózł bidony.
M: Bo taka jest rola, to jest mała drużyna.
A: To jest mała drużyna, tak, tam każdy robi wszystko. I ja tylko mówię, że chłopak ma dwadzieścia pięć lat, a jeździ, jakby miał trzydzieści pięć.
M: I kontrakt do końca sezonu.
A: No. I kontrakt do końca sezonu. To też się w nogach czuje.`],
  trag: [`
M: Traguardo, przypomnę, dostało w tym roku dziką kartę, i było trochę głosów, że, no, że może ktoś inny by się bardziej przydał.
A: Było, było. Ja też się zastanawiałem, nie będę udawał.
M: A oni trzeci tydzień i dzień w dzień kogoś mają z przodu.
A: Tylko że ucieczki to jedno, a wygrać, yy, wygrać to jest co innego. Oni w takim wyścigu nie wygrali jeszcze nigdy. Osiem lat jeżdżą i ani jednego etapu.
M: Drugie miejsca były.
A: Były, dwa albo trzy. I to takie, gdzie naprawdę brakowało metra.`, `
A: Ty wiesz, ilu oni mają ludzi do obsługi w tym wyścigu? Dwóch mechaników, jednego masażystę i dyrektora, który sam prowadzi samochód.
M: Naprawdę?
A: No, rozmawiałem z nimi wczoraj w hotelu. W dużych drużynach to jest, nie wiem, trzydzieści osób, kucharz, dietetyk, a oni... oni sobie sami makaron gotowali.
M: I mają Zarębę w ucieczce na Stelvio.
A: No mają. No właśnie o tym mówię.`],
  droga: [`
M: No i popatrzmy, to już widok z helikoptera, i tam na samej górze, na siodle, te hotele, to właśnie jest przełęcz. Dwa tysiące siedemset pięćdziesiąt siedem metrów.
A: No i widać, ile tego jeszcze zostało. Bo tu się cały czas wydaje, że to już, że zaraz, a tu jeszcze... yy, jeszcze zakręt, i jeszcze jedna ściana, i dopiero wtedy.
M: Jechałeś tędy, Andrzej?
A: Jechałem, dwa razy. I dwa razy w śniegu.
M: [chuckles] W śniegu?
A: No w czerwcu, żeby nie było. Oni tę drogę otwierają dopiero gdzieś pod koniec maja, czasem w czerwcu, także to-- to wcale nie jest nic dziwnego.
M: A budowali ją raptem pięć lat, tak? Od tysiąc osiemset dwudziestego.
A: Do dwudziestego piątego, tak. I przebieg, no, przebieg jest praktycznie ten sam. Asfalt doszedł.`, `
M: Ta droga to jest w ogóle osobna historia. Dziewiętnasty wiek, Austria ma wtedy Lombardię i potrzebuje, yy, potrzebuje przejazdu przez góry, najkrótszego, jaki się da.
A: No i kto to wymyślił, to przecież wariat.
M: Inżynier nazywał się Donegani, Carlo Donegani. Pięć lat, ponad dwa tysiące ludzi, i zrobione.
A: I to się od tamtej pory trzyma. Te mury, co je tu widać przy zakrętach, to wszystko jest kamień na kamieniu.
M: Dla wojska ją budowali, a jeżdżą nią, no, jeżdżą nią głównie rowery.
A: I motocykle. W sezonie w niedzielę to tu się w ogóle przejechać nie da.`],
  ortler: [`
A: Tu zaraz po drugiej stronie jest Ortler, prawie cztery tysiące metrów, i tam w pierwszą wojnę był front. Na lodowcu. Oni tam armaty wciągali na górę.
M: Na tę wysokość?
A: Na sam szczyt. I do dzisiaj z lodu coś wychodzi, jak się topi, drut, deski, takie rzeczy.
M: I pomyśleć, że dzisiaj, yy, że dzisiaj największym problemem jest, czy ktoś się załapie na koło.
A: No, różne są problemy.`],
  wys: [`
M: Dwa tysiące siedemset metrów nad poziomem morza. Andrzej, co to robi z kolarzem?
A: Zabiera. No po prostu zabiera. Masz te same nogi, to samo serce, a mocy jest, nie wiem, o kilkanaście procent mniej. Tylko że głowa o tym nie wie, głowa mówi, jedź, jak zawsze.
M: I stąd te... te nagłe kryzysy.
A: Stąd. Jedzie, jedzie, wszystko dobrze, i nagle ktoś światło zgasił. I nie ma żadnego ostrzeżenia, to jest najgorsze.
M: Ocampo się na takiej wysokości urodził, dosłownie.
A: Prawie, dwa sześćset czy coś koło tego. No i on ma tu łatwiej, nie ma co ukrywać.`],
  budka: [`
M: Na przełęczy jest kilka hoteli, sklepy z pamiątkami, i ta słynna budka z kiełbaskami. Andrzej, Ty ją na pewno pamiętasz.
A: Pamiętam, tylko że jak ja tu przyjeżdżałem, to akurat nie mogłem.
M: [laughs] A po wyścigu?
A: Po wyścigu byłem trzydzieści kilometrów dalej i leżałem na podłodze w hotelu. Także kiełbaska jest, yy, do nadrobienia.
M: To dzisiaj też nie, bo meta jest niżej.
A: Meta jest niżej, no właśnie. Zawsze coś.`],
  takt: [`
M: To kto tutaj czego potrzebuje, Andrzej? Bo każdy z nich ma chyba, no, trochę inny plan na ten kilometr.
A: Zupełnie inny. Salcedo i Ocampo muszą odjechać, i to jeszcze przed szczytem, bo na zjeździe nie mają czego szukać. Hoekstra z Brandvoldem odwrotnie, oni się modlą, żeby nikt nie ruszał.
M: A Lindner?
A: Lindner, yy, Lindner liczy na to, że się wszyscy pozabijają, a on przyjedzie swoim tempem.
M: A Zaręba?
A: No i to jest pytanie, na które ja, szczerze mówiąc, nie znam odpowiedzi.`, `
M: Tu są jeszcze punkty do wzięcia, najwyższa kategoria, a Salcedo w klasyfikacji górskiej jest drugi.
A: Traci osiem punktów, sprawdzałem. Jak wygra premię, to jutro jedzie w koszulce górala.
M: Czyli on musi ruszyć.
A: Musi. Pytanie, czy na pięćset metrów przed szczytem, czy, nie wiem, na trzysta. Bo jak ruszy za wcześnie, to Ocampo mu siądzie na koło i go w końcówce przeskoczy.
M: A Ocampo punkty interesują?
A: Ocampo interesuje wszystko. On ma dwadzieścia trzy lata.`, `
A: Zwróć uwagę, że nikt tu nie chce prowadzić. Niby jadą, niby zmiany są, ale te zmiany to są, no, takie grzecznościowe.
M: Dziesięć sekund i łokieć.
A: Łokieć i zjeżdża. I to znaczy, że już każdy myśli o sobie. Jeszcze dwa kilometry temu tak nie było.
M: To dobrze dla peletonu.
A: Dla peletonu bardzo dobrze. Oni tam mają jedną drużynę, która ciągnie, i nikt się nie ogląda.`],
  pelr: [`
M: A co z tyłu, Andrzej? Bo my tu o czołówce, a peleton przecież jedzie.
A: Jedzie, jedzie, i to mocno. Tam jest, yy, ze trzydziestu ludzi może. Lider ma jeszcze dwóch pomocników i oni to trzymają na takim tempie, żeby mu nikt nie skoczył.
M: Czyli etap ich nie interesuje.
A: Etap nie, ale widzisz, jak ktoś jedzie mocno z innego powodu, to i tak dojeżdża. Ucieczce jest wszystko jedno, po co oni gonią.
M: No, to prawda.`],
  pelz: [`
M: Czy peleton na tym zjeździe może to jeszcze zamknąć?
A: Teoretycznie może. W takiej dużej grupie na takiej drodze to jest trudno, bo ktoś musi pierwszy wchodzić w te zakręty, a reszta się rozciąga. Ale oni mają świeższe nogi, i na tych prostych to widać.
M: No bo różnica maleje.
A: Maleje, po sekundzie, po dwie. I jak z przodu zaczną się oglądać, to będą ich mieli.`],
  sart: [`
M: Sartori, trzydzieści sześć lat, ostatni sezon. Ile on takich etapów przejechał, to chyba sam nie policzy.
A: I ilu ludziom pomógł wygrać. Sam wygrał, yy, dwa razy w życiu, gdzieś tam w małych wyścigach.
M: I dzisiaj ma jedno zadanie.
A: Jedno. Usiąść przed Zarębą wtedy, kiedy Zaręba powie, i jechać, aż się skończy. I to się skończy, on o tym wie, on potem tu stanie prawie w miejscu.
M: A Zaręba musi trafić z momentem.
A: Musi trafić. Jak go weźmie za wcześnie, to na samą górę, tam, gdzie jest ten tłum, zostanie sam.`, `
M: Sartori jest stąd, Andrzej, prawda? Z tej doliny.
A: Stąd, stąd, dwadzieścia parę kilometrów w dół i jest jego dom. On tu trenuje od dziecka. Na dole przy drodze stała chyba cała rodzina, był taki transparent--
M: Widzieliśmy, widzieliśmy.
A: No i on wczoraj opowiadał, że zna tu każdą dziurę. I że na ostatnich trzystu metrach zawsze wieje w twarz.
M: Zawsze?
A: Tak powiedział. Ja nie sprawdzałem.`],
  kib: [`
M: A tam wyżej to już jest ściana ludzi. Barierek nie ma, i oni to zwężają do, no, praktycznie do szerokości roweru.
A: I tam się nie wyprzedza. Znaczy, próbować można. Kto wjedzie w ten tłum pierwszy, ten ma, powiedzmy, połowę roboty zrobioną.
M: Niektórzy tam od wczoraj stoją.
A: Od przedwczoraj, kampery były już we wtorek. I czekają cały dzień na to, żeby zobaczyć, yy, minutę wyścigu.
M: No ale z jakiej odległości!
A: Z żadnej. Dotknąć można. Nie trzeba, ale można.`, `
M: Widziałem tam na górze polskie flagi. Z pięć, sześć sztuk co najmniej.
A: No to będą mieli na co patrzeć. Ja tu rano rozmawiałem z grupą z Limanowej, całą noc jechali.
M: Na Zarębę?
A: Na Zarębę. Mówię im, a jak on będzie w peletonie? A oni, że to pomachają peletonowi.
M: [laughs] No to dobrze trafili.`],
  sal: [`
M: Salcedo, trzydzieści jeden lat, i to jest chyba, no, jeden z jego ostatnich dzwonków, żeby tu coś jeszcze wygrać.
A: Nie no, nie przesadzaj, góral w tym wieku dopiero dojrzewa. Ale faktem jest, że on w tym wyścigu już cztery razy był w ucieczce i cztery razy go doszli.
M: Raz pięćset metrów przed metą.
A: Pięćset metrów, tak. Ja widziałem jego minę w autobusie... znaczy, przez szybę. Z nim nikt wtedy nie rozmawiał.`],
  oca: [`
M: Ocampo jeszcze dwa lata temu ścigał się u siebie w Kolumbii, w małej drużynie, bez, yy, bez żadnego menedżera.
A: I ktoś go tam podobno wypatrzył przez internet, po czasach z podjazdów.
M: Tak, wrzucał swoje treningi, i w drużynie myśleli, że ma zepsuty licznik.
A: [laughs] Bo nikt tak nie jeździ. No i zaprosili go na testy, i się okazało, że licznik dobry.`],
  lin: [`
A: Lindner jest dla mnie niesamowity, bo popatrz, on cały czas jedzie tak samo. Wszyscy szarpią, a on... jakby miał tempomat.
M: Bo on jedzie z licznika, sam o tym mówi. Patrzy na waty i nie patrzy na rywali.
A: No, to się zgadza. I on trzy razy był w tym wyścigu w pierwszej piątce etapu i ani razu nikt go nie zauważył.
M: My zauważyliśmy.
A: No, teraz tak.`],
  zjw: [`
M: No i są już po drugiej stronie, i teraz to jest zupełnie inne ściganie. Cztery i pół kilometra, czternaście agrafek.
A: I tu się wszystko odwraca. Ci, co pod górę zostawali, to teraz, yy, teraz oni rozdają karty. A górale, no, górale się trzymają hamulców.
M: Najpierw kawałek prostej, rozpędzą się, i pierwsza agrafka.
A: I nogi jeszcze miękkie po podjeździe, ręce zimne, a tu od razu trzeba myśleć.`, `
A: Teraz patrz na ręce, Marek. Nie na nogi, na ręce. Kto trzyma kierownicę luźno, ten się czuje dobrze. A kto ma takie, wiesz, sztywne łokcie, ten będzie tracił.
M: A oni po takim podjeździe mają jeszcze tętno, nie wiem, sto dziewięćdziesiąt.
A: No i muszą to uspokoić i zacząć liczyć zakręty.
M: Czternaście ich jest. I cztery i pół kilometra do mety.`],
  ser: [`
M: Od tej strony, od Prato, tych zakrętów jest w sumie czterdzieści osiem, i każdy ma, yy, każdy ma swoją tabliczkę z numerem. My przejedziemy czternaście górnych.
A: I te górne są najciaśniejsze.
M: Naprawdę, czy tak się mówi?
A: Nie no, naprawdę, tu na górze było najmniej miejsca, to oni to składali jak, nie wiem, jak harmonijkę. Na dole jest już las, jest szerzej, dłuższe proste.
M: Czyli to, co najgorsze, jest teraz.
A: Teraz. I jeszcze asfalt łatany po zimie.`, `
M: Popatrzmy, jak to wygląda z góry. Te serpentyny jedna pod drugą...
A: No to jest chyba najczęściej fotografowana droga w Alpach.
M: Wygląda jak, yy, jakby ktoś wstążkę rzucił na stok.
A: A od środka wygląda tak, że widzisz mur, skręcasz, i widzisz następny mur. I tak czternaście razy. Nikt tam nie podziwia.`],
  tech: [`
M: Jak się hamuje do takiej agrafki, Andrzej? Bo z kanapy to wygląda, że oni w ogóle nie hamują.
A: Hamują, hamują. Z sześćdziesięciu do dwudziestu, i to wszystko na jakichś trzydziestu metrach. I przednim, głównie przednim.
M: Przednim? To ja całe życie źle jeżdżę.
A: [chuckles] Tylko na prostej, nigdy w złożeniu. W złożeniu puszczasz, patrzysz na wyjazd, i jak już widzisz wyjazd, to dopiero kręcisz.
M: Na wyjazd, nie na mur.
A: Nie na mur, broń Boże.`, `
A: Wiesz, co się zmieniło od moich czasów? Hamulce. My tu zjeżdżaliśmy na obręczach, i po pięciu takich agrafkach, yy, obręcz była taka, że się w palce parzyło.
M: I klamka do kierownicy.
A: Klamka do kierownicy i modlitwa. A teraz tarcza, jeden palec, i za każdym razem tak samo. No i opony, myśmy mieli dwadzieścia trzy milimetry, oni mają trzydzieści.
M: To znaczy, że teraz jest łatwiej.
A: To znaczy, że teraz wszyscy hamują później. Łatwiej to nie jest.`, `
M: Kiedyś na szczycie się gazetę pod koszulkę wkładało.
A: No, ja jeszcze wkładałem! Na szczycie stał masażysta i dawał. Najlepsza była taka gruba, sportowa.
M: A dzisiaj nic, nawet kamizelki nikt nie bierze.
A: Nie ma kiedy. Cztery i pół kilometra, parę minut i koniec. Zmarzną, ale zmarzną już w autobusie.`],
  hoe: [`
M: Hoekstra, trzydzieści cztery lata, czasowiec, przed siedemnastoma laty... nie, przepraszam, przed siedmioma, wicemistrz Holandii w jeździe na czas.
A: I osiemdziesiąt cztery kilo. On jest w tej ucieczce najcięższy, z dwadzieścia kilo cięższy od Ocampo.
M: I to teraz jest zaleta.
A: Na prostej to jest ogromna zaleta, on się składa i leci. Tylko potem trzeba te osiemdziesiąt cztery kilo zatrzymać przed zakrętem.
M: I tu jest kłopot.
A: No tu jest kłopot.`],
  bra: [`
M: Brandvold, Norweg, i to jest, yy, to jest ciekawa historia, bo on był narciarzem. Zjazdowcem, w kadrze juniorów.
A: I to się widzi. On się nie boi prędkości, on się jej w ogóle nie boi. Czasem by się, szczerze mówiąc, przydało trochę.
M: W zeszłym roku wygrał etap właśnie na zjeździe.
A: Wygrał, a dwa dni później leżał w rowie. U niego to jest tak, yy, albo, albo.`],
  tren: [`
M: A wiesz, że Zaręba na tydzień przed wyścigiem przyjechał tutaj sam, jak tylko otworzyli drogę, i zjeżdżał ją przez dwa dni?
A: Nie wiedziałem. To kto go woził na górę?
M: Nikt, sam wjeżdżał.
A: No to... no to wszystko o nim wiemy.
M: Siedem razy, mówił.
A: Siedem razy na dwa siedemset. Dziękuję bardzo.`],
  dobrze: [`
M: No i to jest ten moment, o którym mówiliśmy, Zaręba na zjeździe. Jak on to robi?
A: Dobrze to robi. Naprawdę dobrze. Popatrz, hamuje raz, nie poprawia, i na wyjściu od razu kręci.
M: Czyli jednak mu przeszło.
A: No wygląda na to. Albo się boi i jedzie, to też jest, yy, to też jest sposób.`],
  typ: [`
M: To kto, Andrzej? Trzeba się zadeklarować.
A: Nie, no, ja się już raz dzisiaj zadeklarowałem i--
M: I co?
A: I mówiłem, że peleton to skasuje jeszcze przed podjazdem. Także może nie słuchajmy mnie za bardzo.
M: [laughs] No dobrze, ale gdybyś musiał.
A: Gdybym musiał, to ktoś z tych, co umieją zjeżdżać. Wiem, że to żadna odpowiedź.`],
  moze: [`
M: Andrzej, ja to powiem głośno. Zaręba może to wygrać.
A: Może. Ja też o tym myślę od dwóch minut, tylko nie chciałem zapeszać.
M: No to już.
A: No to już po wszystkim, jak przegra, to przez Ciebie. [chuckles] Nie, ale serio, on jest, yy, on jest w idealnym miejscu. Tylko spokojnie. Spokojnie i bez głupot.`],
  kon: [`
M: Ostatnia agrafka jest niecałe pięćset metrów przed metą, potem już tylko prosta.
A: I to jest najważniejszy zakręt dnia. Bo jak wyjdziesz z niego pierwszy, to masz, yy, masz pięćset metrów w dół, i tam się bardzo trudno wyprzedza.
M: Ale na kole można siedzieć.
A: Można, i można wyjść z koła na dwieście metrów. I to też ktoś na pewno ma w głowie. Także pierwszy wcale nie znaczy, że wygra.`, `
M: Meta dzisiaj jest w takim, no, nietypowym miejscu, bo na zjeździe, w środku serpentyn.
A: Pierwszy raz coś takiego widzę, szczerze mówiąc. Normalnie to się zjeżdża do miasteczka, jest parę kilometrów płaskiego, można się pozbierać. A tu nie ma kiedy.
M: Czyli kto zgubi trzy sekundy na górze--
A: To ich może już nie odrobić. Znaczy, odrobi, jak ktoś przed nim popełni błąd.`],
  tuz: [`
M: No to zostały ostatnie agrafki.
A: I tu już nie ma taktyki. Kto później zahamuje, ten wychodzi pierwszy. Albo ląduje na murku.
M: A oni są zmęczeni.
A: Są wykończeni. Ręce bolą, oczy łzawią od wiatru, i teraz trzeba trafić w zakręt co do pół metra.`, `
A: Popatrz, teraz to już każdy myśli o prostej. Kto na nią wjedzie pierwszy, kto drugi.
M: A Ty byś wolał być pierwszy czy drugi?
A: Na pięciuset metrach w dół? Drugi. Zdecydowanie drugi, metr za kołem.
M: Zobaczymy, czy oni myślą tak samo.`],
  jedz: [`
M: Ile oni dzisiaj zjedli? Bo mnie to zawsze ciekawi.
A: Na takim etapie? Ze sto gramów węglowodanów na godzinę, czasem więcej. Żele, ryż w takich kostkach, picie. My jedliśmy bułki z szynką.
M: I dojeżdżaliście.
A: Dojeżdżaliśmy, tylko, no, trochę później.`],
  mama: [`
M: Dzwoniłem rano do rodziców Zaręby. Mama powiedziała, że zjazdów nie ogląda.
A: W ogóle?
M: W ogóle. Wychodzi do ogrodu i tata ją woła, jak już jest po.
A: No to teraz jest w ogrodzie.
M: Teraz jest w ogrodzie, tak. Pozdrawiamy panią Zarębę, jeśli ktoś jej powtórzy.`],
  sam: [`
A: Ten z przodu jedzie teraz sam, i to jest, no, to jest i dobrze, i niedobrze. Dobrze, bo ma całą drogę dla siebie, bierze zakręt, jak chce. A niedobrze, bo nie ma kogo podpatrzeć, gdzie hamuje.
M: A ci z tyłu widzą go piętro niżej.
A: Widzą! Na tych serpentynach to go widzisz cały czas, jest zaraz pod Tobą. Masz wrażenie, że można mu wskoczyć na plecy. A to jest, yy, to jest parę dobrych sekund.`],
  para: [`
M: Dwóch ich jest z przodu, koło w koło, i ciekawe, czy oni się, yy, czy oni się dogadają.
A: Do ostatniego kilometra się dogadają. A potem jeden przestanie i się zacznie.
M: Na zjeździe chyba trudno mówić o zmianach.
A: Na zjeździe nie, ale rozumiesz, o co mi chodzi. Ten drugi ma łatwiej. Widzi, gdzie pierwszy hamuje, i może to zrobić odrobinę później.`],
  goni: [`
M: Zaręba traci parę sekund. To jest dużo na takim zjeździe?
A: Zależy, kogo ma przed sobą. Jak kogoś, kto się boi, to trzy zakręty i po wszystkim. Tylko nie może sobie powiedzieć, że odrobi wszystko w jednej agrafce, bo to się, yy, to się kończy na murku.
M: Czyli po kawałku.
A: Po kawałku, na każdym wyjściu pół sekundy. Da się. Ja widziałem większe straty odrobione, i to na gorszym asfalcie.`],
  prow: [`
M: Zaręba prowadzi. Siedemnasty etap, Stelvio, i prowadzi Polak z drużyny z dziką kartą. Ja to sobie, yy, ja to sobie jeszcze raz powiem na głos, jak państwo pozwolą.
A: Mów, mów. Tylko żeby on o tym nie myślał. On ma teraz myśleć o następnym zakręcie, i koniec.
M: A o czym Ty myślałeś, jak prowadziłeś?
A: Żeby się nie przewrócić. Naprawdę, o niczym więcej.`],
  wyg: [`
M: Kuba Zaręba, proszę państwa. Kuba Zaręba wygrywa siedemnasty etap. Andrzej, powiedz coś, bo ja...
A: Nie no, ja nie wiem, co mam powiedzieć. Ja mam ciarki, popatrz, na rękach. Dzika karta, drużyna, która w tym wyścigu nigdy nie wygrała--
M: Nigdy. Osiem lat.
A: Osiem lat! I przyjeżdża chłopak spod Nowego Sącza, i na Stelvio, na zjeździe, którego się kiedyś bał...
M: No to dzisiaj się nie bał.
A: Nie bał się. Brawo. Brawo, Kuba.
M: Teraz czekamy na Sartoriego, bo to jest też jego etap. On tam gdzieś jedzie z tyłu i pewnie, yy, pewnie już wie, przez radio mu powiedzieli.
A: Pewnie ryczy. Ja bym ryczał.`, `
M: Pierwszy etap w historii tej drużyny. Pierwszy! I kto go wygrywa, Polak, Kuba Zaręba.
A: Ja bym chciał, żeby ktoś mi teraz pokazał ich samochód. Bo tam się musi dziać, tam się, no, tam się na pewno ktoś popłakał.
M: Na pewno.
A: I słusznie. Trzeci tydzień, dzień w dzień kogoś mieli z przodu, i w końcu to mają. I to jeszcze królewski etap.`, `
M: No i mama może wyjść z ogrodu.
A: [laughs] Może wracać, tak! Niech ją ktoś zawoła!
M: Kuba Zaręba, zwycięzca siedemnastego etapu. To się naprawdę wydarzyło.
A: Wydarzyło się. I ja to sobie wieczorem obejrzę jeszcze raz, całe, od przełęczy.`],
  drugi: [`
M: Drugi. Zaręba drugi, i to jest, no, to jest wielki wynik, tylko że dzisiaj on tego tak nie poczuje.
A: Nie, dzisiaj nie. Dzisiaj będzie siedział w autobusie i jechał ten finisz jeszcze sto razy.
M: A za tydzień?
A: A za tydzień zobaczy, że był drugi na Stelvio, mając dwadzieścia pięć lat. I że się go teraz będą bali.
M: Drużyna czeka dalej na pierwsze zwycięstwo.
A: Czeka. Ale naprawdę, yy, naprawdę już niewiele brakowało.`],
  dalej: [`
M: Zaręba na mecie, nie wygrał, ale trzeba powiedzieć, że był w tej akcji od początku do końca.
A: Był, był. Zabrakło może, yy, trochę szczęścia, trochę doświadczenia, nie wiem. Trzeba to będzie jeszcze raz obejrzeć.
M: Obejrzymy na pewno.
A: On to już ogląda w głowie. Ja znam ten moment, siadasz na ramie, ktoś Ci daje colę, i już wiesz, w którym zakręcie to było.`, `
M: No, nie dzisiaj. Zaręba na mecie, i ja mam, nie wiem, ja mam mieszane uczucia, Andrzej.
A: Ja też. Bo z jednej strony był tam, gdzie się ten etap rozstrzygał, a z drugiej... no, zawsze można było trochę lepiej.
M: Ma dwadzieścia pięć lat.
A: Ma czas, ma. Tylko że oni tego nie lubią słyszeć.`],
};

// --- wejścia: coś się stało albo widać to na zegarze ---
export const WEJSCIA = {
  // powrót do rozmowy, którą coś przerwało; litera to ten, kto mówi dalej
  wroc_M: ['M: No dobrze. A wracając...', 'M: Ale o czymś mówiliśmy... a, no tak.', 'M: Dobrze, to dokończmy, póki jest chwila.'],
  wroc_A: ['A: No więc, o czym to ja... aha.', 'A: A, bo nie dokończyłem.', 'A: No, ale wracając do tamtego.'],
  // ataki pod górę
  atak_salcedo: ['M: [excited] O, jest! Poszedł Salcedo! Poszedł!\nA: [excited] No i jest ten atak. Czekaliśmy na to od samego dołu.', 'M: I popatrz, popatrz, Salcedo! [excited] Salcedo wstaje i jedzie!\nA: To nie jest próba, to jest, no, to jest na całego.'],
  atak_ocampo: ['M: [excited] Ocampo! Ocampo skoczył!\nA: Lekki jest, popatrz, jak on, yy, jak on tańczy na tym rowerze.', 'M: O, Ocampo z przodu... nie, on nie prowadzi, [excited] on atakuje! Ocampo atakuje!\nA: Nie czekał na nikogo.'],
  atak_lindner: ['M: Lindner? Lindner atakuje? No, tego to chyba nikt--\nA: To nie jest atak, to jest jego tempo, tylko, yy, tylko mocniejsze. No dobrze, jest atak.'],
  atak_brandvold: ['M: [excited] Brandvold próbuje, pod górę!\nA: Norweg pod górę, no proszę. Chce przejechać szczyt przed góralami, i to ma sens, wiesz?'],
  atak_hoekstra: ['M: [excited] Hoekstra rusza! Osiemdziesiąt cztery kilo i rusza pod górę!\nA: On wie, że jak teraz nie pojedzie, to za chwilę zostanie.'],
  atak2_salcedo: ['M: [excited] I jeszcze raz Salcedo! Jeszcze raz!\nA: No musi, musi. Za pierwszym razem go nie puścili.'],
  atak2_ocampo: ['M: [excited] Znowu Ocampo!\nA: Znowu, znowu. On tak będzie skakał, aż ktoś pęknie.\nM: Albo on.'],
  ataktl_salcedo: ['M: [excited] Salcedo przed samym tłumem! Chce tam wjechać pierwszy!\nA: I dobrze robi, bo dalej już nie ma miejsca.'],
  ataktl_ocampo: ['M: [excited] Ocampo skacze przed samym zwężeniem!\nA: Teraz albo wcale, tam dalej już nikogo nie wyprzedzi.'],
  atak_ty: ['M: [excited] Zaręba! Jest Zaręba! Poszedł Kuba Zaręba!\nA: [excited] No, no, no! Dobrze, tylko, yy, tylko żeby mu starczyło.', 'M: I kto to jest... Zaręba, to jest Zaręba! [excited] Zaręba atakuje na Stelvio!\nA: Wstał i pojechał, nie pytał nikogo.', 'M: Patrzymy na rywali, a tymczasem... [excited] tymczasem rusza Zaręba!\nA: No i proszę. Ładnie to zrobił, ładnie.'],
  atak2_ty: ['M: [excited] Jeszcze raz Zaręba! On się nie poddaje!\nA: Ma jeszcze z czego, popatrz. Ma z czego jechać.'],
  ataktl_ty: ['M: [excited] Zaręba przed zwężeniem! Idzie do przodu!\nA: Teraz, teraz musi, za chwilę tam będzie ścieżka na jeden rower.'],
  bwcz: ['M: [excited] Zaręba! Rusza Zaręba!\nA: Teraz? Nie, no, to za wcześnie. Do szczytu jeszcze kawał.', 'M: [excited] I jest Zaręba, atakuje!\nA: Oj, Kuba... nie teraz. Za wcześnie, jeszcze za wcześnie.'],
  daleko: ['A: Daleko jeszcze, daleko. Ja bym poczekał.\nM: Może wie coś, czego my nie wiemy.'],
  bwczs: ['A: No i widzisz, nogi mu się skończyły. Za wcześnie poszedł.\nM: Szkoda.\nA: No szkoda. Teraz musi to jakoś, yy, jakoś dowieźć do szczytu.'],
  // co z tego wynika
  luka: ['A: I jest luka. Parę rowerów już jest.\nM: I nikt nie rusza.\nA: Nikt. Każdy czeka, aż pojedzie ktoś inny.', 'M: Patrzą na siebie, kto pierwszy...\nA: No właśnie, i to są kolejne metry. On na to liczył.'],
  rosnie: ['M: To rośnie. To naprawdę rośnie, popatrz.\nA: Rośnie. I to nie jest już zryw, on po prostu jedzie szybciej od nich.', 'A: Skokiem to już nikt do niego nie dojedzie, to trzeba teraz równym tempem.\nM: Tylko kto je poprowadzi?\nA: No właśnie.'],
  doszli: ['M: Doszli go? Chyba doszli... tak, doszli.\nA: I znowu są razem, i znowu ktoś musi zacząć od nowa.', 'M: No i wszystko od początku.\nA: Od początku, ale już na innych nogach. Po każdym takim skoku ktoś ma mniej.'],
  kontra_salcedo: ['M: Salcedo odpowiada, od razu idzie za nim.\nA: On go nie puści, nie może.'],
  kontra_ocampo: ['M: I Ocampo za nim!\nA: Doskoczył, ma czym. Lekki jest.'],
  kontra_brandvold: ['M: Brandvold próbuje się zabrać.\nA: Zapłaci za to, ale próbuje.'],
  kontra_hoekstra: ['M: Hoekstra też idzie, nie chce zostać sam.\nA: Dla niego to jest teraz, yy, to jest teraz walka o wszystko.'],
  kontra_lindner: ['M: A Lindner? Lindner dokręca, ale spokojnie.\nA: Swoim tempem, nie szarpie.'],
  kontra_ty: ['M: [excited] Zaręba! Popatrz, Zaręba jest na kole!\nA: Od razu wskoczył, nie zawahał się.', 'M: Kto za nim... Zaręba za nim! Siedzi, siedzi na kole.\nA: I bardzo dobrze, niech tamten ciągnie.'],
  // kto zostaje
  odp_salcedo: ['M: Oj, Salcedo zostaje.\nA: Salcedo? No, tego bym nie powiedział jeszcze pięć minut temu.'],
  odp_ocampo: ['M: Ocampo puszcza koło... tak, puszcza.\nA: Młody jest, trzeci tydzień, i to wychodzi właśnie w takim miejscu.'],
  odp_brandvold: ['M: Z tyłu Brandvold, kilka metrów, kilkanaście... traci.\nA: On to wkalkulował. Byle nie za dużo, bo na zjeździe jeszcze może wrócić.'],
  odp_hoekstra: ['M: No i Hoekstra, no--\nA: Puszcza koło.\nM: Puszcza, tak.\nA: Swoje waży. Pod górę tego nie oszukasz.'],
  odp_lindner: ['M: Lindner traci kontakt, i to jest, yy, to jest dziwne.\nA: Może nie dziwne, może on po prostu nie chce się zagotować. Zobaczymy go jeszcze.'],
  odp_ty: ['M: Niestety, Zaręba. Zaręba traci metry.\nA: Widzę, widzę. Nie, no, jeszcze nie ma tragedii, byle nie stanął.', 'M: A gdzie Zaręba? Jest, jest z tyłu, został.\nA: Musi teraz jechać swoje. Do szczytu niedaleko, potem jest zjazd.'],
  bomba_salcedo: ['M: Popatrz na Salcedo. Stanął, praktycznie stanął.\nA: Koniec, to jest koniec. Widać po ramionach.'],
  bomba_ocampo: ['M: Ocampo... oj, Ocampo ma problem.\nA: Odcięło go. Jeszcze przed chwilą jechał, jakby nic, a teraz, no, nie ma nic.'],
  bomba_brandvold: ['M: Brandvold staje. Po prostu staje.\nA: Od paru minut jechał ponad siły.'],
  bomba_hoekstra: ['M: Hoekstra, popatrz, głowa w dół, koniec.\nA: Dał z siebie wszystko, żeby tu w ogóle być.'],
  bomba_lindner: ['M: Lindner? Lindner stanął?\nA: No, nawet jemu się zdarza. To ta wysokość.'],
  bomba_ty: ['M: Oj, nie, nie. Zaręba. Zarębę odcięło.\nA: Za mocno poszedł i teraz, yy, teraz musi to przeczekać. Pół minuty na miękkim przełożeniu.', 'M: Zaręba zwalnia... co się dzieje?\nA: Skończyły się nogi. No nic, niech usiądzie, niech oddycha.'],
  pusto: ['M: Zaręba ma już chyba dość.\nA: Jedzie na oparach, to widać. Musi znaleźć jakieś koło i się schować.'],
  // kto prowadzi i gdzie jest Zaręba
  prow_salcedo: ['M: Na czele teraz Salcedo, sam dyktuje tempo.\nA: Sprawdza ich. Patrzy, kto się skrzywi.'],
  prow_ocampo: ['M: Prowadzi Ocampo, nie schodzi ze zmiany.\nA: A powinien. Po co on to ciągnie, to ja nie wiem. Młody jest.'],
  prow_brandvold: ['M: Brandvold na czele, i ja się zastanawiam, po co.\nA: Żeby jechali jego tempem, a nie tempem górali. Proste.'],
  prow_hoekstra: ['M: Hoekstra prowadzi, szeroki, cała reszta się za nim chowa.\nA: No, jest się za czym schować. Ale on woli dyktować, niż gonić.'],
  prow_lindner: ['M: Lindner na przodzie i od razu, popatrz, tempo się wyrównało.\nA: Jak w zegarku. Góralom to nie pasuje.'],
  prow_ty: ['M: Zaręba na czele całej ucieczki. Ładny obrazek.\nA: Ładny, ale ja bym już zszedł. Tu każde sto metrów z przodu kosztuje.', 'M: Prowadzi Zaręba, długa zmiana.\nA: Za długa. Niech teraz ktoś inny powiezie.'],
  kolo: ['M: Zaręba schowany, jedzie na kole.\nA: I tak ma być. Tu się oszczędza każdy wat.', 'M: Zaręba cały czas przyklejony do koła.\nA: Dobrze, dobrze. Niech inni pracują.'],
  ostatni: ['M: Zaręba na końcu tej grupki.\nA: Trochę za daleko. Jak teraz ktoś skoczy, to on to zobaczy, yy, zobaczy za późno.'],
  stromo: ['M: I teraz zaczyna się ten stromy kawałek, prawie dziesięć procent.\nA: I tu trzeba patrzeć na Salcedo.'],
  // peleton
  pel_45: ['M: Czterdzieści pięć sekund do peletonu, patrzę na zegar.\nA: Czyli z tyłu też nikt nie odpuszcza.', 'M: Popatrzmy jeszcze na zegar, czterdzieści pięć sekund.\nA: To jest dużo i niedużo. Z takim peletonem to różnie bywa.'],
  pel_40: ['M: Czterdzieści sekund, peleton się trochę zbliżył.\nA: Trochę. Na razie bez paniki.'],
  pel_30: ['M: Trzydzieści sekund. No to już, yy, to już robi się ciasno.\nA: Robi się. Tamci ich już mogą widzieć na tych zakrętach.', 'M: I już tylko trzydzieści sekund, peleton trzydzieści sekund za nimi.\nA: Ktoś tam z tyłu naprawdę mocno pociągnął.'],
  pel_25: ['M: Dwadzieścia pięć sekund przewagi nad peletonem.\nA: To wystarczy, jeżeli się będą dalej ścigać. Jak zaczną się oglądać, to nie wystarczy.'],
  pel_20: ['M: Peleton dwadzieścia sekund za czołem.\nA: Maleje, ale powoli. Chyba im zabraknie drogi.', 'M: Dwadzieścia sekund, tyle zostało z tej przewagi.\nA: A w południe mieli prawie sześć minut.'],
  pel_15: ['M: Patrzymy na zegar, piętnaście sekund. Piętnaście!\nA: No, to jest już mało. Jedno zawahanie z przodu i są w środku.'],
  pel_10: ['M: Dziesięć sekund, peleton jest dziesięć sekund za nimi.\nA: Mają ich przed sobą, widzą ich. Teraz to już trzeba jechać do końca.'],
  zlap_salcedo: ['M: Peleton dochodzi Salcedo. To już jest koniec jego ucieczki.'], zlap_ocampo: ['M: I Ocampo już w peletonie, wchłonięty.'], zlap_brandvold: ['M: Brandvold doścignięty, jedzie już z peletonem.'], zlap_hoekstra: ['M: Hoekstra wraca do peletonu. Swoje dzisiaj zrobił.'], zlap_lindner: ['M: Peleton ma już Lindnera.'],
  zlap_ty: ['M: I niestety, peleton dochodzi Zarębę.\nA: Szkoda. Szkoda, bo naprawdę, yy, naprawdę długo się bronił.'],
  // Sartori
  win1: ['M: I wychodzi Sartori! Sartori przed Zarębę.\nA: To jest ten moment. On się teraz, yy, on się teraz dla niego spali.', 'M: Jest Sartori, jest pomoc.\nA: No i teraz tylko siedzieć mu na kole. Nic więcej, tylko siedzieć.'],
  win2: ['M: Jeszcze raz Sartori, kolejna zmiana!\nA: Skąd on to bierze, to ja nie wiem.'],
  wink: ['M: I Sartori skończył, zostaje.\nA: Wielka robota. Nikt go dzisiaj na podium nie wywoła, a powinni.'],
  winw: ['M: Sartori czeka! Czeka na Zarębę!\nA: No po to jest drużyna.'],
  winn: ['A: Ja się tylko zastanawiam, czemu Zaręba jeszcze nie korzysta z Sartoriego.\nM: Może czeka.\nA: Może. Byle nie za długo.'],
  // tłum i premia
  tunp: ['M: I zaraz wjadą w ten tłum. Popatrzmy, ile tam jest ludzi...\nA: Tam jest miejsce na jedno koło, na jedno!', 'A: Teraz się będą pchać, zobaczysz.\nM: Bo za chwilę się nie da.\nA: Za chwilę się nie da, tam jest dosłownie metr, półtora.'],
  tylu: ['M: Zaręba jest trochę z tyłu, a zaraz robi się wąsko.\nA: Musi się przesunąć. Teraz, już.'],
  btun: ['A: Zaręba za daleko, zobacz, on tam wjedzie z tyłu i będzie patrzył na plecy.\nM: A już nie ma którędy.\nA: Nie ma. To jest błąd, niestety.'],
  tun_salcedo: ['M: [excited] Pierwszy wjeżdża Salcedo!\nA: Tak jak chciał.'], tun_ocampo: ['M: [excited] Ocampo pierwszy! Zniknął nam w tych flagach!\nA: Nikt go tam nie wyprzedzi.'], tun_brandvold: ['M: [excited] Brandvold! Norweg pierwszy w tłumie!\nA: No, to mu się udało. Teraz wszyscy muszą jechać za nim.'], tun_hoekstra: ['M: [excited] Hoekstra pierwszy, zatkał całą drogę!\nA: [laughs] Dosłownie zatkał.'], tun_lindner: ['M: [excited] Lindner, Lindner pierwszy!\nA: Wjechał tam jak na trening.'],
  tun_ty: ['M: [excited] Zaręba! Zaręba pierwszy w tym tłumie!\nA: [excited] Świetnie! Świetnie to zrobił, teraz go tam nikt nie minie!'],
  sto: ['M: [excited] Sto metrów do premii! Ostatnie sto metrów podjazdu!', 'M: [excited] Widać już szczyt, sto metrów!'], dwaj: ['M: [excited] Dwóch, koło w koło, kto to weźmie?'],
  prem_salcedo: ['M: [shouting] Salcedo! Salcedo pierwszy na Stelvio!\nA: [excited] No i ma koszulkę górala!'], prem_ocampo: ['M: [shouting] Ocampo! Ocampo bierze premię na Stelvio!\nA: Dwadzieścia trzy lata. Niesamowite.'], prem_brandvold: ['M: [shouting] Brandvold! Brandvold pierwszy na szczycie!\nA: No to teraz mają problem, bo on i tak zjeżdża najlepiej.'], prem_hoekstra: ['M: [shouting] Hoekstra! Nie wierzę, Hoekstra pierwszy na Stelvio!\nA: Ja też nie wierzę. I on teraz będzie miał zjazd!'], prem_lindner: ['M: [shouting] Lindner! Lindner pierwszy na szczycie!\nA: Wyliczył to, no co do metra.'],
  prem_ty: ['M: [shouting] Zaręba! Zaręba! Polak pierwszy na Stelvio!\nA: [excited] Brawo! Brawo, Kuba, pięknie!\nM: Ale to jeszcze nie jest koniec...\nA: Nie jest, nie jest. Teraz zjazd.', 'M: [shouting] Kuba Zaręba pierwszy na premii! Stelvio dla Zaręby!\nA: [excited] Co za widok! No i teraz w dół, i na spokojnie, na spokojnie.'],
  szm_2: ['M: Zaręba drugi na szczycie.\nA: Drugi, bardzo dobrze, jest w grze.'], szm_3: ['M: Zaręba przejeżdża jako trzeci.\nA: Ma ich przed sobą. Teraz zjazd, i teraz się okaże.'], szm_4: ['M: Zaręba czwarty na premii.\nA: No, trochę mu odjechali. Trzeba będzie gonić w dół.'], szm_5: ['M: Piąty na szczycie Zaręba.\nA: Dużo pracy przed nim, ale jest jeszcze cały zjazd.'], szm_6: ['M: Zaręba szósty, i teraz, no, teraz musi ryzykować.\nA: Rozsądnie ryzykować.'],
  // zjazd
  atakz_brandvold: ['M: [excited] No i jest Brandvold! Poszedł w dół!\nA: Na to czekał cały dzień.'], atakz_hoekstra: ['M: [excited] Hoekstra rusza, składa się i leci!\nA: Na prostej nikt go nie utrzyma, nikt.'],
  szer_salcedo: ['M: [excited] Oj! Salcedo szeroko!\nA: Za szybko wszedł. Wyratował się, ale stracił.'], szer_ocampo: ['M: Ocampo... [excited] uuu, szeroko!\nA: Nerwowo, nerwowo. On tych zjazdów po prostu nie lubi.'], szer_brandvold: ['M: [excited] Brandvold! O mało nie pojechał prosto!\nA: No i cały Brandvold. U niego to jest zawsze na styk.'], szer_hoekstra: ['M: [excited] Hoekstra szeroko, wyniosło go pod sam murek!\nA: No i to są te osiemdziesiąt cztery kilo.'], szer_lindner: ['M: Lindner szeroko? To chyba pierwszy błąd, jaki u niego dzisiaj widzę.\nA: Pierwszy i od razu kosztowny.'],
  szer_ty: ['M: [excited] Oj, Zaręba! Zaręba szeroko!\nA: Uff... dobrze, dobrze, jedzie. Za szybko wszedł.', 'M: Uwaga, Zaręba... [excited] o rany, na samym skraju!\nA: Jest, jedzie dalej. Ale to było, yy, to było dwa centymetry.'],
  gl: ['M: [shouting] Nie! Leży Zaręba! Zaręba leży!\nA: O nie. Rusza się? Rusza, rusza się.', 'M: [excited] Upadek! Upadek, i to jest... to jest Zaręba.\nA: Niech tylko wstanie. Spokojnie, niech sprawdzi rower.'],
  gl2: ['M: [excited] Znowu leży. Zaręba znowu leży.\nA: No nie... Drugi raz dzisiaj.'],
  glp: ['M: [excited] Jest, wstał, jedzie!\nA: Jedzie, dobrze. Potłuczony, ale jedzie. Teraz ze dwa zakręty spokojnie.', 'M: Zaręba z powrotem na rowerze.\nA: Adrenalina go teraz niesie. Boleć będzie wieczorem.'],
  styk: ['M: [excited] Oj, zahaczyli się!\nA: Ustali, obaj ustali. Rower o rower.'],
  wyp_salcedo: ['M: [excited] Zaręba mija Salcedo!\nA: I to zdecydowanie, bez zastanawiania.'], wyp_ocampo: ['M: [excited] I jest przed Ocampo! Zaręba wyprzedza Ocampo.\nA: Czekał, czekał i się doczekał.'], wyp_brandvold: ['M: [excited] Zaręba, popatrz, wyprzedza Brandvolda!\nA: Wyprzedzić Brandvolda na zjeździe, no, no.'], wyp_hoekstra: ['M: [excited] Zaręba przechodzi obok Hoekstry!\nA: A Hoekstrę trudno minąć, on zajmuje pół drogi.'], wyp_lindner: ['M: I Lindner z tyłu, Zaręba go zostawia!\nA: No proszę. Lindner rzadko się daje tak minąć.'],
  wypb: ['M: Zaręba przed Brandvoldem.\nA: No i dobrze, pod górę trzeba to brać.'],
  srodek: ['M: Wszedł mu od środka!\nA: Od środka, tak. Tam było miejsca na, yy, na grubość opony.'],
  str_salcedo: ['M: Salcedo przechodzi przed Zarębę.\nA: Nic się nie stało, niech teraz tamten pracuje.'], str_ocampo: ['M: Ocampo wyprzedza Zarębę.\nA: To jest parę metrów, to jest do odrobienia.'], str_brandvold: ['M: Brandvold przeszedł obok Zaręby.\nA: Norweg jedzie swoje. Trzeba go trzymać.'], str_hoekstra: ['M: Hoekstra mija Zarębę.\nA: No, jak on się rozpędzi, to jest jak pociąg.'], str_lindner: ['M: Lindner przed Zarębą.\nA: Po cichu, jak to Lindner.'],
  mjs_2: ['M: Zaręba jest drugi. Drugi!'], mjs_3: ['M: No i Zaręba już trzeci.\nA: Po jednym, spokojnie, po jednym.'], mjs_4: ['M: Zaręba przesuwa się na czwarte miejsce.'],
  lid_salcedo: ['M: Zmiana na prowadzeniu, Salcedo!\nA: Salcedo na zjeździe z przodu, no, tego się nie spodziewałem.'], lid_ocampo: ['M: Ocampo na czele.\nA: Odważnie, jak na niego.'], lid_brandvold: ['M: [excited] Brandvold obejmuje prowadzenie!\nA: To było do przewidzenia. Teraz trzeba za nim nadążyć, a to, yy, to nie jest takie proste.'], lid_hoekstra: ['M: [excited] Hoekstra na czele wyścigu!\nA: Rozpędził się i nie ma jak go zatrzymać.'], lid_lindner: ['M: Lindner prowadzi. Kiedy on tam przeszedł?\nA: No właśnie, nikt nie zauważył. Cały Lindner.'],
  lid_ty: ['M: [excited] Zaręba na czele! Prowadzi Kuba Zaręba!\nA: [excited] No to teraz jest ciekawie. Teraz jest bardzo ciekawie.', 'M: [excited] Jest pierwszy! Zaręba jest pierwszy!\nA: Teraz ma czystą drogę przed sobą. Niech jedzie swoim torem.'],
  luk_2: ['M: Dwie sekundy przewagi ma prowadzący.'], luk_5: ['M: Pięć sekund. Patrzymy na zegar, pięć sekund przewagi.\nA: To są dwa błędy. Albo jeden duży.'], luk_10: ['M: Dziesięć sekund przewagi. Dziesięć!\nA: No, to teraz musiałby się przewrócić. Odpukać.'],
  doc_3: ['M: Zaręba trzy sekundy za prowadzącym.\nA: Trzy sekundy, to jest jeden dobry zakręt.'], doc_5: ['M: Pięć sekund straty Zaręby.\nA: Do zrobienia.'], doc_10: ['M: Zaręba traci dziesięć sekund.\nA: Trochę dużo się zrobiło. Ale droga jeszcze jest.'], doc_20: ['M: Dwadzieścia sekund, Zaręba dwadzieścia sekund za czołem.\nA: No, to już trzeba liczyć na cudze błędy.'],
  odr: ['M: Zaręba odrabia! Było więcej, zdecydowanie było więcej.\nA: Odrabia na wyjściach, popatrz, od razu kręci.', 'A: Widzisz? On ich dochodzi. Z zakrętu na zakręt jest bliżej.\nM: Widzę, widzę.'], trac: ['M: Ucieka mu to trochę, Zarębie.\nA: Ucieka. Hamuje za wcześnie, tak mi się wydaje.'],
  widzi: ['M: Zaręba ma go już przed sobą, ma go na wyciągnięcie ręki!\nA: Teraz spokojnie, nie na siłę, poczekać na zakręt.', 'M: Popatrz, Zaręba ma go tuż przed sobą.\nA: Widzi go i widzi, gdzie tamten hamuje. To jest teraz duża sprawa.'],
  v70: ['M: Siedemdziesiąt na godzinę, proszę państwa, siedemdziesiąt!\nA: Na oponie, która ma trzy centymetry.', 'M: Patrzę na prędkość, siedemdziesiąt na godzinę.\nA: A ten murek ma, nie wiem, pół metra wysokości. Lepiej o tym nie myśleć.'], agr7: ['M: Siedem agrafek za nimi, siedem przed nimi.\nA: Połowa. I tu już ręce zaczynają puszczać od hamowania.'], agr4: ['M: Jeszcze cztery zakręty. Cztery agrafki i prosta.'],
  cien: ['M: Zaręba jedzie w cieniu, dosłownie centymetry za kołem.\nA: Tak się odpoczywa na zjeździe.'],
  bzj: ['A: On się trochę boi. Popatrz, hamuje, i jeszcze raz hamuje, dwa razy przed tym samym zakrętem.\nM: A tamci uciekają.'],
  // Zaręba jedzie nagle inaczej
  prze: ['M: Zaręba jakby, yy, jakby się obudził. Zupełnie inaczej zaczął jechać.\nA: Też to widzę. Ktoś mu coś powiedział do słuchawki albo sam postanowił.', 'A: Popatrz na Zarębę. Coś się zmieniło.\nM: Przyspieszył?\nA: Przyspieszył, i siedzi inaczej, i w ogóle... no, to jest inny Zaręba niż dwie minuty temu.', 'M: No proszę, Zaręba. Do tej pory trochę schowany, a teraz idzie do przodu.\nA: Może właśnie na to czekał.'],
  przh: ['M: Zaręba zjeżdża teraz naprawdę szybko.\nA: Puścił hamulce, w końcu puścił.'], przz: ['M: Zaręba zwolnił. Coś nie tak?\nA: Nie wiem, może łapie oddech. Defektu nie widać.'],
  odszcz: ['M: Jeszcze parę minut temu mówiliśmy o jego błędzie, a teraz prowadzi.\nA: Mówiliśmy, ja mówiłem. Odszczekuję.'], czolo: ['M: Zaręba cały czas z przodu.\nA: Cały czas. Nie widać, żeby się denerwował.', 'M: Dalej Zaręba. Prowadzi, prowadzi od dłuższej chwili.\nA: I jedzie swoje, nic nie szarpie.'], dwajza: ['M: Za nim Brandvold i Hoekstra. Obaj umieją zjeżdżać.\nA: Umieją, ale na razie, yy, na razie to oni gonią jego.'],
  // końcówka
  km3: ['M: Trzy kilometry do mety.\nA: No i teraz się zaczyna. Teraz już nikt nie będzie czekał.'], km2: ['M: Dwa kilometry, zostało pięć zakrętów.\nA: Pięć. I każdy z nich może to jeszcze, no, może to jeszcze poprzestawiać.'],
  km1: ['M: [excited] Ostatni kilometr! Ostatni kilometr siedemnastego etapu!\nA: Trzy zakręty i prosta.', 'M: [excited] Brama ostatniego kilometra! Tysiąc metrów, proszę państwa.\nA: I nikt nie ma już czego oszczędzać.'],
  kmg_a: ['M: [excited] Są razem, są praktycznie razem!\nA: To się rozstrzygnie na ostatniej agrafce, mówię Ci.'], kmg_b: ['M: Sekunda, może dwie przewagi.\nA: To jest nic. To jest jedno hamowanie.'], kmg_c: ['M: Kilka sekund ma prowadzący i to powinno wystarczyć.\nA: Powinno. Byle czysto.'],
  km73: ['M: [excited] Zaręba jest drugi, a został niecały kilometr!\nA: Siedzieć na kole i czekać. Tylko czekać.', 'M: [excited] Zaręba jest drugi, a został niecały kilometr!\nA: Musi do niego dojechać przed prostą. Musi.'],
  pros: ['M: [excited] Ostatni zakręt za nimi! Prosta do mety!', 'M: [excited] Wychodzą na ostatnią prostą!'], fsam: ['M: [excited] Nikt go już nie dojdzie! On to ma!'], fdwo: ['M: [excited] Dwóch! Dwóch na ostatniej prostej!'], ftrz: ['M: [excited] Są razem! Wszystko rozstrzygnie się na prostej!'],
  f100_salcedo: ['M: [shouting] Salcedo! Sto metrów!'], f100_ocampo: ['M: [shouting] Ocampo! Jeszcze sto metrów!'], f100_brandvold: ['M: [shouting] Brandvold! Sto metrów!'], f100_hoekstra: ['M: [shouting] Hoekstra! Sto metrów!'], f100_lindner: ['M: [shouting] Lindner! Sto metrów!'],
  f73p: ['M: [shouting] Zaręba! Sto metrów! Jedź, Kuba!', 'M: [shouting] Kuba Zaręba! Sto metrów! Sto metrów!'], f73u: ['M: [shouting] Wytrzyma? Wytrzyma!'], f73g: ['M: [shouting] Zaręba wychodzi z koła! Idzie bokiem!'], f73z: ['M: [shouting] Zaręba dochodzi! Jest coraz bliżej!'],
  flid_salcedo: ['M: [shouting] Salcedo na prowadzeniu!'], flid_ocampo: ['M: [shouting] Ocampo z przodu!'], flid_brandvold: ['M: [shouting] Brandvold wychodzi na czoło!'], flid_hoekstra: ['M: [shouting] Hoekstra! Hoekstra z przodu!'], flid_lindner: ['M: [shouting] Lindner! Lindner z przodu!'], flid_ty: ['M: [shouting] Zaręba pierwszy! Zaręba na prowadzeniu!'],
  bfin: ['A: Za wcześnie. Za wcześnie ruszył!\nM: Jeszcze ponad trzysta metrów!'],
  // meta
  meta_ty: ['M: [shouting] Zaręba! Zaręba! Zaręba! Wygrywa! Kuba Zaręba wygrywa na Stelvio! Wygrał! Nie wierzę, wygrał!', 'M: [shouting] Jest! Jest! Jest! Kuba Zaręba! Wygrywa siedemnasty etap! Pierwsze zwycięstwo Traguardo!', 'M: [shouting] Kuba! Kuba Zaręba! Jest pierwszy! Polak wygrywa etap! Polak wygrywa etap!'],
  metas_ty: ['M: [shouting] Kto? Kto?! Zaręba! O błysk szprychy! Wygrywa Zaręba!', 'M: [shouting] Razem! Zaręba! Chyba Zaręba... tak! Zaręba! Wygrał Zaręba!'],
  metat: ['A: [excited] Brawo! Brawo, brawo, brawo! No co za chłopak!\nM: [excited] Andrzej, on to zrobił!\nA: [excited] Zrobił to! Zrobił!', 'A: [excited] Nie, no nie! No po prostu nie!\nM: [excited] Stelvio, Andrzej! Stelvio!\nA: [excited] Wiem! Widzę!', 'A: [voice breaking] Kuba... no brawo. Brawo, Kuba.\nM: Andrzejowi głos odebrało.\nA: Daj mi chwilę.'],
  meta_salcedo: ['M: [shouting] Salcedo! Salcedo wygrywa siedemnasty etap!\nA: No i w końcu ma. Po tylu próbach.'], meta_ocampo: ['M: [shouting] Ocampo! Ocampo! Dwadzieścia trzy lata i wygrywa na Stelvio!\nA: Zapamiętajcie państwo to nazwisko.'], meta_brandvold: ['M: [shouting] Brandvold! Brandvold wygrywa etap!\nA: Na zjeździe, a jakże.'], meta_hoekstra: ['M: [shouting] Hoekstra! Holender wygrywa na Stelvio!\nA: Holender w Alpach, no. Kto by rano na to postawił.'], meta_lindner: ['M: [shouting] Lindner! Lindner wygrywa siedemnasty etap!\nA: No, i teraz go wszyscy zauważą.'],
  metas: ['A: [excited] O centymetry! Poczekajmy, to trzeba jeszcze raz zobaczyć.'],
  metam_2: ['M: Zaręba drugi. Drugi na mecie.\nA: Ech... No szkoda. Szkoda.'], metam_3: ['M: Jest Zaręba, trzeci! Trzeci na Stelvio!\nA: Trzecie miejsce, to jest dobry wynik, naprawdę.'], metam_4: ['M: Zaręba czwarty.\nA: Znowu czwarty. No, trudno.'], metam_5: ['M: Zaręba przyjeżdża piąty.'], metam_6: ['M: I Zaręba, szósty na mecie.'], metam_p: ['M: Zaręba na mecie razem z peletonem.\nA: No, nie tak to miało być.'],
  metae_wczesnie: ['A: On to przegrał pod górę. Ruszył za wcześnie i potem, yy, potem już cały czas za to płacił.'], metae_tunel: ['A: Moim zdaniem to się stało w tym tłumie na górze. Wjechał za daleko z tyłu i tam to odjechało.'], metae_zjazd: ['A: Na pierwszych agrafkach za mocno hamował, tam to uciekło.\nM: Kilka sekund?\nA: No, wystarczyło.'], metae_finisz: ['A: Za wcześnie ruszył na finiszu. Sto metrów później i rozmawiamy inaczej.'],
  konec: ['M: Siedemnasty etap za nami, ale zostajemy z państwem, czekamy na kolejnych.\nA: No bo tam z tyłu jeszcze dużo ludzi jedzie.'],
};
export const KWESTIE = { ...ROZMOWY, ...WEJSCIA };
// ================= AKTY 1 i 2 oraz przewijania (nagrania w d/komentarz-2.bin, spis w glosy2.js) =================
// Zorman 29, Słoweniec, tempo pod górę; Galvani 24, najmłodszy w drużynie; Marsac 33, Francuz, trzeci raz w ucieczce; Havlik 27, Czech; Corrigan 25, Australijczyk, góral, daleko w generalce.
// Numeru w grupie nie podają, gdy go nie widać na grafice. Początek klucza: g Gavia, m Mortirolo, d decyzja Zaręby, p przewijanie, s Stelvio po całym dniu.
export const ROZMOWY2 = {
  g_otw: [`
M: Dzień dobry państwu, siedemnasty etap, królewski. Ponad dwieście kilometrów, Gavia, Mortirolo, Stelvio, i my jesteśmy już na Gavii.
A: Bo oni prosto ze startu wjechali w podjazd, nawet się nie zdążyli rozgrzać. Cały peleton jeszcze razem.
M: Jeszcze razem. / A zaraz droga się zwęża do jednego pasa--
A: Do jednego, tak, i tam się wszyscy nie zmieszczą. No to teraz każdy, yy, każdy chce być z przodu.`, `
M: Andrzej, trzy przełęcze dzisiaj.
A: Trzy. Jak zobaczyłem ten profil, to się ucieszyłem, że już nie jeżdżę.
M: [chuckles] Na razie Gavia, peleton w komplecie, i tempo jeszcze takie, no, ludzkie.
A: Ludzkie, ale nerwowe. / Zaraz będzie wąsko i każda drużyna chce tam wprowadzić swojego z przodu.`],
  g_poz: [`
M: Wytłumacz, czemu oni się tak pchają.
A: Bo jak jest miejsce na dwa rowery, a Ty jedziesz osiemdziesiąty, to któryś przed Tobą w końcu puści koło. I stoisz.
M: Można go obejść.
A: Nie ma którędy. A jak już obejdziesz, to masz dziurę i musisz ją sam zaspawać. Dwa razy coś takiego zrobisz i, yy, i masz po nogach.`],
  g_droga: [`
M: Passo Gavia, dwa tysiące sześćset dwadzieścia jeden metrów, od Ponte di Legno siedemnaście kilometrów pod górę.
A: Średnio prawie osiem procent, tylko że kawałek puści i zaraz, yy, zaraz masz szesnaście.
M: Pierwszy raz wielki wyścig wjechał tu w sześćdziesiątym roku.
A: I to jeszcze po ziemi.`],
  g_uc: [`
M: To kogo my tam mamy z przodu. Marsac, Francuz, trzydzieści trzy lata...
A: Trzeci raz w tym wyścigu. Ledwo wystartują, a jego już nie ma.
M: Havlik, Czech, i Corrigan, Australijczyk.
A: I Corrigana bym pilnował. W generalce jest daleko, to go puszczą, a pod górę, yy, pod górę on naprawdę umie.`],
  m_otw: [`
M: Jesteśmy z powrotem i to jest Mortirolo. Dwanaście kilometrów, średnio ponad dziesięć procent. / Popatrzmy, co zostało z peletonu--
A: Niewiele. Z trzydziestu paru ludzi. Część została na Gavii, a część, yy, część już tutaj na dole.
M: Ucieczka dalej z przodu.
A: Z przodu, ale ja bym patrzył na tę grupę. Tu zaraz ktoś ruszy.`, `
M: Las, wąska droga i ponad dziesięć procent, czyli, no, Mortirolo.
A: Ja tu kiedyś szedłem. Nie żartuję. Zsiadłem i szedłem.
M: Na wyścigu?
A: Na treningu! [chuckles] I powiem Ci, że jak tu raz zsiądziesz, to już nie ruszysz, bo za stromo. / A oni tu jeszcze będą atakować.`],
  m_droga: [`
M: Mortirolo w wielkim wyścigu jest dopiero od dziewięćdziesiątego roku, Andrzej.
A: Niby niedawno, a wszyscy się go od razu bali. I od Mazzo to jest ta gorsza strona, w środku masz parę kilometrów, gdzie w ogóle nie puszcza.
M: A to nawet nie jest wysoko, tysiąc osiemset pięćdziesiąt dwa metry.`],
  m_temp: [`
A: Zwróć uwagę, że na kole się tu prawie nic nie zyskuje. Przy dwunastu na godzinę osłony nie ma.
M: To po co siedzieć?
A: Dla rytmu. Ktoś Ci trzyma tempo i jedziesz. A najgorsze są szarpnięcia, jeden skoczy, zwolni, skoczy drugi, i po trzech takich, yy, nie masz nóg.
M: I ktoś to robi specjalnie.
A: No pewnie.`],
  s_otw: [`
M: I jesteśmy na Stelvio. Kilometr do szczytu, za nimi Gavia, za nimi Mortirolo, dwieście kilometrów w nogach.
A: I z całego peletonu, co rano stanął w Ponte di Legno, z przodu jedzie siedmiu.
M: Siedmiu, / a w tej siódemce Zaręba.
A: Jest, jest. A za nimi, jakieś czterdzieści parę sekund, grupa, która, no, która jeszcze niczego nie odpuściła.`],
};
export const WEJSCIA2 = {
  // Gavia: zwężenie, pociągi, dziury
  g_przed: ['M: Zaraz zwężenie i popatrz, jadą całą szerokością drogi.\nA: Łokciami się rozpychają, zobacz. Bo wiedzą, że zaraz się nie da.', 'M: To już zaraz, zaraz będzie wąsko.\nA: Popatrz, jak drużyny wychodzą. Jedna lewą stroną, druga prawą.'],
  g_waz: ['M: [excited] I pierwsi są już na wąskim!\nA: No i masz lejek. Z przodu jadą, a z tyłu, popatrz, z tyłu prawie stoją.'],
  g_w1: ['M: Zaręba wjeżdża z przodu, w pierwszej dwudziestce.\nA: O to chodziło. Trochę go to kosztowało, ale teraz ma przed sobą, no, ludzi, którzy nie puszczą.'],
  g_w3: ['M: Zaręba z tyłu. Daleko z tyłu wjeżdża.\nA: Oj, niedobrze. Każda dziura, jaka się teraz zrobi, będzie przed nim.'],
  g_ods: ['M: [excited] I ktoś próbuje! Kilku odjechało, popatrz!\nA: Wybrali sobie moment, wszyscy patrzyli na to zwężenie.', 'M: [excited] Jest odskok! Marsac, na pewno Marsac, i jeszcze paru.\nA: I peleton, yy, peleton na razie nie reaguje.'],
  g_zlap: ['M: I po ucieczce, mają ich z powrotem.\nA: Komuś się ten skład nie spodobał.'],
  poc_sierra: ['M: Sierra Nova na czele, a Salcedo schowany zaraz za nimi.\nA: Pierwszy ciągnie, ile może, zjeżdża, i następny.'],
  poc_eisen: ['M: Eisenwerk wychodzi na przód, pracują na Lindnera.\nA: I od razu równo, popatrz. Oni wszyscy jadą z licznika.'],
  poc_cafe: ['M: Prowadzi Cafetal, czyli to jest tempo dla Ocampo.\nA: Mocne. Może nawet za mocne jak na to miejsce.'],
  poc_trag: ['M: A kto to prowadzi... Traguardo!\nA: No proszę. Mała drużyna i ciągną całą grupę.'],
  poc_x: ['M: Nowa drużyna na czele i tempo od razu w górę.\nA: Widać, jak się z tyłu rozciągnęło.'],
  zmiana: ['M: I zjeżdża na bok, swoje zrobił.\nA: Teraz musi się jeszcze sam doczłapać na górę.'],
  puscil: ['M: Uwaga, ktoś przed Zarębą puścił koło.\nA: No i masz. Musi go obejść, i to już.', 'M: Robi się dziura przed Zarębą.\nA: To nie on puścił, to ten przed nim. Ale ucieka jemu.'],
  odcieci: ['M: [excited] Pękło! Popatrz, grupa pękła!\nA: Na takiej drodze to się dzieje w sekundę. Jeden puści i za nim zostają wszyscy.', 'M: Urwało się, jest dziura.\nA: I ktoś to musi zaspawać, a każdy patrzy na sąsiada.'],
  spaw: ['M: Dojechał! Zaręba to zaspawał, sam.\nA: Sam, tak. Dobrze, tylko to było, yy, to było dużo watów.'],
  za_dz: ['M: Zaręba cały czas za tą dziurą.\nA: Im dłużej czeka, tym mu dalej uciekną. Teraz musi.'],
  rampa_16: ['M: Szesnaście procent, proszę państwa, szesnaście.\nA: Tu już każdy jedzie sam. Koło nic nie daje, a tylne lubi zabuksować.'],
  rampa_18: ['M: I to jest to najgorsze miejsce, osiemnaście procent.\nA: Osiemnaście. Tu się nawet iść nie chce.'],
  poz_3: ['M: Zaręba na samym końcu tej grupy.\nA: Nie podoba mi się to. Tam się każde szarpnięcie czuje najmocniej.'],
  przes: ['M: O, Zaręba się przesuwa. Bokiem, bokiem idzie do przodu.\nA: Znalazł lukę i idzie. Ładnie.'],
  // różnice do ucieczki
  uc_60: ['M: Minuta, ucieczka ma już minutę.\nA: I nikt się do gonienia nie wyrywa.'],
  uc_120: ['M: Dwie minuty, tyle jeszcze ma ucieczka.\nA: Na Mortirolo to jest mało. Tu się minutę traci na jednym kilometrze.'],
  uc_180: ['M: Ucieczka trzy minuty przed nimi.\nA: Trochę się tego zrobiło. Zobaczymy, ile zostanie na szczycie.'],
  // Mortirolo: selekcja i ataki
  m_12: ['M: Kilkunastu, już nie więcej.\nA: To samo tempo ich tak odsiało, popatrz.'],
  m_8: ['M: Ośmiu. Z całego peletonu ośmiu.\nA: I ktoś z tej ósemki to dzisiaj wygra, tak mi się wydaje.'],
  m_8z: ['M: Zostało ośmiu i jest tam Zaręba! Jest Zaręba!\nA: Jest. Świeżo nie wygląda, ale, no, tam nikt świeżo nie wygląda.'],
  ma_salcedo: ['M: [excited] Salcedo! Salcedo ruszył!\nA: Rozglądał się, rozglądał, i pojechał. Na najbardziej stromym, oczywiście.'],
  ma_ocampo: ['M: [excited] Ocampo pojechał!\nA: Popatrz na różnicę prędkości. Tamci jakby stanęli.'],
  ma_lindner: ['M: [excited] Lindner odjeżdża! Lindner!\nA: Nie skoczył, wiesz? Po prostu, yy, po prostu pojechał mocniej i reszta została.'],
  ma_x: ['M: [excited] I jest atak! Jest atak na Mortirolo!\nA: No, w końcu.'],
  ma_ty: ['M: [excited] Zaręba! Zaręba atakuje na Mortirolo!\nA: Patrzyli na Salcedo, a poszedł on. No proszę!'],
  kontra: ['M: [excited] Złapali go, i od razu idzie następny!\nA: Kontra. Wszyscy chcieli przez chwilę odetchnąć, no i nie odetchną.'],
  patrza: ['M: I co, i nikt? Nikt nie jedzie?\nA: Patrzą na siebie. Każdy czeka, aż się drugi weźmie do roboty.', 'M: Zwolnili. Popatrz, praktycznie stanęli.\nA: No i teraz by trzeba pojechać. Tylko trzeba mieć czym.'],
  ods_hoekstra: ['M: Hoekstra puścił.\nA: I tak długo wytrzymał, jak na osiemdziesiąt cztery kilo.'],
  ods_brandvold: ['M: Brandvold odpada z grupy.\nA: On się tym nie przejmie. Pojedzie swoje i będzie gonił w dół.'],
  ods_salcedo: ['M: Salcedo zostaje! No, tego się nie spodziewałem.\nA: Ja też nie. Może po prostu gorszy dzień.'],
  ods_ocampo: ['M: Ocampo odpada.\nA: Pierwszy raz jedzie coś takiego. Trzeci tydzień, trzy przełęcze.'],
  ods_lindner: ['M: Lindner stracił koło.\nA: Nie szarpał się z nimi i tyle. On jeszcze może wrócić.'],
  ods_ty: ['M: Niestety, Zaręba. Parę metrów, kilkanaście... zostaje.\nA: Ech. Byle się teraz nie zagotował. Swoje, niech jedzie swoje.', 'M: Zaręba traci koło, popatrz.\nA: Już po ramionach widać. No nic, za nim ktoś jedzie, może się z kimś zabierze.'],
  wraca: ['M: Zaręba wraca! Doszedł ich!\nA: I to spokojnie, bez skoku. Metr po metrze.'],
  // decyzje: co wybrał Zaręba
  d_zw_a: ['M: Zaręba idzie do przodu, mocno idzie.\nA: Wydaje na to sporo siły. Ale chce wjechać z przodu.'],
  d_zw_b: ['M: Zaręba się nie pcha, jedzie swoje.\nA: Oszczędza nogi. Ryzykuje trochę, bo z tyłu się zaraz będzie rwało.'],
  d_uc_a: ['M: [excited] A kto tam do nich dojeżdża... Zaręba! Zaręba idzie z ucieczką!\nA: O, odważnie. Drużyna nie musi gonić, ale, yy, trzy przełęcze z przodu, to trzeba mieć nogi.'],
  d_uc_b: ['M: Zaręba nie idzie za nimi, zostaje.\nA: I ja to rozumiem. Faworyci są tutaj, nie tam.'],
  d_at_a: ['M: [excited] Zaręba od razu za nim! Od razu!\nA: Ani chwili się nie zastanawiał. No to teraz musi to wytrzymać.'],
  d_at_b: ['M: Zaręba nie odpowiada, nie idzie za tym.\nA: Jedzie swoim tempem. Wygląda to, jakby słabł, ale on chyba, no, on chyba wie, co robi.'],
  d_ko_b: ['M: Zaręba siedzi na kole i czeka.\nA: Niech czeka. Nikt mu nie każe prowadzić.'],
  d_sa_a: ['M: Sartori wychodzi na przód, już teraz!\nA: Na Mortirolo? To na Stelvio może go już nie być.'],
  d_sa_b: ['M: Sartori się nie rusza, cały czas za Zarębą.\nA: Trzymają go na Stelvio. Rozsądnie, o ile on tam dojedzie.'],
  // co z tej decyzji wyszło, od razu albo godziny później
  k_zw_a: ['M: Urwało się za Zarębą, on się zmieścił!\nA: I po to się tak pchał przed zwężeniem.'],
  k_zw_b: ['M: No i Zaręba został za dziurą.\nA: Zaoszczędził przed zwężeniem, a teraz, yy, teraz musi to oddać.'],
  k_at_a: ['A: To jest cena za tamtą odpowiedź. Skoczył od razu i teraz nie ma z czego jechać.\nM: Mógł poczekać.\nA: Mógł. Łatwo nam mówić.'],
  k_at_b: ['M: Pamiętasz, jak on przed chwilą nie pojechał za atakiem? A teraz jest z nimi.\nA: No widzisz. Dojechał swoim i jest.'],
  s_gavia: ['A: Pamiętasz, ile on zostawił na Gavii? Ja mam wrażenie, że on to teraz czuje.\nM: To było z pięć godzin temu.\nA: No to co. To w nogach siedzi cały dzień.'],
  s_at_a: ['M: Na Mortirolo Zaręba od razu odpowiedział na ten atak.\nA: I ja się właśnie zastanawiam, ile mu po tym zostało.'],
  s_at_b: ['M: Zaręba na Mortirolo odpuścił tamten atak, pamiętasz.\nA: Pamiętam. Myśleliśmy, że słabnie, a on po prostu oszczędzał.'],
  s_sa_b: ['A: I teraz widać, po co na Mortirolo trzymali Sartoriego.\nM: Bo mają go tutaj.\nA: Bo mają go tutaj.'],
  metag: ['A: Jak tak o tym myślę, to on tego nie przegrał tutaj, on to zostawił na Gavii. Za dużo tam wydał.\nM: I na końcu tego zabrakło.'],
  // przewijania: co było między przełęczami
  p1_f: ['M: Szczyt Gavii, zjazd do Bormio, i dalej doliną, do Mazzo.\nA: W dolinie spokojnie, jedli, pili. Każdy wie, co jest za Mazzo.\nM: Mortirolo.'],
  p1_u: ['M: Gavia za nimi, a Zaręba dalej w ucieczce.\nA: W dolinie im odpuścili, i przewaga urosła. Ale na Mortirolo to może, yy, to może stopnieć bardzo szybko.'],
  p1_t: ['M: Na szczycie Gavii Zaręba był w drugiej grupie.\nA: I gonił potem całą dolinę.'],
  pw_ciagna: ['A: Zorman mu ciągnął, Galvani mu ciągnął, i to, no, to potem wyjdzie.'],
  p2_f: ['M: Mortirolo za nimi, potem Aprica, Tirano i z powrotem do Bormio, prawie sto kilometrów.\nA: I przez te sto kilometrów nikt nie chciał pracować. Teraz Stelvio, i już nie ma na co czekać.'],
  p2_t: ['M: Zaręba na Mortirolo stracił, ale w dolinie te grupki zaczęły się zjeżdżać.\nA: Bo z przodu nikt nie chciał ciągnąć. No i dostał drugą szansę.'],
  pw_jedz: ['M: Zaręba się cofnął, bierze bidony.\nA: Je i pije. Ma rację, to jest ostatni moment.'],
  pw_zjazd: ['M: Na zjeździe Zaręba pojechał na całość.\nA: Zaryzykował. Parę sekund z tego jest, ale ja wolałem nie patrzeć.'],
  pw_przod: ['M: Traguardo ustawia Zarębę z przodu, zanim się zacznie podjazd.\nA: Cała drużyna na to poszła, no ale będzie tam, gdzie trzeba.'],
};
export const KWESTIE2 = { ...ROZMOWY2, ...WEJSCIA2 };
// wiersze wariantu bez znaczników: kto i co mówi, gdzie wolno przerwać
export const tury = t => t.trim().split('\n').map(w => ({ kto: w[0], t: w.slice(2).trim() }));
export const czysto = t => t.replace(/\[[^\]]*\]\s*/g, '').replace(/ ?\/ ?/g, ' ').replace(/--(?=\s|$)/g, '...').trim();
