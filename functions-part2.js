function squareNumber(num) {
  return Math.pow(num, 2);
}
// Test Challenge 1
console.log(squareNumber(4)); // Expected: 16

function repeatString(str) {
  let result = "";
  for (let i = 0; i < 3; i++) {
    result += str;
  }
  return result;
}
// Test Challenge 2
console.log(repeatString("Hello")); // Expected: "HelloHelloHello"

function scopingData() {
  let message = "Hello";
  function inner() {
    return message + " World";
  }
  return inner();
}
// Test Challenge 3
console.log(scopingData()); // Expected: "Hello World"

function reverseString(str) {
  return str.split("").reverse().join("");
}
// Test Challenge 4
console.log(reverseString("Hello")); // Expected: "olleH"

function randomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}
// Test Challenge 5
console.log(randomNumber()); // Expected: A random number between 1 and 10
