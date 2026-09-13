// The Core Mechanics of Object Traversal

// In plain English: These are the Translators. Because you cannot use map(), filter(), or reduce() directly on an object, you use these methods to transform the object into an array first.

// The Syntax

// const user = { name: "Alice", age: 25 };

// const keys = Object.keys(user);       // ["name", "age"]
// const values = Object.values(user);   // ["Alice", 25]
// const entries = Object.entries(user); // [ ["name", "Alice"], ["age", 25] ]


// The Strict Rules (The Ins and Outs)

// 1. The Global Object Prefix

// With arrays, you attach the method directly to your variable: myArray.map().
// With objects, you CANNOT do myObject.keys(). You must use the capital-O Object global constructor and pass your variable inside the parentheses: Object.keys(myObject).

// 2. The Outputs

// keys() returns an array of strings. Even if your object key is a number (like 1: "apple"), it becomes a string in the array (["1"]).

// values() returns an array of the exact values. If your values are booleans, numbers, or even other objects, they maintain their original data type.

// entries() returns a 2D array (an array of arrays). Each inner array is exactly two items long: [key, value].

// 3. The Order Quirk

// Arrays guarantee order; objects do not. While modern JavaScript generally keeps keys in the order you wrote them, it will auto-sort number-like keys to the top. Never rely on the exact order of an object's keys.

// Practice Challenges

// Here is a dataset representing the configuration settings for a user's app:

// const settings = {
//   theme: "dark",
//   notifications: true,
//   autoSave: false,
//   volume: 80
// };


// Challenge 1: The Keys

// Write the code to extract all the setting names into an array.
// (Expected output: ["theme", "notifications", "autoSave", "volume"])

// Challenge 2: The Values

// Write the code to extract all the setting values into an array.
// (Expected output: ["dark", true, false, 80])

// Challenge 3: The Entries

// Write the code to extract the settings into a 2D array of key-value pairs.
// (Expected output: [["theme", "dark"], ["notifications", true], ["autoSave", false], ["volume", 80]])


const settings = {
  theme: "dark",
  notifications: true,
  autoSave: false,
  volume: 80
};

const keys = Object.keys(settings)
console.log(keys)

const values = Object.values(settings)
console.log(values)

const entries = Object.entries(settings)
console.log(entries)