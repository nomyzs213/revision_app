export const jsLessons = {
    "js-skrypt-1": {
        id: "js-skrypt-1",
        number: 1,
        title: "Dołączanie skryptu",
        description: "Dowiesz się, jak dodać JavaScript do strony i pisać komentarze.",
        explanation: "Zewnętrzny plik podpinasz przez script src. defer uruchamia go po wczytaniu HTML.",
        codeExample: `// w head: <script src="app.js" defer></script>
// komentarz jednoliniowy
/* komentarz
   wieloliniowy */
console.log("Działa");`,
        codeResult: "Działa"
    },
    "js-wejscie-wyjscie-2": {
        id: "js-wejscie-wyjscie-2",
        number: 2,
        title: "Wejście i wyjście",
        description: "Poznasz console.log, alert i prompt.",
        explanation: "console.log pisze do konsoli, alert pokazuje okienko, a prompt pobiera tekst od użytkownika (zawsze jako napis).",
        codeExample: `const imie = prompt("Imię?");
alert("Cześć, " + imie);
console.log(imie);`,
        codeResult: "Po wpisaniu „Ola” pojawia się okno „Cześć, Ola”, a w konsoli napis Ola."
    },
    "js-zmienne-3": {
        id: "js-zmienne-3",
        number: 3,
        title: "Zmienne",
        description: "Odróżnisz let, const i var.",
        explanation: "const nie pozwala przypisać nowej wartości, let pozwala. var to starszy zapis bez zasięgu blokowego.",
        codeExample: `const PI = 3.14;
let licznik = 1;
licznik = 2;
var stary = "x";
console.log(PI, licznik, stary);`,
        codeResult: "3.14 2 x"
    },
    "js-typy-4": {
        id: "js-typy-4",
        number: 4,
        title: "Typy i konwersje",
        description: "Nauczysz się sprawdzać i zmieniać typ danych.",
        explanation: "Typy proste to m.in. number, string i boolean. parseInt czyta liczbę całkowitą z początku tekstu, Number zamienia cały tekst.",
        codeExample: `console.log(typeof "5", typeof 5, typeof true);
console.log(parseInt("12px"), Number("12px"));
console.log("5" + 2, Number("5") + 2);`,
        codeResult: "string number boolean\n12 NaN\n52 7"
    },
    "js-arytmetyka-5": {
        id: "js-arytmetyka-5",
        number: 5,
        title: "Arytmetyka i przypisania",
        description: "Poznasz działania i skrócone przypisania.",
        explanation: "% to reszta z dzielenia, ** potęga. ++ zwiększa o 1, += dodaje do zmiennej.",
        codeExample: `let x = 7;
console.log(x % 2, x ** 2);
x++;
x += 2;
console.log(x);`,
        codeResult: "1 49\n10"
    },
    "js-porownania-6": {
        id: "js-porownania-6",
        number: 6,
        title: "Porównania i logika",
        description: "Nauczysz się budować warunki.",
        explanation: "=== porównuje wartość i typ, == konwertuje typy. && to „i”, || „lub”, ! „nie”.",
        codeExample: `console.log(5 == "5", 5 === "5");
console.log(3 > 1 && 2 > 5, 3 > 1 || 2 > 5, !true);`,
        codeResult: "true false\nfalse true false"
    },
    "js-if-7": {
        id: "js-if-7",
        number: 7,
        title: "Instrukcja if",
        description: "Poznasz wykonywanie kodu zależnie od warunku.",
        explanation: "Warunki sprawdzane są po kolei; wykona się pierwszy prawdziwy blok, a else gdy żaden.",
        codeExample: `const pkt = 75;
if (pkt >= 90) console.log("bardzo dobrze");
else if (pkt >= 50) console.log("zdane");
else console.log("niezdane");`,
        codeResult: "zdane"
    },
    "js-switch-8": {
        id: "js-switch-8",
        number: 8,
        title: "switch i operator ?:",
        description: "Nauczysz się wybierać spośród wariantów.",
        explanation: "switch porównuje przez ===, a break kończy wariant. ?: to krótki if zwracający wartość.",
        codeExample: `const d = 2;
switch (d) {
  case 1: console.log("pn"); break;
  case 2: console.log("wt"); break;
  default: console.log("inny");
}
console.log(d > 1 ? "tak" : "nie");`,
        codeResult: "wt\ntak"
    },
    "js-for-9": {
        id: "js-for-9",
        number: 9,
        title: "Pętla for",
        description: "Poznasz powtarzanie z licznikiem.",
        explanation: "W nawiasie są: start, warunek i krok. Pętla działa, dopóki warunek jest prawdziwy.",
        codeExample: `for (let i = 1; i <= 3; i++) {
  console.log(i);
}`,
        codeResult: "1\n2\n3"
    },
    "js-while-10": {
        id: "js-while-10",
        number: 10,
        title: "while i do...while",
        description: "Odróżnisz pętle z warunkiem na początku i na końcu.",
        explanation: "while może nie wykonać się wcale, do...while wykona się co najmniej raz.",
        codeExample: `let i = 3;
while (i > 0) { console.log(i); i--; }
do { console.log("raz"); } while (i > 0);`,
        codeResult: "3\n2\n1\nraz"
    },
    "js-break-continue-11": {
        id: "js-break-continue-11",
        number: 11,
        title: "break i continue",
        description: "Nauczysz się przerywać i pomijać obiegi pętli.",
        explanation: "continue przechodzi do następnego obiegu, break kończy całą pętlę.",
        codeExample: `for (let i = 1; i <= 6; i++) {
  if (i === 2) continue;
  if (i === 5) break;
  console.log(i);
}`,
        codeResult: "1\n3\n4"
    },
    "js-funkcje-12": {
        id: "js-funkcje-12",
        number: 12,
        title: "Funkcje",
        description: "Poznasz deklarację, parametry i return.",
        explanation: "Funkcja to nazwany fragment kodu do wielokrotnego użycia. return oddaje wynik i kończy działanie.",
        codeExample: `function pole(a, b) {
  return a * b;
}
console.log(pole(3, 4));`,
        codeResult: "12"
    },
    "js-strzalkowe-13": {
        id: "js-strzalkowe-13",
        number: 13,
        title: "Funkcje strzałkowe",
        description: "Nauczysz się krótszego zapisu funkcji.",
        explanation: "Przy jednym wyrażeniu można pominąć klamry i return. Funkcje strzałkowe nie mają własnego this.",
        codeExample: `const kwadrat = x => x * x;
const suma = (a, b) => a + b;
console.log(kwadrat(5), suma(2, 3));`,
        codeResult: "25 5"
    },
    "js-zasieg-14": {
        id: "js-zasieg-14",
        number: 14,
        title: "Zasięg zmiennych",
        description: "Dowiesz się, gdzie zmienna jest widoczna.",
        explanation: "let i const żyją w bloku {}, w którym powstały. Zmienna globalna jest widoczna wszędzie.",
        codeExample: `const globalna = "G";
if (true) {
  const lokalna = "L";
  console.log(globalna, lokalna);
}
console.log(typeof lokalna);`,
        codeResult: "G L\nundefined"
    },
    "js-napisy-15": {
        id: "js-napisy-15",
        number: 15,
        title: "Napisy",
        description: "Poznasz podstawowe metody tekstu.",
        explanation: "Metody nie zmieniają oryginału, tylko zwracają nową wartość. Indeksy liczy się od 0.",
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
        description: "Nauczysz się zaokrąglać i losować.",
        explanation: "Math.random() daje liczbę od 0 (włącznie) do 1 (bez). toFixed zwraca napis.",
        codeExample: `console.log(Math.round(2.5), Math.floor(2.9), Math.ceil(2.1));
console.log((3.14159).toFixed(2));
const kostka = Math.floor(Math.random() * 6) + 1;
console.log(kostka >= 1 && kostka <= 6);`,
        codeResult: "3 2 3\n3.14\ntrue"
    },
    "js-tablice-17": {
        id: "js-tablice-17",
        number: 17,
        title: "Tablice",
        description: "Poznasz tworzenie, indeksy i przeglądanie tablic.",
        explanation: "Pierwszy element ma indeks 0, ostatni length - 1. for...of przechodzi po wartościach.",
        codeExample: `const t = [10, 20, 30];
console.log(t[0], t[t.length - 1]);
for (const x of t) console.log(x);`,
        codeResult: "10 30\n10\n20\n30"
    },
    "js-zmiana-tablicy-18": {
        id: "js-zmiana-tablicy-18",
        number: 18,
        title: "Zmiana tablicy",
        description: "Nauczysz się dodawać i usuwać elementy.",
        explanation: "push i pop działają na końcu, unshift i shift na początku. splice(od, ile, nowe) zmienia środek.",
        codeExample: `const t = [2, 3];
t.push(4);
t.unshift(1);
t.pop();
t.shift();
t.splice(1, 1, 9);
console.log(t);`,
        codeResult: "[ 2, 9 ]"
    },
    "js-metody-tablic-19": {
        id: "js-metody-tablic-19",
        number: 19,
        title: "forEach, map i filter",
        description: "Poznasz metody tablic przyjmujące funkcję.",
        explanation: "forEach tylko wykonuje działanie, map tworzy tablicę przekształconą, filter tablicę elementów spełniających warunek.",
        codeExample: `const t = [1, 2, 3];
t.forEach(x => console.log(x));
console.log(t.map(x => x * 2));
console.log(t.filter(x => x > 1));`,
        codeResult: "1\n2\n3\n[ 2, 4, 6 ]\n[ 2, 3 ]"
    },
    "js-obiekty-20": {
        id: "js-obiekty-20",
        number: 20,
        title: "Obiekty",
        description: "Dowiesz się, jak łączyć dane i działania w obiekcie.",
        explanation: "Właściwości odczytasz kropką. W metodzie this wskazuje obiekt, na którym ją wywołano.",
        codeExample: `const uczen = {
  imie: "Ola",
  wiek: 17,
  opis() { return this.imie + ", " + this.wiek; }
};
console.log(uczen.opis());`,
        codeResult: "Ola, 17"
    },
    "js-tablice-obiektow-21": {
        id: "js-tablice-obiektow-21",
        number: 21,
        title: "Tablice obiektów",
        description: "Nauczysz się przeglądać listę rekordów.",
        explanation: "Tak często wyglądają dane, np. produkty. Każdy element tablicy to osobny obiekt.",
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
        description: "Poznasz sumowanie elementów tablicy.",
        explanation: "Zaczynasz od 0 i w pętli dodajesz kolejne elementy.",
        codeExample: `const t = [4, 8, 3];
let suma = 0;
for (const x of t) suma += x;
console.log(suma);`,
        codeResult: "15"
    },
    "js-maksimum-23": {
        id: "js-maksimum-23",
        number: 23,
        title: "Algorytm maksimum",
        description: "Nauczysz się szukać największej wartości.",
        explanation: "Przyjmij pierwszy element za największy i podmieniaj, gdy trafisz na większy. Działa też dla liczb ujemnych.",
        codeExample: `const t = [-4, -1, -9];
let max = t[0];
for (let i = 1; i < t.length; i++) {
  if (t[i] > max) max = t[i];
}
console.log(max);`,
        codeResult: "-1"
    },
    "js-wyszukiwanie-24": {
        id: "js-wyszukiwanie-24",
        number: 24,
        title: "Wyszukiwanie liniowe",
        description: "Poznasz znajdowanie elementu w tablicy.",
        explanation: "Sprawdzasz elementy po kolei. Zwracasz indeks, a gdy elementu nie ma, -1.",
        codeExample: `function szukaj(t, cel) {
  for (let i = 0; i < t.length; i++) {
    if (t[i] === cel) return i;
  }
  return -1;
}
console.log(szukaj([5, 7, 9], 9), szukaj([5, 7, 9], 1));`,
        codeResult: "2 -1"
    },
    "js-babelkowe-25": {
        id: "js-babelkowe-25",
        number: 25,
        title: "Sortowanie bąbelkowe",
        description: "Nauczysz się sortować przez zamianę sąsiadów.",
        explanation: "W każdym przebiegu większy element przesuwa się ku końcowi. Sąsiadów zamienisz przypisaniem destrukturyzującym.",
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
        description: "Dowiesz się, jak sprawdzić, czy liczba jest pierwsza.",
        explanation: "Liczba pierwsza jest większa od 1 i nie ma dzielników poza 1 i sobą. Wystarczy sprawdzać do pierwiastka.",
        codeExample: `function pierwsza(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(pierwsza(13), pierwsza(9), pierwsza(1));`,
        codeResult: "true false false"
    },
    "js-euklides-27": {
        id: "js-euklides-27",
        number: 27,
        title: "Algorytm Euklidesa",
        description: "Poznasz obliczanie największego wspólnego dzielnika.",
        explanation: "Zastępuj parę (a, b) parą (b, a % b), aż b będzie równe 0. Wtedy a to NWD.",
        codeExample: `function nwd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}
console.log(nwd(48, 18));`,
        codeResult: "6"
    },
    "js-silnia-28": {
        id: "js-silnia-28",
        number: 28,
        title: "Silnia",
        description: "Nauczysz się liczyć iloczyn w pętli.",
        explanation: "n! to iloczyn liczb od 1 do n, a 0! = 1. Wynik zaczyna się od 1, nie od 0.",
        codeExample: `function silnia(n) {
  let wynik = 1;
  for (let i = 2; i <= n; i++) wynik *= i;
  return wynik;
}
console.log(silnia(5), silnia(0));`,
        codeResult: "120 1"
    },
    "js-palindrom-29": {
        id: "js-palindrom-29",
        number: 29,
        title: "Palindrom",
        description: "Poznasz sprawdzanie tekstu czytanego od końca.",
        explanation: "Usuń spacje, ujednolić wielkość liter i porównaj tekst z jego odwróceniem.",
        codeExample: `function palindrom(s) {
  const a = s.toLowerCase().replaceAll(" ", "");
  return a === a.split("").reverse().join("");
}
console.log(palindrom("Kobyła ma mały bok"), palindrom("dom"));`,
        codeResult: "true false"
    },
    "js-wybieranie-30": {
        id: "js-wybieranie-30",
        number: 30,
        title: "Wybieranie elementów",
        description: "Nauczysz się znajdować elementy w DOM.",
        explanation: "getElementById szuka po id, querySelector bierze pierwszy pasujący selektor CSS, querySelectorAll wszystkie. W starszym kodzie spotkasz biblioteczny zapis jQuery $(\"#id\") w tym samym celu.",
        codeExample: `// <h1 id="t">Tytuł</h1> <p class="a">A</p> <p class="a">B</p>
console.log(document.getElementById("t").textContent);
console.log(document.querySelector(".a").textContent);
console.log(document.querySelectorAll(".a").length);`,
        codeResult: "Tytuł\nA\n2"
    },
    "js-tresc-31": {
        id: "js-tresc-31",
        number: 31,
        title: "Zmiana treści",
        description: "Odróżnisz textContent od innerHTML.",
        explanation: "textContent wstawia zwykły tekst, innerHTML interpretuje znaczniki. Danych od użytkownika nie wstawiaj przez innerHTML.",
        codeExample: `// <p id="a"></p> <p id="b"></p>
document.querySelector("#a").textContent = "<b>Hej</b>";
document.querySelector("#b").innerHTML = "<b>Hej</b>";`,
        codeResult: "W pierwszym akapicie widać dosłownie <b>Hej</b>, w drugim pogrubione „Hej”."
    },
    "js-wyglad-32": {
        id: "js-wyglad-32",
        number: 32,
        title: "Zmiana wyglądu",
        description: "Poznasz style i classList.",
        explanation: "W style nazwy CSS zapisuje się camelCase (backgroundColor). classList pozwala dodawać, usuwać i przełączać klasy.",
        codeExample: `// <div id="box">Tekst</div>
const box = document.getElementById("box");
box.style.backgroundColor = "yellow";
box.classList.add("aktywny");
box.classList.toggle("ukryty");
console.log(box.className);`,
        codeResult: "aktywny ukryty"
    },
    "js-atrybuty-33": {
        id: "js-atrybuty-33",
        number: 33,
        title: "Atrybuty elementów",
        description: "Nauczysz się czytać i zmieniać atrybuty.",
        explanation: "getAttribute i setAttribute działają na dowolnym atrybucie. Popularne można ustawiać też wprost, np. img.src.",
        codeExample: `// <img id="foto" src="a.jpg" alt="Kot">
const foto = document.getElementById("foto");
console.log(foto.getAttribute("alt"));
foto.setAttribute("alt", "Pies");
foto.src = "b.jpg";`,
        codeResult: "W konsoli: Kot. Obraz zmienia się na b.jpg z opisem „Pies”."
    },
    "js-tworzenie-34": {
        id: "js-tworzenie-34",
        number: 34,
        title: "Dodawanie i usuwanie elementów",
        description: "Poznasz budowanie elementów z poziomu skryptu.",
        explanation: "createElement tworzy element, appendChild wstawia go na koniec rodzica, remove usuwa.",
        codeExample: `// <ul id="lista"><li>Stary</li></ul>
const lista = document.getElementById("lista");
const li = document.createElement("li");
li.textContent = "Nowy";
lista.appendChild(li);
lista.firstElementChild.remove();`,
        codeResult: "Na liście zostaje tylko pozycja „Nowy”."
    },
    "js-zdarzenia-35": {
        id: "js-zdarzenia-35",
        number: 35,
        title: "Podpinanie zdarzeń",
        description: "Dowiesz się, jak reagować na kliknięcie.",
        explanation: "addEventListener pozwala podpiąć wiele funkcji do zdarzenia, onclick przechowuje tylko jedną.",
        codeExample: `// <button id="btn">Klik</button>
const btn = document.getElementById("btn");
btn.addEventListener("click", () => console.log("A"));
btn.addEventListener("click", () => console.log("B"));`,
        codeResult: "Po każdym kliknięciu w konsoli pojawiają się A i B."
    },
    "js-mysz-36": {
        id: "js-mysz-36",
        number: 36,
        title: "Zdarzenia myszy",
        description: "Poznasz mouseover, mouseout i dblclick.",
        explanation: "mouseover zachodzi po najechaniu, mouseout po zjechaniu, dblclick po dwukrotnym kliknięciu.",
        codeExample: `// <div id="pole">Pole</div>
const pole = document.getElementById("pole");
pole.addEventListener("mouseover", () => pole.style.color = "red");
pole.addEventListener("mouseout", () => pole.style.color = "black");
pole.addEventListener("dblclick", () => alert("2x"));`,
        codeResult: "Tekst czerwienieje pod kursorem, po zjechaniu czernieje, a dwuklik pokazuje okno „2x”."
    },
    "js-klawiatura-37": {
        id: "js-klawiatura-37",
        number: 37,
        title: "Zdarzenia klawiatury",
        description: "Nauczysz się odczytywać naciśnięte klawisze.",
        explanation: "keydown zachodzi przy wciśnięciu, keyup przy puszczeniu. event.key podaje nazwę lub znak klawisza.",
        codeExample: `document.addEventListener("keydown", event => {
  if (event.key === "Enter") console.log("Enter!");
  else console.log(event.key);
});`,
        codeResult: "Naciśnięcie a wypisuje a, a klawisz Enter wypisuje Enter!"
    },
    "js-odczyt-pol-38": {
        id: "js-odczyt-pol-38",
        number: 38,
        title: "Odczyt pól formularza",
        description: "Poznasz pobieranie tekstu i liczb z pól.",
        explanation: "value zawsze jest napisem, więc przed dodawaniem zamień go przez Number.",
        codeExample: `// <input id="a" value="2"> <input id="b" value="3">
const a = document.getElementById("a").value;
const b = document.getElementById("b").value;
console.log(a + b);
console.log(Number(a) + Number(b));`,
        codeResult: "23\n5"
    },
    "js-radio-checkbox-39": {
        id: "js-radio-checkbox-39",
        number: 39,
        title: "Odczyt radio i checkbox",
        description: "Nauczysz się sprawdzać zaznaczenie.",
        explanation: "checked zwraca true lub false. Wybrane radio znajdziesz selektorem :checked (sprawdź, czy coś zaznaczono).",
        codeExample: `// <input type="radio" name="p" value="karta" checked>
// <input type="checkbox" id="n">
const r = document.querySelector('input[name="p"]:checked');
console.log(r ? r.value : "brak");
console.log(document.getElementById("n").checked);`,
        codeResult: "karta\nfalse"
    },
    "js-select-40": {
        id: "js-select-40",
        number: 40,
        title: "Odczyt select",
        description: "Poznasz pobieranie wybranej opcji.",
        explanation: "value listy to wartość wybranej opcji. Zdarzenie change zachodzi po zmianie wyboru.",
        codeExample: `// <select id="s"><option value="h">HTML</option><option value="c">CSS</option></select>
const s = document.getElementById("s");
s.addEventListener("change", () => {
  console.log(s.value, s.options[s.selectedIndex].text);
});`,
        codeResult: "Po wybraniu „CSS” w konsoli pojawia się: c CSS"
    },
    "js-submit-41": {
        id: "js-submit-41",
        number: 41,
        title: "Wysyłanie formularza",
        description: "Dowiesz się, jak przejąć wysyłanie formularza.",
        explanation: "Zdarzenie submit należy do formularza. preventDefault zatrzymuje domyślne wysłanie i przeładowanie strony.",
        codeExample: `// <form id="f"><input id="x"><button>OK</button></form>
document.getElementById("f").addEventListener("submit", e => {
  e.preventDefault();
  console.log("Wysłano:", document.getElementById("x").value);
});`,
        codeResult: "Po wpisaniu „abc” i kliknięciu OK w konsoli jest „Wysłano: abc”, a strona się nie przeładowuje."
    },
    "js-walidacja-42": {
        id: "js-walidacja-42",
        number: 42,
        title: "Własna walidacja",
        description: "Nauczysz się sprawdzać dane i pokazywać błędy.",
        explanation: "Sprawdź warunki w obsłudze submit i zatrzymaj wysłanie, gdy dane są złe. Walidacja w przeglądarce nie zastępuje walidacji na serwerze.",
        codeExample: `// <form id="f"><input id="login"><button>OK</button></form><p id="blad"></p>
document.getElementById("f").addEventListener("submit", e => {
  const login = document.getElementById("login").value.trim();
  const blad = document.getElementById("blad");
  blad.textContent = "";
  if (login.length < 3) {
    e.preventDefault();
    blad.textContent = "Login: min. 3 znaki";
  }
});`,
        codeResult: "Login „ab” nie zostaje wysłany i pojawia się komunikat; login „ola” przechodzi."
    },
    "js-validation-api-43": {
        id: "js-validation-api-43",
        number: 43,
        title: "Walidacja HTML5 w JavaScript",
        description: "Poznasz checkValidity i setCustomValidity.",
        explanation: "checkValidity sprawdza ograniczenia z HTML. setCustomValidity ustawia własny błąd, a pusty napis go kasuje.",
        codeExample: `// <input id="w" type="number" min="18" value="15">
const w = document.getElementById("w");
console.log(w.checkValidity());
w.value = "20";
console.log(w.checkValidity());
w.setCustomValidity("Zajęte");
console.log(w.checkValidity());`,
        codeResult: "false\ntrue\nfalse"
    },
    "js-bledy-44": {
        id: "js-bledy-44",
        number: 44,
        title: "Błędy w konsoli",
        description: "Nauczysz się czytać komunikaty o błędach i testować kod.",
        explanation: "Konsola (F12) podaje typ błędu i linię. try...catch pozwala przechwycić błąd; console.assert zgłasza niespełniony test.",
        codeExample: `try {
  nieMaTakiej();
} catch (e) {
  console.log(e.name);
}
console.assert(2 + 2 === 4, "Zły wynik");`,
        codeResult: "ReferenceError"
    },
    "js-debugger-45": {
        id: "js-debugger-45",
        number: 45,
        title: "Debugger",
        description: "Poznasz punkty przerwania i pracę krok po kroku.",
        explanation: "W zakładce Sources kliknij numer linii lub wpisz debugger. Potem wykonuj kod krokami i podglądaj zmienne.",
        codeExample: `let suma = 0;
for (let i = 1; i <= 3; i++) {
  debugger;
  suma += i;
}
console.log(suma);`,
        codeResult: "Przy otwartych narzędziach deweloperskich kod zatrzymuje się 3 razy; na końcu w konsoli jest 6."
    },
};