// The Core Mechanics of join() and split()

// In plain English: These are the Transformers. They are opposites. split() tears a string apart into an array. join() glues an array together into a string.

// (Note: split is technically a String method, not an Array method, but they are always learned together).

// The Syntax

// const words = "hello world".split(" "); // ["hello", "world"]
// const sentence = ["hello", "world"].join("-"); // "hello-world"


// The Strict Rules (The Ins and Outs)

// 1. The Delimiter is the Blade/Glue

// The string you pass into the parentheses is the delimiter.

// In split(delimiter), it acts as the blade, cutting the string every time it sees that character. The blade itself is thrown away.

// In join(delimiter), it acts as the glue, sticking that character between every item in the array.

// 2. The Empty String Trick

// If you pass an empty string "" (no spaces):

// "dog".split("") cuts between every single letter: ["d", "o", "g"].

// ["c","a","t"].join("") glues them with nothing in between: "cat".

// 3. The Default Comma

// If you forget to provide a delimiter to join(), JS defaults to a comma ,.
// ["a", "b"].join() becomes "a,b".

// Practice Challenges

// Challenge 1: The CSV Parser (split)

// APIs often send data as comma-separated strings.
// Take this string: const rawTags = "react,javascript,css";
// Write the code to turn it into an array of 3 separate tags.

// Challenge 2: The URL Builder (join)

// Take this array: const path = ["www.mysite.com", "users", "12345"];
// Write the code to glue it into a single valid URL string using forward slashes /.

const rawTags = "react,javascript,css";
const tag = rawTags.split(",")
console.log(tag)

const path = ["www.mysite.com", "users", "12345"]
const url = path.join("/")
console.log(url)