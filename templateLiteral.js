const object = {
  name: "John",
  age: 30,
  city: "New York",
  country: "USA",
};

const summary =
  "My name is " +
  object.name +
  " and i am " +
  object.age +
  " years old. I live in " +
  object.city +
  " and my country is " +
  object.country +
  ".";
const summary1 =
  "My name is ++{object.name}++ and i am ++{object.age}++ years old. I live in ++{object.city}++ and my country is ++{object.country}++.";
const summary2 = `my Name is ${object.name} and i am ${object.age} years old. I live in ${object.city} and my country is ${object.country}.`;
const total = `Sum of two ${2} and ${3} is ${2 + 3}`;
console.log(summary);
console.log(summary1);
console.log(summary2);
console.log(total);
// template literals are used to with tiled sign and quotes inside that sign and if we want to use varibles we can use ${variable} syntax to use the variable inside the template literal
// not even for variable we also use expressions inside the template literal and so on
