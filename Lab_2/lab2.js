/* Завдання 0. Пошук елемента в масиві.*/
function containsBirthDay(numbers, birthDay) {
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] === birthDay) {
            return true;
        }
    }
    return false;
}

/* Завдання 1. Реалізація аналога методу indexOf().*/
function myIndexOf(array, value) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === value) {
            return i;
        }
    }
    return -1;
}


/* Завдання 2. Реалізація аналога методу filter().*/
function myFilter(array, predicate) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (predicate(array[i], i, array)) {
            result.push(array[i]);
        }
    }

    return result;
}


/* Завдання 3. Аналіз роботи методів shift() та pop().*/
function getShiftAndPopResult() {
    const numbers = [10, 20, 30, 40, 50];

    const first = numbers.shift();
    const last = numbers.pop();

    return {
        first: first,
        last: last,
        numbers: numbers
    };
}


/* Завдання 4. Пошук елементів, що не є спільними для двох масивів.*/
function getNonCommonElements(first, second) {
    const result = [];

    // Перший масив
    for (let i = 0; i < first.length; i++) {
        let found = false;
        for (let j = 0; j < second.length; j++) {
            if (first[i] === second[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result.push(first[i]);
        }
    }


    // Другий масив
    for (let i = 0; i < second.length; i++) {
        let found = false;
        for (let j = 0; j < first.length; j++) {
            if (second[i] === first[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result.push(second[i]);
        }
    }

    return result;
}
