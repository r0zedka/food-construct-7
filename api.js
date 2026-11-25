// Загрузка блюд с сервера (API).
// Адрес для тех, кто размещает сайт на GitHub Pages или Netlify:
const API_URL = 'https://edu.std-900.ist.mospolytech.ru/labs/api/dishes';

// Массив блюд. Он пустой, пока ответ от сервера не пришёл
let dishes = [];

// Приводит название категории с сервера к тем, что используются на странице:
// soup, main, salad, drink, dessert
function normalizeCategory(value) {
  const text = String(value).toLowerCase();
  if (text.includes('soup')) {
    return 'soup';
  }
  if (text.includes('main')) {
    return 'main';
  }
  if (text.includes('salad') || text.includes('starter')) {
    return 'salad';
  }
  if (text.includes('drink') || text.includes('beverage')) {
    return 'drink';
  }
  if (text.includes('dessert') || text.includes('desert')) {
    return 'dessert';
  }
  return text;
}

// Приводит вид блюда (kind) к значениям data-kind кнопок фильтров
function normalizeKind(value) {
  const text = String(value).toLowerCase();
  if (text.startsWith('veg')) {
    return 'veg';
  }
  if (text.startsWith('fish')) {
    return 'fish';
  }
  if (text.startsWith('meat')) {
    return 'meat';
  }
  if (text.startsWith('med') || text.startsWith('mid')) {
    return 'medium';
  }
  if (text.startsWith('small')) {
    return 'small';
  }
  if (text.startsWith('large') || text.startsWith('big')) {
    return 'large';
  }
  return text;
}

// Если сайт открыт по https, картинки тоже должны грузиться по https
function secureUrl(url) {
  if (window.location.protocol === 'https:') {
    return String(url).replace(/^http:\/\//, 'https://');
  }
  return url;
}

// Запрашивает блюда у сервера и сохраняет их в массив dishes
async function loadDishes() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Сервер ответил с ошибкой: ' + response.status);
  }

  const data = await response.json(); // ответ приходит в формате JSON

  dishes = data.map(function (dish) {
    return {
      keyword: dish.keyword,
      name: dish.name,
      price: Number(dish.price),
      category: normalizeCategory(dish.category),
      count: dish.count,
      image: secureUrl(dish.image),
      kind: normalizeKind(dish.kind)
    };
  });

  return dishes;
}
