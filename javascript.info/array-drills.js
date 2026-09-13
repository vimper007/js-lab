const users = [
  { id: 1, name: "Alice", role: "admin", active: true, score: 120 },
  { id: 2, name: "Bob", role: "user", active: false, score: 85 },
  { id: 3, name: "Charlie", role: "user", active: true, score: 200 },
  { id: 4, name: "Diana", role: "moderator", active: true, score: 150 }
];

// TASK 1: Use map() to create an array of just the users' names.
// EXPECTED OUTPUT: ["Alice", "Bob", "Charlie", "Diana"]
const justNames = users.map(user=>user.name)
console.log("Task 1:", justNames);


// TASK 2: Use filter() to create an array of ONLY the active users.
// EXPECTED OUTPUT: [{id: 1...}, {id: 3...}, {id: 4...}] (Alice, Charlie, Diana)
const activeUsers = users.filter(user=>user.active)
console.log("Task 2:", activeUsers);


// TASK 3: Use find() to grab the exact object where the id is 3.
// EXPECTED OUTPUT: { id: 3, name: "Charlie", role: "user", active: true, score: 200 }
const userNumberThree = users.find(user=>user.id === 3)
console.log("Task 3:", userNumberThree);


// TASK 4A: Use some() to check if there is AT LEAST ONE "admin" in the array.
// EXPECTED OUTPUT: true
const hasAdmin = users.some(user=>user.role === "admin")
console.log("Task 4A:", hasAdmin);

// TASK 4B: Use every() to check if EVERY user is active.
// EXPECTED OUTPUT: false
const allActive = users.every(user=>user.active)
console.log("Task 4B:", allActive);


// TASK 5: Use reduce() to calculate the total sum of everyone's score.
// EXPECTED OUTPUT: 555
const totalScore = users.reduce((acc,curr)=>acc+curr.score,0)
console.log("Task 5:", totalScore);


// TASK 6A: Take this string and use split() to turn it into an array of words.
// EXPECTED OUTPUT: ["javascript", "react", "css"]
const rawTags = "javascript,react,css";
const tagsArray = rawTags.split(",")
console.log("Task 6A:", tagsArray);

// TASK 6B: Take the array of names from Task 1 and use join() to make a single comma-separated string.
// EXPECTED OUTPUT: "Alice, Bob, Charlie, Diana"
const namesString = users.map(user=>user.name).join(",")
console.log("Task 6B:", namesString);