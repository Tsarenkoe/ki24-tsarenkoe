// Викликає функції з lab1.js і виводить результати в консоль.

console.log('=== Завдання 0: containsBirthDay ===');
const birthDay = 18; // Замініть на число дня вашого народження.

console.log(
    'containsBirthDay([1..10], birthDay):',
    containsBirthDay([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], birthDay)
);
console.log(
    'containsBirthDay([11..20], birthDay):',
    containsBirthDay([11, 12, 13, 14, 15, 16, 17, 18, 19, 20], birthDay)
);
console.log(
    'containsBirthDay([21..31], birthDay):',
    containsBirthDay([21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31], birthDay)
);


console.log('=== Завдання 1: myIndexOf та вбудований indexOf() ===');
const indexOfNumbers = [10, 20, 30, 20];

console.log('myIndexOf([10, 20, 30, 20], 20):', myIndexOf(indexOfNumbers, 20));
console.log('[10, 20, 30, 20].indexOf(20):', indexOfNumbers.indexOf(20));

console.log('myIndexOf([10, 20, 30, 20], 50):', myIndexOf(indexOfNumbers, 50));
console.log('[10, 20, 30, 20].indexOf(50):', indexOfNumbers.indexOf(50));

const letters = ['a', 'b', 'c'];
console.log("myIndexOf(['a', 'b', 'c'], 'c'):", myIndexOf(letters, 'c'));
console.log("['a', 'b', 'c'].indexOf('c'):", letters.indexOf('c'));


console.log('=== Завдання 2: myFilter та вбудований filter() ===');
const filterNumbers = [1, 2, 3, 4, 5, 6];
const isEven = function (number) {
    return number % 2 === 0;
};

console.log(
    'myFilter — парні числа з [1, 2, 3, 4, 5, 6]:',
    myFilter(filterNumbers, isEven)
);
console.log(
    'filter() — парні числа з [1, 2, 3, 4, 5, 6]:',
    filterNumbers.filter(isEven)
);

const anotherNumbers = [4, 11, 25, 7, 10];
const greaterThanTen = function (number) {
    return number > 10;
};

console.log(
    'myFilter — числа > 10 з [4, 11, 25, 7, 10]:',
    myFilter(anotherNumbers, greaterThanTen)
);
console.log(
    'filter() — числа > 10 з [4, 11, 25, 7, 10]:',
    anotherNumbers.filter(greaterThanTen)
);


console.log('=== Завдання 3: shift() та pop() ===');
console.log('getShiftAndPopResult():', getShiftAndPopResult());


console.log('=== Завдання 4: getNonCommonElements ===');
console.log(
    'getNonCommonElements([1, 2, 3, 4], [3, 4, 5, 6]):',
    getNonCommonElements([1, 2, 3, 4], [3, 4, 5, 6])
);
console.log(
    'getNonCommonElements([10, 20, 30], [20, 40]):',
    getNonCommonElements([10, 20, 30], [20, 40])
);
