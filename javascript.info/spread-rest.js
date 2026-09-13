// The Core Mechanics of ... (Rest and Spread)

// In JavaScript, the three dots (...) have a split personality. Depending on where you use them, they are either the Spread Operator (the unpacker) or the Rest Parameter (the gatherer).

// If you understand the difference between these two identities, you will never get confused by them again.

// Identity 1: The Spread Operator (The Unpacker)

// The Analogy: Imagine an array or an object is a tightly sealed cardboard box. The Spread operator takes a box cutter, slices the box open, and dumps all the individual items out onto the table.

// You use Spread when you want to take data out of an existing structure to put it somewhere new.

// 1. Copying Arrays (The Immutability Rule)

// In JavaScript, if you do const newArr = oldArr, you didn't make a copy; you just created a second remote control pointing to the exact same TV. If you change newArr, oldArr changes too.
// Spread fixes this by dumping the items into a brand new box.

// const original = ["apple", "banana"];
// // Open a new box [], dump the original items inside.
// const safeCopy = [...original]; 


// 2. Merging Arrays

// const meats = ["bacon", "beef"];
// const veggies = ["carrot", "celery"];
// const feast = [...meats, "potatoes", ...veggies]; 
// // ["bacon", "beef", "potatoes", "carrot", "celery"]


// 3. Object Merging and Overwriting

// Just like arrays, you can spread objects. The strict rule here is Order Matters. If two objects share the same key, the one that is spread last wins.

// const user = { name: "Alice", age: 25 };
// const updates = { age: 26, role: "admin" };

// // Dump the user box, then dump the updates box. 'age' gets overwritten.
// const updatedUser = { ...user, ...updates }; 
// // { name: "Alice", age: 26, role: "admin" }


// 4. Passing Array Items to Math Functions (The Edabit Connection)

// Remember your minMax Edabit challenge? Math.max() doesn't accept an array. It expects individual numbers: Math.max(1, 5, 10). Spread unpacks the array for you!

// const numbers = [10, 5, 99, 2];
// const highest = Math.max(...numbers); // Works! The array is unpacked.


// Identity 2: The Rest Parameter (The Gatherer)

// The Analogy: The Rest parameter is a giant broom and a dustpan. It sweeps up any loose, individual items and stuffs them into a brand new array.

// You use Rest when you don't know how much data is coming at you, and you want to catch it all safely in a box.

// 1. Catching Function Arguments (The Debounce Connection)

// This is exactly what caused your NaN error in the debounce test! The test was firing debouncedIncrement(42, "hello", true). Your function had no bucket to catch them.

// By putting ...args inside the function parentheses, you tell JavaScript: "Take every single argument passed to this function, no matter how many there are, and bundle them into an array named args."

// function catchEverything(...args) {
//   console.log(args);
// }

// catchEverything(1, 2, "hello"); 
// // Output: [1, 2, "hello"]


// 2. The Strict Rule of Rest

// Because Rest is a broom sweeping up the "rest" of the items, it must always be the very last parameter.

// // ✅ CORRECT: Catch the first item, sweep up the rest.
// function greet(greeting, ...names) { } 

// // ❌ ERROR: You cannot sweep up the "rest" and then expect more items.
// function greet(...names, greeting) { } 


// Practice Challenges

// Here is a dataset to practice your new unpacking and gathering skills. Do not use .push() or .assign(). Use only the ... operator.

// const defaultSettings = { theme: "light", notifications: true, volume: 50 };
// const userProfile = { username: "coder123", role: "user" };
// const highScores = [1500, 2300, 900, 3200];


// Challenge 1: The Settings Override (Spread)

// Write the code to create a new object called appConfig. It should contain everything in defaultSettings, but overwrite the theme to be "dark", and add the userProfile object directly into it.

// Challenge 2: The High Score (Spread)

// Write a one-liner to find the lowest score in the highScores array using Math.min().

// Challenge 3: The Gatherer (Rest)

// Write a function called logVIPs. It should accept a message string as the first parameter, and then use the Rest parameter to catch any number of names passed after it.
// (Example: logVIPs("Welcome", "Alice", "Bob") should log the message, and then log the array of names).


const defaultSettings = { theme: "light", notifications: true, volume: 50 };
const userProfile = { username: "coder123", role: "user" };
const highScores = [1500, 2300, 900, 3200];

const appConfig = {...defaultSettings,...userProfile, theme: "dark"}
console.log(appConfig)

const lowestScore = Math.min(...highScores)

const logVIPs = (message, ...names) => {
    console.log(message, ...names)
}

logVIPs("Welcome", "Alice", "Bob")