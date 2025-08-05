// in case of first value is true it always return seccond value no matter what is it else return first value which is false
console.log("this is shortCircuit.js" && "this is also shortCircuit.js");
// in case of OR operator if first value is true it always return first value no matter what is it else return seccond value which is false
console.log("this is shortCircuit.js" || "this is also shortCircuit.js");

// falsy values in js
// false, 0, "", null, undefined, NaN
// truthy values in js is everything other than falsy values

const count = 0 ?? 10; // if count is falsy it will return 10 else it will return count
count;
