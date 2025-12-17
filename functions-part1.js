let fox = "Jumped Over The Lazy Dog";

function jumpOverFence(fox) {
  return `${fox} Over The Fence`;
}

console.log(jumpOverFence(fox)); // Expected: "Jumped Over The Lazy Dog Over The Fence"

function isEvenOrOdd(num) {
  return num % 2 === 0;
}

// Test Challenge 2
console.log(isEvenOrOdd(10)); // Expected: true
console.log(isEvenOrOdd(5)); // Expected: false

function celsiusToFahrenheit(celsiusNumber) {
  return (celsiusNumber * 9) / 5 + 32;
}

// Test Challenge 3
console.log(celsiusToFahrenheit(30)); // Expected: 86
console.log(celsiusToFahrenheit(0)); // Expected: 32

function findMaxNumber(arr) {
  return Math.max(...arr);
}

// Test Challenge 4
console.log(findMaxNumber([1, 2, 3, 4, 5])); // Expected: 5

function sayHelloWorld() {
  setTimeout(() => {
    console.log("Hello World");
  }, 2000);
}

// Test Challenge 5
sayHelloWorld(); // Expected: "Hello World" logged after 2 seconds
