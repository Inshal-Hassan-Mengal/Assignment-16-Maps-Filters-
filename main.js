// 1. Use map() to double each number in the array: [1, 2, 3, 4, 5].
const numbers = [1 , 2 ,3 ,4 ,5]
const doubled = numbers.map(num => num * 2);

console.log(doubled);



// 2. Convert strings to uppercase
let fruits = ["apple", "banana", "cherry"];
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
console.log(upperFruits);

// 3. Extract names from objects
let people = [{name: "Alice"}, {name: "Bob"}, {name: "Charlie"}];
let names = people.map(p => p.name);
console.log(names);

// 4. Get length of each word
let animals = ["dog", "elephant", "tiger"];
let lengths = animals.map(a => a.length);
console.log(lengths);

// 5. Add "-done" to each task
let tasks = ["task1", "task2", "task3"];
let doneTasks = tasks.map(t => t + "-done");
console.log(doneTasks);

// 6. Square each number
let nums = [2, 4, 6, 8];
let squares = nums.map(n => n * n);
console.log(squares);

// 7. Add $ sign to prices
let prices = [10, 25, 50];
let priceStrings = prices.map(p => "$" + p);
console.log(priceStrings);

// 8. Format dates
let dates = ["2025-01-01", "2025-12-25"];
let readableDates = dates.map(d => new Date(d).toDateString());
console.log(readableDates);

// 9. Check if numbers are even
let number = [1, 2, 3, 4, 5];
let isEven = number.map(n => n % 2 === 0);
console.log(isEven);

// 10. Append index to each string
let words = ["a", "b", "c"];
let withIndex = words.map((w, i) => w + i);
console.log(withIndex);

// 11. Keep only even numbers
let nums2 = [1, 2, 3, 4, 5, 6];
let evens = nums2.filter(n => n % 2 === 0);
console.log(evens);

// 12. Remove negative numbers
let mixedNums = [-3, 4, -1, 7, -5];
let positiveNums = mixedNums.filter(n => n >= 0);
console.log(positiveNums);

// 13. Names longer than 4 characters
let namesList = ["Joe", "Elizabeth", "Tom", "Anna"];
let longNames = namesList.filter(n => n.length > 4);
console.log(longNames);

// 14. Get active users
let users = [
  {name: "Alice", active: true},
  {name: "Bob", active: false}
];
let activeUsers = users.filter(u => u.active);
console.log(activeUsers);

// 15. Words starting with "a"
let words2 = ["apple", "banana", "avocado", "grape"];
let aWords = words2.filter(w => w.startsWith("a"));
console.log(aWords);

// 16. Numbers greater than 10
let nums3 = [5, 12, 8, 20];
let greaterThanTen = nums3.filter(n => n > 10);
console.log(greaterThanTen);

// 17. Remove falsy values
let values = [0, 1, false, "hello", "", null];
let truthyValues = values.filter(v => v);
console.log(truthyValues);

// 18. Strings that include "code"
let strings = ["I love code", "coding is fun", "hello world"];
let codeStrings = strings.filter(s => s.includes("code"));
console.log(codeStrings);

// 19. Remove null and undefined
let stuff = [1, null, 2, undefined, 3];
let cleanStuff = stuff.filter(s => s != null);
console.log(cleanStuff);

// 20. Products cheaper than 100
let products = [
  {name: "Phone", price: 99},
  {name: "Tablet", price: 120}
];
let cheapProducts = products.filter(p => p.price < 100);
console.log(cheapProducts);

// 21. Sum all numbers
let nums4 = [1, 2, 3, 4];
let sum = nums4.reduce((total, n) => total + n, 0);
console.log(sum);

// 22. Find max number
let nums5 = [3, 7, 2, 9];
let maxNum = nums5.reduce((max, n) => n > max ? n : max);
console.log(maxNum);

// 23. Count occurrences
let fruits2 = ["apple", "banana", "apple", "orange", "banana"];
let count = fruits2.reduce((obj, fruit) => {
  obj[fruit] = (obj[fruit] || 0) + 1;
  return obj;
}, {});
console.log(count);





