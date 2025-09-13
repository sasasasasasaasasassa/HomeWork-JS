// Вывести # столько раз, сколько указал пользователь.
// let reth = parseInt(prompt("Enter count #: "));
// while (reth --> 0) {
//     document.write("#");
// }

// Пользователь ввел число, а на экран вывелись все числа от введенного до 0.
// let number = parseInt(prompt("Enter a number"));
// let zero = 0;
// if(number == 0) {
//     alert("Please enter a number");
// } else {
//     while(zero < number) {
//         alert(zero);
//         zero++;
//     }
// }

// Запросить число и степень. Возвести число в указанную степень и вывести результат.
// let number = parseInt(prompt("Enter a number"));
// let degree = parseInt(prompt("Enter a degree"));
// let newNumber = 0;
// for (let i = 0; i < degree; i++) {
//     newNumber = number * number;
// }
// alert(newNumber);

// Запросить 2 числа и найти все общие делители
// let number1 = parseInt(prompt("Enter number1: "));
// let number2 = parseInt(prompt("Enter a number2: "));
// let number3 = 0;
// let count = 1;
// while(true) {
//     if(number1 / number3 % 0) {
//         count++;
//     } else {
//         number3++;
//     }
// }
// document.write(count);


// Предлагать пользователю решить пример 2 + 2 * 2 до тех пор, пока он не решит его правильно.
// do {
//     let number = parseInt(prompt("2 + 2 * 2 =\n" +
//                                                   "Enter number:"));
//     if(number == 6) {
//         break;
//         alert("Corect!")
//     } else {
//         continue;
//     }
//
// } while(true);

// Делить число 1000 на 2 до тех пор, пока не получится число меньше 50. Вывести это число и сколько
// делений произвели
// let number = 1000;
// let count = 0;
//
// while (number >= 50) {
//     number /= 2;
//     count++;
// }
// alert(number);
// alert(count);

// Вывести все числа от 1 до 100, которые кратные указанному пользователем числу.
// let number = parseInt(prompt("Enter a number"));
// for (let i = 0; i <= 100; i++) {
//     if(i % number === 0) {
//         alert(i);
//     }
// }

// Вывести каждый 4-й элемент из указанного пользователем
// диапазона. Пользователь указывает минимальное и максимальное значения диапазона.
// let num1 = parseInt(prompt("Enter a number1"));
// let num2 = parseInt(prompt("Enter a number2"));
//
// for (let i = num1; i <= num2; i += 4) {
//     alert(i);
// }

// Запросить число и проверить, простое ли оно. Простое число делится без остатка только на себя и
// на единицу.
// let num = parseInt(prompt("Enter a number"));
// if(num % num === 0 || num % 1 === 0) {
//     alert("number is simple");
// } else {
//     alert("number isn`t simple");
// }