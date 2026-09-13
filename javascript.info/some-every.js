// The Core Mechanics of some() and every()

// In plain English: These are your Boolean Checkers. They never return an array, and they never return an object. They only return true or false.

// some() asks: "Does at least one item pass this test?"

// every() asks: "Does every single item pass this test?"

// The Syntax

// const hasAdmin = users.some(user => user.role === 'admin'); // true or false
// const allActive = users.every(user => user.isActive); // true or false


// The Strict Rules (The Ins and Outs)

// 1. The Short-Circuit (The Performance Win)

// Both methods are incredibly fast because they are lazy:

// some() stops checking the exact millisecond it sees a true. (If the first person is an admin, it doesn't need to check the rest to know that some people are admins).

// every() stops checking the exact millisecond it sees a false. (If the first person is inactive, it doesn't need to check the rest to know that not every person is active).

// 2. The Empty Array Trap (The Math Quirk)

// If you run these on an empty array []:

// [].some(...) always returns false. (It couldn't find some item).

// [].every(...) always returns true. (This is a mathematical concept called "vacuous truth". Since there are no items to fail the test, they all technically pass).

// Practice Challenges

// Here is a dataset of users accessing a document:

// const viewers = [
//   { name: 'Alice', age: 25, hasPaid: true },
//   { name: 'Bob', age: 17, hasPaid: true },
//   { name: 'Charlie', age: 30, hasPaid: false }
// ];


// Challenge 1: The Age Gate (some)

// Write the code to check if at least one viewer is underage (under 18).

// Challenge 2: The Paywall (every)

// Write the code to check if every viewer has paid for access.


const viewers = [
  { name: 'Alice', age: 25, hasPaid: true },
  { name: 'Bob', age: 17, hasPaid: true },
  { name: 'Charlie', age: 30, hasPaid: false }
];

const underage = viewers.some(viewer => viewer.age < 18)
console.log(underage)


const paid = viewers.every(viewer => viewer.hasPaid)
console.log(paid)