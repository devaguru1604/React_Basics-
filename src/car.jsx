import { createRoot } from 'react-dom/client'

// class Car {
//     constructor(name){
//         this.brand = name;
//     }
// }

// const myCar= new Car("Ford");
// console.log(myCar.brand);

// Method in Classes

// class Student {

//     constructor(stname) {
//         this.studentname = stname;
//     }

//     stdetails() {
//         return ("My name is " + this.studentname);
//     }

// }

//Inheritance 

// class Model extends Student {
//     constructor(stname, model) {
//         super(stname)
//         this.Modelname = model
//     }

//     presentModel() {
//         return (this.stdetails() + ', I am from  ' + this.Modelname)
//     }

// }

// const inheritanve_Model = new Model("John", "Madurai")
// console.log(inheritanve_Model.presentModel())

//Arrow Function

// Normal Function 

// const hello = function(){
//     return "Hello world"
// }

// console.log(hello())

// Arrow Function 

// const hello = () => {
//     return "Hello World"
// }

// console.log(hello())

// Arrow Function With Parameters:

// const greetings = (greet) => {
//     return "Hello World "  +  greet

// }

// console.log(greetings("Welcome"))

// Arrow Function Without Parentheses:

// const welcome = value => "Hello World "+ value

// console.log(welcome("HI"))

// Regular Functions using this 

// class Greetings {
//     constructor(){
//         this.greet = "Welcome"
//         // greet = welcome
//     }

//     display = () => {
//         document.getElementById("test").innerHTML+= this.greet 

//     }
// } 

// const mygreet = new Greetings();
// window.addEventListener("load", mygreet.display)
// document.getElementById("btn").addEventListener("click",  mygreet.display)

//Arrow function using this 

console.log("JavaScript file connected successfully!");

// class Color {
//     constructor() {
//         this.name = "Red"
//     }

//     changecolor = () => {
//         document.getElementById("sample").innerHTML += this.name
//     }
// }

// const mycolor = new Color();
// window.addEventListener("load", mycolor.changecolor)
// document.getElementById("btn").addEventListener("click", mycolor.changecolor)

//Map() in React

//map() syntax
// const numbers = [1, 2, 3, 4, 5]

// const final = numbers.map(x => x * 2)

// console.log(final)

//map() using function 

const fruits = ["apple", "banana", "orange"]

function Fruitlist(){
    return(
        <ul>{fruits.map(x =>
            <li key = {x}>{x}</li>
            
        )}

        </ul>
    )
}



export default Fruitlist 














