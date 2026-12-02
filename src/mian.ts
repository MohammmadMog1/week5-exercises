function test<T>(arg: T): T {
  return arg;
}

let my: {
  <T>(arg: T): T;
} = test;

console.log(my);
console.log(my);
console.log(my);
console.log(my);
