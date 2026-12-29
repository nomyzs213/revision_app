export const htmlQuestions = [
    {
        id: "html-q-1",
        question: "Która deklaracja rozpoczyna dokument HTML5?",
        answers: [
            { number: 1, text: "<html version=\"5\">" },
            { number: 2, text: "<!DOCTYPE HTML5>" },
            { number: 3, text: "<!DOCTYPE html>", isCorrect: true },
            { number: 4, text: "<?html version=\"5.0\"?>" }
        ]
    },
    {
        id: "html-q-2",
        question: "W której sekcji dokumentu umieszcza się znacznik title?",
        answers: [
            { number: 1, text: "head", isCorrect: true },
            { number: 2, text: "footer" },
            { number: 3, text: "header" },
            { number: 4, text: "body" }
        ]
    },
    {
        id: "html-q-3",
        question: "Który zapis ustawia kodowanie znaków UTF-8?",
        answers: [
            { number: 1, text: "<meta lang=\"UTF-8\">" },
            { number: 2, text: "<meta charset=\"UTF-8\">", isCorrect: true },
            { number: 3, text: "<charset>UTF-8</charset>" },
            { number: 4, text: "<meta encoding=\"UTF-8\">" }
        ]
    },
    {
        id: "html-q-4",
        question: "Który atrybut znacznika html określa język dokumentu?",
        answers: [
            { number: 1, text: "locale" },
            { number: 2, text: "charset" },
            { number: 3, text: "language" },
            { number: 4, text: "lang", isCorrect: true }
        ]
    },
    {
        id: "html-q-5",
        question: "Który znacznik oznacza nagłówek najwyższego poziomu?",
        answers: [
            { number: 1, text: "<h6>" },
            { number: 2, text: "<head>" },
            { number: 3, text: "<header>" },
            { number: 4, text: "<h1>", isCorrect: true }
        ]
    },
    {
        id: "html-q-6",
        question: "Który znacznik oznacza tekst o dużym znaczeniu, domyślnie pogrubiony?",
        answers: [
            { number: 1, text: "<span>" },
            { number: 2, text: "<sup>" },
            { number: 3, text: "<strong>", isCorrect: true },
            { number: 4, text: "<em>" }
        ]
    },
    {
        id: "html-q-7",
        question: "Który znacznik służy do zapisu indeksu dolnego, np. w H2O?",
        answers: [
            { number: 1, text: "<down>" },
            { number: 2, text: "<small>" },
            { number: 3, text: "<sup>" },
            { number: 4, text: "<sub>", isCorrect: true }
        ]
    },
    {
        id: "html-q-8",
        question: "Który znacznik tworzy listę numerowaną?",
        answers: [
            { number: 1, text: "<li>" },
            { number: 2, text: "<dl>" },
            { number: 3, text: "<ul>" },
            { number: 4, text: "<ol>", isCorrect: true }
        ]
    },
    {
        id: "html-q-9",
        question: "Który znacznik oznacza opis pojęcia na liście definicji?",
        answers: [
            { number: 1, text: "<dd>", isCorrect: true },
            { number: 2, text: "<li>" },
            { number: 3, text: "<dt>" },
            { number: 4, text: "<dl>" }
        ]
    },
    {
        id: "html-q-10",
        question: "Gdzie należy umieścić zagnieżdżoną listę ul, aby kod był poprawny?",
        answers: [
            { number: 1, text: "Wewnątrz elementu li listy nadrzędnej", isCorrect: true },
            { number: 2, text: "Bezpośrednio wewnątrz ul, między elementami li" },
            { number: 3, text: "Wewnątrz elementu dt" },
            { number: 4, text: "Po zamknięciu listy nadrzędnej" }
        ]
    },
    {
        id: "html-q-11",
        question: "Jak zapisać ścieżkę do pliku index.html znajdującego się folder wyżej?",
        answers: [
            { number: 1, text: "./index.html" },
            { number: 2, text: "/../../index" },
            { number: 3, text: "up:index.html" },
            { number: 4, text: "../index.html", isCorrect: true }
        ]
    },
    {
        id: "html-q-12",
        question: "Który odnośnik przewija stronę do elementu o id=\"oferta\"?",
        answers: [
            { number: 1, text: "<a href=\".oferta\">Oferta</a>" },
            { number: 2, text: "<a href=\"#oferta\">Oferta</a>", isCorrect: true },
            { number: 3, text: "<a target=\"oferta\">Oferta</a>" },
            { number: 4, text: "<a id=\"oferta\">Oferta</a>" }
        ]
    },
    {
        id: "html-q-13",
        question: "Który atrybut z wartością _blank otwiera link w nowej karcie?",
        answers: [
            { number: 1, text: "rel" },
            { number: 2, text: "target", isCorrect: true },
            { number: 3, text: "href" },
            { number: 4, text: "open" }
        ]
    },
    {
        id: "html-q-14",
        question: "Do czego służy atrybut alt znacznika img?",
        answers: [
            { number: 1, text: "Zmienia przezroczystość obrazu" },
            { number: 2, text: "Ustala wyrównanie obrazu" },
            { number: 3, text: "Określa ścieżkę do pliku obrazu" },
            { number: 4, text: "Podaje tekst alternatywny opisujący obraz", isCorrect: true }
        ]
    },
    {
        id: "html-q-15",
        question: "Który znacznik tworzy komórkę nagłówkową tabeli?",
        answers: [
            { number: 1, text: "<tr>" },
            { number: 2, text: "<td>" },
            { number: 3, text: "<th>", isCorrect: true },
            { number: 4, text: "<thead>" }
        ]
    },
    {
        id: "html-q-16",
        question: "Który atrybut scala komórkę na dwie kolumny?",
        answers: [
            { number: 1, text: "colspan=\"2\"", isCorrect: true },
            { number: 2, text: "span=\"row\"" },
            { number: 3, text: "rowspan=\"2\"" },
            { number: 4, text: "cols=\"2\"" }
        ]
    },
    {
        id: "html-q-17",
        question: "Jaki efekt daje atrybut rowspan=\"3\" w komórce tabeli?",
        answers: [
            { number: 1, text: "Komórka zajmuje trzy wiersze", isCorrect: true },
            { number: 2, text: "Tabela otrzymuje trzy nowe wiersze" },
            { number: 3, text: "Wiersz zostaje powtórzony trzy razy" },
            { number: 4, text: "Komórka zajmuje trzy kolumny" }
        ]
    },
    {
        id: "html-q-18",
        question: "Który element semantyczny przeznaczony jest na główne menu nawigacyjne?",
        answers: [
            { number: 1, text: "<aside>" },
            { number: 2, text: "<navigation>" },
            { number: 3, text: "<nav>", isCorrect: true },
            { number: 4, text: "<menuitem>" }
        ]
    },
    {
        id: "html-q-19",
        question: "Który element powinien zawierać główną, unikalną treść strony?",
        answers: [
            { number: 1, text: "<aside>" },
            { number: 2, text: "<meta>" },
            { number: 3, text: "<main>", isCorrect: true },
            { number: 4, text: "<header>" }
        ]
    },
    {
        id: "html-q-20",
        question: "Który z podanych elementów jest domyślnie liniowy?",
        answers: [
            { number: 1, text: "<div>" },
            { number: 2, text: "<section>" },
            { number: 3, text: "<span>", isCorrect: true },
            { number: 4, text: "<p>" }
        ]
    },
    {
        id: "html-q-21",
        question: "Który atrybut formularza wskazuje adres, na który zostaną wysłane dane?",
        answers: [
            { number: 1, text: "action", isCorrect: true },
            { number: 2, text: "target" },
            { number: 3, text: "method" },
            { number: 4, text: "href" }
        ]
    },
    {
        id: "html-q-22",
        question: "Która cecha dotyczy metody GET?",
        answers: [
            { number: 1, text: "Pozwala przesyłać pliki w formularzu" },
            { number: 2, text: "Dane są przesyłane wyłącznie w treści żądania" },
            { number: 3, text: "Dane są widoczne w adresie URL", isCorrect: true },
            { number: 4, text: "Dane są automatycznie szyfrowane" }
        ]
    },
    {
        id: "html-q-23",
        question: "Który atrybut znacznika label łączy etykietę z polem o danym id?",
        answers: [
            { number: 1, text: "link" },
            { number: 2, text: "for", isCorrect: true },
            { number: 3, text: "id" },
            { number: 4, text: "name" }
        ]
    },
    {
        id: "html-q-24",
        question: "Który atrybut pola jest potrzebny, aby jego wartość została wysłana z formularzem?",
        answers: [
            { number: 1, text: "title" },
            { number: 2, text: "name", isCorrect: true },
            { number: 3, text: "class" },
            { number: 4, text: "placeholder" }
        ]
    },
    {
        id: "html-q-25",
        question: "Który typ pola input ukrywa wpisywane znaki?",
        answers: [
            { number: 1, text: "secret" },
            { number: 2, text: "password", isCorrect: true },
            { number: 3, text: "text" },
            { number: 4, text: "hidden" }
        ]
    },
    {
        id: "html-q-26",
        question: "Który przycisk przywraca początkowe wartości pól formularza?",
        answers: [
            { number: 1, text: "<button type=\"submit\">" },
            { number: 2, text: "<button type=\"button\">" },
            { number: 3, text: "<button type=\"reset\">", isCorrect: true },
            { number: 4, text: "<button type=\"clear\">" }
        ]
    },
    {
        id: "html-q-27",
        question: "Co sprawia, że pola radio tworzą jedną grupę wyboru?",
        answers: [
            { number: 1, text: "Taka sama wartość atrybutu value" },
            { number: 2, text: "Taka sama wartość atrybutu name", isCorrect: true },
            { number: 3, text: "Umieszczenie ich w jednym akapicie" },
            { number: 4, text: "Taka sama wartość atrybutu id" }
        ]
    },
    {
        id: "html-q-28",
        question: "Która kontrolka pozwala zaznaczyć niezależnie kilka opcji?",
        answers: [
            { number: 1, text: "input type=\"range\"" },
            { number: 2, text: "input type=\"submit\"" },
            { number: 3, text: "input type=\"checkbox\"", isCorrect: true },
            { number: 4, text: "input type=\"radio\"" }
        ]
    },
    {
        id: "html-q-29",
        question: "Który znacznik definiuje pojedynczą opcję listy rozwijanej?",
        answers: [
            { number: 1, text: "<option>", isCorrect: true },
            { number: 2, text: "<item>" },
            { number: 3, text: "<select>" },
            { number: 4, text: "<li>" }
        ]
    },
    {
        id: "html-q-30",
        question: "Który znacznik tworzy wielowierszowe pole tekstowe?",
        answers: [
            { number: 1, text: "<input type=\"multiline\">" },
            { number: 2, text: "<textarea>", isCorrect: true },
            { number: 3, text: "<textfield>" },
            { number: 4, text: "<input type=\"area\">" }
        ]
    },
    {
        id: "html-q-31",
        question: "Który znacznik nadaje tytuł grupie pól fieldset?",
        answers: [
            { number: 1, text: "<legend>", isCorrect: true },
            { number: 2, text: "<label>" },
            { number: 3, text: "<caption>" },
            { number: 4, text: "<title>" }
        ]
    },
    {
        id: "html-q-32",
        question: "Który typ pola input wyświetla suwak?",
        answers: [
            { number: 1, text: "number" },
            { number: 2, text: "range", isCorrect: true },
            { number: 3, text: "scroll" },
            { number: 4, text: "slider" }
        ]
    },
    {
        id: "html-q-33",
        question: "Który atrybut uniemożliwia wysłanie formularza z pustym polem?",
        answers: [
            { number: 1, text: "required", isCorrect: true },
            { number: 2, text: "readonly" },
            { number: 3, text: "placeholder" },
            { number: 4, text: "autofocus" }
        ]
    },
    {
        id: "html-q-34",
        question: "Który atrybut ogranicza maksymalną liczbę znaków w polu tekstowym?",
        answers: [
            { number: 1, text: "maxlength", isCorrect: true },
            { number: 2, text: "size" },
            { number: 3, text: "max" },
            { number: 4, text: "length" }
        ]
    },
    {
        id: "html-q-35",
        question: "Która wartość spełnia warunek pattern=\"[0-9]{3}\"?",
        answers: [
            { number: 1, text: "123", isCorrect: true },
            { number: 2, text: "12a" },
            { number: 3, text: "12" },
            { number: 4, text: "1234" }
        ]
    },
    {
        id: "html-q-36",
        question: "Który atrybut znacznika video wyświetla przyciski odtwarzacza?",
        answers: [
            { number: 1, text: "autoplay" },
            { number: 2, text: "controls", isCorrect: true },
            { number: 3, text: "loop" },
            { number: 4, text: "buttons" }
        ]
    },
    {
        id: "html-q-37",
        question: "Który znacznik wskazuje alternatywne źródła pliku wewnątrz audio lub video?",
        answers: [
            { number: 1, text: "<track-file>" },
            { number: 2, text: "<source>", isCorrect: true },
            { number: 3, text: "<link>" },
            { number: 4, text: "<src>" }
        ]
    },
    {
        id: "html-q-38",
        question: "Który element pozwala osadzić inny dokument HTML na stronie?",
        answers: [
            { number: 1, text: "<include>" },
            { number: 2, text: "<embedhtml>" },
            { number: 3, text: "<frameset>" },
            { number: 4, text: "<iframe>", isCorrect: true }
        ]
    },
    {
        id: "html-q-39",
        question: "Jak brzmią cztery zasady WCAG 2.0?",
        answers: [
            { number: 1, text: "Szybkość, bezpieczeństwo, estetyka, zgodność" },
            { number: 2, text: "Czytelność, responsywność, prostota, trwałość" },
            { number: 3, text: "Dostępność, wydajność, walidacja, pozycjonowanie" },
            { number: 4, text: "Postrzegalność, funkcjonalność, zrozumiałość, solidność", isCorrect: true }
        ]
    },
    {
        id: "html-q-40",
        question: "Który z poziomów zgodności WCAG jest najwyższy?",
        answers: [
            { number: 1, text: "B" },
            { number: 2, text: "AA" },
            { number: 3, text: "A" },
            { number: 4, text: "AAA", isCorrect: true }
        ]
    },
    {
        id: "html-q-41",
        question: "Które narzędzie służy do sprawdzania zgodności kodu HTML ze standardem?",
        answers: [
            { number: 1, text: "Edytor grafiki rastrowej" },
            { number: 2, text: "Klient FTP" },
            { number: 3, text: "Walidator W3C", isCorrect: true },
            { number: 4, text: "Menedżer pakietów" }
        ]
    },
    {
        id: "html-q-42",
        question: "Który element ma największe znaczenie dla tytułu strony w wynikach wyszukiwania?",
        answers: [
            { number: 1, text: "<title>", isCorrect: true },
            { number: 2, text: "<b>" },
            { number: 3, text: "<br>" },
            { number: 4, text: "<hr>" }
        ]
    },
    {
        id: "html-q-43",
        question: "Który znacznik łamie linię bez tworzenia nowego akapitu?",
        answers: [
            { number: 1, text: "<lb>" },
            { number: 2, text: "<p>" },
            { number: 3, text: "<hr>" },
            { number: 4, text: "<br>", isCorrect: true }
        ]
    },
    {
        id: "html-q-44",
        question: "Który zapis poprawnie tworzy odnośnik do adresu e-mail?",
        answers: [
            { number: 1, text: "<a href=\"email:biuro@example.com\">Napisz</a>" },
            { number: 2, text: "<a href=\"mailto:biuro@example.com\">Napisz</a>", isCorrect: true },
            { number: 3, text: "<a mail=\"biuro@example.com\">Napisz</a>" },
            { number: 4, text: "<mail href=\"biuro@example.com\">Napisz</mail>" }
        ]
    },
    {
        id: "html-q-45",
        question: "Który kod jest poprawnie zagnieżdżony?",
        answers: [
            { number: 1, text: "<p><em>tekst</p></em>" },
            { number: 2, text: "<p><em>tekst<em></p>" },
            { number: 3, text: "<em><p>tekst</em></p>" },
            { number: 4, text: "<p><em>tekst</em></p>", isCorrect: true }
        ]
    },
    {
        id: "html-q-46",
        question: "Który meta tag pomaga dopasować stronę do ekranu telefonu?",
        answers: [
            { number: 1, text: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">", isCorrect: true },
            { number: 2, text: "<meta name=\"description\" content=\"responsive\">" },
            { number: 3, text: "<meta name=\"mobile\" content=\"yes-screen\">" },
            { number: 4, text: "<meta charset=\"mobile\">" }
        ]
    },
    {
        id: "html-q-47",
        question: "Który atrybut musi mieć niepowtarzalną wartość w całym dokumencie?",
        answers: [
            { number: 1, text: "class" },
            { number: 2, text: "id", isCorrect: true },
            { number: 3, text: "type" },
            { number: 4, text: "name" }
        ]
    },
    {
        id: "html-q-48",
        question: "Który znacznik dołącza zewnętrzny arkusz stylów?",
        answers: [
            { number: 1, text: "<script>" },
            { number: 2, text: "<style>" },
            { number: 3, text: "<link>", isCorrect: true },
            { number: 4, text: "<css>" }
        ]
    },
    {
        id: "html-q-49",
        question: "Który typ pola input służy do wybrania pliku z dysku?",
        answers: [
            { number: 1, text: "document" },
            { number: 2, text: "upload" },
            { number: 3, text: "path" },
            { number: 4, text: "file", isCorrect: true }
        ]
    },
    {
        id: "html-q-50",
        question: "Który element oznacza stopkę strony lub sekcji?",
        answers: [
            { number: 1, text: "<tfoot>" },
            { number: 2, text: "<bottom>" },
            { number: 3, text: "<footer>", isCorrect: true },
            { number: 4, text: "<aside>" }
        ]
    },
];