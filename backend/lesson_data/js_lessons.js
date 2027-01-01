export const jsLessons = {
    "js-skrypt-1": {
        id: "js-skrypt-1",
        number: 1,
        title: "Dołączanie skryptu",
        description: "Dowiesz się, gdzie i jak bezpiecznie podpinać plik JavaScript do strony HTML.",
        explanation: "Kod JavaScript najwygodniej trzymać w osobnym pliku app.js i podpiąć go w sekcji <head> za pomocą znacznika <script src=\"app.js\" defer></script>. Atrybut defer jest kluczowy — sprawia, że skrypt pobierze się w tle, ale uruchomi dopiero wtedy, gdy przeglądarka zbuduje cały dokument HTML (dzięki temu document.getElementById nie zwróci null). Komentarze jednoliniowe tworzysz przez //, a wieloliniowe przez /* ... */.",
        codeExample: `// w sekcji head pliku HTML:
// <script src="app.js" defer></script>

/* Komentarz opisujący
   działanie skryptu */
console.log("Skrypt działa poprawnie!");`,
        codeResult: "W głównym oknie strony nic się nie zmienia. Po otwarciu narzędzi deweloperskich (klawisz F12) i przejściu do zakładki Konsola (Console) zobaczysz wypisany napis: Skrypt działa poprawnie!"
    },
    "js-wejscie-wyjscie-2": {
        id: "js-wejscie-wyjscie-2",
        number: 2,
        title: "Wejście i wyjście",
        description: "Poznasz szybkie sposoby na komunikację z użytkownikiem i testowanie kodu (console.log, alert, prompt).",
        explanation: "console.log służy programiście do podglądania zmiennych i wyników bez przerywania działania strony. alert wyświetla wyskakujące okno z komunikatem, a prompt pozwala wpisać tekst w okienku dialogowym. Bardzo ważna pułapka na INF.03: prompt() ZAWSZE zwraca tekst (typ string), nawet jeśli użytkownik wpisze samą liczbę — jeśli chcesz coś dodać matematycznie, musisz go wcześniej przekonwertować przez Number().",
        codeExample: `const imie = prompt("Jak masz na imię?");
alert("Cześć, " + imie + "!");
console.log("Użytkownik wpisał:", imie);`,
        codeResult: "Przeglądarka najpierw zatrzymuje działanie i pyta o imię. Po wpisaniu np. „Ola” i kliknięciu OK pojawia się drugie okno dialogowe z napisem „Cześć, Ola!”, a w konsoli F12 zapisuje się: Użytkownik wpisał: Ola"
    },
    "js-zmienne-3": {
        id: "js-zmienne-3",
        number: 3,
        title: "Zmienne",
        description: "Odróżnisz const, let i starsze var oraz nauczysz się wybierać właściwe słowo kluczowe.",
        explanation: "W nowoczesnym JS zawsze zaczynaj od const — używaj go wszędzie tam, gdzie nie planujesz później podstawiać nowej wartości do zmiennej. Słowa let używaj tylko wtedy, gdy wartość ma się zmieniać (np. licznik w pętli albo suma). Słowo var pochodzi ze starszych wersji języka, ma problemy z zasięgiem blokowym i dziś powinno się go unikać.",
        codeExample: `const PI = 3.14;
let licznik = 1;
licznik = licznik + 1;
var staryZapis = "legacy";
console.log(PI, licznik, staryZapis);`,
        codeResult: "W konsoli pojawia się: 3.14 2 legacy\nGdybyś spróbował napisać w kolejnej linii PI = 3.15, przeglądarka rzuciłaby błąd TypeError: Assignment to constant variable."
    },
    "js-typy-4": {
        id: "js-typy-4",
        number: 4,
        title: "Typy i konwersje",
        description: "Nauczysz się rozpoznawać typy danych i zamieniać napisy z pól formularza na prawdziwe liczby.",
        explanation: "Do sprawdzenia typu służy operator typeof. Podstawowe typy proste to string (tekst), number (liczba) i boolean (true/false). Na egzaminie INF.03 często wpada pułapka z łączeniem napisu z liczbą: \"5\" + 2 daje \"52\" (konkatenacja!), a nie 7. Aby zamienić cały tekst na liczbę, użyj Number(); funkcja parseInt() wyciąga liczbę całkowitą z początku tekstu i ignoruje np. końcówkę \"px\".",
        codeExample: `console.log(typeof "5", typeof 5, typeof true);
console.log(parseInt("12px"), Number("12px"));
console.log("5" + 2, Number("5") + 2);`,
        codeResult: "Linia 1: string number boolean\nLinia 2: 12 NaN (Not a Number, bo Number wymaga czystej liczby)\nLinia 3: 52 7"
    },
    "js-arytmetyka-5": {
        id: "js-arytmetyka-5",
        number: 5,
        title: "Arytmetyka i przypisania",
        description: "Poznasz resztę z dzielenia (%), potęgowanie (**) oraz skrócone operatory przypisania.",
        explanation: "Oprócz zwykłych +, -, * i / kluczowy na egzaminach jest operator modulo (%), który zwraca resztę z dzielenia — dzięki x % 2 === 0 sprawdzasz, czy liczba jest parzysta. Operator ** podnosi do potęgi. Z kolei x++ zwiększa zmienną o 1, a x += 2 to wygodny skrót zamiast x = x + 2.",
        codeExample: `let x = 7;
console.log("Reszta z 7/2:", x % 2);
console.log("7 do kwadratu:", x ** 2);
x++;
x += 2;
console.log("Nowe x:", x);`,
        codeResult: "Reszta z 7/2: 1\n7 do kwadratu: 49\nNowe x: 10 (najpierw z 7 zrobiło się 8 przez x++, potem 10 przez x += 2)"
    },
    "js-porownania-6": {
        id: "js-porownania-6",
        number: 6,
        title: "Porównania i logika",
        description: "Odróżnisz luźne porównanie == od ścisłego === oraz zbudujesz warunki logiczne.",
        explanation: "Zawsze używaj potrójnego znaku równości (=== oraz !==), ponieważ sprawdza on zarówno wartość, jak i typ danych. Podwójne == próbuje po cichu zamieniać typy, co prowadzi do trudnych błędów (5 == \"5\" zwraca true!). Operatory logiczne to: && (I — oba warunki muszą być prawdziwe), || (LUB — wystarczy jeden prawdziwy) oraz ! (NIE — neguje wartość).",
        codeExample: `console.log(5 == "5", 5 === "5");
console.log(3 > 1 && 2 > 5);
console.log(3 > 1 || 2 > 5);
console.log(!true);`,
        codeResult: "Linia 1: true false\nLinia 2: false (drugi warunek jest fałszywy)\nLinia 3: true (pierwszy warunek wystarcza)\nLinia 4: false"
    },
    "js-if-7": {
        id: "js-if-7",
        number: 7,
        title: "Instrukcja if",
        description: "Poznasz sterowanie przepływem programu w zależności od spełnionego warunku.",
        explanation: "Bloki if, else if i else sprawdzane są zawsze od góry do dołu. Gdy tylko jeden z warunków okaże się prawdziwy (true), jego blok się wykonuje, a cała reszta jest pomijana. Pamiętaj o kolejności progów — jeśli sprawdzasz punkty, zawsze idź od najwyższego (>= 90), potem niższy (>= 50), a na końcu else dla wszystkich pozostałych.",
        codeExample: `const pkt = 75;
if (pkt >= 90) {
  console.log("bardzo dobrze");
} else if (pkt >= 50) {
  console.log("zdane");
} else {
  console.log("niezdane");
}`,
        codeResult: "W konsoli pojawia się: zdane\n(Warunek pkt >= 90 był fałszywy, więc JS sprawdził pkt >= 50 — to była prawda i dalej już nie sprawdzał)."
    },
    "js-switch-8": {
        id: "js-switch-8",
        number: 8,
        title: "switch i operator ?:",
        description: "Nauczysz się czytelnie sprawdzać wiele konkretnych wartości oraz używać krótkiego warunku trójargumentowego.",
        explanation: "Instrukcja switch porównuje zmienną za pomocą ścisłego === do kolejnych przypadków case. Kluczowa zasada: na końcu każdego case musisz postawić break, inaczej kod „spadnie” i wykona również kolejne przypadki poniżej! Do prostych przypisań „albo to, albo tamto” świetnie sprawdza się operator trójargumentowy: warunek ? jeśliPrawda : jeśliFałsz.",
        codeExample: `const dzien = 2;
switch (dzien) {
  case 1: console.log("poniedziałek"); break;
  case 2: console.log("wtorek"); break;
  default: console.log("inny dzień");
}
const status = dzien <= 5 ? "roboczy" : "weekend";
console.log(status);`,
        codeResult: "wtorek\nroboczy"
    },
    "js-for-9": {
        id: "js-for-9",
        number: 9,
        title: "Pętla for",
        description: "Poznasz klasyczną pętlę z licznikiem idealną do znanej liczby powtórzeń.",
        explanation: "Nagłówek pętli for składa się z trzech części oddzielonych średnikami: start (let i = 1), warunek trwania (i <= 3) oraz krok po każdym obrocie (i++). Pętla kończy się w momencie, gdy warunek zwróci false. Upewnij się, że krok zmierza w stronę zakończenia warunku — w przeciwnym razie zawiesisz kartę przeglądarki nieskończoną pętlą.",
        codeExample: `for (let i = 1; i <= 3; i++) {
  console.log("Obieg numer:", i);
}`,
        codeResult: "Obieg numer: 1\nObieg numer: 2\nObieg numer: 3"
    },
    "js-while-10": {
        id: "js-while-10",
        number: 10,
        title: "while i do...while",
        description: "Odróżnisz pętlę sprawdzającą warunek przed startem od tej, która zawsze wykona się raz.",
        explanation: "Pętli while używasz, gdy nie wiesz z góry, ile razy kod się powtórzy (np. aż użytkownik poda poprawne hasło). Jeśli warunek od początku jest fałszywy, while nie wykona się ani razu. Pętla do...while sprawdza warunek dopiero na końcu klamry, dlatego jej wnętrze wykona się zawsze co najmniej jeden raz.",
        codeExample: `let i = 3;
while (i > 0) {
  console.log("Odliczanie:", i);
  i--;
}
do {
  console.log("Wykona się raz mimo i === 0");
} while (i > 0);`,
        codeResult: "Odliczanie: 3\nOdliczanie: 2\nOdliczanie: 1\nWykona się raz mimo i === 0"
    },
    "js-break-continue-11": {
        id: "js-break-continue-11",
        number: 11,
        title: "break i continue",
        description: "Nauczysz się przeskakiwać wybrane obiegi pętli lub natychmiast ją kończyć.",
        explanation: "Instrukcja continue przerywa tylko bieżący obrót pętli i natychmiast przeskakuje do następnego (np. pominięcie elementu, którego nie chcemy wypisywać). Instrukcja break całkowicie zabija pętlę i program idzie do kodu znajdującego się pod nią (np. gdy już znaleźliśmy szukany element w tablicy).",
        codeExample: `for (let i = 1; i <= 6; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}`,
        codeResult: "1\n3\n4\n(Dwójka została pominięta przez continue, a przy piątce cała pętla została przerwana przez break, więc 5 i 6 już się nie pojawiły)."
    },
    "js-funkcje-12": {
        id: "js-funkcje-12",
        number: 12,
        title: "Funkcje",
        description: "Poznasz deklarowanie własnych funkcji, przekazywanie parametrów i zwracanie wyniku przez return.",
        explanation: "Funkcja pozwala zamknąć fragment logiki pod czytelną nazwą i wywoływać go wielokrotnie. Parametry (a, b) to dane wejściowe. Słowo kluczowe return oddaje wynik do miejsca wywołania i NATYCHMIAST kończy działanie funkcji (wszystko napisane w funkcji pod return jest ignorowane). Brak return oznacza, że funkcja zwraca undefined.",
        codeExample: `function poleProstokata(a, b) {
  return a * b;
}
const wynik = poleProstokata(3, 4);
console.log("Pole wynosi:", wynik);`,
        codeResult: "Pole wynosi: 12"
    },
    "js-strzalkowe-13": {
        id: "js-strzalkowe-13",
        number: 13,
        title: "Funkcje strzałkowe",
        description: "Nauczysz się nowoczesnego, zwięzłego zapisu funkcji używanego przy zdarzeniach i tablicach.",
        explanation: "Funkcje strzałkowe (arrow functions) są znacznie krótsze, szczególnie jako argumenty w addEventListener, map czy filter. Jeśli ciało funkcji to jedno wyrażenie bez nawiasów klamrowych, wynik zwraca się automatycznie (nie trzeba pisać return). Gdy funkcja przyjmuje dokładnie jeden parametr, nawiasy okrągłe wokół niego są opcjonalne.",
        codeExample: `const kwadrat = x => x * x;
const suma = (a, b) => a + b;
console.log(kwadrat(5), suma(2, 3));`,
        codeResult: "25 5"
    },
    "js-zasieg-14": {
        id: "js-zasieg-14",
        number: 14,
        title: "Zasięg zmiennych",
        description: "Dowiesz się, w którym miejscu programu dana zmienna istnieje, a gdzie jest niedostępna.",
        explanation: "Zmienne utworzone za pomocą let i const mają zasięg blokowy — żyją wyłącznie wewnątrz najbliższych nawiasów klamrowych {} (funkcji, if, pętli), w których powstały. Próba ich użycia poza tym blokiem kończy się błędem ReferenceError (lub typeof zwraca \"undefined\"). Zmienna globalna zadeklarowana poza wszelkimi klamrami jest widoczna w całym pliku.",
        codeExample: `const globalna = "Widoczna wszędzie";
if (true) {
  const lokalna = "Tylko w tym if";
  console.log(globalna, "|", lokalna);
}
console.log(typeof lokalna);`,
        codeResult: "Widoczna wszędzie | Tylko w tym if\nundefined (po wyjściu poza klamrę if zmienna lokalna przestaje istnieć)."
    },
    "js-napisy-15": {
        id: "js-napisy-15",
        number: 15,
        title: "Napisy",
        description: "Poznasz najważniejsze właściwości i metody do wycinania, zamiany oraz dzielenia tekstu.",
        explanation: "W JavaScript napisy (stringi) są niemutowalne — żadna metoda nie zmienia oryginału, tylko zwraca nowy tekst! Indeksy znaków zawsze liczymy od 0. Metoda slice wycina fragment, replace zamienia pierwsze wystąpienie (replaceAll wszystkie), split tnie napis na tablicę po podanym separatorze, a indexOf szuka pozycji tekstu (zwraca -1, gdy go nie ma).",
        codeExample: `const s = "Ala ma kota";
console.log(s.length, s.slice(0, 3));
console.log(s.replace("kota", "psa"));
console.log(s.split(" "));
console.log(s.toUpperCase(), s.indexOf("ma"));`,
        codeResult: "11 Ala\nAla ma psa\n[ 'Ala', 'ma', 'kota' ]\nALA MA KOTA 4"
    },
    "js-math-16": {
        id: "js-math-16",
        number: 16,
        title: "Liczby i Math",
        description: "Nauczysz się zaokrąglać liczby, formatować grosze oraz losować liczby całkowite z przedziału.",
        explanation: "Obiekt Math zawiera gotowe metody matematyczne: round (standardowe zaokrąglenie), floor (zawsze w dół) i ceil (zawsze w górę). Do wyświetlania cen przydaje się toFixed(2), ale pamiętaj, że zwraca ono napis! Wzór na wylosowanie liczby całkowitej od 1 do N na INF.03 to zawsze: Math.floor(Math.random() * N) + 1.",
        codeExample: `console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1));
console.log((3.14159).toFixed(2));
const kostka = Math.floor(Math.random() * 6) + 1;
console.log("Wylosowano 1–6:", kostka >= 1 && kostka <= 6);`,
        codeResult: "3 2 3\n3.14\nWylosowano 1–6: true (kostka za każdym uruchomieniem przyjmie liczbę całkowitą z zakresu od 1 do 6)."
    },
    "js-tablice-17": {
        id: "js-tablice-17",
        number: 17,
        title: "Tablice",
        description: "Poznasz tworzenie list wartości, odczytywanie indeksów oraz wygodne przechodzenie po elementach.",
        explanation: "Tablica przechowuje uporządkowaną listę wartości w nawiasach kwadratowych []. Numerowanie zawsze startuje od zera, więc pierwszy element to t[0], a ostatni to t[t.length - 1]. Do samego odczytywania wszystkich wartości bez potrzeby używania numeru indeksu najczytelniejsza jest pętla for...of.",
        codeExample: `const liczby = [10, 20, 30];
console.log("Pierwszy:", liczby[0], "Ostatni:", liczby[liczby.length - 1]);
for (const x of liczby) {
  console.log("Element:", x);
}`,
        codeResult: "Pierwszy: 10 Ostatni: 30\nElement: 10\nElement: 20\nElement: 30"
    },
    "js-zmiana-tablicy-18": {
        id: "js-zmiana-tablicy-18",
        number: 18,
        title: "Zmiana tablicy",
        description: "Nauczysz się dodawać, usuwać i podmieniać elementy w istniejącej tablicy.",
        explanation: "Metody push() i pop() dodają/usuwają element na końcu tablicy (najbardziej wydajne). unshift() i shift() robią dokładnie to samo na początku. Jeśli musisz usunąć lub podmienić coś w środku, użyj splice(indeksStartowy, ileUsunąć, coWstawić).",
        codeExample: `const t = [2, 3];
t.push(4);
t.unshift(1);
t.pop();
t.shift();
t.splice(1, 1, 9);
console.log(t);`,
        codeResult: "[ 2, 9 ]\n(Krok po kroku: [2,3] -> [2,3,4] -> [1,2,3,4] -> [1,2,3] -> [2,3] -> podmiana indeksu 1 na 9 -> [2,9])."
    },
    "js-metody-tablic-19": {
        id: "js-metody-tablic-19",
        number: 19,
        title: "forEach, map i filter",
        description: "Poznasz nowoczesne metody tablicowe zastępujące klasyczne pętle.",
        explanation: "forEach tylko przechodzi po elementach i wykonuje akcję (nic nie zwraca). map zawsze tworzy nową tablicę o tej samej długości, przekształcając każdy element (np. mnożąc ceny). filter również zwraca nową tablicę, ale zatrzymuje wyłącznie te elementy, dla których warunek zwrócił true.",
        codeExample: `const t = [1, 2, 3];
t.forEach(x => console.log("Element:", x));
console.log("Podwojone:", t.map(x => x * 2));
console.log("Większe od 1:", t.filter(x => x > 1));`,
        codeResult: "Element: 1\nElement: 2\nElement: 3\nPodwojone: [ 2, 4, 6 ]\nWiększe od 1: [ 2, 3 ]"
    },
    "js-obiekty-20": {
        id: "js-obiekty-20",
        number: 20,
        title: "Obiekty",
        description: "Dowiesz się, jak grupować powiązane dane i funkcje w jednym obiekcie za pomocą par klucz: wartość.",
        explanation: "Obiekt opisuje konkretną rzecz (np. ucznia, samochód, produkt). Do jego właściwości odwołujesz się kropką (uczen.imie). Funkcja zapisana wewnątrz obiektu to metoda — wewnątrz niej słowo kluczowe this wskazuje na sam obiekt, pozwalając odczytać jego pozostałe właściwości.",
        codeExample: `const uczen = {
  imie: "Ola",
  wiek: 17,
  przedstawSie() {
    return this.imie + ", lat " + this.wiek;
  }
};
console.log(uczen.przedstawSie());`,
        codeResult: "Ola, lat 17"
    },
    "js-tablice-obiektow-21": {
        id: "js-tablice-obiektow-21",
        number: 21,
        title: "Tablice obiektów",
        description: "Nauczysz się pracować ze strukturą danych identyczną jak listy rekordów z bazy lub API.",
        explanation: "W prawdziwych aplikacjach (np. sklep internetowy, lista pytań do quizu) dane niemal zawsze przychodzą jako tablica obiektów. Każdy element w pętli for...of jest osobnym obiektem, więc możesz sięgać po jego pola przez p.nazwa czy p.cena.",
        codeExample: `const produkty = [
  { nazwa: "Mysz", cena: 50 },
  { nazwa: "Monitor", cena: 700 }
];
for (const p of produkty) {
  console.log(\`\${p.nazwa}: \${p.cena} zł\`);
}`,
        codeResult: "Mysz: 50 zł\nMonitor: 700 zł"
    },
    "js-suma-22": {
        id: "js-suma-22",
        number: 22,
        title: "Algorytm sumowania",
        description: "Poznasz podstawowy wzorzec obliczania sumy wszystkich liczb w tablicy.",
        explanation: "To jeden z fundamentalnych algorytmów egzaminacyjnych. Zawsze inicjuj zmienną suma wartością 0 (element neutralny dodawania) PRZED pętlą. Następnie w każdym obiegu dodawaj do niej bieżący element tablicy. Po zakończeniu pętli możesz łatwo policzyć średnią, dzieląc suma / t.length.",
        codeExample: `const ceny = [4, 8, 3];
let suma = 0;
for (const x of ceny) {
  suma += x;
}
console.log("Suma:", suma, "Średnia:", suma / ceny.length);`,
        codeResult: "Suma: 15 Średnia: 5"
    },
    "js-maksimum-23": {
        id: "js-maksimum-23",
        number: 23,
        title: "Algorytm maksimum",
        description: "Nauczysz się bezpiecznie wyznaczać największą wartość w tablicy (również dla liczb ujemnych).",
        explanation: "Klasyczny błąd na egzaminach to ustawienie let max = 0 przed pętlą — jeśli w tablicy są same liczby ujemne, program błędnie zwróci 0 zamiast np. -1! Zawsze przyjmuj pierwszy element tablicy (t[0]) za tymczasowe maksimum i sprawdzaj pozostałe od indeksu 1.",
        codeExample: `const t = [-4, -1, -9];
let max = t[0];
for (let i = 1; i < t.length; i++) {
  if (t[i] > max) {
    max = t[i];
  }
}
console.log("Największa liczba:", max);`,
        codeResult: "Największa liczba: -1"
    },
    "js-wyszukiwanie-24": {
        id: "js-wyszukiwanie-24",
        number: 24,
        title: "Wyszukiwanie liniowe",
        description: "Poznasz wyszukiwanie indeksu zadanego elementu w tablicy krok po kroku.",
        explanation: "Wyszukiwanie liniowe przegląda elementy od początku. Gdy trafi na dokładne dopasowanie (===), natychmiast kończy funkcję przez return i. Jeśli pętla przejrzy całą tablicę i nic nie znajdzie, zwraca standardową wartość -1 (brak elementu).",
        codeExample: `function szukaj(t, cel) {
  for (let i = 0; i < t.length; i++) {
    if (t[i] === cel) return i;
  }
  return -1;
}
console.log(szukaj([5, 7, 9], 9), szukaj([5, 7, 9], 1));`,
        codeResult: "2 -1 (Liczba 9 siedzi pod indeksem 2, a liczby 1 nie ma w tablicy)."
    },
    "js-babelkowe-25": {
        id: "js-babelkowe-25",
        number: 25,
        title: "Sortowanie bąbelkowe",
        description: "Nauczysz się ręcznie sortować tablicę przez porównywanie i zamianę sąsiadów.",
        explanation: "W każdym przebiegu zewnętrznej pętli największa z nieposortowanych liczb „wypływa” jak bąbelek na sam koniec tablicy. Do zamiany dwóch sąsiadów w nowoczesnym JS najlepiej użyć destrukturyzacji [a, b] = [b, a] zamiast dodatkowej zmiennej tymczasowej temp.",
        codeExample: `const t = [5, 2, 4, 1];
for (let i = 0; i < t.length - 1; i++) {
  for (let j = 0; j < t.length - 1 - i; j++) {
    if (t[j] > t[j + 1]) {
      [t[j], t[j + 1]] = [t[j + 1], t[j]];
    }
  }
}
console.log(t);`,
        codeResult: "[ 1, 2, 4, 5 ]"
    },
    "js-pierwsze-26": {
        id: "js-pierwsze-26",
        number: 26,
        title: "Liczby pierwsze",
        description: "Dowiesz się, jak napisać szybki test sprawdzający, czy liczba jest pierwsza.",
        explanation: "Liczba pierwsza musi być większa od 1 (więc 0, 1 i liczby ujemne z góry dają false) i dzielić się bez reszty wyłącznie przez 1 i samą siebie. Nie trzeba szukać dzielników aż do n - 1 — wystarczy sprawdzać do pierwiastka z n (i * i <= n), bo większe dzielniki mają zawsze parę mniejszą od pierwiastka.",
        codeExample: `function czyPierwsza(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(czyPierwsza(13), czyPierwsza(9), czyPierwsza(1));`,
        codeResult: "true false false"
    },
    "js-euklides-27": {
        id: "js-euklides-27",
        number: 27,
        title: "Algorytm Euklidesa",
        description: "Poznasz klasyczny i bardzo szybki sposób wyznaczania największego wspólnego dzielnika (NWD).",
        explanation: "W wersji z dzieleniem modulo powtarzasz zamianę pary (a, b) na (b, a % b), dopóki b nie spadnie do zera. W chwili zakończenia pętli wartość w zmiennej a jest szukanym największym wspólnym dzielnikiem.",
        codeExample: `function nwd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
console.log("NWD(48, 18):", nwd(48, 18));`,
        codeResult: "NWD(48, 18): 6\n(Kroki: (48,18) -> (18,12) -> (12,6) -> (6,0))."
    },
    "js-silnia-28": {
        id: "js-silnia-28",
        number: 28,
        title: "Silnia",
        description: "Nauczysz się liczyć iloczyn kolejnych liczb naturalnych w pętli.",
        explanation: "Silnia n! to iloczyn liczb od 1 do n (przy czym z definicji 0! = 1). Ważna uwaga: w przeciwieństwie do sumowania, zmienną wynikową zaczynasz zawsze od 1 (gdybyś zaczął od 0, każde mnożenie dałoby zero).",
        codeExample: `function silnia(n) {
  let wynik = 1;
  for (let i = 2; i <= n; i++) {
    wynik *= i;
  }
  return wynik;
}
console.log("5! =", silnia(5), "0! =", silnia(0));`,
        codeResult: "5! = 120 0! = 1"
    },
    "js-palindrom-29": {
        id: "js-palindrom-29",
        number: 29,
        title: "Palindrom",
        description: "Poznasz sprawdzanie, czy napis czytany od przodu i od tyłu brzmi identycznie.",
        explanation: "Przed porównaniem warto oczyścić napis ze spacji (replaceAll) i zamienić wszystkie litery na małe (toLowerCase), aby np. „Kobyła ma mały bok” nie oblało testu przez wielką literę i spacje. Następnie odwracamy tekst przez ciąg metod: split(\"\").reverse().join(\"\").",
        codeExample: `function czyPalindrom(s) {
  const czysty = s.toLowerCase().replaceAll(" ", "");
  const odwrocony = czysty.split("").reverse().join("");
  return czysty === odwrocony;
}
console.log(czyPalindrom("Kobyła ma mały bok"), czyPalindrom("dom"));`,
        codeResult: "true false"
    },
    "js-wybieranie-30": {
        id: "js-wybieranie-30",
        number: 30,
        title: "Wybieranie elementów (DOM)",
        description: "Nauczysz się pobierać elementy ze strony HTML, aby móc je odczytywać lub zmieniać.",
        explanation: "document.getElementById(\"id\") jest najszybszy, gdy element ma unikalne id (bez znaku #). document.querySelector(\".klasa\") przyjmuje dowolny selektor CSS i zwraca PIERWSZY pasujący element. document.querySelectorAll zwraca listę (NodeList) wszystkich pasujących elementów.",
        codeExample: `// HTML: <h1 id="t">Tytuł</h1> <p class="a">A</p> <p class="a">B</p>
console.log(document.getElementById("t").textContent);
console.log(document.querySelector(".a").textContent);
console.log("Liczba .a:", document.querySelectorAll(".a").length);`,
        codeResult: "Tytuł\nA\nLiczba .a: 2"
    },
    "js-tresc-31": {
        id: "js-tresc-31",
        number: 31,
        title: "Zmiana treści",
        description: "Odróżnisz bezpieczne textContent od interpretującego znaczniki HTML innerHTML.",
        explanation: "textContent wstawia czysty tekst — jeśli wrzucisz tam \"<b>Hej</b>\", przeglądarka pokaże dosłownie te znaki bez pogrubienia. innerHTML parsuje tekst jako kod HTML i renderuje znaczniki. Ważna zasada bezpieczeństwa: danych wpisanych przez użytkownika NIGDY nie wstawiaj przez innerHTML (ryzyko ataku XSS) — zawsze używaj textContent.",
        codeExample: `// HTML: <p id="a"></p> <p id="b"></p>
document.querySelector("#a").textContent = "<b>Hej</b>";
document.querySelector("#b").innerHTML = "<b>Hej</b>";`,
        codeResult: "W akapicie #a użytkownik widzi dosłowny tekst: <b>Hej</b>\nW akapicie #b przeglądarka rozpoznaje znacznik i wyświetla pogrubione słowo: Hej"
    },
    "js-wyglad-32": {
        id: "js-wyglad-32",
        number: 32,
        title: "Zmiana wyglądu",
        description: "Poznasz bezpośrednią zmianę stylów przez .style oraz czystsze przełączanie klas przez classList.",
        explanation: "Gdy modyfikujesz pojedynczą właściwość przez element.style, nazwy z myślnikiem w CSS zamieniaj na camelCase (np. background-color -> backgroundColor). W prawdziwym kodzie jeszcze lepiej przygotować klasę w CSS i tylko ją dodawać/usuwać/przełączać za pomocą classList (add, remove, toggle).",
        codeExample: `// HTML: <div id="box">Tekst</div>
const box = document.getElementById("box");
box.style.backgroundColor = "yellow";
box.classList.add("aktywny");
box.classList.toggle("ukryty");
console.log(box.className);`,
        codeResult: "Element #box otrzymuje żółte tło. W konsoli wypisuje się: aktywny ukryty (ponieważ toggle dodał klasę ukryty, której wcześniej nie było)."
    },
    "js-atrybuty-33": {
        id: "js-atrybuty-33",
        number: 33,
        title: "Atrybuty elementów",
        description: "Nauczysz się odczytywać i podmieniać atrybuty takie jak src obrazka czy alt.",
        explanation: "Metody getAttribute() i setAttribute() działają na każdym atrybucie HTML. Najpopularniejsze atrybuty (src, alt, href, id, value) możesz też ustawiać bezpośrednio jak właściwości obiektu (np. foto.src = \"b.jpg\"), co jest krótsze i bardzo częste na zadaniach z galeriami zdjęć na INF.03.",
        codeExample: `// HTML: <img id="foto" src="a.jpg" alt="Kot">
const foto = document.getElementById("foto");
console.log("Stary alt:", foto.getAttribute("alt"));
foto.setAttribute("alt", "Pies");
foto.src = "b.jpg";`,
        codeResult: "W konsoli pojawia się: Stary alt: Kot\nNa stronie obrazek podmienia się na plik b.jpg, a jego tekst alternatywny w kodzie DOM zmienia się na „Pies”."
    },
    "js-tworzenie-34": {
        id: "js-tworzenie-34",
        number: 34,
        title: "Dodawanie i usuwanie elementów",
        description: "Poznasz dynamiczne budowanie nowych znaczników HTML i usuwanie ich z poziomu skryptu.",
        explanation: "Aby dodać nowy element do strony, musisz wykonać 3 kroki: utworzyć go (document.createElement), wypełnić treścią lub klasami, a następnie wpiąć do istniejącego rodzica (appendChild). Do usuwania służy prosta metoda element.remove().",
        codeExample: `// HTML: <ul id="lista"><li>Stary element</li></ul>
const lista = document.getElementById("lista");
const nowy = document.createElement("li");
nowy.textContent = "Nowy element";
lista.appendChild(nowy);
lista.firstElementChild.remove();`,
        codeResult: "Na początku do listy dopisuje się „Nowy element”, a następnie pierwszy element („Stary element”) zostaje usunięty. Ostatecznie na stronie widać listę z jedną pozycją: „Nowy element”."
    },
    "js-zdarzenia-35": {
        id: "js-zdarzenia-35",
        number: 35,
        title: "Podpinanie zdarzeń",
        description: "Dowiesz się, dlaczego addEventListener jest lepszy od onclick i jak reagować na kliknięcie.",
        explanation: "Metoda addEventListener pozwala podpiąć wiele niezależnych funkcji do tego samego zdarzenia na jednym przycisku. Starszy zapis btn.onclick = ... przy kolejnym przypisaniu nadpisuje poprzednią funkcję i pierwsza przestaje działać. Pamiętaj, by do addEventListener przekazywać funkcję (np. () => ...), a nie wywołanie funkcji z nawiasami.",
        codeExample: `// HTML: <button id="btn">Kliknij mnie</button>
const btn = document.getElementById("btn");
btn.addEventListener("click", () => console.log("Akcja A"));
btn.addEventListener("click", () => console.log("Akcja B"));`,
        codeResult: "Po każdym kliknięciu przycisku w konsoli pojawiają się kolejno obie wiadomości:\nAkcja A\nAkcja B"
    },
    "js-mysz-36": {
        id: "js-mysz-36",
        number: 36,
        title: "Zdarzenia myszy",
        description: "Poznasz obsługę najechania, zjechania kursorem oraz podwójnego kliknięcia.",
        explanation: "Oprócz podstawowego click często przydają się mouseover (kursor wchodzi nad element), mouseout (kursor opuszcza element) oraz dblclick (szybkie dwukrotne kliknięcie). Zawsze staraj się, aby efekty wizualne (jak zmiana koloru) miały swoją parę powrotną w mouseout.",
        codeExample: `// HTML: <div id="pole">Najedź tutaj</div>
const pole = document.getElementById("pole");
pole.addEventListener("mouseover", () => pole.style.color = "red");
pole.addEventListener("mouseout", () => pole.style.color = "black");
pole.addEventListener("dblclick", () => alert("Podwójne kliknięcie!"));`,
        codeResult: "Najechanie kursorem zmienia kolor napisu na czerwony, zjechanie przywraca czarny, a podwójne kliknięcie wyświetla okienko alert z komunikatem „Podwójne kliknięcie!”."
    },
    "js-klawiatura-37": {
        id: "js-klawiatura-37",
        number: 37,
        title: "Zdarzenia klawiatury",
        description: "Nauczysz się wykrywać konkretny klawisz wciśnięty przez użytkownika (np. Enter lub Escape).",
        explanation: "Zdarzenie keydown odpala się w momencie wciśnięcia klawisza, a keyup w momencie jego puszczenia. Przeglądarka automatycznie przekazuje do funkcji obiekt zdarzenia (często nazywany event lub e), w którym właściwość event.key przechowuje nazwę lub znak klawisza.",
        codeExample: `document.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    console.log("Zatwierdzono klawiszem Enter!");
  } else {
    console.log("Wciśnięto:", event.key);
  }
});`,
        codeResult: "Po naciśnięciu litery a w konsoli pojawia się: Wciśnięto: a\nPo naciśnięciu klawisza Enter pojawia się: Zatwierdzono klawiszem Enter!"
    },
    "js-odczyt-pol-38": {
        id: "js-odczyt-pol-38",
        number: 38,
        title: "Odczyt pól formularza",
        description: "Poznasz najczęstszą pułapkę kalkulatorów na INF.03 związaną z właściwością .value.",
        explanation: "Wartość odczytana z pola tekstowego lub liczbowego (element.value) jest ZAWSZE napisem (typ string) — nawet jeśli w HTML ustawiłeś type=\"number\"! Jeśli dodasz do siebie dwie takie wartości bez konwersji, zamiast 5 otrzymasz \"23\". Przed jakimikolwiek obliczeniami zamieniaj wartość przez Number() lub parseFloat().",
        codeExample: `// HTML: <input id="a" value="2"> <input id="b" value="3">
const a = document.getElementById("a").value;
const b = document.getElementById("b").value;
console.log("Bez konwersji:", a + b);
console.log("Z Number():", Number(a) + Number(b));`,
        codeResult: "Bez konwersji: 23\nZ Number(): 5"
    },
    "js-radio-checkbox-39": {
        id: "js-radio-checkbox-39",
        number: 39,
        title: "Odczyt radio i checkbox",
        description: "Nauczysz się sprawdzać, czy pole wyboru jest zaznaczone oraz którą opcję z grupy radio wybrano.",
        explanation: "Dla pól checkbox i radio stan zaznaczenia sprawdza się przez logiczną właściwość .checked (true/false), a nie .value. Jeśli masz grupę przycisków radio o tym samym name, najwygodniej znaleźć zaznaczony jednym selektorem: document.querySelector('input[name=\"p\"]:checked'). Zawsze sprawdź, czy nie zwrócił null (gdy użytkownik nic nie wybrał).",
        codeExample: `// HTML: <input type="radio" name="p" value="karta" checked>
//       <input type="checkbox" id="n">
const wybrane = document.querySelector('input[name="p"]:checked');
console.log("Płatność:", wybrane ? wybrane.value : "brak");
console.log("Newsletter:", document.getElementById("n").checked);`,
        codeResult: "Płatność: karta\nNewsletter: false"
    },
    "js-select-40": {
        id: "js-select-40",
        number: 40,
        title: "Odczyt select",
        description: "Poznasz pobieranie wartości oraz widocznej etykiety z listy rozwijanej.",
        explanation: "Na elemencie <select> właściwość .value zwraca atrybut value aktualnie wybranej opcji <option>. Jeśli potrzebujesz również widocznego tekstu (np. „CSS3” zamiast „c”), sięgasz do s.options[s.selectedIndex].text. Zmianę wyboru najlepiej nasłuchiwać zdarzeniem change.",
        codeExample: `// HTML: <select id="s"><option value="h">HTML</option><option value="c">CSS</option></select>
const s = document.getElementById("s");
s.addEventListener("change", () => {
  console.log("value:", s.value, "| tekst:", s.options[s.selectedIndex].text);
});`,
        codeResult: "W chwili przestawienia listy na „CSS” w konsoli pojawia się: value: c | tekst: CSS"
    },
    "js-submit-41": {
        id: "js-submit-41",
        number: 41,
        title: "Wysyłanie formularza",
        description: "Dowiesz się, jak przejąć wysłanie formularza i zatrzymać przeładowanie strony.",
        explanation: "Zdarzenie submit zawsze podpinamy na samym znaczniku <form>, a nie na przycisku. Domyślnie wysłanie formularza przeładowuje stronę (i kasuje efekty działania JS). Wywołanie event.preventDefault() w funkcji obsługi blokuje tę domyślną akcję i pozwala obsłużyć dane w pełni w JavaScript.",
        codeExample: `// HTML: <form id="f"><input id="x"><button type="submit">OK</button></form>
document.getElementById("f").addEventListener("submit", e => {
  e.preventDefault();
  console.log("Przechwycono:", document.getElementById("x").value);
});`,
        codeResult: "Po wpisaniu „abc” i kliknięciu OK (lub naciśnięciu Enter) strona NIE przeładowuje się, a w konsoli od razu pojawia się napis: Przechwycono: abc"
    },
    "js-walidacja-42": {
        id: "js-walidacja-42",
        number: 42,
        title: "Własna walidacja",
        description: "Nauczysz się ręcznie sprawdzać dane i wyświetlać czytelne komunikaty o błędach na stronie.",
        explanation: "Przed sprawdzaniem długości tekstu zawsze użyj .trim(), aby użytkownik nie oszukał formularza samymi spacjami. Zawsze najpierw wyczyść stary komunikat błędu (blad.textContent = \"\"), a dopiero gdy warunek nie jest spełniony, zatrzymaj wysyłanie (e.preventDefault()) i pokaż nową treść.",
        codeExample: `// HTML: <form id="f"><input id="login"><button>OK</button></form><p id="blad"></p>
document.getElementById("f").addEventListener("submit", e => {
  const login = document.getElementById("login").value.trim();
  const blad = document.getElementById("blad");
  blad.textContent = "";
  if (login.length < 3) {
    e.preventDefault();
    blad.textContent = "Login musi mieć co najmniej 3 znaki.";
  }
});`,
        codeResult: "Po wpisaniu „ab” (lub samych spacji) formularz nie wysyła się, a w akapicie #blad pojawia się komunikat o błędzie. Gdy wpiszesz „ola”, komunikat znika i formularz przechodzi."
    },
    "js-validation-api-43": {
        id: "js-validation-api-43",
        number: 43,
        title: "Walidacja HTML5 w JavaScript",
        description: "Poznasz połączenie reguł HTML (required, min, max) ze skryptem przez Constraint Validation API.",
        explanation: "Metoda checkValidity() pozwala w JS sprawdzić, czy pole spełnia wszystkie ograniczenia ustawione na nim w HTML5 (zwraca true/false). Metoda setCustomValidity(\"Tekst błędu\") pozwala nadać własny komunikat przeglądarki — żeby później uznać pole za poprawne, musisz wywołać ją ponownie z pustym napisem setCustomValidity(\"\").",
        codeExample: `// HTML: <input id="w" type="number" min="18" value="15">
const w = document.getElementById("w");
console.log("Dla 15:", w.checkValidity());
w.value = "20";
console.log("Dla 20:", w.checkValidity());
w.setCustomValidity("Ten wiek jest zablokowany");
console.log("Z własnym błędem:", w.checkValidity());`,
        codeResult: "Dla 15: false\nDla 20: true\nZ własnym błędem: false"
    },
    "js-bledy-44": {
        id: "js-bledy-44",
        number: 44,
        title: "Błędy w konsoli",
        description: "Nauczysz się czytać komunikaty o błędach i bezpiecznie przechwytywać wyjątki przez try...catch.",
        explanation: "Gdy skrypt przestaje działać, pierwszym krokiem jest otwarcie konsoli (F12) — wyświetla ona dokładny typ błędu (np. ReferenceError przy literówce w nazwie zmiennej lub TypeError przy wywołaniu metody na null) oraz numer linii. Blok try...catch pozwala przechwycić błąd, aby reszta strony nadal działała.",
        codeExample: `try {
  nieistniejacaFunkcja();
} catch (blad) {
  console.log("Typ błędu:", blad.name);
}
console.assert(2 + 2 === 4, "Błąd matematyczny!");`,
        codeResult: "Typ błędu: ReferenceError\n(Program nie wywala się na czerwono — błąd został złapany. console.assert nie wypisuje nic, ponieważ warunek 2 + 2 === 4 jest prawdziwy)."
    },
    "js-debugger-45": {
        id: "js-debugger-45",
        number: 45,
        title: "Debugger",
        description: "Poznasz punkty przerwania (breakpoints) i śledzenie zmiennych krok po kroku w przeglądarce.",
        explanation: "W zakładce Sources narzędzi deweloperskich (F12) możesz kliknąć numer linii kodu, aby ustawić breakpoint, albo wpisać w kodzie słowo kluczowe debugger. Gdy narzędzia są otwarte, przeglądarka zatrzyma wykonanie skryptu w tym miejscu i pozwoli Ci podejrzeć aktualne wartości wszystkich zmiennych oraz wykonywać kod linijka po linijce.",
        codeExample: `let suma = 0;
for (let i = 1; i <= 3; i++) {
  debugger;
  suma += i;
}
console.log("Wynik końcowy:", suma);`,
        codeResult: "Przy otwartym oknie F12 skrypt pauzuje się 3 razy w pętli (możesz obserwować, jak suma rośnie: 0 -> 1 -> 3 -> 6). Po wznowieniu wykonania w konsoli pojawia się: Wynik końcowy: 6"
    }
};