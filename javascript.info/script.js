
// HTML:
// <div id="parent">
//   <button id="child">Click me!</button>
// </div>

const div = document.createElement("div")
const button = document.createElement("button")
div.id = "parent"
button.id = "child"
button.append("Click Me!")
div.appendChild(button) 
document.body.appendChild(div)


const child = document.getElementById("child")
const parent = document.getElementById("parent")

parent.addEventListener("click", (event)=>{
    if(event.target && event.target.id === "child"){
        console.log("Child element clicked")
    } else {
        console.log("parent clicked")
    }
})

child.addEventListener("click", (event)=>{
    // event.stopPropagation()
    console.log("Child CLick")
})