export const jsQuestions = [
    {
        id: "js-q-1",
        question: "Który atrybut znacznika script wskazuje zewnętrzny plik JavaScript?",
        answers: [
            { number: 1, text: "rel" },
            { number: 2, text: "href" },
            { number: 3, text: "link" },
            { number: 4, text: "src", isCorrect: true }
        ]
    },
    {
        id: "js-q-2",
        question: "Który zapis to komentarz jednoliniowy w JavaScript?",
        answers: [
            { number: 1, text: "** komentarz" },
            { number: 2, text: "<!-- komentarz" },
            { number: 3, text: "// komentarz", isCorrect: true },
            { number: 4, text: "# komentarz" }
        ]
    },
    {
        id: "js-q-3",
        question: "Która funkcja wyświetla okno z polem do wpisania tekstu?",
        answers: [
            { number: 1, text: "alert()" },
            { number: 2, text: "console.log()" },
            { number: 3, text: "confirm()" },
            { number: 4, text: "prompt()", isCorrect: true }
        ]
    },
    {
        id: "js-q-4",
        question: "Którym słowem deklaruje się zmienną, której nie można przypisać ponownie?",
        answers: [
            { number: 1, text: "let" },
            { number: 2, text: "var" },
            { number: 3, text: "const", isCorrect: true },
            { number: 4, text: "static" }
        ]
    },
    {
        id: "js-q-5",
        question: "Jaki jest wynik wyrażenia typeof \"12\"?",
        answers: [
            { number: 1, text: "\"string\"", isCorrect: true },
            { number: 2, text: "\"text\"" },
            { number: 3, text: "\"integer\"" },
            { number: 4, text: "\"number\"" }
        ]
    },
    {
        id: "js-q-6",
        question: "Co zwróci parseInt(\"25px\")?",
        answers: [
            { number: 1, text: "\"25px\"" },
            { number: 2, text: "25", isCorrect: true },
            { number: 3, text: "0" },
            { number: 4, text: "NaN" }
        ]
    },
    {
        id: "js-q-7",
        question: "Jaki jest wynik wyrażenia \"3\" + 4?",
        answers: [
            { number: 1, text: "\"7\"" },
            { number: 2, text: "\"34\"", isCorrect: true },
            { number: 3, text: "NaN" },
            { number: 4, text: "7" }
        ]
    },
    {
        id: "js-q-8",
        question: "Jaki jest wynik wyrażenia 17 % 5?",
        answers: [
            { number: 1, text: "12" },
            { number: 2, text: "3.4" },
            { number: 3, text: "3" },
            { number: 4, text: "2", isCorrect: true }
        ]
    },
    {
        id: "js-q-9",
        question: "Który operator porównuje zarówno wartość, jak i typ?",
        answers: [
            { number: 1, text: "===", isCorrect: true },
            { number: 2, text: "!=" },
            { number: 3, text: "==" },
            { number: 4, text: "=" }
        ]
    },
    {
        id: "js-q-10",
        question: "Jaki jest wynik wyrażenia true && false || true?",
        answers: [
            { number: 1, text: "true", isCorrect: true },
            { number: 2, text: "false" },
            { number: 3, text: "undefined" },
            { number: 4, text: "1" }
        ]
    },
    {
        id: "js-q-11",
        question: "Co wypisze kod: let x = 5; if (x > 3) console.log(\"A\"); else console.log(\"B\");",
        answers: [
            { number: 1, text: "AB" },
            { number: 2, text: "Nic" },
            { number: 3, text: "A", isCorrect: true },
            { number: 4, text: "B" }
        ]
    },
    {
        id: "js-q-12",
        question: "Po co w instrukcji switch stosuje się break?",
        answers: [
            { number: 1, text: "Aby nie wykonać kolejnych wariantów", isCorrect: true },
            { number: 2, text: "Aby przejść do wariantu default" },
            { number: 3, text: "Aby powtórzyć bieżący wariant" },
            { number: 4, text: "Aby zakończyć działanie całej strony" }
        ]
    },
    {
        id: "js-q-13",
        question: "Co zwróci wyrażenie 4 > 7 ? \"tak\" : \"nie\"?",
        answers: [
            { number: 1, text: "false" },
            { number: 2, text: "\"nie\"", isCorrect: true },
            { number: 3, text: "undefined" },
            { number: 4, text: "\"tak\"" }
        ]
    },
    {
        id: "js-q-14",
        question: "Ile razy wykona się pętla for (let i = 0; i < 5; i++)?",
        answers: [
            { number: 1, text: "6" },
            { number: 2, text: "0" },
            { number: 3, text: "4" },
            { number: 4, text: "5", isCorrect: true }
        ]
    },
    {
        id: "js-q-15",
        question: "Która pętla wykona swój blok co najmniej raz?",
        answers: [
            { number: 1, text: "for" },
            { number: 2, text: "do...while", isCorrect: true },
            { number: 3, text: "for...of" },
            { number: 4, text: "while" }
        ]
    },
    {
        id: "js-q-16",
        question: "Która instrukcja pomija resztę bieżącego obiegu pętli?",
        answers: [
            { number: 1, text: "break" },
            { number: 2, text: "skip" },
            { number: 3, text: "return" },
            { number: 4, text: "continue", isCorrect: true }
        ]
    },
    {
        id: "js-q-17",
        question: "Co zwróci funkcja, która nie zawiera instrukcji return?",
        answers: [
            { number: 1, text: "false" },
            { number: 2, text: "0" },
            { number: 3, text: "undefined", isCorrect: true },
            { number: 4, text: "null" }
        ]
    },
    {
        id: "js-q-18",
        question: "Który zapis to poprawna funkcja strzałkowa zwracająca podwojoną liczbę?",
        answers: [
            { number: 1, text: "x => x * 2", isCorrect: true },
            { number: 2, text: "function => x * 2" },
            { number: 3, text: "(x) => { x * 2 }" },
            { number: 4, text: "x -> x * 2" }
        ]
    },
    {
        id: "js-q-19",
        question: "Gdzie widoczna jest zmienna zadeklarowana przez let wewnątrz bloku {}?",
        answers: [
            { number: 1, text: "Tylko w tym bloku i blokach w nim zagnieżdżonych", isCorrect: true },
            { number: 2, text: "W całym pliku" },
            { number: 3, text: "Tylko poza tym blokiem" },
            { number: 4, text: "We wszystkich skryptach strony" }
        ]
    },
    {
        id: "js-q-20",
        question: "Która właściwość zwraca liczbę znaków napisu?",
        answers: [
            { number: 1, text: "length", isCorrect: true },
            { number: 2, text: "count()" },
            { number: 3, text: "size" },
            { number: 4, text: "chars" }
        ]
    },
    {
        id: "js-q-21",
        question: "Co zwróci \"programowanie\".slice(0, 7)?",
        answers: [
            { number: 1, text: "\"amowanie\"" },
            { number: 2, text: "\"program\"", isCorrect: true },
            { number: 3, text: "\"programo\"" },
            { number: 4, text: "\"rogramo\"" }
        ]
    },
    {
        id: "js-q-22",
        question: "Który zapis losuje liczbę całkowitą od 1 do 10?",
        answers: [
            { number: 1, text: "Math.round(Math.random() * 10) + 1" },
            { number: 2, text: "Math.random(1, 10)" },
            { number: 3, text: "Math.floor(Math.random() * 10) + 1", isCorrect: true },
            { number: 4, text: "Math.floor(Math.random() * 10)" }
        ]
    },
    {
        id: "js-q-23",
        question: "Co zwróci Math.floor(7.8)?",
        answers: [
            { number: 1, text: "7", isCorrect: true },
            { number: 2, text: "7.8" },
            { number: 3, text: "8" },
            { number: 4, text: "78" }
        ]
    },
    {
        id: "js-q-24",
        question: "Jaki indeks ma pierwszy element tablicy?",
        answers: [
            { number: 1, text: "first" },
            { number: 2, text: "1" },
            { number: 3, text: "0", isCorrect: true },
            { number: 4, text: "-1" }
        ]
    },
    {
        id: "js-q-25",
        question: "Która metoda dodaje element na końcu tablicy?",
        answers: [
            { number: 1, text: "unshift()" },
            { number: 2, text: "push()", isCorrect: true },
            { number: 3, text: "pop()" },
            { number: 4, text: "shift()" }
        ]
    },
    {
        id: "js-q-26",
        question: "Która metoda usuwa pierwszy element tablicy?",
        answers: [
            { number: 1, text: "pop()" },
            { number: 2, text: "push()" },
            { number: 3, text: "unshift()" },
            { number: 4, text: "shift()", isCorrect: true }
        ]
    },
    {
        id: "js-q-27",
        question: "Co zwróci [1, 2, 3, 4].filter(x => x % 2 === 0)?",
        answers: [
            { number: 1, text: "2" },
            { number: 2, text: "[true, false]" },
            { number: 3, text: "[1, 3]" },
            { number: 4, text: "[2, 4]", isCorrect: true }
        ]
    },
    {
        id: "js-q-28",
        question: "Która metoda tworzy nową tablicę z przekształconymi elementami?",
        answers: [
            { number: 1, text: "splice()" },
            { number: 2, text: "map()", isCorrect: true },
            { number: 3, text: "push()" },
            { number: 4, text: "forEach()" }
        ]
    },
    {
        id: "js-q-29",
        question: "Jak odczytać właściwość imie obiektu osoba?",
        answers: [
            { number: 1, text: "osoba.imie", isCorrect: true },
            { number: 2, text: "imie.osoba" },
            { number: 3, text: "osoba::imie" },
            { number: 4, text: "osoba->imie" }
        ]
    },
    {
        id: "js-q-30",
        question: "Dana jest tablica const t = [{a: 1}, {a: 2}]. Co zwróci t[1].a?",
        answers: [
            { number: 1, text: "undefined" },
            { number: 2, text: "{a: 2}" },
            { number: 3, text: "2", isCorrect: true },
            { number: 4, text: "1" }
        ]
    },
    {
        id: "js-q-31",
        question: "Od jakiej wartości należy zacząć zmienną przy liczeniu iloczynu w pętli?",
        answers: [
            { number: 1, text: "10" },
            { number: 2, text: "-1" },
            { number: 3, text: "0" },
            { number: 4, text: "1", isCorrect: true }
        ]
    },
    {
        id: "js-q-32",
        question: "Ile wynosi największy wspólny dzielnik liczb 24 i 36 obliczony algorytmem Euklidesa?",
        answers: [
            { number: 1, text: "4" },
            { number: 2, text: "6" },
            { number: 3, text: "12", isCorrect: true },
            { number: 4, text: "72" }
        ]
    },
    {
        id: "js-q-33",
        question: "Który algorytm wielokrotnie porównuje i zamienia sąsiednie elementy?",
        answers: [
            { number: 1, text: "Algorytm Euklidesa" },
            { number: 2, text: "Sortowanie bąbelkowe", isCorrect: true },
            { number: 3, text: "Wyszukiwanie liniowe" },
            { number: 4, text: "Sito Eratostenesa" }
        ]
    },
    {
        id: "js-q-34",
        question: "Która z liczb jest liczbą pierwszą?",
        answers: [
            { number: 1, text: "15" },
            { number: 2, text: "17", isCorrect: true },
            { number: 3, text: "21" },
            { number: 4, text: "1" }
        ]
    },
    {
        id: "js-q-35",
        question: "Która metoda zwraca element o podanym identyfikatorze?",
        answers: [
            { number: 1, text: "document.createElement()" },
            { number: 2, text: "document.getElementsByClassName()" },
            { number: 3, text: "document.querySelectorAll()" },
            { number: 4, text: "document.getElementById()", isCorrect: true }
        ]
    },
    {
        id: "js-q-36",
        question: "Co zwraca document.querySelector(\".box\")?",
        answers: [
            { number: 1, text: "Wszystkie elementy o klasie box" },
            { number: 2, text: "Pierwszy element o klasie box", isCorrect: true },
            { number: 3, text: "Ostatni element o klasie box" },
            { number: 4, text: "Element o id box" }
        ]
    },
    {
        id: "js-q-37",
        question: "Która właściwość wstawia tekst bez interpretowania znaczników HTML?",
        answers: [
            { number: 1, text: "htmlText" },
            { number: 2, text: "outerHTML" },
            { number: 3, text: "innerHTML" },
            { number: 4, text: "textContent", isCorrect: true }
        ]
    },
    {
        id: "js-q-38",
        question: "Jak w JavaScript ustawić kolor tła elementu el?",
        answers: [
            { number: 1, text: "el.style.backgroundColor = \"red\";", isCorrect: true },
            { number: 2, text: "el.css.backgroundColor = \"red\";" },
            { number: 3, text: "el.style.background-color = \"red\";" },
            { number: 4, text: "el.backgroundColor(\"red\");" }
        ]
    },
    {
        id: "js-q-39",
        question: "Która metoda dodaje klasę, jeśli jej brak, a usuwa, jeśli istnieje?",
        answers: [
            { number: 1, text: "classList.toggle()", isCorrect: true },
            { number: 2, text: "classList.switch()" },
            { number: 3, text: "classList.contains()" },
            { number: 4, text: "classList.add()" }
        ]
    },
    {
        id: "js-q-40",
        question: "Która metoda zmienia wartość atrybutu elementu?",
        answers: [
            { number: 1, text: "setAttribute()", isCorrect: true },
            { number: 2, text: "changeAttribute()" },
            { number: 3, text: "getAttribute()" },
            { number: 4, text: "createAttributeValue()" }
        ]
    },
    {
        id: "js-q-41",
        question: "Która metoda wstawia element jako ostatnie dziecko rodzica?",
        answers: [
            { number: 1, text: "insertFirst()" },
            { number: 2, text: "appendChild()", isCorrect: true },
            { number: 3, text: "removeChild()" },
            { number: 4, text: "createElement()" }
        ]
    },
    {
        id: "js-q-42",
        question: "Który zapis poprawnie podpina funkcję start do kliknięcia przycisku btn?",
        answers: [
            { number: 1, text: "btn.addEventListener(click, \"start\");" },
            { number: 2, text: "btn.addEventListener(\"onclick\", start());" },
            { number: 3, text: "btn.onEvent(\"click\", start);" },
            { number: 4, text: "btn.addEventListener(\"click\", start);", isCorrect: true }
        ]
    },
    {
        id: "js-q-43",
        question: "Które zdarzenie występuje po najechaniu kursorem na element?",
        answers: [
            { number: 1, text: "keyup" },
            { number: 2, text: "click" },
            { number: 3, text: "mouseout" },
            { number: 4, text: "mouseover", isCorrect: true }
        ]
    },
    {
        id: "js-q-44",
        question: "Która właściwość zdarzenia klawiatury podaje naciśnięty klawisz?",
        answers: [
            { number: 1, text: "event.target.key" },
            { number: 2, text: "event.value" },
            { number: 3, text: "event.key", isCorrect: true },
            { number: 4, text: "event.char_name" }
        ]
    },
    {
        id: "js-q-45",
        question: "Jakiego typu jest wartość value odczytana z pola input type=\"number\"?",
        answers: [
            { number: 1, text: "boolean" },
            { number: 2, text: "object" },
            { number: 3, text: "string", isCorrect: true },
            { number: 4, text: "number" }
        ]
    },
    {
        id: "js-q-46",
        question: "Która właściwość informuje, czy checkbox jest zaznaczony?",
        answers: [
            { number: 1, text: "value" },
            { number: 2, text: "selected" },
            { number: 3, text: "checked", isCorrect: true },
            { number: 4, text: "active" }
        ]
    },
    {
        id: "js-q-47",
        question: "Która metoda zatrzymuje domyślne wysłanie formularza w obsłudze zdarzenia submit?",
        answers: [
            { number: 1, text: "event.preventDefault()", isCorrect: true },
            { number: 2, text: "event.stop()" },
            { number: 3, text: "form.reset()" },
            { number: 4, text: "event.cancelSubmit()" }
        ]
    },
    {
        id: "js-q-48",
        question: "Która metoda sprawdza, czy pole spełnia ograniczenia zapisane w HTML?",
        answers: [
            { number: 1, text: "isCorrect()" },
            { number: 2, text: "checkValidity()", isCorrect: true },
            { number: 3, text: "testInput()" },
            { number: 4, text: "validateNow()" }
        ]
    },
    {
        id: "js-q-49",
        question: "Które słowo kluczowe w kodzie zatrzymuje wykonanie przy otwartych narzędziach deweloperskich?",
        answers: [
            { number: 1, text: "stop" },
            { number: 2, text: "breakpoint" },
            { number: 3, text: "debugger", isCorrect: true },
            { number: 4, text: "pause" }
        ]
    },
    {
        id: "js-q-50",
        question: "Która metoda zamienia tablicę na napis z wybranym separatorem?",
        answers: [
            { number: 1, text: "slice()" },
            { number: 2, text: "join()", isCorrect: true },
            { number: 3, text: "split()" },
            { number: 4, text: "concat()" }
        ]
    },
];