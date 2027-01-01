
export const htmlLessons = {
    "html-szkielet-1": {
        id: "html-szkielet-1",
        number: 1,
        title: "Szkielet dokumentu HTML5",
        description: "Poznasz obowiązkową strukturę każdego pliku HTML5 i rolę głównych sekcji dokumentu.",
        explanation: "Każdy dokument HTML5 musi zaczynać się od deklaracji <!DOCTYPE html>, która włącza nowoczesny tryb renderowania w przeglądarce (bez niej przeglądarka może przejść w tryb zgodności i psuć układ CSS). Główny znacznik <html> z atrybutem lang=\"pl\" informuje wyszukiwarki i czytniki ekranu o języku strony. W sekcji <head> umieszczasz wyłącznie ustawienia niewidoczne na stronie (kodowanie, tytuł karty, linki do CSS/JS), a w <body> całą treść widoczną dla użytkownika. Na egzaminie INF.03 brak DOCTYPE, lang=\"pl\" albo <meta charset=\"UTF-8\"> to jedne z najczęstszych strat punktów w walidacji.",
        codeExample: `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <title>Moja strona INF.03</title>
</head>
<body>
  <h1>Witaj na stronie!</h1>
  <p>To jest pierwsza treść widoczna dla użytkownika.</p>
</body>
</html>`,
        codeResult: "Na pasku karty przeglądarki pojawia się napis „Moja strona INF.03”. W głównym oknie przeglądarki widać duży nagłówek „Witaj na stronie!”, a pod nim zwykły akapit z tekstem. Ustawienia z sekcji <head> (kodowanie, język) nie wyświetlają się w treści strony."
    },
    "html-metadane-2": {
        id: "html-metadane-2",
        number: 2,
        title: "Metadane w sekcji head",
        description: "Dowiesz się, jak poprawnie opisać kodowanie, skalowanie na telefonach i opis strony dla wyszukiwarek.",
        explanation: "Znacznik <meta charset=\"UTF-8\"> odpowiada za poprawne wyświetlanie polskich znaków (ą, ć, ę, ł, ń, ó, ś, ź, ż) — bez niego zamiast nich pojawią się tzw. krzaczki. Znacznik viewport jest kluczowy dla responsywności (RWD), ponieważ każe przeglądarce na telefonie dopasować szerokość strony do ekranu zamiast ją pomniejszać jak wersję komputerową. Atrybut description służy wyszukiwarkom (np. Google) do pokazania krótkiego opisu pod tytułem strony w wynikach wyszukiwania. Na INF.03 pamiętaj, że znaczniki <meta> nie mają znacznika zamykającego.",
        codeExample: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Kompendium HTML, CSS i JS pod egzamin INF.03">
  <meta name="keywords" content="HTML, CSS, JavaScript, INF.03">
  <title>Kurs INF.03</title>
</head>`,
        codeResult: "Na samej stronie nic się nie pojawia (to dane dla przeglądarki i wyszukiwarek). W efekcie polskie znaki działają poprawnie, strona nie wymaga przybliżania palcami na smartfonie, a tytuł karty to „Kurs INF.03”."
    },
    "html-naglowki-3": {
        id: "html-naglowki-3",
        number: 3,
        title: "Nagłówki i paragrafy",
        description: "Nauczysz się budować logiczną hierarchię treści za pomocą h1–h6 oraz akapitów p.",
        explanation: "Nagłówki od <h1> (najważniejszy tytuł strony) do <h6> (najmniej ważny podtytuł) budują spis treści dokumentu. Na jednej stronie powinien znajdować się z reguły jeden główny <h1>, a kolejne poziomy powinny wynikać z hierarchii (po h1 idzie h2, po h2 idzie h3 — nie przeskakuj z h1 od razu do h5 tylko dlatego, że chcesz mniejszy font). Rozmiar tekstu zmienia się wyłącznie w CSS, a nie wyborem znacznika nagłówka. Do zwykłych bloków tekstu używaj <p>, które automatycznie dodają odstęp przed i po akapicie.",
        codeExample: `<h1>Serwis komputerowy</h1>
<h2>Oferta napraw</h2>
<h3>Laptopy</h3>
<p>Wymieniamy matryce, klawiatury i baterie.</p>
<h3>Komputery stacjonarne</h3>
<p>Czyścimy układy chłodzenia i modernizujemy podzespoły.</p>`,
        codeResult: "Przeglądarka wyświetla największy i najgrubszy napis „Serwis komputerowy”, niżej mniejszy „Oferta napraw”, a pod nim jeszcze mniejsze podtytuły „Laptopy” oraz „Komputery stacjonarne”. Każdy akapit <p> zaczyna się od nowej linii z wyraźnym odstępem."
    },
    "html-formatowanie-4": {
        id: "html-formatowanie-4",
        number: 4,
        title: "Formatowanie tekstu",
        description: "Poznasz znaczniki semantycznego wyróżniania, indeksów oraz łamania linii i oddzielania sekcji.",
        explanation: "Znaczniki <strong> i <em> mają znaczenie semantyczne (ważność i akcent dla czytników ekranu i wyszukiwarek), choć wizualnie wyglądają jak pogrubienie (<b>) i kursywa (<i>). Na egzaminie INF.03 zawsze lepiej sięgać po <strong> i <em>. Do wzorów chemicznych i matematycznych służą <sub> (indeks dolny) oraz <sup> (indeks górny). Pamiętaj też o różnicy między <br> (wymuszone przejście do nowej linii w tym samym akapicie) a <hr> (pozioma linia oddzielająca dwa różne wątki tematyczne).",
        codeExample: `<p><strong>Uwaga:</strong> egzamin trwa <em>150 minut</em>.</p>
<p>Wzór wody to H<sub>2</sub>O.<br>Pole kwadratu to a<sup>2</sup>.</p>
<hr>
<p>Część praktyczna obejmuje HTML, CSS i JS.</p>`,
        codeResult: "W pierwszym akapicie „Uwaga:” jest pogrubione, a „150 minut” pochylone. Niżej widać „H₂O” (dwójka na dole), złamanie linii bez dużego odstępu i „a²” (dwójka u góry). Pod spodem ciągnie się cienka pozioma linia na całą szerokość strony, a pod nią ostatni akapit."
    },
    "html-listy-5": {
        id: "html-listy-5",
        number: 5,
        title: "Listy punktowane i numerowane",
        description: "Nauczysz się tworzyć uporządkowane (ol) i nieuporządkowane (ul) listy elementów.",
        explanation: "Listy <ul> (unordered list) służą do elementów, których kolejność nie ma znaczenia (np. lista zakupów, menu nawigacji), a <ol> (ordered list) do kroków i rankingów. Bezpośrednimi dziećmi <ul> i <ol> mogą być wyłącznie znaczniki <li> (list item) — wstawienie tam bezpośrednio <p> lub <div> jest błędem walidacji W3C. W liście <ol> możesz użyć atrybutu start, aby zacząć numerację np. od 3, oraz atrybutu reversed, aby odwrócić kolejność.",
        codeExample: `<ul>
  <li>Monitor 27 cali</li>
  <li>Klawiatura mechaniczna</li>
  <li>Mysz bezprzewodowa</li>
</ul>
<ol start="3">
  <li>Otwórz plik HTML</li>
  <li>Zapisz zmiany</li>
</ol>`,
        codeResult: "Pierwsza lista wyświetla trzy pozycje z pełnymi kropkami i lekkim wcięciem w prawo. Druga lista ma numery zaczynające się od trójki: „3. Otwórz plik HTML” oraz „4. Zapisz zmiany”."
    },
    "html-listy-zagniezdzone-6": {
        id: "html-listy-zagniezdzone-6",
        number: 6,
        title: "Listy zagnieżdżone i definicji",
        description: "Poznasz poprawne zagnieżdżanie list w sobie oraz budowanie słowniczków pojęć za pomocą dl, dt i dd.",
        explanation: "Najczęstszy błąd na INF.03 przy zagnieżdżaniu list to wstawienie drugiego <ul> obok <li> zamiast W ŚRODKU znacznika <li> — walidator W3C od razu zgłosi wtedy błąd. Lista definicji <dl> (description list) świetnie sprawdza się do słowniczków, FAQ lub prostych par „etykieta – opis”: <dt> to definiowany termin, a <dd> to jego wyjaśnienie. Jednemu terminowi <dt> może odpowiadać kilka opisów <dd>.",
        codeExample: `<ul>
  <li>Podzespoły
    <ul>
      <li>Dysk SSD</li>
      <li>Pamięć RAM</li>
    </ul>
  </li>
</ul>
<dl>
  <dt>HTML</dt>
  <dd>Język znaczników opisujący strukturę strony.</dd>
  <dt>CSS</dt>
  <dd>Język arkuszy stylów opisujący wygląd strony.</dd>
</dl>`,
        codeResult: "W pierwszej liście „Podzespoły” ma pełną kropkę, a pod nim z dodatkowym wcięciem pojawiają się „Dysk SSD” i „Pamięć RAM” z pustymi kółkami. Niżej widać pogrubione/wyrównane do lewej terminy „HTML” i „CSS”, a pod każdym z nich wcięte w prawo definicje."
    },
    "html-sciezki-7": {
        id: "html-sciezki-7",
        number: 7,
        title: "Ścieżki w linkach",
        description: "Odróżnisz adres bezwzględny od względnego i nauczysz się poruszać po folderach projektu.",
        explanation: "Odnośnik bezwzględny zawsze zawiera protokół (np. https://) i pełną domenę — używasz go do linkowania na zewnątrz. Ścieżka względna odnosi się do lokalizacji aktualnego pliku HTML: samo \"kontakt.html\" szuka pliku w tym samym folderze, \"strony/o-nas.html\" wchodzi do podfolderu strony, a \"../index.html\" cofa się o jeden folder wyżej. Na egzaminie INF.03 niemal wszystkie linki między podstronami i obrazkami muszą być względne, żeby strona działała po przeniesieniu na inny komputer.",
        codeExample: `<a href="https://www.w3.org">Dokumentacja W3C</a><br>
<a href="kontakt.html">Kontakt (ten sam folder)</a><br>
<a href="podstrony/cennik.html">Cennik (podfolder)</a><br>
<a href="../index.html">Strona główna (folder wyżej)</a>`,
        codeResult: "Wyświetlają się cztery niebieskie, podkreślone odnośniki jeden pod drugim. Pierwszy prowadzi do zewnętrznej witryny W3C, drugi szuka pliku kontakt.html obok bieżącego pliku, trzeci wchodzi do katalogu podstrony, a czwarty cofa się o poziom wyżej."
    },
    "html-zachowanie-linkow-8": {
        id: "html-zachowanie-linkow-8",
        number: 8,
        title: "Kotwice, mailto i nowa karta",
        description: "Dowiesz się, jak linkować do konkretnej sekcji strony, uruchamiać pocztę i otwierać strony w nowej karcie.",
        explanation: "Kotwica wykorzystuje atrybut href=\"#nazwa\", który przenosi użytkownika do elementu mającego id=\"nazwa\" na tej samej stronie (przydatne w długich artykułach i przyciskach „Do góry”). Link z prefiksem mailto: otwiera domyślny program pocztowy, a tel: na telefonie uruchamia wybieranie numeru. Jeśli chcesz otworzyć stronę w nowej karcie, dodaj target=\"_blank\" oraz ze względów bezpieczeństwa rel=\"noopener noreferrer\".",
        codeExample: `<a href="#cennik">Skocz do cennika</a> |
<a href="mailto:biuro@example.com">Napisz e-mail</a> |
<a href="https://example.com" target="_blank" rel="noopener noreferrer">Otwórz w nowej karcie</a>

<h2 id="cennik" style="margin-top: 600px;">Cennik usług</h2>`,
        codeResult: "Na górze widać trzy linki oddzielone kreską pionową. Kliknięcie „Skocz do cennika” płynnie/natychmiast przewija okno w dół do nagłówka „Cennik usług”. „Napisz e-mail” wywołuje aplikację pocztową z wpisanym odbiorcą, a trzeci link otwiera nową kartę w przeglądarce."
    },
    "html-obrazy-9": {
        id: "html-obrazy-9",
        number: 9,
        title: "Obrazy i figure",
        description: "Nauczysz się wstawiać obrazy z tekstem alternatywnym, wymiarami oraz semantycznym podpisem.",
        explanation: "Znacznik <img> jest pusty (nie ma zamykania) i wymaga dwóch atrybutów: src (ścieżka do pliku) oraz alt (tekst alternatywny opisujący zawartość obrazka). Brak alt to błąd walidacji i duży minus dla dostępności (czytniki ekranu go odczytują, a przeglądarka pokazuje go, gdy plik nie może się wczytać). Podawanie width i height rezerwuje miejsce podczas ładowania, dzięki czemu strona nie „skacze”. Jeśli obrazek ma podpis, owiń go w <figure> z <figcaption>.",
        codeExample: `<figure>
  <img src="logo.png" alt="Logo firmy TechFix" width="200" height="100">
  <figcaption>Oficjalne logo serwisu TechFix</figcaption>
</figure>`,
        codeResult: "Na stronie pojawia się obrazek o wymiarach 200×100 pikseli (lub pusta ramka z napisem „Logo firmy TechFix”, jeśli plik logo.png nie istnieje), a bezpośrednio pod nim mniejszy podpis „Oficjalne logo serwisu TechFix”."
    },
    "html-tabela-10": {
        id: "html-tabela-10",
        number: 10,
        title: "Budowa tabeli",
        description: "Poznasz semantyczną budowę tabel z wierszami, nagłówkami i komórkami danych.",
        explanation: "Tabele w HTML służą wyłącznie do prezentowania danych tabelarycznych (cenników, rozkładów jazdy, wyników) — nigdy do układania szkieletu strony! Każda tabela składa się z wierszy <tr> (table row), w których znajdują się komórki nagłówkowe <th> (domyślnie pogrubione i wyśrodkowane) oraz zwykłe komórki danych <td>. Dobrą praktyką jest grupowanie ich w <thead>, <tbody> i <tfoot>, co ułatwia stylowanie i pracę czytników ekranu.",
        codeExample: `<table>
  <thead>
    <tr><th>Produkt</th><th>Cena</th></tr>
  </thead>
  <tbody>
    <tr><td>Mysz biurowa</td><td>50 zł</td></tr>
    <tr><td>Klawiatura</td><td>120 zł</td></tr>
  </tbody>
</table>`,
        codeResult: "Wyświetla się tabela o dwóch kolumnach i trzech wierszach. Komórki „Produkt” i „Cena” są pogrubione i wyśrodkowane względem swojej kolumny. Wiersze z danymi są wyrównane do lewej. Domyślnie tabela nie ma ramek — nadaje się je w CSS (border)."
    },
    "html-scalanie-11": {
        id: "html-scalanie-11",
        number: 11,
        title: "Scalanie komórek",
        description: "Nauczysz się łączyć komórki w poziomie (colspan) i w pionie (rowspan) bez psucia siatki tabeli.",
        explanation: "Atrybut colspan=\"2\" rozciąga komórkę w prawo na 2 kolumny, a rowspan=\"2\" rozciąga ją w dół na 2 wiersze. Najważniejsza zasada na INF.03: zawsze licz komórki w każdym wierszu! Jeśli w pierwszym wierszu jedna komórka ma colspan=\"2\", a w drugim są dwie zwykłe komórki, to łączna liczba „slotów” wynosi 2. Przy rowspan=\"2\" w kolejnym wierszu musisz pominąć komórkę, której miejsce zajęła ta z góry — inaczej tabela się rozjedzie.",
        codeExample: `<table border="1">
  <tr>
    <th colspan="2">Plan zajęć</th>
  </tr>
  <tr>
    <td rowspan="2">Poniedziałek</td>
    <td>HTML</td>
  </tr>
  <tr>
    <td>CSS</td>
  </tr>
</table>`,
        codeResult: "Górny nagłówek „Plan zajęć” rozciąga się nad obiema kolumnami. Po lewej stronie komórka „Poniedziałek” jest wysoka na dwa wiersze i sąsiaduje jednocześnie z komórką „HTML” (na górze) oraz „CSS” (na dole)."
    },
    "html-semantyka-12": {
        id: "html-semantyka-12",
        number: 12,
        title: "Sekcje semantyczne",
        description: "Dowiesz się, jak dzielić stronę na logiczne bloki zgodnie z wymaganiami HTML5 i arkuszy INF.03.",
        explanation: "Zamiast budować całą stronę z samych <div>, HTML5 daje znaczniki opisujące funkcję bloku: <header> (nagłówek/baner), <nav> (menu), <main> (jedyna główna treść strony), <aside> (panel boczny) i <footer> (stopka). Wewnątrz <main> używa się <section> (tematyczny dział) i <article> (samodzielna treść, np. wpis na blogu lub karta produktu). Pamiętaj: na arkuszach INF.03 bardzo często dostajesz gotowy rysunek podziału strony i musisz te bloki odwzorować.",
        codeExample: `<header><h1>Blog IT</h1></header>
<nav><a href="index.html">Start</a></nav>
<main>
  <section>
    <article><h2>Nowy wpis</h2><p>Treść artykułu...</p></article>
  </section>
  <aside><p>Polecane linki</p></aside>
</main>
<footer><p>Autor: Jan Kowalski</p></footer>`,
        codeResult: "Bez CSS wszystkie sekcje układają się jedna pod drugą od góry do dołu na całą szerokość okna. Sama semantyka nie tworzy kolumn — żeby <aside> stanęło obok <section>, trzeba dopiero użyć Flexboxa lub Grida w pliku CSS."
    },
    "html-div-span-13": {
        id: "html-div-span-13",
        number: 13,
        title: "div i span",
        description: "Odróżnisz neutralny kontener blokowy (div) od liniowego (span) i poznasz ich zastosowanie.",
        explanation: "Zarówno <div>, jak i <span> nie mają żadnego znaczenia semantycznego — używasz ich dopiero wtedy, gdy żaden semantyczny znacznik (<section>, <article>, <strong> itp.) nie pasuje, a potrzebujesz grupy do ostylowania w CSS lub uchwycenia w JS. <div> jest elementem blokowym (zaczyna się w nowej linii i zajmuje całą dostępną szerokość), natomiast <span> jest liniowy (obejmuje tylko wycinek tekstu w środku linii i nie łamie wiersza).",
        codeExample: `<div id="karta">
  <p>Cena promocyjna: <span class="cena">99 zł</span> (brutto)</p>
</div>`,
        codeResult: "Cały blok #karta zajmuje pełną szerokość okna. W środku tekst „Cena promocyjna: 99 zł (brutto)” wyświetla się ciągle w jednej linii — użycie <span> nie przeniosło ceny do nowego wiersza, ale pozwala jej nadać w CSS np. inny kolor lub pogrubienie."
    },
    "html-form-14": {
        id: "html-form-14",
        number: 14,
        title: "Element form",
        description: "Poznasz działanie kontenera formularza oraz różnicę między metodami GET i POST.",
        explanation: "Atrybut action wskazuje plik lub adres (np. skrypt PHP), który odbierze wysłane dane, a method określa sposób wysyłki. Metoda GET dopisuje dane jawnie do adresu URL (np. ?q=css) — używa się jej do wyszukiwarek i filtrów, bo taki link można skopiować. Metoda POST ukrywa dane w ciele żądania HTTP — jest obowiązkowa przy hasłach, logowaniu, dużych tekstach i wysyłaniu plików.",
        codeExample: `<form action="szukaj.php" method="get">
  <input type="text" name="q" placeholder="Wpisz hasło">
  <input type="submit" value="Szukaj">
</form>`,
        codeResult: "Na stronie widać pole tekstowe i przycisk „Szukaj”. Po wpisaniu słowa „css” i kliknięciu przycisku przeglądarka próbuje otworzyć adres szukaj.php?q=css. Bez atrybutu name=\"q\" na polu tekstowym dane w ogóle by się nie wysłały!"
    },
    "html-pola-tekstowe-15": {
        id: "html-pola-tekstowe-15",
        number: 15,
        title: "Pola tekstowe i label",
        description: "Nauczysz się tworzyć dostępne i poprawnie nazwane pola formularza.",
        explanation: "Każde pole formularza powinno być połączone ze swoim opisem <label> — robimy to przez dopasowanie atrybutu for w <label> do atrybutu id w <input>. Dzięki temu kliknięcie napisu przenosi kursor do pola, a czytniki ekranu wiedzą, czego dotyczy input. Pamiętaj o różnicy między id (służy do label, CSS i JS) a name (nazwa klucza wysyłanego na serwer). Atrybut placeholder to tylko szara podpowiedź, która nie zastępuje <label>.",
        codeExample: `<label for="imie">Imię:</label>
<input type="text" id="imie" name="imie" placeholder="np. Anna">
<br>
<label for="haslo">Hasło:</label>
<input type="password" id="haslo" name="haslo">`,
        codeResult: "Wyświetlają się dwa podpisane pola. Pierwsze pokazuje szary napis „np. Anna”, który znika po wpisaniu własnego tekstu. Drugie (type=\"password\") ukrywa wpisywane znaki jako kropki lub gwiazdki. Kliknięcie samego słowa „Imię:” automatycznie ustawia kursor w pierwszym polu."
    },
    "html-przyciski-16": {
        id: "html-przyciski-16",
        number: 16,
        title: "Przyciski",
        description: "Odróżnisz działanie przycisków submit, reset i button wewnątrz formularza.",
        explanation: "To klasyczna pułapka na egzaminie INF.03: zwykły znacznik <button> umieszczony wewnątrz <form> ma DOMYŚLNIE typ submit! Jeśli chcesz podpiąć do niego skrypt JavaScript, który np. liczy cenę bez przeładowania strony, musisz jawnie ustawić type=\"button\". Przycisk submit wysyła cały formularz, a reset przywraca wszystkie pola do wartości początkowych (czyści to, co wpisał użytkownik).",
        codeExample: `<form>
  <input type="text" name="miasto" value="Gliwice">
  <button type="submit">Wyślij</button>
  <button type="reset">Wyczyść</button>
  <button type="button">Policz (JS)</button>
</form>`,
        codeResult: "Widać pole z wpisanym słowem „Gliwice” i trzy przyciski. Po zmianie tekstu na „Katowice” przycisk „Wyczyść” przywraca „Gliwice”. „Wyślij” przeładowuje stronę z danymi, a „Policz (JS)” sam z siebie nie robi nic — czeka na podpięcie zdarzenia w JavaScript."
    },
    "html-radio-checkbox-17": {
        id: "html-radio-checkbox-17",
        number: 17,
        title: "radio i checkbox",
        description: "Nauczysz się tworzyć grupy jednokrotnego wyboru oraz niezależne pola wielokrotnego wyboru.",
        explanation: "Pola typu radio (kółka) pozwalają wybrać dokładnie jedną opcję z grupy — żeby przeglądarka wiedziała, że należą do jednej grupy, muszą mieć IDENTYCZNY atrybut name (różnić się powinien atrybut value). Pola checkbox (kwadraciki) są niezależne i użytkownik może zaznaczyć ich dowolną liczbę. Atrybut checked ustawia opcję domyślnie zaznaczoną przy załadowaniu strony.",
        codeExample: `<label><input type="radio" name="platnosc" value="karta" checked> Karta</label>
<label><input type="radio" name="platnosc" value="gotowka"> Gotówka</label>
<br>
<label><input type="checkbox" name="regulamin" required> Akceptuję regulamin</label>`,
        codeResult: "Na początku zaznaczone jest kółko przy napisie „Karta”. Gdy klikniesz „Gotówka”, kółko przy „Karcie” automatycznie się odznacza. Kwadracik „Akceptuję regulamin” działa niezależnie — możesz go zaznaczyć i odznaczyć w dowolnym momencie."
    },
    "html-select-textarea-18": {
        id: "html-select-textarea-18",
        number: 18,
        title: "select i textarea",
        description: "Poznasz listy rozwijane oraz pola do wpisywania dłuższych, wielowierszowych tekstów.",
        explanation: "Lista rozwijana <select> składa się z opcji <option>. Wartość widoczna dla użytkownika siedzi między tagami <option>...</option>, a wartość faktycznie wysyłana do skryptu/serwera to atrybut value. Atrybut selected ustawia domyślny wybór. Do dłuższych opisów (np. komentarz, adres) służy <textarea> — uwaga: w przeciwieństwie do <input>, <textarea> ma znacznik zamykający, a domyślny tekst wpisuje się w środku, nie w value!",
        codeExample: `<label for="kurs">Wybierz kurs:</label>
<select id="kurs" name="kurs">
  <option value="h">HTML5</option>
  <option value="c" selected>CSS3</option>
  <option value="j">JavaScript</option>
</select>
<br>
<textarea name="uwagi" rows="3" cols="30">Brak uwag</textarea>`,
        codeResult: "Widać listę rozwijaną z domyślnie wybraną opcją „CSS3” (po wysłaniu trafi do odbiorcy wartość \"c\"). Pod spodem znajduje się duże pole tekstowe wysokie na 3 wiersze i szerokie na ok. 30 znaków z domyślnym tekstem „Brak uwag”."
    },
    "html-fieldset-19": {
        id: "html-fieldset-19",
        number: 19,
        title: "Grupowanie pól",
        description: "Nauczysz się wizualnie i logicznie grupować powiązane kontrolki formularza.",
        explanation: "Znacznik <fieldset> grupuje powiązane pola w jedną ramkę, a umieszczony bezpośrednio jako pierwsze dziecko <legend> nadaje tej grupie tytuł wtopiony w górną krawędź ramki. To świetny sposób na zwiększenie czytelności długich formularzy oraz kluczowy element dostępności — czytnik ekranu przeczyta użytkownikowi kontekst (np. „Dane dostawy — Miasto”).",
        codeExample: `<fieldset>
  <legend>Dane kontaktowe</legend>
  <label for="tel">Telefon:</label>
  <input type="tel" id="tel" name="tel">
</fieldset>`,
        codeResult: "Przeglądarka rysuje cienką prostokątną ramkę wokół pola „Telefon:”. Na górnej krawędzi tej ramki wkomponowany jest tytuł „Dane kontaktowe”."
    },
    "html-typy-input-20": {
        id: "html-typy-input-20",
        number: 20,
        title: "Inne typy input",
        description: "Poznasz nowoczesne kontrolki HTML5: datę, kolor, suwak, plik oraz pole ukryte.",
        explanation: "HTML5 wprowadził specjalistyczne typy <input>, które przeglądarka renderuje jako gotowe widżety (np. kalendarz dla date, próbnik kolorów dla color). Typ range tworzy suwak z zakresem min i max, a file przycisk do dołączania plików (pamiętaj, że przy wysyłaniu plików formularz musi mieć method=\"post\" i enctype=\"multipart/form-data\"). Typ hidden jest całkowicie niewidoczny dla użytkownika, ale przesyła np. ID rekordu w formularzu.",
        codeExample: `<input type="date" name="data">
<input type="color" name="kolor" value="#2563eb">
<input type="range" name="poziom" min="0" max="10" value="5">
<input type="file" name="plik">
<input type="hidden" name="userId" value="42">`,
        codeResult: "Na stronie pojawiają się kolejno: pole z kalendarzem do wyboru daty, niebieski kwadracik otwierający wybór koloru, poziomy suwak ustawiony w połowie oraz przycisk „Wybierz plik”. Pole hidden z wartością 42 jest niewidoczne."
    },
    "html-required-21": {
        id: "html-required-21",
        number: 21,
        title: "Wymagane pola i typy",
        description: "Dowiesz się, jak włączyć wbudowaną walidację przeglądarki bez pisania JavaScript.",
        explanation: "Atrybut logiczny required blokuje wysłanie formularza, jeśli pole jest puste. W połączeniu z typami takimi jak email, url czy number przeglądarka sama sprawdzi, czy użytkownik wpisał np. znak @ w adresie e-mail albo czy nie wpisał liter w polu liczbowym. Pamiętaj, że walidacja HTML5 chroni przed pomyłkami użytkownika, ale nie zastępuje sprawdzania danych po stronie serwera (PHP/Node).",
        codeExample: `<form>
  <label for="mail">E-mail:</label>
  <input type="email" id="mail" name="mail" required>
  <button type="submit">Wyślij</button>
</form>`,
        codeResult: "Jeśli klikniesz „Wyślij” przy pustym polu, przeglądarka wyświetli dymek „Wypełnij to pole”. Jeśli wpiszesz „jan.kowalski” bez znaku @ i domeny, pojawi się komunikat o niepoprawnym adresie e-mail i formularz nie zostanie wysłany."
    },
    "html-limity-22": {
        id: "html-limity-22",
        number: 22,
        title: "Limity wartości",
        description: "Nauczysz się ograniczać zakresy liczb (min/max) oraz długość wpisywanego tekstu (minlength/maxlength).",
        explanation: "To częsta pomyłka: atrybuty min i max (oraz step) służą do ograniczania WARTOŚCI pól liczbowych, dat i suwaków. Jeśli chcesz ograniczyć LICZBĘ ZNAKÓW w polu tekstowym lub haśle, musisz użyć minlength i maxlength. Atrybut maxlength twardo blokuje wpisywanie kolejnych liter, a minlength, min i max sprawdzane są dopiero w momencie kliknięcia submit.",
        codeExample: `<label>Wiek (1–120): <input type="number" min="1" max="120"></label>
<br>
<label>Kod (3–6 znaków): <input type="text" minlength="3" maxlength="6"></label>`,
        codeResult: "W polu wieku wpisanie wartości 150 pozwoli ją zobaczyć, ale przy wysyłaniu przeglądarka zablokuje formularz komunikatem o wartości maksymalnej 120. W polu kodu nie da się fizycznie wpisać 7. znaku."
    },
    "html-pattern-23": {
        id: "html-pattern-23",
        number: 23,
        title: "Atrybut pattern",
        description: "Poznasz sprawdzanie dokładnego formatu tekstu za pomocą wyrażeń regularnych.",
        explanation: "Atrybut pattern przyjmuje wyrażenie regularne (regex), do którego musi pasować CAŁA wartość wpisana w polu (np. [0-9]{2}-[0-9]{3} dla polskiego kodu pocztowego). Ważna pułapka: pattern nie uruchamia się dla pustego pola, więc prawie zawsze łącz go z required. Atrybut title zawiera podpowiedź, którą przeglądarka doklei do komunikatu błędu.",
        codeExample: `<form>
  <label for="kod">Kod pocztowy:</label>
  <input id="kod" name="kod" pattern="[0-9]{2}-[0-9]{3}" title="Użyj formatu 00-000" required>
  <button type="submit">OK</button>
</form>`,
        codeResult: "Wpisanie „44-100” przechodzi walidację bez problemu. Wpisanie „44100” (bez myślnika) lub „ab-cde” zatrzymuje wysyłanie i pokazuje dymek przeglądarki z Twoją wskazówką „Użyj formatu 00-000”."
    },
    "html-audio-video-24": {
        id: "html-audio-video-24",
        number: 24,
        title: "Audio i wideo",
        description: "Nauczysz się osadzać pliki dźwiękowe i wideo za pomocą natywnych odtwarzaczy HTML5.",
        explanation: "Znaczniki <video> i <audio> wymagają atrybutu controls — bez niego użytkownik nie zobaczy przycisków Play/Pauza ani suwaka głośności! Wewnątrz umieszcza się <source> z atrybutami src i type (można podać kilka formatów jako zapasowe), a na końcu zwykły tekst, który zobaczy bardzo stara przeglądarka. Przydatne dodatkowe atrybuty to poster (miniaturka wideo), loop (zapętlenie) oraz muted (wyciszenie, wymagane przy autoplay).",
        codeExample: `<video controls width="320" poster="okladka.jpg">
  <source src="film.mp4" type="video/mp4">
  Twoja przeglądarka nie obsługuje znacznika video.
</video>
<br>
<audio controls>
  <source src="dzwiek.mp3" type="audio/mpeg">
</audio>`,
        codeResult: "Na górze wyświetla się okno odtwarzacza wideo o szerokości 320 px z przyciskiem Play, paskiem postępu i regulacją głośności (przed kliknięciem widać obrazek okladka.jpg). Pod nim pojawia się poziomy pasek odtwarzacza dźwięku."
    },
    "html-iframe-25": {
        id: "html-iframe-25",
        number: 25,
        title: "Osadzanie przez iframe",
        description: "Dowiesz się, jak wstawić zewnętrzną stronę, mapę lub film do wnętrza własnego dokumentu.",
        explanation: "Znacznik <iframe> (inline frame) tworzy wewnątrz Twojej strony osobne okno przeglądarki wyświetlające inny dokument HTML (np. mapę Google lub film z YouTube). Z punktu widzenia dostępności (WCAG) i walidacji zawsze dodawaj atrybut title opisujący zawartość ramki. Niektóre serwisy blokują osadzanie w iframe nagłówkami bezpieczeństwa — wtedy w ramce zobaczysz komunikat o odmowie połączenia.",
        codeExample: `<iframe
  src="mapa.html"
  title="Interaktywna mapa dojazdu"
  width="400"
  height="250">
</iframe>`,
        codeResult: "W treści strony pojawia się wydzielony prostokąt o wymiarach 400×250 px z własną ramką (i ewentualnymi paskami przewijania), w środku którego ładuje się niezależny plik mapa.html."
    },
    "html-dostepnosc-26": {
        id: "html-dostepnosc-26",
        number: 26,
        title: "Dostępność (WCAG 2.0)",
        description: "Poznasz cztery zasady dostępności cyfrowej i konkretne wymagania, które pojawiają się na egzaminie.",
        explanation: "Standard WCAG 2.0 (poziomy A, AA i AAA) opiera się na 4 zasadach: Postrzegalność (np. alt dla obrazków, odpowiedni kontrast tekstu), Funkcjonalność (pełna obsługa z klawiatury bez myszy), Zrozumiałość (jasne etykiety <label> i lang=\"pl\") oraz Solidność (poprawny kod HTML bez błędów składniowych). Na INF.03 pytają o te 4 zasady oraz o to, jak poprawić dostępność obrazków i formularzy.",
        codeExample: `<html lang="pl">
<body>
  <img src="wykres.png" alt="Wzrost sprzedaży w maju o 20%">
  <label for="szukaj">Wyszukaj artykuł:</label>
  <input id="szukaj" type="search">
</body>
</html>`,
        codeResult: "Wizualnie strona wygląda normalnie, ale czytnik ekranu używany przez osobę niewidomą poprawnie dobiera polski głos (lang=\"pl\"), odczytuje sens wykresu z atrybutu alt oraz informuje, że aktywne pole służy do wyszukiwania artykułów."
    },
    "html-walidacja-w3c-27": {
        id: "html-walidacja-w3c-27",
        number: 27,
        title: "Walidacja strony (W3C)",
        description: "Nauczysz się korzystać z walidatora W3C i rozpoznawać najczęstsze błędy w kodzie HTML.",
        explanation: "Walidator validator.w3.org sprawdza, czy Twój plik HTML jest w 100% zgodny ze standardem. Na egzaminie INF.03 najczęstsze błędy to: krzyżowe (złe) zagnieżdżanie znaczników, powtórzone atrybuty id (id musi być unikalne na całej stronie!), brak alt w <img>, brak lang=\"pl\" w <html> lub niedomknięte znaczniki. Pamiętaj: przeglądarka często „wybacza” błędy i jakoś rysuje stronę, ale walidator bezlitośnie je wskaże.",
        codeExample: `<!-- BŁĄD: znaczniki zamykają się w złej kolejności -->
<p><strong>Ważny tekst</p></strong>

<!-- POPRAWNIE: zamykamy od środka na zewnątrz -->
<p><strong>Ważny tekst</strong></p>`,
        codeResult: "W przeglądarce oba zapisy mogą wyglądać tak samo, jednak walidator W3C dla pierwszego przykładu zgłosi błąd („End tag p seen, but there were open elements”), a drugi przejdzie test z wynikiem pozytywnym."
    },
    "html-seo-28": {
        id: "html-seo-28",
        number: 28,
        title: "HTML a pozycjonowanie (SEO)",
        description: "Dowiesz się, które znaczniki HTML bezpośrednio pomagają stronie być wyżej w wynikach wyszukiwania.",
        explanation: "Wyszukiwarki (np. Google) analizują strukturę HTML, aby zrozumieć, o czym jest strona. Największe znaczenie mają: unikalny i trafny <title>, zachęcający <meta name=\"description\">, jeden główny nagłówek <h1> ze słowem kluczowym, poprawna hierarchia h2–h3, atrybuty alt w obrazkach oraz czytelny tekst w linkach (lepiej „Cennik napraw” niż samo „Kliknij tutaj”).",
        codeExample: `<head>
  <title>Serwis laptopów Gliwice | TechFix</title>
  <meta name="description" content="Szybka naprawa laptopów i komputerów w Gliwicach.">
</head>
<body>
  <h1>Serwis laptopów w Gliwicach</h1>
  <a href="cennik.html">Zobacz cennik napraw</a>
</body>`,
        codeResult: "Na stronie widać nagłówek i link. W wynikach wyszukiwania Google pojawi się klikalny niebieski tytuł „Serwis laptopów Gliwice | TechFix”, a pod nim szary opis pobrany z metatagu description."
    }
};
