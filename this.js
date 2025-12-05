// this keyword is a special identifier in JavaScript that refers to the context
// in which a function is executed.

// global context
// console.log(this); // In a browser, this will refer to the window object

// Window Object has many properties and methods

// console.log(this.alert("Hello from the global context!")); // Alerts "Hello from the global context!"

// function context
function showThis() {
  console.log(this); // In a regular function, this refers to the global object (window in browsers)
}

// showThis();

// method context
let obj = {
  name: "Aman",
  display: function () {
    // if you use arrow function here this will not refer to obj, it referes to the global object
    console.log(this.name); // In a method, this refers to the object that owns the method
  },
};

// obj.display(); // Outputs: Aman

let obj2 = {
  name: "Rohan",
  age: 45,
  display: () => {
    console.log(this.name); // In an arrow function, this refers to the surrounding lexical context (global object here)
  },
};

// obj2.display(); // Outputs: undefined (or the name property of the global object if it exists)

let obj3 = {
  name: "Sohan",
  age: 30,
  display: function () {
    let innerFunction = () => {
      console.log(this.name); // Arrow function inherits this from the display method's context
    };
    innerFunction();
  },
};
// obj3.display(); // Outputs: Sohan

let obj4 = {
  name: "Mohan",
  age: 28,
  display: function () {
    function fg() {
      console.log(this);  // function inside the function is window 
    }
    fg();
  },
};

// obj4.display(); 

// event handler context
document.querySelector("h1").addEventListener("click", function () {
  alert("You clicked the heading!");
  console.log((this.style.color = "red")); // In an event handler, this refers to the element that received the event
});

// Class context
// in class this value referes to the black object created by the class
class Abcd {
  a = 12;
  constructor() {
    console.log("Hola");
    this.a = 12;
  }
}

let val = new Abcd();
// console.log(val);



