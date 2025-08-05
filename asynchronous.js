// console.log(fetch("https://jsonplaceholder.typicode.com/todos"))
// fetch("https://jsonplaceholder.typicode.com/todos")
//   .then((response) => response.json())
//   .then((json) => console.log(json));

// this is normal aysnchronous code
// here the compiler read fetch line move to next line and when data is successfully fetch is move back to .then lines to execute
// fetch("https://jsonplaceholder.typicode.com/todos")
//   .then((res) => res.json())
//   .then((data) => console.log(data));
// console.log("this is my first line of code regarding asynchronous code");

// below is asynchronous code using async/await
// while in async await it stops at the await line and wait for the data to be fetched and then move to next line but only in async function
// code outside this function works normally as we see console.log is executed before async response
async function fetchData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  const data = await res.json();
  console.log(data);
}
fetchData();
console.log("this is the first code of async await code");
