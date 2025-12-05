// scope - functional scope, global and block scope

// functional scope - only used inside function
// global scope - used anywhere in the code
// block scope - used inside block only (if, for, while) used inside the curly braces {}

// var - functional scope and global scope
function abcd() {
  var a = 12;
}

// console.log(a); // error - a is not defined

// global scope - not defined inside any function or block ({})
var a = 34;
var b = 10;

// block scope example
if (true) {
  var c = 56; // var is block scope
}

// execution context
// it is a concept that explains how the code is executed in javascript
// two phases - memory phase and execution phase

function abcd() {
  var a = 12; // memory phase - a is created and assigned undefined
  var b = 13; // memory phase - b is created and assigned undefined
  var c = 14; // memory phase - c is created and assigned undefined

  // ...... execution phase - a is assigned 12
  // ...... execution phase - b is assigned 13
  // ...... execution phase - c is assigned 14
}

// Lexical Scope vs Dynamic Scope
// Lexical Scope - the scope of a variable is determined by the structure of the code (where it is written)
// In js we follow lexical scope
// Dynamic Scope - the scope of a variable is determined by the call stack (how the functions are called)

// Example of Lexical Scope
function outer() {
  var a = 10; // a is lexically available to then entire outer function and its inner functions
  function inner() {
    console.log(a); // 10 - inner function can access variable of outer function
  }
}

// Example of Dynamic Scope
let a = 20;
function first() {
  console.log(a); // 20 - first function can access global variable
}

function second() {
  let a = 30;
  first(); // first function is called here
}

second(); // 20 - first function still accesses global variable, not 30
