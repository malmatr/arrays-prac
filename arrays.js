function findLargestNumber(arr) {
  return Math.max(...arr);
}

console.log(findLargestNumber([3, 6, 2, 8, 4])); // Expected: 8

function removeDuplicates(arr) {
  return Array.from(new Set(arr));
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // Expected: [1, 2, 3, 4, 5]

function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5])); // Expected: [2, 4]

function filterArray(arr, steps) {
  return arr.slice(steps).concat(arr.slice(0, steps));
}

console.log(filterArray([1, 2, 3, 4, 5], 2)); // Expected: [3, 4, 5, 1, 2]

function rotateArray(arr, steps) {
  return arr.slice(arr.length - steps).concat(arr.slice(0, arr.length - steps));
}
console.log(rotateArray([1, 2, 3, 4, 5], 2)); // Expected: [4, 5, 1, 2, 3]
