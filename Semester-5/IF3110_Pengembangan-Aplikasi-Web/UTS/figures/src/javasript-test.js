var f1 = new Function("x", "y", "return x * y;");
console.log(f1(2, 3));

console.log(f(2, 3));
function f(x, y) {
  return x * y;
}

var f3 = function multiplier(x, y) {
  return x * y;
};

console.log(f3(2, 3));

var f4 = (x, y) => x * y;

console.log(f4(2, 4));

let a = 1 - 1;
const displayA = a || "HALOO!";
console.log(displayA);

const displayB = a ?? "Default";

if (a) {
  console.log("0 / 0 =", 0 / 0, Number.isNaN(0 / 0));
  console.log("1 / 0 =", 1 / 0, Number.isFinite(1 / 0));
}

let v = !a && price(0.11, 50, 30, 20);
console.log(v);

function price(tax = 0, ...prices) {
  const sums = prices.reduce((sum, p) => sum + p, 0);
  return sums + (1 + tax);
}

console.log("Pertama");

setTimeout(() => {
  console.log("Kedua");
}, 2);

setTimeout(() => {
  console.log("Ketiga");
}, 1);
