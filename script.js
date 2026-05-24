"use strict";

console.log("Підключено JavaScript для Практичної роботи №2");

function greet() {
    console.log("Привіт, світ!");
}

greet();
greet();

const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 5));

const divide = (a, b) => a / b;

console.log(divide(20, 4));

function square(x) {
    return x * x;
}

console.log(square(6));

if (true) {
    let localVar = "Я в блоці";
    console.log(localVar);
}

function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter());
console.log(counter());

const person = {
    name: "Олена",
    sayHello() {
        console.log(`Привіт, мене звуть ${this.name}`);
    }
};

person.sayHello();

function add(a) {
    return function(b) {
        return a + b;
    };
}

const addTen = add(10);
console.log(addTen(5));

const createSurvey = () => {
    const name = prompt("Введіть ваше ім'я:");
    const ageInput = prompt("Введіть ваш вік:");
    const city = prompt("Введіть ваше місто:");

    const age = Number(ageInput);
    const isAdult = age >= 18;

    return {
        name,
        age,
        city,
        isAdult
    };
};

const displaySurvey = (surveyData) => {
    if (!surveyData.name) return;

    const message = `Ім'я: ${surveyData.name}\nВік: ${surveyData.age}\nМісто: ${surveyData.city}\nПовнолітній: ${surveyData.isAdult ? "Так" : "Ні"}`;

    console.log(message);
    alert(message);
};

const surveyData = createSurvey();
displaySurvey(surveyData);

const createConverter = multiplier => offset => temp => (temp * multiplier) + offset;

const cToF = createConverter(1.8)(32);
const fToC = createConverter(5 / 9)(-160 / 9);

const runConverter = () => {
    const tempInput = prompt("Введіть температуру:");
    
    if (tempInput === null || tempInput.trim() === "") return;

    const temp = Number(tempInput);
    if (Number.isNaN(temp)) {
        alert("Введено некоректне число. Спробуйте ще раз.");
        return;
    }

    const direction = prompt("Введіть напрямок (C to F або F to C):");

    let result;
    if (direction === "C to F") {
        result = cToF(temp);
    } else if (direction === "F to C") {
        result = fToC(temp);
    } else {
        alert("Невідомий напрямок конвертації.");
        return;
    }

    const message = `Результат конвертації: ${result.toFixed(2)}`;
    console.log(message);
    alert(message);
};

runConverter();