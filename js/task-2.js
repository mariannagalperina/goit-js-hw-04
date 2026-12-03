function calcAverageCalories(days) {
  if (days.length === 0) {
    return 0;
  }

  let total = 0;

  for (const item of days) {
    // console.log(item.calories);

    total += item.calories;

    //   console.log(total / days.length);
  }
  return total / days.length;
}

// - xxx.length — количество элементов массива;

console.log(
  calcAverageCalories([
    { day: "monday", calories: 3010 },
    { day: "tuesday", calories: 3200 },
    { day: "wednesday", calories: 3120 },
    { day: "thursday", calories: 2900 },
    { day: "friday", calories: 3450 },
    { day: "saturday", calories: 3280 },
    { day: "sunday", calories: 3300 },
  ]),
); // 3180

console.log(
  calcAverageCalories([
    { day: "monday", calories: 2040 },
    { day: "tuesday", calories: 2270 },
    { day: "wednesday", calories: 2420 },
    { day: "thursday", calories: 1900 },
    { day: "friday", calories: 2370 },
    { day: "saturday", calories: 2280 },
    { day: "sunday", calories: 2610 },
  ]),
); // 2270

console.log(calcAverageCalories([])); // 0

// let total = 0	Накопление суммы
// for...of	Перебор массива
// .calories	Получение калорий из объекта
// +=	Прибавление к сумме
// .length	Количество элементов массива
// return	Возвращение результата

// function calcAverageCalories(days) {
//   let total = 0;

//   for (const item of days) {
//     // console.log(item.calories);

//     total += item.calories;
//   }
//   //   console.log(total / days.length);

//   if (days.length === 0) {
//     return 0;
//   } else {
//     return total / days.length;
//   }
// }
