console.log("Hello World from Node.js");
const http = require('node:http');
const readline = require('readline');
const fs = require('fs');
// Basic arithmetic
let a = 10, b = 5;
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
// File operations
fs.writeFileSync("sample.txt", "This is a Node.js file");
console.log("File created successfully");
const data = fs.readFileSync("sample.txt", "utf-8");
console.log("File content:", data);
// Factorial calculation
function factorial(n) {
  let fact = 1;
  for (let i = 1; i <= n; i++) {
    fact *= i;
  }
  return fact;
}
console.log("Factorial:", factorial(5));

// Current date and time
const date = new Date();
console.log("Current Date & Time:", date.toLocaleString());