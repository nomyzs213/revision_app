export const htmlLessons = {
    "html-szkielet-1": {
        id: "html-szkielet-1",
        number: 1,
        title: "Szkielet dokumentu HTML5",
        description: "Poznasz obowiązkowe elementy każdej strony.",
        explanation: "DOCTYPE włącza tryb HTML5. W head są informacje o stronie, a w body to, co widzi użytkownik.",
        codeExample: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Moja strona</title>
</head>
<body>
  <p>Witaj!</p>
</body>
</html>`,
        codeResult: "Karta przeglądarki ma tytuł „Moja strona”, a w oknie widać tekst „Witaj!”."
    },
    "html-metadane-2": {
        id: "html-metadane-2",
        number: 2,
        title: "Metadane w sekcji head",
        description: "Dowiesz się, jak opisać stronę dla przeglądarki i wyszukiwarki.",
        explanation: "charset ustawia kodowanie (polskie znaki), viewport dopasowuje szerokość do telefonu, description opisuje stronę.",
        codeExample: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Kurs HTML pod INF.03">
  <title>Kurs HTML</title>
</head>`,
        codeResult: "Polskie znaki wyświetlają się poprawnie, na telefonie strona ma szerokość ekranu, a tytuł karty to „Kurs HTML”."
    },
    "html-naglowki-3": {
        id: "html-naglowki-3",
        number: 3,
        title: "Nagłówki i paragrafy",
        description: "Nauczysz się budować hierarchię treści.",
        explanation: "h1 to najważniejszy nagłówek, h6 najmniej ważny. Nie pomijaj poziomów tylko po to, by zmienić rozmiar tekstu.",
        codeExample: `<h1>Serwis komputerowy</h1>
<h2>Usługi</h2>
<p>Naprawiamy laptopy.</p>`,
        codeResult: "Duży nagłówek „Serwis komputerowy”, pod nim mniejszy „Usługi” i akapit z tekstem."
    },
    "html-formatowanie-4": {
        id: "html-formatowanie-4",
        number: 4,
        title: "Formatowanie tekstu",
        description: "Poznasz znaczniki wyróżniania i łamania tekstu.",
        explanation: "strong oznacza ważny tekst, em akcent. sub i sup to indeks dolny i górny, br łamie linię, hr oddziela treści.",
        codeExample: `<p><strong>Uwaga:</strong> <em>ważne</em></p>
<p>H<sub>2</sub>O<br>x<sup>2</sup></p>
<hr>`,
        codeResult: "„Uwaga:” jest pogrubione, „ważne” pochylone, niżej H₂O i w nowej linii x², a pod nimi pozioma kreska."
    },
    "html-listy-5": {
        id: "html-listy-5",
        number: 5,
        title: "Listy punktowane i numerowane",
        description: "Nauczysz się tworzyć listy ul i ol.",
        explanation: "ul to lista z punktorami, ol z numeracją. Każda pozycja to li. Atrybut start zmienia pierwszy numer.",
        codeExample: `<ul>
  <li>Monitor</li>
  <li>Mysz</li>
</ul>
<ol start="3">
  <li>Zapisz</li>
  <li>Zamknij</li>
</ol>`,
        codeResult: "Dwie pozycje z kropkami (Monitor, Mysz) oraz lista „3. Zapisz”, „4. Zamknij”."
    },
    "html-listy-zagniezdzone-6": {
        id: "html-listy-zagniezdzone-6",
        number: 6,
        title: "Listy zagnieżdżone i definicji",
        description: "Poznasz listę w liście oraz listę pojęć.",
        explanation: "Zagnieżdżoną listę wkłada się do środka li. W liście definicji dt to pojęcie, a dd jego opis.",
        codeExample: `<ul>
  <li>Sprzęt
    <ul><li>Dysk</li></ul>
  </li>
</ul>
<dl>
  <dt>HTML</dt>
  <dd>Język znaczników</dd>
</dl>`,
        codeResult: "„Dysk” jest wcięty pod „Sprzęt”, a pod pojęciem „HTML” widać wcięty opis."
    },
    "html-sciezki-7": {
        id: "html-sciezki-7",
        number: 7,
        title: "Ścieżki w linkach",
        description: "Odróżnisz adres względny od bezwzględnego.",
        explanation: "Adres bezwzględny zawiera protokół i domenę. Względny liczy się od bieżącego pliku, a ../ cofa o jeden folder.",
        codeExample: `<a href="https://www.w3.org">W3C</a>
<a href="kontakt.html">Kontakt</a>
<a href="../index.html">Start</a>`,
        codeResult: "Trzy odnośniki: do zewnętrznej strony, do pliku w tym samym folderze i do pliku piętro wyżej."
    },
    "html-zachowanie-linkow-8": {
        id: "html-zachowanie-linkow-8",
        number: 8,
        title: "Kotwice, mailto i nowa karta",
        description: "Dowiesz się, jak linkować do fragmentu strony, e-maila i nowej karty.",
        explanation: "Kotwica #id przewija do elementu o danym id. mailto: otwiera program pocztowy, target=\"_blank\" nową kartę.",
        codeExample: `<a href="#cennik">Cennik</a>
<a href="mailto:biuro@example.com">Napisz</a>
<a href="https://example.com" target="_blank">Nowa karta</a>
<h2 id="cennik">Cennik</h2>`,
        codeResult: "„Cennik” przewija do nagłówka, „Napisz” otwiera nową wiadomość, trzeci link otwiera nową kartę."
    },
    "html-obrazy-9": {
        id: "html-obrazy-9",
        number: 9,
        title: "Obrazy",
        description: "Nauczysz się wstawiać obraz z opisem i wymiarami.",
        explanation: "src to ścieżka do pliku, alt to tekst zastępczy (wymagany dla dostępności), width i height rezerwują miejsce.",
        codeExample: `<img src="logo.png" alt="Logo firmy" width="200" height="100">`,
        codeResult: "Obraz 200×100 px; gdy pliku brakuje, widać tekst „Logo firmy”."
    },
    "html-tabela-10": {
        id: "html-tabela-10",
        number: 10,
        title: "Budowa tabeli",
        description: "Poznasz wiersze, komórki i nagłówki tabeli.",
        explanation: "tr to wiersz, th komórka nagłówkowa, td zwykła. Tabel używaj do danych, nie do układu strony.",
        codeExample: `<table border="1">
  <tr><th>Produkt</th><th>Cena</th></tr>
  <tr><td>Mysz</td><td>50 zł</td></tr>
</table>`,
        codeResult: "Tabela 2×2 z obramowaniem; „Produkt” i „Cena” są pogrubione i wyśrodkowane."
    },
    "html-scalanie-11": {
        id: "html-scalanie-11",
        number: 11,
        title: "Scalanie komórek",
        description: "Nauczysz się używać colspan i rowspan.",
        explanation: "colspan rozciąga komórkę na kolumny, rowspan na wiersze. Usuń z kodu komórki, których miejsce zajęła scalona.",
        codeExample: `<table border="1">
  <tr><th colspan="2">Plan</th></tr>
  <tr><td rowspan="2">Pn</td><td>HTML</td></tr>
  <tr><td>CSS</td></tr>
</table>`,
        codeResult: "„Plan” zajmuje dwie kolumny, a „Pn” dwa wiersze obok komórek „HTML” i „CSS”."
    },
    "html-semantyka-12": {
        id: "html-semantyka-12",
        number: 12,
        title: "Sekcje semantyczne",
        description: "Dowiesz się, jak podzielić stronę na znaczące obszary.",
        explanation: "header to nagłówek, nav menu, main główna treść, aside panel boczny, footer stopka. section grupuje temat, article to samodzielny wpis.",
        codeExample: `<header>Logo</header>
<nav>Menu</nav>
<main>
  <section><article>Wpis</article></section>
  <aside>Reklama</aside>
</main>
<footer>Autor</footer>`,
        codeResult: "Bloki tekstu jeden pod drugim; układ w kolumnach trzeba dopiero nadać w CSS."
    },
    "html-div-span-13": {
        id: "html-div-span-13",
        number: 13,
        title: "div i span",
        description: "Odróżnisz kontener blokowy od liniowego.",
        explanation: "div zajmuje całą szerokość i zaczyna nową linię, span obejmuje fragment tekstu. Same nie mają znaczenia semantycznego.",
        codeExample: `<div id="box">
  Cena: <span class="cena">99 zł</span>
</div>`,
        codeResult: "Tekst „Cena: 99 zł” w jednej linii; span można osobno ostylować."
    },
    "html-form-14": {
        id: "html-form-14",
        number: 14,
        title: "Element form",
        description: "Poznasz atrybuty action i method.",
        explanation: "action wskazuje adres odbiorcy danych. GET dopisuje dane do adresu URL, POST wysyła je w treści żądania.",
        codeExample: `<form action="/szukaj" method="get">
  <input type="text" name="q">
  <input type="submit" value="Szukaj">
</form>`,
        codeResult: "Po wpisaniu „css” i kliknięciu przeglądarka otwiera adres /szukaj?q=css."
    },
    "html-pola-tekstowe-15": {
        id: "html-pola-tekstowe-15",
        number: 15,
        title: "Pola tekstowe i label",
        description: "Nauczysz się tworzyć opisane pola formularza.",
        explanation: "label for łączy opis z polem o tym samym id. name to nazwa wysyłanej danej, placeholder to podpowiedź.",
        codeExample: `<label for="imie">Imię:</label>
<input type="text" id="imie" name="imie" placeholder="np. Ola">`,
        codeResult: "Pole z szarą podpowiedzią „np. Ola”; kliknięcie napisu „Imię:” ustawia w nim kursor."
    },
    "html-przyciski-16": {
        id: "html-przyciski-16",
        number: 16,
        title: "Przyciski",
        description: "Odróżnisz przyciski submit, reset i button.",
        explanation: "submit wysyła formularz, reset przywraca wartości początkowe, button sam nic nie robi i służy do skryptów.",
        codeExample: `<form>
  <input type="text" name="a">
  <button type="submit">Wyślij</button>
  <button type="reset">Wyczyść</button>
  <button type="button">Sprawdź</button>
</form>`,
        codeResult: "„Wyślij” wysyła formularz, „Wyczyść” czyści wpisany tekst, „Sprawdź” bez skryptu nie reaguje."
    },
    "html-radio-checkbox-17": {
        id: "html-radio-checkbox-17",
        number: 17,
        title: "radio i checkbox",
        description: "Nauczysz się tworzyć wybór pojedynczy i wielokrotny.",
        explanation: "Pola radio o tym samym name tworzą grupę z jednym wyborem. Checkbox można zaznaczać niezależnie.",
        codeExample: `<label><input type="radio" name="p" value="k" checked> Karta</label>
<label><input type="radio" name="p" value="g"> Gotówka</label>
<label><input type="checkbox" name="n"> Newsletter</label>`,
        codeResult: "Zaznaczona jest „Karta”; wybranie „Gotówka” ją odznacza, a „Newsletter” działa niezależnie."
    },
    "html-select-textarea-18": {
        id: "html-select-textarea-18",
        number: 18,
        title: "select i textarea",
        description: "Poznasz listę rozwijaną i pole wielowierszowe.",
        explanation: "select zawiera opcje option, a wysyłana jest ich wartość value. textarea ma rozmiar ustawiany przez rows i cols.",
        codeExample: `<select name="kurs">
  <option value="h">HTML</option>
  <option value="c" selected>CSS</option>
</select>
<textarea name="uwagi" rows="3" cols="30"></textarea>`,
        codeResult: "Lista z domyślnie wybranym „CSS” i pole tekstowe o wysokości 3 linii."
    },
    "html-fieldset-19": {
        id: "html-fieldset-19",
        number: 19,
        title: "Grupowanie pól",
        description: "Nauczysz się grupować pola formularza.",
        explanation: "fieldset otacza powiązane pola ramką, a legend nadaje jej tytuł. Pomaga to też czytnikom ekranu.",
        codeExample: `<fieldset>
  <legend>Dane osobowe</legend>
  <input type="text" name="imie">
</fieldset>`,
        codeResult: "Ramka z tytułem „Dane osobowe” i polem tekstowym w środku."
    },
    "html-typy-input-20": {
        id: "html-typy-input-20",
        number: 20,
        title: "Inne typy input",
        description: "Poznasz kontrolki daty, koloru, suwaka, pliku i pole ukryte.",
        explanation: "Atrybut type zmienia wygląd i zachowanie pola. hidden przesyła wartość, której użytkownik nie widzi.",
        codeExample: `<input type="date" name="d">
<input type="color" name="k" value="#ff0000">
<input type="range" name="r" min="0" max="10">
<input type="file" name="f">
<input type="hidden" name="id" value="7">`,
        codeResult: "Widać wybór daty, czerwony próbnik koloru, suwak i przycisk wyboru pliku; pole hidden jest niewidoczne."
    },
    "html-required-21": {
        id: "html-required-21",
        number: 21,
        title: "Wymagane pola i typy",
        description: "Dowiesz się, jak przeglądarka sprawdza dane bez JavaScript.",
        explanation: "required blokuje wysłanie pustego pola. Typy email, url i number dodatkowo pilnują formatu.",
        codeExample: `<form>
  <input type="email" name="mail" required>
  <button>Wyślij</button>
</form>`,
        codeResult: "Puste pole lub tekst „ala” powoduje komunikat przeglądarki i formularz nie zostaje wysłany."
    },
    "html-limity-22": {
        id: "html-limity-22",
        number: 22,
        title: "Limity wartości",
        description: "Nauczysz się ograniczać liczby i długość tekstu.",
        explanation: "min i max dotyczą wartości (np. liczb), minlength i maxlength liczby znaków.",
        codeExample: `<input type="number" min="1" max="10">
<input type="text" minlength="3" maxlength="8">`,
        codeResult: "Liczba 11 jest zgłaszana jako błędna przy wysyłaniu, a w polu tekstowym nie da się wpisać 9. znaku."
    },
    "html-pattern-23": {
        id: "html-pattern-23",
        number: 23,
        title: "Atrybut pattern",
        description: "Poznasz sprawdzanie formatu wyrażeniem regularnym.",
        explanation: "pattern musi pasować do całej wartości pola. Puste pole przechodzi, więc dodaj required.",
        codeExample: `<form>
  <input name="kod" pattern="[0-9]{2}-[0-9]{3}" title="Format 00-000" required>
  <button>OK</button>
</form>`,
        codeResult: "„00-950” jest akceptowane, a „00950” powoduje komunikat o złym formacie."
    },
    "html-audio-video-24": {
        id: "html-audio-video-24",
        number: 24,
        title: "Audio i wideo",
        description: "Nauczysz się osadzać dźwięk i film.",
        explanation: "controls pokazuje przyciski odtwarzacza, source wskazuje plik i jego typ. Tekst w środku to informacja awaryjna.",
        codeExample: `<video controls width="320">
  <source src="film.mp4" type="video/mp4">
  Brak obsługi wideo.
</video>
<audio controls src="dzwiek.mp3"></audio>`,
        codeResult: "Odtwarzacz wideo o szerokości 320 px i pasek odtwarzacza dźwięku."
    },
    "html-iframe-25": {
        id: "html-iframe-25",
        number: 25,
        title: "Osadzanie przez iframe",
        description: "Dowiesz się, jak wstawić inną stronę do swojej.",
        explanation: "iframe to okno z osobnym dokumentem. title opisuje jego zawartość dla czytników ekranu.",
        codeExample: `<iframe src="mapa.html" title="Mapa dojazdu" width="400" height="300"></iframe>`,
        codeResult: "Ramka 400×300 px z zawartością pliku mapa.html."
    },
    "html-dostepnosc-26": {
        id: "html-dostepnosc-26",
        number: 26,
        title: "Dostępność (WCAG 2.0)",
        description: "Poznasz podstawy strony dostępnej dla każdego.",
        explanation: "WCAG opiera się na zasadach: postrzegalność, funkcjonalność, zrozumiałość, solidność. Poziomy to A, AA i AAA.",
        codeExample: `<html lang="pl">
  <img src="wykres.png" alt="Sprzedaż wzrosła w maju">
  <label for="s">Szukaj</label>
  <input id="s" type="search">
</html>`,
        codeResult: "Czytnik ekranu zna język strony, odczytuje opis wykresu i nazwę pola „Szukaj”."
    },
    "html-walidacja-w3c-27": {
        id: "html-walidacja-w3c-27",
        number: 27,
        title: "Walidacja strony",
        description: "Nauczysz się wykrywać błędy w kodzie HTML.",
        explanation: "Walidator validator.w3.org sprawdza zgodność ze standardem. Częste błędy: brak alt, powtórzone id, złe zagnieżdżenie.",
        codeExample: `<!-- błąd: złe zagnieżdżenie -->
<p><strong>Tekst</p></strong>
<!-- poprawnie -->
<p><strong>Tekst</strong></p>`,
        codeResult: "Walidator zgłasza błąd dla pierwszego zapisu, a drugi przyjmuje."
    },
    "html-seo-28": {
        id: "html-seo-28",
        number: 28,
        title: "HTML a pozycjonowanie",
        description: "Dowiesz się, które elementy pomagają wyszukiwarce.",
        explanation: "Liczą się m.in. trafny title, opis description, logiczne nagłówki, teksty alt i czytelne linki.",
        codeExample: `<title>Naprawa laptopów Kraków</title>
<meta name="description" content="Szybki serwis laptopów.">
<h1>Naprawa laptopów</h1>
<a href="cennik.html">Cennik napraw</a>`,
        codeResult: "Wyszukiwarka dostaje jasny tytuł i opis, które może pokazać w wynikach."
    },
};