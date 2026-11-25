// Точка входа: загружаем блюда с сервера и выводим их на страницу.
// Подключается последним, когда все функции уже объявлены.

loadDishes()
  .then(function () {
    Object.keys(selected).forEach(displayCategory);
  })
  .catch(function (error) {
    console.error(error);
    showNotification('Не удалось загрузить меню. Попробуйте обновить страницу');
  });
