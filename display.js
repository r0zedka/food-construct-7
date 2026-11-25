// Отображение блюд на странице: фильтрация, сортировка и создание карточек через DOM.
// Массив dishes заполняется в api.js после ответа сервера.

// Выбранные блюда по категориям (null — ничего не выбрано). Используется и в order.js
const selected = { soup: null, main: null, salad: null, drink: null, dessert: null };

// Активный фильтр по категориям (null — фильтр не выбран, показываются все блюда)
const activeKind = { soup: null, main: null, salad: null, drink: null, dessert: null };

// Создаёт HTML карточки одного блюда
function createDishCard(dish) {
  const card = document.createElement('div');
  card.className = 'dish';
  card.dataset.dish = dish.keyword; // data-dish="gaspacho"
  if (selected[dish.category] && selected[dish.category].keyword === dish.keyword) {
    card.classList.add('selected'); // выбранное блюдо остаётся с рамкой после фильтрации
  }

  const image = document.createElement('img');
  image.className = 'dish-image';
  image.src = dish.image; // адрес картинки приходит с сервера
  image.alt = dish.name;

  const price = document.createElement('p');
  price.className = 'dish-price';
  price.textContent = dish.price + '₽';

  const name = document.createElement('p');
  name.className = 'dish-name';
  name.textContent = dish.name;

  const weight = document.createElement('p');
  weight.className = 'dish-weight';
  weight.textContent = dish.count;

  const button = document.createElement('button');
  button.className = 'dish-button';
  button.type = 'button';
  button.textContent = 'Добавить';

  card.append(image, price, name, weight, button);
  return card;
}

// Выводит блюда одной категории: фильтр по kind, сортировка по алфавиту, отрисовка
function displayCategory(category) {
  const container = document.querySelector('.dishes[data-category="' + category + '"]');
  container.innerHTML = '';

  dishes
    .filter(function (dish) {
      return dish.category === category &&
        (activeKind[category] === null || dish.kind === activeKind[category]);
    })
    .sort(function (a, b) {
      return a.name.localeCompare(b.name, 'ru');
    })
    .forEach(function (dish) {
      container.append(createDishCard(dish));
    });
}

