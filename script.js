// task 1
const bankAccount = {
  ownerName: "Ivan",
  accountNumber: "12345678",
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    alert("Поповнення успішне. Баланс: " + this.balance);
  },

  withdraw(amount) {
    if (amount > this.balance) {
      alert("Недостатньо коштів!");
    } else {
      this.balance -= amount;
      alert("Зняття успішне. Баланс: " + this.balance);
    }
  }
};

const action = confirm("Натисніть OK щоб поповнити рахунок, Cancel щоб зняти гроші");
const amount = Number(prompt("Введіть суму"));

if (action) {
  bankAccount.deposit(amount);
} else {
  bankAccount.withdraw(amount);
}

// task 2
const temperature = Number(prompt("Введіть температуру"));

const weather = {
  temperature: temperature,
  humidity: 50,
  windSpeed: 10,

  isFreezing() {
    return this.temperature < 0;
  }
};

if (weather.isFreezing()) {
  alert("Температура нижче 0 градусів Цельсія");
} else {
  alert("Температура вище або рівна 0 градусів Цельсія");
}

// task 3
const user = {
  name: "user",
  email: "user@gmail.com",
  password: "12345",

  login(inputEmail, inputPassword) {
    if (this.email === inputEmail && this.password === inputPassword) {
      alert("Вхід успішний!");
    } else {
      alert("Неправильний email або пароль");
    }
  }
};

const inputEmail = prompt("Введіть email");
const inputPassword = prompt("Введіть пароль");

user.login(inputEmail, inputPassword);

// task 4
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 6.7,

  isHighRated() {
    return this.rating > 8;
  }
};

console.log("Назва:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік:", movie.year);
console.log("Рейтинг:", movie.rating);

console.log("Рейтинг вище 8:", movie.isHighRated());