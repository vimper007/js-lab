// The Core Mechanic of reduce()

// In plain English: reduce() is a snowball rolling down a hill. It takes an array, loops over it, and squishes all the items together into one single value.

// You provide a starting point (the initial snowball), and as the engine visits each item in the array, it adds to or modifies that snowball.

// The Syntax

// const total = array.reduce((accumulator, item) => {
//   return accumulator + item.price;
// }, 0); // The '0' is your starting value!

// The 3 Strict Rules of reduce() (The Ins and Outs)

// 1. The Two-Parameter Callback (The Snowball and the Flake)

// Unlike map or filter which just take (item), reduce strictly requires two parameters:

// The Accumulator: This is the running total (the snowball).

// The Item: This is the current array item the loop is looking at.

// 2. The Initial Value (The Starting Point)

// Always, always, always provide a starting value as the second argument to the reduce function (after your callback).
// If you are adding numbers, start with 0. If you are building a string, start with "".
// (If you forget this, the engine uses the first object in your array as the starting total, which leads to massive bugs when you try to add a number to an object).

// 3. The Required Return (Pass It On)

// Whatever you return inside the function becomes the Accumulator for the next loop.
// If you write if statements inside a reduce, you MUST make sure every path returns the accumulator, otherwise your snowball suddenly turns into undefined halfway down the hill.

// Practice Challenges

// Here is a dataset representing a user's shopping cart:

// const cart = [
//   { id: 1, name: 'Laptop', price: 1000, qty: 1 },
//   { id: 2, name: 'Mouse', price: 25, qty: 2 },
//   { id: 3, name: 'Keyboard', price: 75, qty: 1 }
// ];

// Challenge 1: The Cash Register

// Write the code to reduce the cart array down to a single number: the total cost of all items.
// (Hint: Don't forget to multiply the price by the qty for each item!)

// Challenge 2: The Item Counter

// Write the code to reduce the cart array down to a single number: the total amount of physical items in the cart (the total qty).

// Challenge 3: The Conditional Reducer

// Write the code to reduce the cart down to the total cost, but ONLY add the item to the total if its price is greater than 50. If it's less than 50, just return the current accumulator without adding to it.
// (Hint: You will need a standard { } block with an if/else statement for this one).

const cart = [
  { id: 1, name: "Laptop", price: 1000, qty: 1 },
  { id: 2, name: "Mouse", price: 25, qty: 2 },
  { id: 3, name: "Keyboard", price: 75, qty: 1 },
];

const register = cart.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
console.log(register);

const totalQty = cart.reduce((acc, curr) => acc + curr.qty, 0);
console.log(totalQty)

const greater50 = cart.reduce((acc, curr) => {
    if(curr.price > 50){
        return acc + curr.price
    } else {
        return acc
    }
},0)

console.log(greater50)