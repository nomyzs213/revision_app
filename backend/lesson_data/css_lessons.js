export const cssLessons = {
    "css-dolaczanie-1": {
        id: "css-dolaczanie-1",
        number: 1,
        title: "Dołączanie stylów",
        description: "Poznasz style lokalne, wewnętrzne i zewnętrzne.",
        explanation: "Lokalny to atrybut style, wewnętrzny to znacznik style w head, zewnętrzny to osobny plik .css podpięty przez link.",
        codeExample: `<link rel="stylesheet" href="style.css">
<style> p { color: blue; } </style>
<p style="color: red;">Tekst</p>`,
        codeResult: "Akapit jest czerwony, bo styl lokalny wygrywa z regułą dla p."
    },
    "css-selektory-proste-2": {
        id: "css-selektory-proste-2",
        number: 2,
        title: "Selektory proste",
        description: "Nauczysz się wybierać elementy po nazwie, klasie i id.",
        explanation: "p wybiera znaczniki, .nazwa klasę, #nazwa jeden element o id, a * wszystko.",
        codeExample: `* { margin: 0; }
p { color: black; }
.info { color: green; }
#tytul { font-size: 30px; }`,
        codeResult: "Brak domyślnych marginesów, czarne akapity, zielone elementy .info i duży element #tytul."
    },
    "css-kombinatory-3": {
        id: "css-kombinatory-3",
        number: 3,
        title: "Kombinatory",
        description: "Poznasz wybieranie według położenia w strukturze.",
        explanation: "Spacja to potomek, > bezpośrednie dziecko, + następny sąsiad, ~ dalsze rodzeństwo.",
        codeExample: `nav a { color: white; }
ul > li { list-style: square; }
h2 + p { font-weight: bold; }
h2 ~ p { color: gray; }`,
        codeResult: "Linki w nav są białe, li mają kwadraty, akapit tuż po h2 jest pogrubiony, a wszystkie następne akapity obok h2 (także ten pierwszy) są szare."
    },
    "css-atrybuty-4": {
        id: "css-atrybuty-4",
        number: 4,
        title: "Selektory atrybutów",
        description: "Nauczysz się wybierać elementy po atrybutach.",
        explanation: "[attr] sprawdza istnienie, = dokładną wartość, ^= początek, $= koniec, *= fragment.",
        codeExample: `input[type="text"] { border: 2px solid blue; }
a[href^="https"] { color: green; }
a[href$=".pdf"] { font-weight: bold; }`,
        codeResult: "Pola tekstowe mają niebieską ramkę, linki https są zielone, a linki do PDF pogrubione."
    },
    "css-pseudoklasy-5": {
        id: "css-pseudoklasy-5",
        number: 5,
        title: "Pseudoklasy",
        description: "Dowiesz się, jak stylować stany i pozycje elementów.",
        explanation: ":hover działa po najechaniu, :focus w aktywnym polu, :nth-child wybiera według numeru dziecka.",
        codeExample: `a:hover { color: red; }
input:focus { background: yellow; }
tr:nth-child(even) { background: #eee; }`,
        codeResult: "Link czerwienieje pod kursorem, aktywne pole jest żółte, a parzyste wiersze szare."
    },
    "css-pseudoelementy-6": {
        id: "css-pseudoelementy-6",
        number: 6,
        title: "Pseudoelementy",
        description: "Poznasz stylowanie części elementu i dodawanie treści.",
        explanation: "::before i ::after wstawiają treść przez content. ::first-letter styluje pierwszą literę.",
        codeExample: `.cena::after { content: " zł"; }
h2::before { content: "» "; }
p::first-letter { font-size: 2em; }`,
        codeResult: "Po cenie pojawia się „zł”, przed h2 znak », a pierwsza litera akapitu jest większa."
    },
    "css-kaskada-7": {
        id: "css-kaskada-7",
        number: 7,
        title: "Kaskada i dziedziczenie",
        description: "Zrozumiesz kolejność reguł i przejmowanie stylów.",
        explanation: "Przy równej specyficzności wygrywa reguła zapisana później. Kolor i czcionka są dziedziczone, marginesy i ramki nie.",
        codeExample: `body { color: navy; }
p { font-size: 14px; }
p { font-size: 18px; }`,
        codeResult: "Akapity mają 18 px i granatowy kolor odziedziczony po body."
    },
    "css-specyficznosc-8": {
        id: "css-specyficznosc-8",
        number: 8,
        title: "Specyficzność i !important",
        description: "Dowiesz się, który selektor wygrywa.",
        explanation: "id jest silniejsze od klasy, a klasa od elementu. !important przebija zwykłe reguły, więc używaj go rzadko.",
        codeExample: `/* <p id="a" class="b">Tekst</p> */
#a { color: red; }
.b { color: blue; }
p  { color: green; }`,
        codeResult: "Tekst jest czerwony, mimo że reguły .b i p są niżej."
    },
    "css-kolory-9": {
        id: "css-kolory-9",
        number: 9,
        title: "Kolory",
        description: "Poznasz sposoby zapisu kolorów.",
        explanation: "Ten sam kolor zapiszesz nazwą, HEX, rgb() lub hsl(). rgba() dodaje przezroczystość od 0 do 1.",
        codeExample: `h1 { color: red; }
h2 { color: #ff0000; }
h3 { color: rgb(255, 0, 0); }
h4 { color: hsl(0, 100%, 50%); }
p  { color: rgba(255, 0, 0, 0.5); }`,
        codeResult: "Nagłówki h1–h4 mają identyczną czerwień, a tekst p jest półprzezroczysty."
    },
    "css-tla-10": {
        id: "css-tla-10",
        number: 10,
        title: "Tła",
        description: "Nauczysz się ustawiać kolor i obraz tła.",
        explanation: "no-repeat wyłącza powielanie, position ustawia miejsce, size: cover wypełnia cały element (może przyciąć obraz).",
        codeExample: `body {
  background-color: #222;
  background-image: url("tlo.jpg");
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}`,
        codeResult: "Obraz wyśrodkowany i wypełniający tło; bez pliku widać ciemnoszary kolor."
    },
    "css-jednostki-11": {
        id: "css-jednostki-11",
        number: 11,
        title: "Jednostki",
        description: "Odróżnisz jednostki bezwzględne od względnych.",
        explanation: "px jest stały, % zależy od rodzica, em od rozmiaru czcionki elementu, rem od czcionki html, vw i vh od okna.",
        codeExample: `html { font-size: 16px; }
h1 { font-size: 2rem; }
.box { width: 50%; height: 100vh; padding: 1em; }`,
        codeResult: "h1 ma 32 px, .box połowę szerokości rodzica i pełną wysokość okna (plus padding)."
    },
    "css-czcionki-12": {
        id: "css-czcionki-12",
        number: 12,
        title: "Czcionki",
        description: "Poznasz własności kroju i rozmiaru pisma.",
        explanation: "font-family przyjmuje listę zapasową zakończoną rodziną ogólną. weight to grubość, style pochylenie.",
        codeExample: `p {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 18px;
  font-weight: bold;
  font-style: italic;
}`,
        codeResult: "Akapit jest pogrubiony, pochylony, ma 18 px i krój Arial lub zastępczy bezszeryfowy."
    },
    "css-tekst-13": {
        id: "css-tekst-13",
        number: 13,
        title: "Układ tekstu",
        description: "Nauczysz się wyrównywać i rozstawiać tekst.",
        explanation: "text-align wyrównuje, text-decoration podkreśla lub usuwa podkreślenie, line-height to wysokość linii.",
        codeExample: `h1 { text-align: center; text-transform: uppercase; }
a { text-decoration: none; }
p { line-height: 1.5; letter-spacing: 1px; text-indent: 30px; }`,
        codeResult: "Wyśrodkowany tytuł wielkimi literami, linki bez podkreślenia, luźniejszy akapit z wcięciem."
    },
    "css-model-pudelkowy-14": {
        id: "css-model-pudelkowy-14",
        number: 14,
        title: "Model pudełkowy",
        description: "Zrozumiesz margin, border i padding.",
        explanation: "Od środka: treść, padding (odstęp wewnętrzny), border (ramka), margin (odstęp zewnętrzny). Cztery wartości to: góra, prawo, dół, lewo.",
        codeExample: `.box {
  padding: 10px 20px;
  border: 2px dashed black;
  margin: 10px 0 30px 0;
}`,
        codeResult: "Ramka przerywana, w środku 10 px góra/dół i 20 px boki, na zewnątrz 10 px u góry i 30 px na dole."
    },
    "css-wymiary-15": {
        id: "css-wymiary-15",
        number: 15,
        title: "Wymiary i box-sizing",
        description: "Dowiesz się, jak liczyć rzeczywistą szerokość elementu.",
        explanation: "Domyślnie (content-box) padding i border dodają się do width. border-box wlicza je w width.",
        codeExample: `.a { width: 200px; padding: 20px; border: 5px solid; }
.b { width: 200px; padding: 20px; border: 5px solid;
     box-sizing: border-box; }`,
        codeResult: ".a zajmuje 250 px szerokości, a .b dokładnie 200 px."
    },
    "css-listy-16": {
        id: "css-listy-16",
        number: 16,
        title: "Style list",
        description: "Poznasz wygląd i położenie znaczników listy.",
        explanation: "list-style-type zmienia znacznik, list-style-position jego położenie, list-style-image wstawia obrazek.",
        codeExample: `ul { list-style-type: square; list-style-position: inside; }
ol { list-style-type: upper-roman; }`,
        codeResult: "Lista punktowana ma kwadraty wewnątrz bloku, numerowana cyfry I, II, III."
    },
    "css-tabele-17": {
        id: "css-tabele-17",
        number: 17,
        title: "Style tabel",
        description: "Nauczysz się formatować tabele.",
        explanation: "border-collapse: collapse łączy sąsiednie ramki w jedną linię. padding daje oddech w komórkach.",
        codeExample: `table { border-collapse: collapse; width: 100%; }
th, td { border: 1px solid black; padding: 8px; }
tr:hover { background: #ddd; }`,
        codeResult: "Tabela na całą szerokość z pojedynczymi liniami; wiersz pod kursorem szarzeje."
    },
    "css-formularze-18": {
        id: "css-formularze-18",
        number: 18,
        title: "Style formularzy",
        description: "Dowiesz się, jak stylować pola i przyciski.",
        explanation: "Pola i przyciski przyjmują zwykłe własności CSS. Stan aktywny pokazuj przez :focus, żeby był widoczny z klawiatury.",
        codeExample: `input { padding: 8px; border-radius: 4px; }
input:focus { outline: 2px solid orange; }
button { background: green; color: white; cursor: pointer; }`,
        codeResult: "Zaokrąglone pola z pomarańczową obwódką po wybraniu i zielony przycisk z kursorem „rączki”."
    },
    "css-display-19": {
        id: "css-display-19",
        number: 19,
        title: "Własność display",
        description: "Poznasz block, inline, inline-block i none.",
        explanation: "block zajmuje całą linię, inline nie przyjmuje width i height, inline-block stoi w linii i przyjmuje wymiary, none ukrywa.",
        codeExample: `nav a { display: inline-block; width: 100px; }
.ukryty { display: none; }`,
        codeResult: "Linki menu stoją obok siebie po 100 px, a element .ukryty znika i nie zajmuje miejsca."
    },
    "css-position-20": {
        id: "css-position-20",
        number: 20,
        title: "position i z-index",
        description: "Nauczysz się pozycjonować elementy.",
        explanation: "relative przesuwa względem własnego miejsca, absolute względem pozycjonowanego przodka, fixed względem okna, sticky przykleja przy przewijaniu. z-index ustala kolejność warstw.",
        codeExample: `.karta { position: relative; }
.etykieta { position: absolute; top: 0; right: 0; z-index: 2; }
header { position: sticky; top: 0; }`,
        codeResult: "Etykieta leży w prawym górnym rogu karty, a header zostaje u góry przy przewijaniu."
    },
    "css-overflow-21": {
        id: "css-overflow-21",
        number: 21,
        title: "Własność overflow",
        description: "Dowiesz się, co zrobić z treścią, która się nie mieści.",
        explanation: "visible wypuszcza treść poza blok, hidden obcina, scroll zawsze daje paski, auto tylko w razie potrzeby.",
        codeExample: `.box { width: 200px; height: 100px; overflow: auto; }`,
        codeResult: "Długi tekst można przewijać wewnątrz bloku 200×100 px."
    },
    "css-float-22": {
        id: "css-float-22",
        number: 22,
        title: "float i clear (krótko)",
        description: "Poznasz opływanie elementu i jego przerwanie.",
        explanation: "float przesuwa element na bok i tekst go opływa. clear: both zaczyna pod pływającymi elementami.",
        codeExample: `img { float: left; margin-right: 10px; }
footer { clear: both; }`,
        codeResult: "Tekst opływa obraz z prawej strony, a stopka zaczyna się pod nim."
    },
    "css-flex-kontener-23": {
        id: "css-flex-kontener-23",
        number: 23,
        title: "Flexbox: kontener",
        description: "Nauczysz się układać elementy w wierszu lub kolumnie.",
        explanation: "justify-content wyrównuje wzdłuż osi głównej, align-items w poprzek. flex-wrap pozwala przenosić do nowej linii.",
        codeExample: `.menu {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}`,
        codeResult: "Elementy stoją w rzędzie z równymi przerwami między nimi, wyśrodkowane w pionie."
    },
    "css-flex-elementy-24": {
        id: "css-flex-elementy-24",
        number: 24,
        title: "Flexbox: elementy",
        description: "Poznasz własności dzieci kontenera flex.",
        explanation: "flex-grow dzieli wolne miejsce, flex-basis to rozmiar startowy, order zmienia kolejność, align-self wyrównuje jeden element.",
        codeExample: `/* rodzic ma display: flex */
.lewy { flex-basis: 200px; }
.srodek { flex-grow: 1; }
.pierwszy { order: -1; align-self: flex-end; }`,
        codeResult: ".lewy startuje od 200 px, .srodek zajmuje resztę, .pierwszy trafia na początek i na dół rzędu."
    },
    "css-grid-kontener-25": {
        id: "css-grid-kontener-25",
        number: 25,
        title: "Grid: kontener",
        description: "Nauczysz się tworzyć siatkę kolumn i wierszy.",
        explanation: "grid-template-columns określa kolumny, fr to część wolnego miejsca, gap to odstępy.",
        codeExample: `.galeria {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 100px 100px;
  gap: 10px;
}`,
        codeResult: "Trzy równe kolumny i dwa wiersze po 100 px z odstępami 10 px."
    },
    "css-grid-elementy-26": {
        id: "css-grid-elementy-26",
        number: 26,
        title: "Grid: elementy",
        description: "Dowiesz się, jak rozmieszczać i rozciągać elementy siatki.",
        explanation: "grid-column i grid-row podają linie początku i końca. -1 oznacza ostatnią linię.",
        codeExample: `/* rodzic: siatka 3 kolumny */
header { grid-column: 1 / -1; }
aside  { grid-column: 1; grid-row: 2 / 4; }
main   { grid-column: 2 / 4; }`,
        codeResult: "header zajmuje całą szerokość, aside dwa wiersze po lewej, main dwie kolumny po prawej."
    },
    "css-elastycznosc-27": {
        id: "css-elastycznosc-27",
        number: 27,
        title: "Elastyczna strona",
        description: "Poznasz płynne szerokości i skalowanie obrazów.",
        explanation: "max-width ogranicza rozmiar, ale pozwala się zmniejszać. Na telefonie potrzebny jest też meta viewport.",
        codeExample: `/* <meta name="viewport" content="width=device-width, initial-scale=1"> */
.kontener { width: 90%; max-width: 1000px; margin: 0 auto; }
img { max-width: 100%; height: auto; }`,
        codeResult: "Treść jest wyśrodkowana, nie przekracza 1000 px, a obrazy nie wystają poza ekran."
    },
    "css-media-queries-28": {
        id: "css-media-queries-28",
        number: 28,
        title: "Media queries",
        description: "Nauczysz się dopasowywać układ do szerokości ekranu.",
        explanation: "Reguły w @media działają tylko po spełnieniu warunku. Testuj w trybie urządzeń w narzędziach deweloperskich (F12).",
        codeExample: `.uklad { display: flex; }
@media (max-width: 600px) {
  .uklad { flex-direction: column; }
}`,
        codeResult: "Powyżej 600 px bloki stoją obok siebie, a przy 600 px i mniej jeden pod drugim."
    },
};