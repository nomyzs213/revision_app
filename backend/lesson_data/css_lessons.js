
export const cssLessons = {
    "css-dolaczanie-1": {
        id: "css-dolaczanie-1",
        number: 1,
        title: "Dołączanie stylów",
        description: "Poznasz trzy sposoby podpinania CSS oraz dowiesz się, który ma najwyższy priorytet.",
        explanation: "Styl lokalny (inline) wpisujesz w atrybucie style konkretnego znacznika — ma najwyższy priorytet, ale utrudnia utrzymanie kodu. Styl wewnętrzny umieszcza się w znaczniku <style> wewnątrz <head>. Styl zewnętrzny to osobny plik .css podpięty przez <link rel=\"stylesheet\" href=\"style.css\"> — to właśnie tej metody używa się na egzaminie INF.03 i w prawdziwych projektach.",
        codeExample: `<!-- w sekcji head: -->
<link rel="stylesheet" href="style.css">
<style>
  p { color: blue; }
</style>
<!-- w sekcji body: -->
<p style="color: red;">Tekst akapitu</p>`,
        codeResult: "Napis „Tekst akapitu” wyświetli się na czerwono, ponieważ styl lokalny (bezpośrednio na znaczniku <p>) nadpisuje zarówno regułę z zewnętrznego pliku style.css, jak i z wewnętrznego bloku <style>."
    },
    "css-selektory-proste-2": {
        id: "css-selektory-proste-2",
        number: 2,
        title: "Selektory proste",
        description: "Nauczysz się wybierać elementy po nazwie znacznika, klasie, identyfikatorze i selektorze uniwersalnym.",
        explanation: "Selektor elementu (np. p) stylowuje wszystkie znaczniki tego typu na stronie. Klasa (.info) z kropką może być użyta na wielu elementach naraz — to najczęściej stosowany selektor. Identyfikator (#tytul) z hashem powinien dotyczyć tylko jednego, unikalnego elementu na stronie. Gwiazdka (*) wybiera absolutnie wszystkie elementy (często używa się jej do resetowania marginesów).",
        codeExample: `* { margin: 0; }
p { color: black; }
.info { color: green; font-weight: bold; }
#tytul { font-size: 32px; }`,
        codeResult: "Wszystkie elementy na stronie tracą domyślne marginesy. Zwykłe akapity są czarne, elementy z class=\"info\" są zielone i pogrubione, a jedyny element z id=\"tytul\" ma dużą czcionkę 32 px."
    },
    "css-kombinatory-3": {
        id: "css-kombinatory-3",
        number: 3,
        title: "Kombinatory",
        description: "Poznasz wybieranie elementów na podstawie ich relacji rodzinnych w drzewie HTML.",
        explanation: "Spacja (nav a) wybiera każdego potomka niezależnie od głębokości zagnieżdżenia. Znak > (ul > li) wybiera wyłącznie bezpośrednie dziecko (jeden poziom niżej). Plus (+) wybiera tylko pierwszy element sąsiadujący bezpośrednio po wskazanym elemencie. Tylda (~) wybiera całe dalsze rodzeństwo po wskazanym elemencie na tym samym poziomie.",
        codeExample: `nav a { color: white; }
ul > li { list-style: square; }
h2 + p { font-weight: bold; }
h2 ~ p { color: gray; }`,
        codeResult: "Wszystkie linki wewnątrz <nav> są białe, a bezpośrednie punkty <li> w <ul> mają kwadraty. Akapit stojący bezpośrednio po <h2> będzie pogrubiony i szary (pasuje do obu reguł + i ~), a każdy kolejny akapit na tym samym poziomie po <h2> będzie już tylko szary."
    },
    "css-atrybuty-4": {
        id: "css-atrybuty-4",
        number: 4,
        title: "Selektory atrybutów",
        description: "Nauczysz się stylować elementy na podstawie obecności lub wartości ich atrybutów HTML.",
        explanation: "Selektory w nawiasach kwadratowych pozwalają stylować np. konkretne typy pól formularza bez dodawania klas. [attr] sprawdza samo istnienie atrybutu, = szuka dokładnej wartości, ^= początku tekstu, $= końca tekstu, a *= dowolnego fragmentu w środku. To świetny sposób na wyróżnianie linków zewnętrznych lub plików PDF.",
        codeExample: `input[type="text"] { border: 2px solid blue; }
a[href^="https"] { color: green; }
a[href$=".pdf"] { font-weight: bold; }`,
        codeResult: "Pola tekstowe zyskują niebieską ramkę (pola radio czy password pozostają bez zmian). Linki zaczynające się od „https” świecą na zielono, a linki prowadzące do plików kończących się na „.pdf” są dodatkowo pogrubione."
    },
    "css-pseudoklasy-5": {
        id: "css-pseudoklasy-5",
        number: 5,
        title: "Pseudoklasy",
        description: "Dowiesz się, jak reagować na interakcję użytkownika i wybierać elementy na podstawie ich kolejności.",
        explanation: "Pseudoklasy zapisujemy po pojedynczym dwukropku. :hover działa w chwili najechania kursorem myszy, :focus gdy element (np. pole formularza) jest aktywny, a :active w momencie kliknięcia. Pseudoklasa :nth-child(even/odd) pozwala błyskawicznie zrobić tzw. zebrę w tabelach (co drugi wiersz innym kolorem) — to bardzo częste zadanie na INF.03.",
        codeExample: `a:hover { color: red; text-decoration: none; }
input:focus { background-color: #fef08a; }
tr:nth-child(even) { background-color: #e2e8f0; }`,
        codeResult: "Link zmienia kolor na czerwony i traci podkreślenie dopiero po najechaniu myszką. Pole formularza podświetla się na jasnożółto po kliknięciu w nie (lub przejściu klawiszem Tab). Co drugi (parzysty) wiersz tabeli otrzymuje jasnoszare tło."
    },
    "css-pseudoelementy-6": {
        id: "css-pseudoelementy-6",
        number: 6,
        title: "Pseudoelementy",
        description: "Poznasz stylowanie konkretnych części tekstu oraz wstawianie treści dekoracyjnych z CSS.",
        explanation: "Pseudoelementy zapisujemy po podwójnym dwukropku (::). Najważniejsze to ::before i ::after — tworzą one wirtualne elementy przed lub po treści znacznika, ale działają WYŁĄCZNIE wtedy, gdy podasz w nich właściwość content (nawet pustą: content: \"\"). Do typografii przydają się ::first-letter (ozdobna pierwsza litera) oraz ::first-line (pierwsza linijka akapitu).",
        codeExample: `.cena::after { content: " zł"; }
h2::before { content: "» "; color: blue; }
p::first-letter { font-size: 2em; font-weight: bold; }`,
        codeResult: "Za każdym elementem .cena automatycznie dopisuje się „ zł” (bez wpisywania tego w HTML). Przed każdym nagłówkiem <h2> pojawia się niebieski znak „» ”. Pierwsza litera każdego akapitu <p> jest dwukrotnie większa i pogrubiona."
    },
    "css-kaskada-7": {
        id: "css-kaskada-7",
        number: 7,
        title: "Kaskada i dziedziczenie",
        description: "Zrozumiesz, co dzieje się przy równych selektorach oraz które style dzieci przejmują po rodzicach.",
        explanation: "Kaskada oznacza, że przy identycznej specyficzności selektorów zawsze wygrywa reguła zapisana NIŻEJ (później) w pliku CSS. Dziedziczenie sprawia, że właściwości związane z tekstem (color, font-family, font-size, line-height) ustawione np. na <body> automatycznie przechodzą na akapity i nagłówki. Właściwości pudełkowe (margin, padding, border, background) NIE są dziedziczone.",
        codeExample: `body { color: navy; font-family: Arial, sans-serif; }
p { font-size: 14px; }
p { font-size: 18px; }`,
        codeResult: "Akapity mają granatowy kolor i czcionkę Arial (odziedziczone po body). Choć najpierw ustawiono font-size: 14px, druga reguła dla p znajduje się niżej i ją nadpisuje — ostateczny rozmiar tekstu to 18 px."
    },
    "css-specyficznosc-8": {
        id: "css-specyficznosc-8",
        number: 8,
        title: "Specyficzność i !important",
        description: "Dowiesz się, jak CSS oblicza wagę selektorów i kiedy awaryjnie używać !important.",
        explanation: "Kolejność w pliku nie ma znaczenia, jeśli jeden selektor jest silniejszy (bardziej specyficzny) od drugiego. Waga rośnie tak: znacznik (p) < klasa (.b) < identyfikator (#a) < styl inline. Dopisek !important przy wartości przebija wszystkie zwykłe reguły, ale niszczy naturalną kaskadę — na egzaminie i w pracy traktuj go jako ostateczność.",
        codeExample: `/* HTML: <p id="cena" class="promocja">99 zł</p> */
#cena { color: red; }
.promocja { color: blue; }
p { color: green; }`,
        codeResult: "Tekst „99 zł” wyświetli się na czerwono. Mimo że reguły .promocja oraz p zostały zapisane niżej w pliku, selektor identyfikatora #cena ma wyższą specyficzność i wygrywa."
    },
    "css-kolory-9": {
        id: "css-kolory-9",
        number: 9,
        title: "Kolory",
        description: "Poznasz cztery główne sposoby zapisywania kolorów w CSS oraz dodawanie przezroczystości.",
        explanation: "Na INF.03 najczęściej spotkasz nazwy angielskie (np. navy, white) oraz zapis szesnastkowy HEX (#ff0000 lub skrócony #f00). Zapis rgb(R, G, B) przyjmuje wartości od 0 do 255 dla czerwonego, zielonego i niebieskiego. Gdy potrzebujesz półprzezroczystego tła lub tekstu, użyj rgba() albo hsla() z czwartym parametrem alfa od 0 (niewidoczny) do 1 (pełny kolor).",
        codeExample: `h1 { color: red; }
h2 { color: #ff0000; }
h3 { color: rgb(255, 0, 0); }
h4 { color: hsl(0, 100%, 50%); }
p  { color: rgba(255, 0, 0, 0.5); }`,
        codeResult: "Wszystkie cztery nagłówki (h1–h4) mają dokładnie ten sam odcień czystej czerwieni, tylko zapisany w inny sposób. Tekst akapitu <p> jest w połowie przezroczysty — będzie przez niego prześwitywać tło strony."
    },
    "css-tla-10": {
        id: "css-tla-10",
        number: 10,
        title: "Tła",
        description: "Nauczysz się ustawiać kolor oraz dopasowywać obraz tła bez zniekształceń i powielania.",
        explanation: "Domyślnie obraz tła powiela się jak kafelki, więc prawie zawsze dodaje się background-repeat: no-repeat. Właściwość background-position: center wyśrodkowuje obraz. Ustawienie background-size: cover skaluje grafikę tak, aby zakryła cały obszar bez rozciągania proporcji (czasem przycinając brzegi). Zawsze dodawaj też background-color jako kolor zapasowy na wypadek braku pliku.",
        codeExample: `body {
  background-color: #1e293b;
  background-image: url("tlo.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}`,
        codeResult: "Zdjęcie tlo.jpg jest wyśrodkowane i pokrywa cały element bez powielania. Jeśli przeglądarka nie znajdzie pliku obrazka (albo trwa jego ładowanie), użytkownik zobaczy jednolite ciemnoszare tło #1e293b."
    },
    "css-jednostki-11": {
        id: "css-jednostki-11",
        number: 11,
        title: "Jednostki",
        description: "Odróżnisz stałe piksele (px) od jednostek względnych (%, em, rem, vw, vh).",
        explanation: "Piksele (px) są jednostką stałą — sprawdzają się do cienkich ramek i cieni. Jednostka % zależy od wymiaru rodzica. Do czcionek najlepiej używać rem (zależy od rozmiaru czcionki w znaczniku <html>, domyślnie 16px) — dzięki temu łatwo skalować całą stronę. em odnosi się do rozmiaru czcionki bieżącego elementu, a vw i vh to 1% szerokości i wysokości okna przeglądarki.",
        codeExample: `html { font-size: 16px; }
h1 { font-size: 2rem; }
.sekcja { width: 50%; height: 100vh; padding: 1em; }`,
        codeResult: "Nagłówek h1 ma rozmiar 32 px (2 × 16 px). Kontener .sekcja zajmuje połowę szerokości swojego rodzica, ma wysokość równą całemu oknu przeglądarki (100vh) oraz odstęp wewnętrzny 16 px."
    },
    "css-czcionki-12": {
        id: "css-czcionki-12",
        number: 12,
        title: "Czcionki",
        description: "Poznasz dobór kroju pisma z listą zapasową oraz zmianę rozmiaru, grubości i pochylenia.",
        explanation: "Właściwość font-family zawsze powinna zawierać listę krojów oddzielonych przecinkami — jeśli użytkownik nie ma pierwszego fontu, przeglądarka sięgnie po kolejny. Na samym końcu zawsze wpisuj rodzinę ogólną (sans-serif, serif lub monospace). Grubość tekstu sterujesz przez font-weight (np. bold lub 700), a pochylenie przez font-style: italic.",
        codeExample: `p {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 18px;
  font-weight: bold;
  font-style: italic;
}`,
        codeResult: "Tekst akapitu jest jednocześnie pogrubiony i pochylony w rozmiarze 18 px. Wyświetla się krojem Arial; jeśli system go nie posiada, używa Helvetica, a w ostateczności dowolnej domyślnej czcionki bezszeryfowej."
    },
    "css-tekst-13": {
        id: "css-tekst-13",
        number: 13,
        title: "Układ tekstu",
        description: "Nauczysz się wyrównywać tekst, zarządzać podkreśleniami i poprawiać czytelność odstępami.",
        explanation: "text-align steruje wyrównaniem w poziomie (left, center, right, justify). text-decoration: none to obowiązkowa reguła przy stylowaniu menu nawigacyjnego, bo usuwa domyślne podkreślenie z linków <a>. Do czytelności długich tekstów używaj line-height (np. 1.5–1.6). Z kolei text-transform zmienia wielkość liter (uppercase/lowercase) bez ingerowania w sam tekst HTML.",
        codeExample: `h1 { text-align: center; text-transform: uppercase; }
nav a { text-decoration: none; }
p { line-height: 1.5; letter-spacing: 1px; text-indent: 30px; }`,
        codeResult: "Nagłówek jest wyśrodkowany i zapisany samymi wielkimi literami. Linki w menu nie mają podkreślenia. Akapity mają większy odstęp między linijkami, lekkie rozstrzelenie liter oraz wcięcie pierwszego wiersza na 30 px."
    },
    "css-model-pudelkowy-14": {
        id: "css-model-pudelkowy-14",
        number: 14,
        title: "Model pudełkowy (Box Model)",
        description: "Zrozumiesz kolejność warstw każdego elementu: treść, padding, border i margin.",
        explanation: "Każdy element w CSS to prostokątne pudełko złożone od środka z: treści, paddingu (odstęp wewnętrzny — obejmuje tło elementu), ramki border oraz marginesu (odstęp zewnętrzny między sąsiednimi elementami — zawsze przezroczysty). Przy zapisie skróconym cztery wartości idą zgodnie z ruchem wskazówek zegara: góra, prawo, dół, lewo. Dwie wartości to: (góra/dół) i (lewo/prawo).",
        codeExample: `.box {
  padding: 10px 20px;
  border: 2px dashed #1e293b;
  margin: 10px 0 30px 0;
}`,
        codeResult: "Element otoczony jest ciemną, przerywaną ramką grubości 2 px. Między tekstem a ramką jest 10 px odstępu u góry/dołu i 20 px po bokach. Na zewnątrz ramki zostaje 10 px przerwy nad elementem i 30 px pod nim."
    },
    "css-wymiary-15": {
        id: "css-wymiary-15",
        number: 15,
        title: "Wymiary i box-sizing",
        description: "Dowiesz się, dlaczego elementy często są szersze niż wpisane width i jak to naprawić.",
        explanation: "Domyślnie CSS używa trybu content-box: gdy ustawisz width: 200px i dodasz padding: 20px oraz border: 5px, przeglądarka zsumuje to z obu stron i realna szerokość wyniesie 250 px! Włączenie box-sizing: border-box każe przeglądarce wliczyć padding i ramkę do środka zadeklarowanego width. W nowoczesnych projektach często ustawia się to globalnie dla * { box-sizing: border-box; }.",
        codeExample: `.a {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}
.b {
  width: 200px;
  padding: 20px;
  border: 5px solid blue;
  box-sizing: border-box;
}`,
        codeResult: "Element .a (domyślny content-box) zajmie na ekranie dokładnie 250 px szerokości (200 + 2×20 + 2×5). Element .b (border-box) będzie miał dokładnie 200 px szerokości, a miejsce na treść w środku zmniejszy się do 150 px."
    },
    "css-listy-16": {
        id: "css-listy-16",
        number: 16,
        title: "Style list",
        description: "Poznasz zmianę kształtu punktorów, ich położenia oraz całkowite wyłączanie znaczników.",
        explanation: "list-style-type zmienia wygląd punktu (np. square, circle, upper-roman) — przy tworzeniu menu z <ul> niemal zawsze ustawia się list-style-type: none, aby usunąć kropki. Właściwość list-style-position: inside wciąga punktor do wnętrza ramki elementu <li> (co ma znaczenie, gdy np. ustawiasz tło lub obramowanie dla listy).",
        codeExample: `ul.menu { list-style-type: none; padding: 0; }
ul.info { list-style-type: square; list-style-position: inside; }
ol.rozdzialy { list-style-type: upper-roman; }`,
        codeResult: "Lista .menu nie ma kropek ani domyślnego lewego wcięcia. Lista .info ma kwadratowe punktory wciągnięte do wnętrza bloku tekstu, a lista .rozdzialy numeruje pozycje wielkimi cyframi rzymskimi (I, II, III...)."
    },
    "css-tabele-17": {
        id: "css-tabele-17",
        number: 17,
        title: "Style tabel",
        description: "Nauczysz się łączyć podwójne ramki tabel i poprawiać czytelność komórek.",
        explanation: "Gdy nadasz ramkę na <table>, <th> i <td>, domyślnie zobaczysz brzydkie podwójne linie z przerwą w środku. Reguła border-collapse: collapse na znaczniku <table> łączy sąsiednie krawędzie w jedną ostrą linię. Na INF.03 często też proszą o dodanie paddingu do komórek (oddech dla tekstu) oraz efektu podświetlenia wiersza po najechaniu myszą (tr:hover).",
        codeExample: `table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid #334155; padding: 8px; text-align: left; }
tr:hover { background-color: #e2e8f0; }`,
        codeResult: "Tabela rozciąga się na całą szerokość kontenera i ma pojedyncze, estetyczne linie oddzielające komórki. Tekst nie klei się do ramek dzięki 8 px odstępu. Przesuwanie kursorem po wierszach podświetla cały aktywny wiersz na jasnoszaro."
    },
    "css-formularze-18": {
        id: "css-formularze-18",
        number: 18,
        title: "Style formularzy",
        description: "Dowiesz się, jak nadawać estetyczny wygląd polom tekstowym, przyciskom i stanowisku focus.",
        explanation: "Pola <input> i przyciski <button> można stylować tak samo jak zwykłe bloki (padding, border, border-radius). Przyciskom warto nadać cursor: pointer, aby po najechaniu kursor zmieniał się w charakterystyczną „rączkę”. Nigdy nie usuwaj obwódki :focus bez podania własnego wyraźnego stylu — jest niezbędna dla osób poruszających się po stronie klawiaturą.",
        codeExample: `input { padding: 8px 12px; border: 1px solid #94a3b8; border-radius: 4px; }
input:focus { outline: 2px solid #f97316; }
button { background-color: #16a34a; color: white; border: none; padding: 10px 16px; cursor: pointer; }`,
        codeResult: "Pola tekstowe mają delikatnie zaokrąglone rogi i wygodny odstęp wewnątrz; po kliknięciu otacza je pomarańczowa ramka. Przycisk jest zielony z białym napisem, bez domyślnej szarej obwódki, a kursor zmienia się na rączkę."
    },
    "css-display-19": {
        id: "css-display-19",
        number: 19,
        title: "Własność display",
        description: "Poznasz różnicę między zachowaniem blokowym, liniowym, inline-block oraz ukrywaniem elementu.",
        explanation: "Elementy block (np. div, p) zawsze łamią linię i przyjmują width/height. Elementy inline (np. span, a) układają się obok siebie w wierszu, ale IGNORUJĄ width i height. inline-block łączy oba światy: elementy stoją obok siebie, ale pozwalają nadać wymiary i pełne marginesy. Ustawienie display: none całkowicie ukrywa element i usuwa miejsce, które zajmował.",
        codeExample: `nav a { display: inline-block; width: 120px; text-align: center; }
.ukryty { display: none; }`,
        codeResult: "Linki w menu nie łamią linii i stoją obok siebie, ale każdy z nich ma dokładnie 120 px szerokości z wyśrodkowanym tekstem. Element z klasą .ukryty całkowicie znika ze strony i sąsiednie bloki przesuwają się na jego miejsce."
    },
    "css-position-20": {
        id: "css-position-20",
        number: 20,
        title: "position i z-index",
        description: "Nauczysz się pozycjonować elementy względem rodzica, okna przeglądarki i warstw.",
        explanation: "position: relative pozwala lekko przesunąć element względem jego własnego miejsca i stanowi „punkt odniesienia” dla dzieci. position: absolute wyjmuje element z normalnego układu i przykleja go względem najbliższego przodka z position innym niż static (np. karty). fixed przykleja element do okna przeglądarki (np. stały pasek menu), a sticky przykleja się dopiero podczas przewijania (wymaga braku overflow: hidden na rodzicu). z-index ustala kolejność warstw.",
        codeExample: `.karta { position: relative; padding: 20px; }
.etykieta { position: absolute; top: 0; right: 0; z-index: 2; }
header { position: sticky; top: 0; }`,
        codeResult: "Mały element .etykieta ląduje dokładnie w prawym górnym rogu karty .karta i przykrywa inne elementy (z-index: 2). Nagłówek header przesuwa się ze stroną, aż dotrze do górnej krawędzi ekranu, gdzie zostaje przyklejony."
    },
    "css-overflow-21": {
        id: "css-overflow-21",
        number: 21,
        title: "Własność overflow",
        description: "Dowiesz się, co zrobić z tekstem lub obrazem, który nie mieści się w zadanym pudełku.",
        explanation: "Gdy element ma stałą wysokość (height) i dużo treści, domyślnie (visible) tekst po prostu wylewa się poza ramkę i nachodzi na inne sekcje. overflow: hidden brutalnie ucina wystającą część. Wartość scroll wymusza paski przewijania zawsze (nawet gdy nie są potrzebne), dlatego w praktyce najlepiej sprawdza się overflow: auto — pokazuje pasek tylko wtedy, gdy treść faktycznie przekracza rozmiar pudełka.",
        codeExample: `.komentarz {
  width: 240px;
  height: 100px;
  overflow: auto;
  border: 1px solid #cbd5e1;
}`,
        codeResult: "Gdy w elemencie jest jedno zdanie, nie widać żadnych pasków. Gdy wkleisz bardzo długi tekst, pudełko pozostaje dokładnie rozmiaru 240×100 px, a z prawej strony pojawia się wewnętrzny pasek przewijania."
    },
    "css-float-22": {
        id: "css-float-22",
        number: 22,
        title: "float i clear (krótko)",
        description: "Poznasz klasyczne opływanie obrazków tekstem oraz bezpieczne zamykanie takiego układu.",
        explanation: "Dawniej float służył do budowania kolumn na całych stronach (i bywa jeszcze spotykany w starszych arkuszach INF.03). Dziś do układów używa się Flexboxa lub Grida, ale float nadal świetnie sprawdza się do prostego opływania zdjęcia przez tekst artykułu. Po zakończeniu pływających bloków zawsze zastosuj clear: both na kolejnym elemencie (np. stopce), żeby nie wjechał pod obrazek.",
        codeExample: `img.miniatura { float: left; margin-right: 12px; }
footer { clear: both; }`,
        codeResult: "Obrazek przesuwa się do lewej krawędzi, a tekst akapitu płynnie układa się obok niego po prawej stronie. Stopka dzięki clear: both czeka, aż obrazek się skończy, i zawsze zaczyna się równo pod nim."
    },
    "css-flex-kontener-23": {
        id: "css-flex-kontener-23",
        number: 23,
        title: "Flexbox: kontener",
        description: "Nauczysz się układać elementy w jednym rzędzie lub kolumnie i równomiernie je rozsuwać.",
        explanation: "Po ustawieniu display: flex na rodzicu jego bezpośrednie dzieci automatycznie ustawiają się w jednym rzędzie. Właściwość justify-content wyrównuje je wzdłuż osi głównej (dla rzędu to poziom), a align-items w poprzek (dla rzędu to pion). Wartość flex-wrap: wrap pozwala elementom spaść do nowej linii, gdy zabraknie miejsca na węższym ekranie.",
        codeExample: `.menu {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}`,
        codeResult: "Wszystkie elementy wewnątrz .menu ustawiają się w poziomie z odstępem co najmniej 16 px. Pierwszy przykleja się do lewej krawędzi, ostatni do prawej, a pozostałe rozkładają się równo między nimi — wszystko idealnie wyśrodkowane w pionie."
    },
    "css-flex-elementy-24": {
        id: "css-flex-elementy-24",
        number: 24,
        title: "Flexbox: elementy",
        description: "Poznasz kontrolowanie szerokości, kolejności i indywidualnego wyrównania dzieci flex.",
        explanation: "Właściwości te wpisujesz nie na kontenerze, lecz bezpośrednio na jego dzieciach. flex-basis określa startowy rozmiar elementu. flex-grow: 1 pozwala elementowi zająć całą pozostałą wolną przestrzeń w rzędzie. Właściwość order zmienia wizualną kolejność (bez edycji HTML), a align-self pozwala jednemu wybranemu dziecku wyrównać się inaczej niż reszta.",
        codeExample: `/* rodzic ma display: flex */
.lewy { flex-basis: 200px; }
.srodek { flex-grow: 1; }
.pierwszy { order: -1; align-self: flex-end; }`,
        codeResult: "Blok .pierwszy przeskakuje wizualnie na sam początek rzędu i schodzi do dolnej krawędzi. .lewy zajmuje bazowe 200 px szerokości, a .srodek płynnie rozciąga się, wypełniając całą resztę wolnego miejsca."
    },
    "css-grid-kontener-25": {
        id: "css-grid-kontener-25",
        number: 25,
        title: "Grid: kontener",
        description: "Nauczysz się tworzyć dwuwymiarową siatkę z kolumn i wierszy.",
        explanation: "CSS Grid (display: grid) jest idealny, gdy chcesz układać elementy jednocześnie w pionie i w poziomie (np. galerie zdjęć lub główny układ strony z nagłówkiem, menu, treścią i stopką). Jednostka fr (fraction) dzieli dostępną przestrzeń na równe części, a funkcja repeat(3, 1fr) jest czytelnym skrótem dla trzech równych kolumn. gap odpowiada za odstępy między komórkami siatki.",
        codeExample: `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 120px 120px;
  gap: 12px;
}`,
        codeResult: "Powstaje równa siatka 3 kolumn na 2 wiersze (każdy wiersz wysoki na 120 px). Wszystkie sześć kafelków ma identyczną szerokość i oddziela je równa przerwa 12 px zarówno w poziomie, jak i w pionie."
    },
    "css-grid-elementy-26": {
        id: "css-grid-elementy-26",
        number: 26,
        title: "Grid: elementy",
        description: "Dowiesz się, jak rozciągać bloki układu na wiele kolumn i wierszy w siatce.",
        explanation: "W CSS Grid linie siatki numeruje się od 1. Wartość grid-column: 1 / -1 to bardzo wygodny skrót oznaczający rozciągnięcie od pierwszej linii aż do samego końca (niezależnie od liczby kolumn). Podanie grid-row: 2 / 4 sprawia, że element zajmie drugi i trzeci wiersz (linie 2, 3, aż do 4).",
        codeExample: `/* rodzic: display: grid; grid-template-columns: 200px 1fr 1fr; */
header { grid-column: 1 / -1; }
aside  { grid-column: 1; grid-row: 2 / 4; }
main   { grid-column: 2 / 4; }`,
        codeResult: "Element header ciągnie się przez całą szerokość strony. Panel boczny aside zajmuje pierwszą kolumnę i rozciąga się w dół przez dwa wiersze. Główna sekcja main zajmuje pozostałe dwie kolumny obok aside."
    },
    "css-elastycznosc-27": {
        id: "css-elastycznosc-27",
        number: 27,
        title: "Elastyczna strona",
        description: "Poznasz zasadę płynnego skalowania kontenerów oraz obrazów bez pasków przewijania w poziomie.",
        explanation: "Ustawienie sztywnego width: 1000px zepsuje wygląd strony na telefonie (pojawi się poziomy pasek przewijania). Zamiast tego łącz width: 90% z max-width: 1000px — na komputerze strona nie będzie za szeroka, a na smartfonie płynnie się zwęzi. Zdjęciom zawsze dawaj max-width: 100% i height: auto, aby nigdy nie wystawały poza ekran i zachowały swoje proporcje.",
        codeExample: `.kontener {
  width: 90%;
  max-width: 1000px;
  margin: 0 auto;
}
img { max-width: 100%; height: auto; }`,
        codeResult: "Treść jest wyśrodkowana na ekranie (margin: 0 auto). Na dużym monitorze ma dokładnie 1000 px szerokości, a po zwężeniu okna przeglądarki płynnie się zmniejsza wraz z obrazkami — bez pojawiania się poziomego paska przewijania."
    },
    "css-media-queries-28": {
        id: "css-media-queries-28",
        number: 28,
        title: "Media queries",
        description: "Nauczysz się zmieniać układ CSS w zależności od szerokości ekranu urządzenia.",
        explanation: "Zapytania @media pozwalają zastosować inne reguły CSS na komputerze, tablecie i telefonie. Warunek max-width: 600px oznacza: „wykonaj te style wtedy, gdy okno ma 600 px szerokości lub mniej”. Najłatwiej przetestować to w przeglądarce po naciśnięciu F12 i włączeniu ikony trybu urządzeń (Responsive Design Mode).",
        codeExample: `.uklad { display: flex; gap: 16px; }

@media (max-width: 600px) {
  .uklad {
    flex-direction: column;
  }
}`,
        codeResult: "Na ekranach szerszych niż 600 px bloki wewnątrz .uklad stoją obok siebie w jednym rzędzie. W chwili zwężenia okna do 600 px lub mniej układ automatycznie przeskakuje do jednej kolumny — bloki układają się jeden pod drugim."
    }
};
