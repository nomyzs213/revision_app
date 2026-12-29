export const cssQuestions = [
    {
        id: "css-q-1",
        question: "Który zapis to styl lokalny (inline)?",
        answers: [
            { number: 1, text: "<style> p { color: red; } </style>" },
            { number: 2, text: "p { color: red; }" },
            { number: 3, text: "<p style=\"color: red;\">Tekst</p>", isCorrect: true },
            { number: 4, text: "<link rel=\"stylesheet\" href=\"s.css\">" }
        ]
    },
    {
        id: "css-q-2",
        question: "Który selektor wybiera elementy o klasie menu?",
        answers: [
            { number: 1, text: "menu" },
            { number: 2, text: "*menu" },
            { number: 3, text: "#menu" },
            { number: 4, text: ".menu", isCorrect: true }
        ]
    },
    {
        id: "css-q-3",
        question: "Który selektor wybiera element o id=\"logo\"?",
        answers: [
            { number: 1, text: "@logo" },
            { number: 2, text: ".logo" },
            { number: 3, text: "logo" },
            { number: 4, text: "#logo", isCorrect: true }
        ]
    },
    {
        id: "css-q-4",
        question: "Który selektor obejmuje wszystkie elementy strony?",
        answers: [
            { number: 1, text: "#" },
            { number: 2, text: "*", isCorrect: true },
            { number: 3, text: "html >" },
            { number: 4, text: "all" }
        ]
    },
    {
        id: "css-q-5",
        question: "Co wybiera selektor ul > li?",
        answers: [
            { number: 1, text: "Elementy li będące bezpośrednimi dziećmi ul", isCorrect: true },
            { number: 2, text: "Wszystkie elementy ul i li" },
            { number: 3, text: "Element li następujący po ul" },
            { number: 4, text: "Wszystkie elementy ul wewnątrz li" }
        ]
    },
    {
        id: "css-q-6",
        question: "Który selektor wybiera akapit znajdujący się bezpośrednio po nagłówku h2?",
        answers: [
            { number: 1, text: "h2, p" },
            { number: 2, text: "h2 + p", isCorrect: true },
            { number: 3, text: "h2 > p" },
            { number: 4, text: "h2 p" }
        ]
    },
    {
        id: "css-q-7",
        question: "Co wybiera selektor div p?",
        answers: [
            { number: 1, text: "Wszystkie elementy p będące potomkami div", isCorrect: true },
            { number: 2, text: "Element div wewnątrz p" },
            { number: 3, text: "Tylko bezpośrednie dzieci p elementu div" },
            { number: 4, text: "Wszystkie elementy div i p" }
        ]
    },
    {
        id: "css-q-8",
        question: "Który selektor wybiera linki, których adres zaczyna się od https?",
        answers: [
            { number: 1, text: "a[href^=\"https\"]", isCorrect: true },
            { number: 2, text: "a.https" },
            { number: 3, text: "a[href$=\"https\"]" },
            { number: 4, text: "a[href=\"https*\"]" }
        ]
    },
    {
        id: "css-q-9",
        question: "Która pseudoklasa działa po najechaniu kursorem na element?",
        answers: [
            { number: 1, text: ":visited" },
            { number: 2, text: ":active-mouse" },
            { number: 3, text: ":hover", isCorrect: true },
            { number: 4, text: ":focus" }
        ]
    },
    {
        id: "css-q-10",
        question: "Który selektor wybiera parzyste wiersze tabeli?",
        answers: [
            { number: 1, text: "tr::even" },
            { number: 2, text: "tr:nth-child(1)" },
            { number: 3, text: "tr:even-child" },
            { number: 4, text: "tr:nth-child(even)", isCorrect: true }
        ]
    },
    {
        id: "css-q-11",
        question: "Który pseudoelement pozwala dodać treść przed zawartością elementu?",
        answers: [
            { number: 1, text: "::before", isCorrect: true },
            { number: 2, text: "::first-letter" },
            { number: 3, text: "::first-line" },
            { number: 4, text: "::after" }
        ]
    },
    {
        id: "css-q-12",
        question: "Która własność jest potrzebna, aby wyświetlić pseudoelement ::after?",
        answers: [
            { number: 1, text: "text" },
            { number: 2, text: "value" },
            { number: 3, text: "content", isCorrect: true },
            { number: 4, text: "display-text" }
        ]
    },
    {
        id: "css-q-13",
        question: "Która reguła wygra dla elementu p przy równej specyficzności?",
        answers: [
            { number: 1, text: "Zapisana jako pierwsza" },
            { number: 2, text: "Ta z największą liczbą własności" },
            { number: 3, text: "Zapisana jako ostatnia", isCorrect: true },
            { number: 4, text: "Ta zapisana wielkimi literami" }
        ]
    },
    {
        id: "css-q-14",
        question: "Która z własności jest domyślnie dziedziczona przez potomków?",
        answers: [
            { number: 1, text: "padding" },
            { number: 2, text: "border" },
            { number: 3, text: "margin" },
            { number: 4, text: "color", isCorrect: true }
        ]
    },
    {
        id: "css-q-15",
        question: "Który selektor ma największą specyficzność?",
        answers: [
            { number: 1, text: "p" },
            { number: 2, text: "*" },
            { number: 3, text: "#tresc", isCorrect: true },
            { number: 4, text: ".tresc" }
        ]
    },
    {
        id: "css-q-16",
        question: "Jaki kolor oznacza zapis #00ff00?",
        answers: [
            { number: 1, text: "Zielony", isCorrect: true },
            { number: 2, text: "Niebieski" },
            { number: 3, text: "Czerwony" },
            { number: 4, text: "Żółty" }
        ]
    },
    {
        id: "css-q-17",
        question: "Który zapis pozwala ustawić częściową przezroczystość koloru?",
        answers: [
            { number: 1, text: "#000" },
            { number: 2, text: "black" },
            { number: 3, text: "rgb(0, 0, 0)" },
            { number: 4, text: "rgba(0, 0, 0, 0.5)", isCorrect: true }
        ]
    },
    {
        id: "css-q-18",
        question: "Która własność ustawia obraz tła?",
        answers: [
            { number: 1, text: "image-source" },
            { number: 2, text: "background-src" },
            { number: 3, text: "background-color" },
            { number: 4, text: "background-image", isCorrect: true }
        ]
    },
    {
        id: "css-q-19",
        question: "Która wartość background-repeat wyłącza powielanie obrazu tła?",
        answers: [
            { number: 1, text: "repeat-none" },
            { number: 2, text: "none" },
            { number: 3, text: "once" },
            { number: 4, text: "no-repeat", isCorrect: true }
        ]
    },
    {
        id: "css-q-20",
        question: "Do czego odnosi się jednostka rem?",
        answers: [
            { number: 1, text: "Do szerokości okna przeglądarki" },
            { number: 2, text: "Do rozmiaru czcionki elementu html", isCorrect: true },
            { number: 3, text: "Do wysokości elementu body" },
            { number: 4, text: "Do rozmiaru czcionki elementu nadrzędnego zawsze" }
        ]
    },
    {
        id: "css-q-21",
        question: "Co oznacza wartość 50vw?",
        answers: [
            { number: 1, text: "Połowę wysokości okna przeglądarki" },
            { number: 2, text: "50 pikseli" },
            { number: 3, text: "Połowę szerokości okna przeglądarki", isCorrect: true },
            { number: 4, text: "Połowę rozmiaru czcionki" }
        ]
    },
    {
        id: "css-q-22",
        question: "Która własność zmienia krój pisma?",
        answers: [
            { number: 1, text: "font-weight" },
            { number: 2, text: "font-style" },
            { number: 3, text: "text-font" },
            { number: 4, text: "font-family", isCorrect: true }
        ]
    },
    {
        id: "css-q-23",
        question: "Która własność odpowiada za grubość czcionki?",
        answers: [
            { number: 1, text: "font-weight", isCorrect: true },
            { number: 2, text: "line-weight" },
            { number: 3, text: "font-style" },
            { number: 4, text: "font-size" }
        ]
    },
    {
        id: "css-q-24",
        question: "Która deklaracja wyśrodkuje tekst w bloku?",
        answers: [
            { number: 1, text: "text-position: center;" },
            { number: 2, text: "text-align: center;", isCorrect: true },
            { number: 3, text: "font-align: center;" },
            { number: 4, text: "align: middle;" }
        ]
    },
    {
        id: "css-q-25",
        question: "Która deklaracja usuwa podkreślenie linków?",
        answers: [
            { number: 1, text: "underline: off;" },
            { number: 2, text: "text-decoration: none;", isCorrect: true },
            { number: 3, text: "text-style: none;" },
            { number: 4, text: "font-decoration: no;" }
        ]
    },
    {
        id: "css-q-26",
        question: "Która własność określa odstęp wewnętrzny między treścią a ramką?",
        answers: [
            { number: 1, text: "border-spacing" },
            { number: 2, text: "padding", isCorrect: true },
            { number: 3, text: "margin" },
            { number: 4, text: "outline" }
        ]
    },
    {
        id: "css-q-27",
        question: "Co oznacza zapis margin: 10px 20px 30px 40px?",
        answers: [
            { number: 1, text: "góra 10, dół 20, lewo 30, prawo 40 px" },
            { number: 2, text: "góra 10, lewo 20, dół 30, prawo 40 px" },
            { number: 3, text: "góra 10, prawo 20, dół 30, lewo 40 px", isCorrect: true },
            { number: 4, text: "lewo 10, góra 20, prawo 30, dół 40 px" }
        ]
    },
    {
        id: "css-q-28",
        question: "Element ma width: 100px, padding: 10px, border: 5px solid i box-sizing: content-box. Ile zajmuje w poziomie bez marginesów?",
        answers: [
            { number: 1, text: "115px" },
            { number: 2, text: "120px" },
            { number: 3, text: "130px", isCorrect: true },
            { number: 4, text: "100px" }
        ]
    },
    {
        id: "css-q-29",
        question: "Która wartość box-sizing wlicza padding i border w width?",
        answers: [
            { number: 1, text: "border-box", isCorrect: true },
            { number: 2, text: "padding-only" },
            { number: 3, text: "content-box" },
            { number: 4, text: "margin-box" }
        ]
    },
    {
        id: "css-q-30",
        question: "Która deklaracja zmienia punktory listy na kwadraty?",
        answers: [
            { number: 1, text: "list-type: square;" },
            { number: 2, text: "list-style-type: square;", isCorrect: true },
            { number: 3, text: "marker: box;" },
            { number: 4, text: "bullet-style: square;" }
        ]
    },
    {
        id: "css-q-31",
        question: "Która deklaracja łączy podwójne ramki tabeli w pojedyncze?",
        answers: [
            { number: 1, text: "border-style: merge;" },
            { number: 2, text: "border-spacing: single;" },
            { number: 3, text: "border-collapse: collapse;", isCorrect: true },
            { number: 4, text: "table-border: one;" }
        ]
    },
    {
        id: "css-q-32",
        question: "Który selektor ostyluje pole, w którym znajduje się kursor tekstowy?",
        answers: [
            { number: 1, text: "input:checked" },
            { number: 2, text: "input:focus", isCorrect: true },
            { number: 3, text: "input::cursor" },
            { number: 4, text: "input:hover" }
        ]
    },
    {
        id: "css-q-33",
        question: "Która wartość display ukrywa element i nie zostawia po nim miejsca?",
        answers: [
            { number: 1, text: "inline" },
            { number: 2, text: "invisible" },
            { number: 3, text: "hidden" },
            { number: 4, text: "none", isCorrect: true }
        ]
    },
    {
        id: "css-q-34",
        question: "Która wartość display pozwala ustawić wymiary i zachować element w linii?",
        answers: [
            { number: 1, text: "block" },
            { number: 2, text: "inline-block", isCorrect: true },
            { number: 3, text: "none" },
            { number: 4, text: "inline" }
        ]
    },
    {
        id: "css-q-35",
        question: "Która wartość position pozycjonuje element względem okna przeglądarki?",
        answers: [
            { number: 1, text: "relative" },
            { number: 2, text: "absolute" },
            { number: 3, text: "fixed", isCorrect: true },
            { number: 4, text: "static" }
        ]
    },
    {
        id: "css-q-36",
        question: "Względem czego pozycjonowany jest element z position: absolute?",
        answers: [
            { number: 1, text: "Zawsze okna przeglądarki" },
            { number: 2, text: "Najbliższego pozycjonowanego przodka", isCorrect: true },
            { number: 3, text: "Własnego pierwotnego miejsca" },
            { number: 4, text: "Następnego rodzeństwa" }
        ]
    },
    {
        id: "css-q-37",
        question: "Która własność ustala kolejność nakładania pozycjonowanych elementów?",
        answers: [
            { number: 1, text: "stack" },
            { number: 2, text: "z-index", isCorrect: true },
            { number: 3, text: "layer" },
            { number: 4, text: "order" }
        ]
    },
    {
        id: "css-q-38",
        question: "Która wartość overflow pokazuje paski przewijania tylko w razie potrzeby?",
        answers: [
            { number: 1, text: "hidden" },
            { number: 2, text: "scroll" },
            { number: 3, text: "auto", isCorrect: true },
            { number: 4, text: "visible" }
        ]
    },
    {
        id: "css-q-39",
        question: "Która deklaracja sprawi, że element nie będzie opływał elementów z float po obu stronach?",
        answers: [
            { number: 1, text: "overflow: float;" },
            { number: 2, text: "flow: stop;" },
            { number: 3, text: "float: none-all;" },
            { number: 4, text: "clear: both;", isCorrect: true }
        ]
    },
    {
        id: "css-q-40",
        question: "Która deklaracja włącza układ Flexbox w kontenerze?",
        answers: [
            { number: 1, text: "display: flex;", isCorrect: true },
            { number: 2, text: "flex: container;" },
            { number: 3, text: "position: flex;" },
            { number: 4, text: "display: flexbox;" }
        ]
    },
    {
        id: "css-q-41",
        question: "Która własność wyrównuje elementy flex wzdłuż osi głównej?",
        answers: [
            { number: 1, text: "text-align" },
            { number: 2, text: "justify-content", isCorrect: true },
            { number: 3, text: "align-items" },
            { number: 4, text: "align-self" }
        ]
    },
    {
        id: "css-q-42",
        question: "Która deklaracja ułoży elementy kontenera flex w kolumnie?",
        answers: [
            { number: 1, text: "flex-direction: column;", isCorrect: true },
            { number: 2, text: "flex-flow: vertical;" },
            { number: 3, text: "flex-wrap: column;" },
            { number: 4, text: "align-items: column;" }
        ]
    },
    {
        id: "css-q-43",
        question: "Która własność zmienia kolejność wyświetlania elementu flex?",
        answers: [
            { number: 1, text: "z-index" },
            { number: 2, text: "flex-grow" },
            { number: 3, text: "sequence" },
            { number: 4, text: "order", isCorrect: true }
        ]
    },
    {
        id: "css-q-44",
        question: "Która deklaracja tworzy trzy równe kolumny siatki?",
        answers: [
            { number: 1, text: "grid-template-rows: repeat(3, 1fr);" },
            { number: 2, text: "grid-template-columns: repeat(3, 1fr);", isCorrect: true },
            { number: 3, text: "grid-columns: 3;" },
            { number: 4, text: "grid-template-columns: 3fr;" }
        ]
    },
    {
        id: "css-q-45",
        question: "Która własność ustawia odstępy między komórkami siatki Grid?",
        answers: [
            { number: 1, text: "gap", isCorrect: true },
            { number: 2, text: "cell-padding" },
            { number: 3, text: "grid-margin" },
            { number: 4, text: "border-spacing" }
        ]
    },
    {
        id: "css-q-46",
        question: "Co oznacza grid-column: 1 / 3?",
        answers: [
            { number: 1, text: "Siatka ma jedną z trzech kolumn" },
            { number: 2, text: "Element zajmuje trzecią część kolumny" },
            { number: 3, text: "Element zajmuje kolumny między liniami 1 i 3", isCorrect: true },
            { number: 4, text: "Element zajmuje tylko trzecią kolumnę" }
        ]
    },
    {
        id: "css-q-47",
        question: "Które deklaracje sprawią, że obraz nie przekroczy szerokości rodzica i zachowa proporcje?",
        answers: [
            { number: 1, text: "max-width: 100%; height: auto;", isCorrect: true },
            { number: 2, text: "min-width: 100%; height: 100%;" },
            { number: 3, text: "width: 100px; height: 100px;" },
            { number: 4, text: "overflow: auto; width: auto-fit;" }
        ]
    },
    {
        id: "css-q-48",
        question: "Kiedy działa reguła @media (max-width: 600px)?",
        answers: [
            { number: 1, text: "Gdy szerokość widoku wynosi najwyżej 600px", isCorrect: true },
            { number: 2, text: "Gdy wysokość widoku wynosi najwyżej 600px" },
            { number: 3, text: "Tylko gdy szerokość wynosi dokładnie 600px" },
            { number: 4, text: "Gdy szerokość widoku wynosi co najmniej 600px" }
        ]
    },
    {
        id: "css-q-49",
        question: "Która deklaracja wyśrodkuje w poziomie blok o ustalonej szerokości?",
        answers: [
            { number: 1, text: "margin: 0 auto;", isCorrect: true },
            { number: 2, text: "padding: 0 auto;" },
            { number: 3, text: "text-align: block;" },
            { number: 4, text: "float: center;" }
        ]
    },
    {
        id: "css-q-50",
        question: "Który zapis poprawnie dołącza arkusz zewnętrzny?",
        answers: [
            { number: 1, text: "<style src=\"style.css\"></style>" },
            { number: 2, text: "<link type=\"stylesheet\" src=\"style.css\">" },
            { number: 3, text: "<css href=\"style.css\">" },
            { number: 4, text: "<link rel=\"stylesheet\" href=\"style.css\">", isCorrect: true }
        ]
    },
];