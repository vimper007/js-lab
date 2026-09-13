// The Core Mechanics of Destructuring

// In plain English: Destructuring is The Extractor. It is a syntax shortcut that allows you to reach into an object or an array, grab exactly the specific items you want, and assign them to local variables all in one line of code.

// If Spread (...) is dumping the whole box out on the table, Destructuring is reaching in and pulling out exactly what you need.

// Part 1: Object Destructuring

// This is used constantly in React. When you get a massive user object from a database, you rarely need the whole thing. You just want the name and the email.

// The Syntax

// const user = { id: 101, username: "Alice", role: "admin", isBanned: false };

// // The Extractor: Reach into 'user', find 'username' and 'role', and make them variables.
// const { username, role } = user;

// console.log(username); // "Alice"

// The 3 Strict Rules of Object Destructuring

// 1. The Exact Match Rule
// Because objects don't have a guaranteed order, the variable names you put inside the { } must perfectly match the keys inside the object. If you ask for const { name } = user;, it will be undefined because the key is username.

// 2. The Renaming Trick (The Alias)
// What if you want to extract username but call the variable firstName in your local code? You use a colon : to rename it.
// Read this as: "Extract username, but rename it to firstName."

// const { username: firstName } = user;
// console.log(firstName); // "Alice"

// 3. The Safety Net (Default Values)
// Sometimes APIs are missing data. You can provide a fallback value using the = sign. If the property exists, it ignores the default. If it's missing, it uses your safety net.

// const { theme = "light" } = user; // user doesn't have a theme, so it becomes "light"

// Part 2: Array Destructuring

// Array destructuring uses [ ] instead of { }.

// The Syntax

// const colors = ["red", "blue", "green", "yellow"];

// const [primary, secondary] = colors;
// console.log(primary); // "red"
// console.log(secondary); // "blue"

// The Strict Rules of Array Destructuring

// 1. The Order Rule (Index Matters)
// Unlike objects, arrays don't have keys. You can name your variables whatever you want! But order is absolute. The first variable you type gets the 1st item. The second variable gets the 2nd item.

// 2. The Skipper (Ignoring Items)
// If you only want the 1st and 3rd items, you can literally just leave a blank space between commas to skip an index.

// const [first, , third] = colors; // Skips "blue"
// console.log(third); // "green"

// The Ultimate Combo: Destructuring + Rest (...)

// This is one of the most powerful patterns in modern JavaScript. You can use the "Gatherer" broom (...) inside a destructuring assignment to sweep up whatever you didn't specifically extract.

// const car = { make: "Ford", model: "Mustang", year: 1969, color: "black" };

// // Extract the make. Sweep EVERYTHING else into a new object called 'details'
// const { make, ...details } = car;

// console.log(make);    // "Ford"
// console.log(details); // { model: "Mustang", year: 1969, color: "black" }

// Practice Challenges

// Here is your dataset:

// const apiResponse = {
//   status: 200,
//   data: {
//     heroName: "Batman",
//     city: "Gotham",
//     gadgets: ["Batarang", "Grapple Gun", "Smoke Pellet"]
//   }
// };

// Challenge 1: The Object Extractor

// Write a one-liner to extract heroName and city directly from apiResponse.data.

// Challenge 2: The Alias & Default

// Write a one-liner to extract heroName from apiResponse.data, but rename it to character. In the exact same line, try to extract a key called partner, but give it a default value of "Robin".

// Challenge 3: The Array Skipper

// Using array destructuring, write a one-liner to extract the 1st and 3rd gadgets from the gadgets array into variables called primary and tertiary.

const apiResponse = {
  status: 200,
  data: {
    heroName: "Batman",
    city: "Gotham",
    gadgets: ["Batarang", "Grapple Gun", "Smoke Pellet"],
  },
};

const { heroName, city } = apiResponse.data;

const { heroName: character, partner = "Robin" } = apiResponse.data;

const [primary, , tertiary] = apiResponse.data.gadgets;
