const car = {
    manufacturer: "Toyota",
    model: "Camry",
    year: 2020,
    avgSpeed: 90,              // км/год
    fuelTank: 60,              // л
    fuelConsumption: 8,        // л / 100 км
    drivers: [],

    // 1. Метод для виведення інформації
    showInfo: function () {
        console.log(`Виробник: ${this.manufacturer}`);
        console.log(`Модель: ${this.model}`);
        console.log(`Рік випуску: ${this.year}`);
        console.log(`Середня швидкість: ${this.avgSpeed} км/год`);
        console.log(`Обсяг паливного баку: ${this.fuelTank} л`);
        console.log(`Середня витрата: ${this.fuelConsumption} л/100 км`);
        console.log(`Водії: ${this.drivers.length ? this.drivers.join(", ") : "немає"}`);
    },

    // 2. Додавання водія
    addDriver: function (name) {
        if (!this.drivers.includes(name)) {
            this.drivers.push(name);
            console.log(`Водія ${name} додано.`);
        } else {
            console.log(`Водій ${name} вже є у списку.`);
        }
    },

    // 3. Перевірка водія
    hasDriver: function (name) {
        return this.drivers.includes(name);
    },

    // 4. Підрахунок часу та пального для заданої дистанції
    calculateTrip: function (distance) {
        let time = distance / this.avgSpeed;   // чистий час у годинах
        let fuelNeeded = (this.fuelConsumption / 100) * distance; // літри

        // Додаємо перерви: кожні 4 год -> +1 година відпочинку
        let breaks = Math.floor(time / 4);
        let totalTime = time + breaks;

        console.log(`Для подолання ${distance} км потрібно:`);
        console.log(`Час: ${totalTime.toFixed(2)} год (включаючи перерви)`);
        console.log(`Пальне: ${fuelNeeded.toFixed(2)} л`);
    }
};

// --- Приклад використання ---
car.showInfo();
car.addDriver("Іван");
car.addDriver("Марія");
console.log("Чи є водій Іван?", car.hasDriver("Іван"));
console.log("Чи є водій Петро?", car.hasDriver("Петро"));
car.calculateTrip(900);
