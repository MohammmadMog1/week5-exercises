// function memoize(fn) {
//   const cach = {};
//   return function (...args) {
//     let key = JSON.stringify(args);
//     if (key in cach) {
//       return cach[key];
//     }
//     return (cach[key] = fn(...args));
//   };
// }

//Map
// function memoize(fn) {
//   const cach = new Map();
//   return function (...args) {
//     let key = JSON.stringify(args);
//     if (cach.has(key)) {
//       return cach.get(key);
//     }
//     const result = fn(...args);
//     cach.set(key, result);
//     return result;
//   };
// }

// let callCount = 0;
// const memoizedFn = memoize(function (a, b) {
//   callCount += 1;
//   return a + b;
// });
// // 5
// // 1
// console.log(memoizedFn);
// console.log(memoizedFn(2, 3)); //->5
// console.log(memoizedFn(2, 2)); //->fn()->4
// console.log(callCount); // 2

///////https://leetcode.com/problems/add-two-promises/description/?envType=study-plan-v2&envId=30-days-of-javascript

// const promise = new Promise((resolve) => {
//   resolve("Hello Mohammad");
// });

// promise.then((result) => {
//   console.log(result);
// });

// var addTwoPromises = async function (promise1, promise2) {
//   val1 = await promise1;
//   val2 = await promise2;

//   return val1 + val2;
// };

// addTwoPromises(Promise.resolve(2), Promise.resolve(2)).then(console.log); // 4
