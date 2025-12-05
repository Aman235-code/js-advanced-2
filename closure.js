// Closures
// A function inside its parent function that has access to the parent function's variables even after the parent function has executed
function outerFunction() {
  let outerVariable = "I am from outer function";
  return function innerFunction() {
    console.log(outerVariable); // inner function has access to outer function's variable
  };
}

let closureFunction = outerFunction();
closureFunction(); // 'I am from outer function' - inner function still has access to outer function's variable

function countforme() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
let counter = countforme();
// counter();
// counter();
// counter();
// counter();

// Encapsulation using closures
function clickLimiter() {
  let click = 0; // private variable - not accessible from outside
  return function () {
    if (click < 5) {
      click++;
      console.log(`Button clicked ${click} times`);
    } else {
      console.log("Click limit reached");
    }
  };
}
let clickHandler = clickLimiter();
// clickHandler();
// clickHandler();
// clickHandler();
// clickHandler();
// clickHandler();
// clickHandler();

// toaster
function createtoaster(config) {
  return function (message) {
    let div = document.createElement("div");
    div.className = `fixed ${config.theme === "dark" ? "bg-gray-800" : "bg-white"} text-white px-4 py-2 rounded shadow-lg shadow-blue-300 ${
      config.positionY === "top" ? "top-10" : "bottom-10"
    } ${config.positionX === "right" ? "right-10" : "left-10"}`;

    div.textContent = message;
    document.body.appendChild(div);
    setTimeout(() => {
      document.body.removeChild(div);
    }, config.duration * 1000);
  };
}
let toaster = createtoaster({
  positionX: "right",
  positionY: "top",
  theme: "dark",
  duration: 3,
});

toaster("This is a dummy notification");
