// The Core Mechanic of map()

// In plain English: map() is a factory assembly line. It takes an array, runs every single item through a machine (your function), and spits out a brand-new array made of the transformed items.

// It is used constantly in React to turn an array of data into an array of HTML elements.

// The Syntax

// const result = array.map((item) => {
//   return item.price * 2; // What you return becomes the new item
// });


// The 3 Strict Rules of map() (The Ins and Outs)

// 1. The 1-to-1 Ratio (No Deletions)

// map() is physically incapable of changing the length of an array. If you put 10 items in, you will get exactly 10 items out. You cannot use map() to delete items; that is the job of filter().

// 2. Immutability (It Leaves the Original Alone)

// Just like filter(), map() allocates a completely new array in the computer's memory. Your original array is perfectly preserved.

// 3. The undefined Trap (The Forgotten Return)

// Because map() absolutely must output an item for every input, if you write a function but forget to return a value, JavaScript defaults to returning undefined.
// If you forget the return keyword, you will end up with an array that looks like this: [undefined, undefined, undefined, undefined].

// (Note: Implicit returns, where you skip the { } brackets like item => item.name, automatically handle the return for you, avoiding this trap).

// Practice Challenges

// Here is your dataset again:

// const inventory = [
//   { id: 101, name: 'Laptop', price: 999, inStock: true },
//   { id: 102, name: 'Mouse', price: 25, inStock: false },
//   { id: 103, name: 'Keyboard', price: 75, inStock: true },
//   { id: 104, name: 'Monitor', price: 200, inStock: true }
// ];


// Challenge 1: The Plucker

// The most common use of map() is "plucking" a single property out of a complex object.
// Write the code to map over the inventory and return an array of just the product names.
// (Expected output: ['Laptop', 'Mouse', 'Keyboard', 'Monitor'])

// Challenge 2: The Math Transformer

// Write the code to map over the inventory and return an array of prices, but add 10 to every price (pretend it's a shipping fee).
// (Expected output: [1009, 35, 85, 210])

// Challenge 3: The Object Reshaper

// Sometimes you need to return a new object with a different shape.
// Write the code to map over the inventory and return a new array of objects that ONLY have the id and the name.
// (Hint for implicit returns: If you implicitly return an object, you must wrap the object in parentheses so the engine doesn't confuse it with a function block: item => ({ ... }) )



const inventory = [
  { id: 101, name: 'Laptop', price: 999, inStock: true },
  { id: 102, name: 'Mouse', price: 25, inStock: false },
  { id: 103, name: 'Keyboard', price: 75, inStock: true },
  { id: 104, name: 'Monitor', price: 200, inStock: true }
];

const items = inventory.map(item => item.name)
console.log(items)


const add10 = inventory.map(items => items.price + 10)
console.log(add10)

const reshape = inventory.map(item => ({id:item.id, name:item.name}))
console.log(reshape)