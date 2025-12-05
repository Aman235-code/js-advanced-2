// console.log("first");
// console.log("second");
// setTimeout(() => {
//   console.log("third");
// }, 5000);

// console.log("fourth");

// line by line code execution - sync code
// when it starts to run - async

// callback -> send one function as a parameter in another func
// function late(fnc){
//     setTimeout(()=>{
//         fnc
//     }, Math.floor(Math.random()*10)*1000)
// }

// late(function(){
//     console.log("Hola")
// })

// callback hell
// function getProfile(username, cb) {
//   console.log("Fetching profile data....");
//   setTimeout(() => {
//     console.log(`profile fetched of ${username}`);
//     cb({ _id: 1, username, age: 26, email: "aman@gmail.com" });
//   }, 2000);
// }

// function getPosts(id, cb) {
//   console.log("Getting all posts");
//   setTimeout(() => {
//     cb({ _id: id, posts: ["hola", "Amigo"] });
//   }, 3000);
// }

// function savedPosts(id, cb) {
//   console.log("Fetching saved posts");
//   setTimeout(() => {
//     cb({ _id: id, saved: [1, 2, 3, 4, 5, 6] });
//   }, 3000);
// }

// getProfile("Aman", function (profileData) {
//   console.log(profileData);
//   getPosts(profileData._id, function (posts) {
//     console.log(posts);
//     savedPosts(DataTransfer._id, function (saved) {
//         console.log(saved)
//     });
//   });
// });

// promises
// we create a promise which can go to one state from two states
// either it'll be resolved or rejected
// we dont't know what will be the status, but we have to write code for both of them

// let p = new Promise(function (res, rej) {
//   setTimeout(() => {
//     let rn = Math.floor(Math.random() * 10);
//     if (rn > 5) {
//       res(rn);
//     } else {
//       rej(rn);
//     }
//   }, 3000);
// });

// p.then(function (val) {
//   console.log(val);
// }).catch(function (val) {
//   console.log(val);
// });

// async await

let p = new Promise(function (res, rej) {
  setTimeout(() => {
    let rn = Math.floor(Math.random() * 10);
    if (rn > 5) {
      res(rn);
    } else {
      rej(rn);
    }
  }, 3000);
});

async function abcd() {
  try {
    let val = await p;
    console.log(val);
  } catch (err) { 
    console.log(err);
  }
}
// abcd()

// fetch api
fetch("https://randomuser.me/api/")
  .then(function (rawdata) {
    return rawdata.json();
  })
  .then((data) => {
    console.log(data.results[0].name.first);
  })
  .catch((err) => {
    console.log(err);
  });
