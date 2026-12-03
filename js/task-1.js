function isEnoughCapacity(products, containerSize) {
  const sumSizes = Object.values(products);

  let total = 0; // сколько товаров в целом
  for (const num of sumSizes) {
    total += num;
  }
  return total <= containerSize;
}

console.log(isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8)); // true

console.log(isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12)); // false

console.log(isEnoughCapacity({ apples: 1, lime: 5, tomatos: 3 }, 14)); // true

console.log(isEnoughCapacity({ apples: 18, potatos: 5, oranges: 2 }, 7)); // false

// Оголоси функцію isEnoughCapacity, яка очікує два параметри:
// products — об’єкт, у якому ключі містять назви товарів, а значення — кількість цих товарів. Наприклад, { apples: 2, grapes: 4 }.
// containerSize — число, максимальна кількість одиниць товарів, яку в себе може вмістити контейнер.

// Функція обчислює загальну кількість товарів в об'єкті products і повертає true, якщо вона менша або дорівнює containerSize, і false — якщо ні.

// Встав код нижче після оголошення функції для перевірки. Залиш його для перевірки ментором.

// Оголошено функцію isEnoughCapacity(products, containerSize).
// Виклик isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8) повертає true.
// Виклик isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12) повертає false.
// Виклик isEnoughCapacity({ apples: 1, lime: 5, tomatos: 3 }, 14) повертає true.
// Виклик isEnoughCapacity({ apples: 18, potatos: 5, oranges: 2 }, 7) повертає false.
// Виклик з будь-якими валідними аргументами повертає правильне значення.
// Результати всіх викликів виведено в консоль.

// Object.values()	Получить массив значений объекта
// оргументё
// let total = 0	переменная для накопления суммы
// for...of	Перебрать элементы массива
// +=	Прибавить значение к сумме
// <=	Проверить, меньше или равно
// return	Вернуть результат
