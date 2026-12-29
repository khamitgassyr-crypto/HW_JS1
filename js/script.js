// Задание 1: Знакомство

const firstName = "Ғасыр";
const lastName = "Хамит";
const age = 24;

const city = "Экибастуз";

// 1. Интерполяция строк
console.log(`Меня зовут ${firstName} ${lastName}, и мне ${age} лет`);

// 2. Конкатенация строк
console.log("Я родом из города " + city);

// Задание 2: Пароль и доступ

const password = "Gassyr2026";
const hasAccess = Boolean(password);

console.log(password);
console.log(hasAccess);

// Задание 3: Преоброзование типов

const isMember = false;

const memberString = String(isMember);

console.log(memberString);
console.log(typeof memberString);

const cartItems = 0;

const hasItems = Boolean(cartItems);

console.log(hasItems);

// 0 преобразуется в false, потому что в корзине нет товаров.

let averageScore = 89.75695;

averageScore = averageScore.toFixed(1);

console.log(averageScore);
console.log(typeof averageScore);

averageScore = Number(averageScore);

console.log(averageScore);
console.log(typeof averageScore);

// Задание 4: Методы строк

let greetingMessage = "  Приветствуем вас в мире программирования!  ";
console.log(greetingMessage);

greetingMessage = greetingMessage.trim();
console.log(greetingMessage);

greetingMessage = greetingMessage.toUpperCase();
console.log(greetingMessage);

console.log(greetingMessage.includes("ПРОГРАММИРОВАНИЯ"));

console.log(greetingMessage.includes("программирования"));

// Потому что JavaScript при использовании includes() учитывает регистр букв. Слово в верхнем регистре не совпадает со словом в нижнем регистре.

// Задание 5: Мини-калькулятор и операторы

const num1 = Number(prompt("Введите первое число:"));
const num2 = Number(prompt("Введите второе число:"));

console.log(`${num1} + ${num2} = ${num1 + num2}`);
console.log(`${num1} - ${num2} = ${num1 - num2}`);
console.log(`${num1} * ${num2} = ${num1 * num2}`);
console.log(`${num1} / ${num2} = ${num1 / num2}`);
console.log(`${num1} % ${num2} = ${num1 % num2}`);
console.log(`${num1} ** ${num2} = ${num1 ** num2}`);

// Задание 6: Проверка возраста

const userAge = prompt("Сколько Вам лет?");

if (userAge === null || userAge.trim() === "") {
  alert("Пожалуйста, введите возраст");
} else if (isNaN(Number(userAge))) {
  alert("Ошибка! Введите возраст числом");
} else if (Number(userAge) < 18) {
  alert("Доступ ограничен. Вам должно быть 18 лет");
} else {
  alert("Добро пожаловать!");
}

// Задание 7: Угадай число

const secretNumber = 7;

const userNumber = Number(prompt("Угадайте число от 1 до 10:"));

if (isNaN(userNumber) || userNumber < 1 || userNumber > 10) {
  alert("Ошибка! Введите число от 1 до 10.");
} else if (userNumber === secretNumber) {
  alert("Поздравляем! Вы угадали число!");
} else {
  if (userNumber > secretNumber) {
    alert("Ваше число слишком большое!");
  } else {
    alert("Ваше число слишком маленькое!");
  }

  const showNumber = confirm("Показать загаданное число?");

  if (showNumber) {
    alert("Загаданное число: " + secretNumber);
  } else {
    alert("До свидания!");
  }
}

// Задание 8: Карточка товара

const product = {
  title: "Беспроводные наушники",
  price: 27000,
  inStock: true,
};

console.log(product.title);
console.log(product["price"]);

const key = "inStock";
console.log(product[key]);

product.discount = 10;

delete product.inStock;
console.log(product);

const { title, price, discount } = product;

const discountedPrice = price - (price * discount) / 100;

console.log(
  `${title}: ${price} ₸, со скидкой ${discount}% – ${discountedPrice} ₸`,
);

// Задание 9: Заказ с доставкой

const order = {
  id: 1024,
  status: "создан",

  customer: {
    name: "Айгерим",
    phone: "+7 700 123 45 67",
  },

  delivery: {
    address: {
      city: "Астана",
      street: "Абая",
    },
  },
};

console.log(order.customer.name);
console.log(order.delivery.address.city);

order.status = "доставлен";
order.delivery.address.apartment = 12;

const { name, phone } = order.customer;

console.log(
  `Заказ №${order.id} для ${name} (${phone}) доставлен по адресу: ${order.delivery.address.city}, ул. ${order.delivery.address.street}, кв. ${order.delivery.address.apartment}`,
);

// Задание 10: Кофейня

const userName = prompt("Как вас зовут?");

const customerName =
  userName === null || userName.trim() === "" ? "Гость" : userName.trim();

const order = {
  customer: customerName,
  drink: "",
  dessert: false,
  price: 0,
};

const timeInput = prompt("Выберите время суток: утро, день или вечер");

const timeOfDay = timeInput === null ? "" : timeInput.trim().toLowerCase();

if (timeOfDay === "утро") {
  order.drink = "кофе";
  order.price = 1200;
} else if (timeOfDay === "день") {
  order.drink = "чай";
  order.price = 900;
} else if (timeOfDay === "вечер") {
  order.drink = "горячий шоколад";
  order.price = 1300;
} else {
  alert("Ошибка! Выберите утро, день или вечер.");
}

if (order.drink !== "") {
  const addDessert = confirm("Хотите добавить десерт за 400 ₸?");

  if (addDessert) {
    order.dessert = true;
    order.price += 400;
  }

  if (order.price >= 1500) {
    order.price *= 0.9;
  }

  const { customer, drink, dessert, price } = order;

  const dessertText = dessert ? " + десерт" : "";

  alert(`${customer}, ваш заказ: ${drink}${dessertText}. К оплате: ${price} ₸`);
}
