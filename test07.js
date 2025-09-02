const dti01 = function () {
  console.log("Hi...");
  console.log("Hey...");
};
let dti02 = function (n1, n2) {
  return n1 + n2;
};

dti01();
console.log(dti02(100, 200));

const dti03 = function (n1, n2) {
  return n1 + n2;
};
const dti04 = () => {
  console.log("Hi...");
  console.log("Hey...");
};
dti04();

const dti05 = (n1, n2) => {
  return n1 + n2;
};
console.log(dti04(111, 2));
