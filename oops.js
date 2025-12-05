function CreateBiscuits(name, price, quantiy, company, category) {
  this.name = name;
  this.pice = price;
  this.quantity = quantiy;
  this.company = company;
  this.category = category;
}

CreateBiscuits.prototype.contant = "static";

let biscuit1 = new CreateBiscuits("Oreo", 10, 5, "Cadburry", "Chcolate");
let biscuit2 = new CreateBiscuits(
  "Fantasy",
  30,
  3,
  "Parle",
  "Chcolate Filled Biscuit"
);

// console.log(biscuit1.contant)

// classes
class CreatePencil {
  constructor(name, company, price, color) {
    this.name = name;
    this.company = company;
    this.price = price;
    this.color = color;
  }

  erase() {
    document.body.querySelectorAll("h1").forEach((elem) => {
      if (elem.style.color == this.color) {
        elem.remove();
      }
    });
  }
  write(text) {
    let h1 = document.createElement("h1");
    h1.textContent = text;
    h1.style.color = this.color;
    document.body.appendChild(h1);
  }
}

let p1 = new CreatePencil("Natraj", "Natraj", 10, "black");
let p2 = new CreatePencil("Doms", "apsara", 16, "blue");

// extends and super
class User {
  constructor(name, address, username, email) {
    this.name = name;
    this.address = address;
    this.username = username;
    this.email = email;
    this.role = "user";
  }

  write(text) {
    let h1 = document.createElement("h1");
    h1.textContent = `${this.name} : ${text}`;
    document.body.appendChild(h1);
  }
}

class Admin extends User {
  constructor(name, address, username, email) {
    super(name, address, username, email);
    this.role = "admin";
  }

  remove() {
    document.querySelectorAll("h1").forEach(function (elem) {
      elem.remove();
    });
  }
}

let u1 = new User("Harsh", "Bhopal", "sync123", "h@h.com");
let u2 = new User("Aman", "Add2", "amancom", "aman@h.com");
let a1 = new Admin("admin1", "India", "adddd", "a@gmail.com");

// classical inheritance - js, java extends, create class and extend
// prototypal inheritance - object inherits from anoter object
let coffee = {
  color: "dark",
  drink: function () {
    console.log("drinking.....");
  },
};

let arabiataCoffee = Object.create(coffee);
arabiataCoffee.taste = "bitter";
arabiataCoffee.drink();
console.log(arabiataCoffee);
