export const mockLessonData = {
    id: "js-closures-1",
    number: 1,
    title: "Domknięcia (Closures) w JavaScript",
    description: "Dowiedz się, jak funkcja zachowuje dostęp do swojego leksykalnego zasięgu.",
    explanation:
        "Domknięcie powstaje wtedy, gdy funkcja wewnętrzna odwołuje się do zmiennych z funkcji zewnętrznej nawet po zakończeniu jej działania. Przydaje się np. do enkapsulacji stanu.",
    codeExample: `function createCounter() {
  let count = 0;
  return () => ++count;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`,
    codeResult: "https://placehold.co/640x240/1e293b/e2e8f0?text=Output%3A+1%2C+2",
    hasNext: true,
    hasPrevious: false,
};

export const mockLessonsProgress = [
    { number: 1, title: "Domknięcia (Closures) w JavaScript", completed: false },
    { number: 2, title: "Async / Await i obsługa błędów", completed: false },
    { number: 3, title: "Event loop w praktyce", completed: false },
];