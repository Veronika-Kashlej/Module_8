function binarySearch(arr, value) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    let middleIndex = Math.floor((left + right) / 2);
    let middleElement = arr[middleIndex];

    if (middleElement === value) {
      return middleIndex;
    }

    if (value < middleElement) {
      right = middleIndex - 1;
    }

    if (value > middleElement) {
      left = middleIndex + 1;
    }
  }
  return -1;
}

const arr = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];
console.log("Array: ", arr);
console.log("Search index for 5: ", binarySearch(arr, 5));
console.log("Search index for 34: ", binarySearch(arr, 34));
