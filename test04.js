let a = "aaa";

let b = "bbb";

let c = `ccc`;

//Number

let d = 100;

let e = 254.654549888;

//Boolean

let f = true;

let g = false;

//Array

let h = [10, 20, 30];

console.log(h[1]);

let i = ["a", 100, "c", true, 15.4568, [1, 2, 3]];

console.log(i[4]);

console.log(i[5][2]);

//Object

let j = {
  name: "Somsak",

  age: 20,

  address: {
    province: "Chonburi",

    city: "Bangkok",
  },

  color: ["blue", "red", "green"],

  isMarried: true,
};

console.log(j.name);

console.log(j.address.city);

console.log(j.color[2]);

// ---------------------------------------

let x;

console.log(x);

console.log(10 / x);

let y = null;

console.log(y);

//Function: Default parameter

function funcA(a, b, c, d = 100, e = 200) {
  console.log(a + b + c + d + e);
}

funcA(10, 20, 30);

funcA(10, 20, 30, 40);

funcA(10, 20, 30, 40, 50);

มีเมนูบริบท;
