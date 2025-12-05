// call apply bind
// when we are calling the function you can set this value of that function

let obj = {
  name: "Aman",
  age: 55,
};

function abcd(a, b, c) {
  console.log(this, a, b, c);
}

// abcd(); // here this value becomes window
// abcd.call(); // window
// abcd.call(obj); // this becomes obj

// abcd.call(obj, 1, 2, 3);
// abcd.apply(obj, [1, 2, 3]);

// let fnc = abcd.bind(obj, 1, 2, 3);
// fnc();
