const inventory = [
  { id: 101, name: 'Laptop', price: 999, inStock: true },
  { id: 102, name: 'Mouse', price: 25, inStock: false },
  { id: 103, name: 'Keyboard', price: 75, inStock: true },
  { id: 104, name: 'Monitor', price: 200, inStock: true }
];

const find1 = inventory.find(item => item.id === 103)
console.log(find1)

const lessThan100 = inventory.find(item=>item.price < 100)
console.log(lessThan100)

const webcam = inventory.find(item => item.name === "Webcam")

if(webcam){
    console.log("Found it!")
} else {
    console.log("Out of stock!")
}