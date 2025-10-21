function ageCheck(number) {
    if (number < 18) {
        console.log("Wiek jest mniejszy od 18")
    } else {
        console.log("Wiek jest pełnoletni")
    }
}

// 1. Stwórz 4 zmienne, opisujące jakiegoś
// człowieka. Byleby nie kolegę/koleżankę z klasy :)
// 2. Wypisz je do konsoli.
// 3. Zapisz warunek, sprawdzający czy ta osoba
// jest pełnoletnia czy nie i wyświetl odpowiedni
// komunikat w konsoli.
// 4. Skorzystaj z prompt() do poproszenia
// usera o dwie liczby i zsumuj je za pomocą
// samodzielnie stworzonej funkcji

const home = "gdansk";
const age = 12;
const work = "developer";
const favoriteSport = "basketball";

console.log(home, age, work, favoriteSport);

ageCheck(age);

function askNumbers() {
    let firstNumber = prompt("Podaj pierwszą liczbę")
    let secondNumber = prompt("Podaj drugą liczbę")
    let chooseOperator = prompt("Wybierz operator: +, -, *, /")

    if (chooseOperator == "+") {
        const wynik = firstNumber + secondNumber;
        console.log(wynik)
    } else if (chooseOperator == "-") {
        const wynik = firstNumber - secondNumber;
        console.log(wynik)
    } else {
        const wynik = firstNumber * secondNumber;
        console.log(wynik)
    }
}

askNumbers();