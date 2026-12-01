// function divideNumbers(a, b) {
//   return new Promise((resolve, reject) => {
//     if (b == 0) {
//       return reject(new Error("penyebut tidak boleh nol"));
//     }
//
//     return resolve(a / b);
//   });
// }
//
// let a = divideNumbers(7, 3)
//   .then((value) => value * 2)
//   .then((value) => value + 6)
//   .then((value) => {
//     console.log(value);
//     return value;
//   })
//   .then((value) => {
//     if (value < 10) {
//       throw new Error("Nilai kurang dari nol");
//     }
//   })
//   .catch((error) => console.log(error.message))
//   .finally(() => console.log("selesai"));

function getValue() {
  return new Promise((resolve) => {
    return resolve(42);
  });
}

getValue().then((value) => console.log(value));

let a = await getValue();
console.log(a);

console.log(getValue());
