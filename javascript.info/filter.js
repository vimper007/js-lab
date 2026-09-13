// The Core Mechanic of filter()

// In plain English: filter() is like a bouncer at a club. It checks every single item in your array, asking a true/false question. If the item passes (true), it gets copied into a brand new array. If it fails (false), it is ignored.

// The Syntax

// const results = array.filter((item) => {
//   return item.price < 50; // Must evaluate to true or false
// });


// The 3 Strict Rules of filter() (The Ins and Outs)

// 1. It NEVER short-circuits (Exhaustive Iteration)

// Unlike find(), filter() does not stop early when it sees a true. It is forced to iterate through the entire array every single time, testing every single element before returning the final array.

// 2. It ALWAYS returns an array (No undefined)

// If find() fails, it returns undefined.
// If filter() fails to find any matches, it returns an empty array: [].

// 3. The "Empty Array" Trap (The Interview Trap)

// Because arrays (even empty ones) are "truthy" in JavaScript, writing an if-statement like if (matches) will ALWAYS evaluate to true.
// To check if a filter actually found anything, you MUST check the length:

// if (matches.length > 0) {
//   // We actually found items!
// }


// Practice Challenges

// Here is your e-commerce dataset again:

// const inventory = [
//   { id: 101, name: 'Laptop', price: 999, inStock: true },
//   { id: 102, name: 'Mouse', price: 25, inStock: false },
//   { id: 103, name: 'Keyboard', price: 75, inStock: true },
//   { id: 104, name: 'Monitor', price: 200, inStock: true }
// ];


// Challenge 1: The Multiple Match

// Write the code to filter the array to ONLY include items where inStock is strictly equal to true.

// Challenge 2: The Array Fallback (The Empty Array Trap)

// Write the code to filter for items that cost more than 1000. Then, write an if/else block that checks if the resulting array is empty. If it has items, log "Premium items found". If it is empty, log "No premium items".

// Challenge 3: The Exclusion Principle

// filter() is the standard way to "delete" items in modern React.
// Write the code to filter the inventory to return everything EXCEPT the 'Keyboard' (id: 103). (Hint: use the !== operator).

const inventory = [
  { id: 101, name: 'Laptop', price: 999, inStock: true },
  { id: 102, name: 'Mouse', price: 25, inStock: false },
  { id: 103, name: 'Keyboard', price: 75, inStock: true },
  { id: 104, name: 'Monitor', price: 200, inStock: true }
];

const inStock = inventory.filter(item=>item.inStock)
console.log(inStock)

const moreThan1000 = inventory.filter(item=>item.price > 1000)
console.log(moreThan1000)

if(moreThan1000.length > 0){
    console.log("Premium items found")
} else {
    console.log("No premium items")
}

const notKeyboard = inventory.filter(item => item.id !== 103)
console.log(notKeyboard)