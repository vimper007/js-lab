// The Core Mechanics of Scope and Closures

// To understand Closures, you first must understand Lexical Scope. It sounds like a scary computer science term, but the rule is actually incredibly simple.

// Part 1: Lexical Scope (The One-Way Glass)

// The Analogy: Imagine every set of curly braces { } (like a function or an if statement) is a room made of one-way glass.
// If you are inside the room, you can see everything outside. But if you are outside the room, you cannot see what is inside.

// The 2 Strict Rules of Scope

// 1. Functions can see OUT.
// If a variable is declared outside a function, the function can use it.

// let player = "Mario"; // Outside the room

// function greet() {
//   console.log(`Hello, ${player}`); // Sees OUT to grab "Mario". Works perfectly.
// }

// 2. The outside CANNOT see IN.
// If a variable is declared inside a function, it is trapped in that room forever. The outside world doesn't even know it exists.

// function calculateScore() {
//   let points = 100; // Trapped inside the room
// }

// console.log(points); // ❌ ReferenceError: points is not defined. The outside can't see in.

// Part 2: Closures (The Backpack)

// Now, let's bend the rules. What happens if a function is born inside another function, and then leaves that room?

// The Analogy: When a function is created, it packs a "backpack". Inside this backpack, it permanently stores a copy of every variable that was in the room when it was born. Even if the function is moved somewhere else, it never loses its backpack.

// This phenomenon is called a Closure.

// The Syntax

// Let's look at the classic "Counter" example (this is exactly how React's useState works under the hood):

// function createCounter() {
//   let count = 0; // The hidden vault variable

//   // We return a brand new function to the outside world
//   return function() {
//     count = count + 1; // It reaches into its backpack to find 'count'
//     return count;
//   };
// }

// const myClicker = createCounter();
// // At this exact moment, createCounter() finishes running and dies.
// // Normally, 'count' would be destroyed.

// console.log(myClicker()); // 1
// console.log(myClicker()); // 2
// console.log(myClicker()); // 3

// Why Did That Work?

// Because the inner function was born inside createCounter, it packed let count = 0 into its backpack.
// Even though createCounter finished and died, myClicker is still holding onto that backpack. It has a permanent, private memory.

// This is exactly what you did in debounce! You created let timer; and the returned function kept it in its backpack so it could remember the ticket number between button clicks!

// Practice Challenges

// No arrays or objects to manipulate here. Just trace the memory.

// Challenge 1: The Scope Test

// Without running the code, what will print to the console? If it crashes, why?

// let boss = "Bowser";

// function levelOne() {
//   let boss = "Goomba";

//   function levelTwo() {
//     console.log("Fighting: " + boss);
//   }

//   levelTwo();
// }

// levelOne();

// Challenge 2: The Bank Account (Closure)

// Write a function called openBank(initialBalance).
// It should return a function that accepts an amount to deposit, adds it to the balance, and returns the new total.
// (The outside world should never be able to directly modify the balance, only the returned function can).

// Expected Behavior:

// const myBank = openBank(100);
// console.log(myBank(50)); // Should print 150
// console.log(myBank(20)); // Should print 170

let boss = "Bowser";

function levelOne() {
  let boss = "Goomba";

  function levelTwo() {
    console.log("Fighting: " + boss);
  }

  levelTwo();
}

levelOne();

function openBank(initialBalance) {
  let total = initialBalance;
  return function (newIncome) {
    return (total += newIncome);
  };
}

const myBank = openBank(100);
console.log(myBank(50)); // Should print 150
console.log(myBank(20)); // Should print 170

const bank = {
  balance: 0,
  deposit: function (amount) {
    return (this.balance += amount);
  },
  withdraw: function (amount) {
    return (this.balance -= amount);
  },
};

console.log(bank.deposit(100))
console.log(bank.deposit(100))
